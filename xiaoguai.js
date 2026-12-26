'use strict';
/* 小妖的披挂。所有棱、叶和片都进原人物的深度缓冲，在受击抖动和剖切之前画。
   不占图集，不发粒子，不动碰撞用的骨架。 */
const XiuMo=(()=>{
 const M=GL.M;
 const ink=0x201925,soot=0x382d39,gold=0xe2aa54,pale=0xffe4a1,ivory=0xfff0cf,brass=0x855025;
 // Positions at birth, independent of patrol origin (hx can be changed by AI).
 function seed(x,y){
   let n=Math.imul(Math.round(x*8),0x9e3779b1)^Math.imul(Math.round(y*8),0x45d9f3b);
   n=Math.imul(n^(n>>>16),0x21f0aaad);
   return ((n^(n>>>15))>>>0)/4294967296;
 }
 // Shared scratch is consumed by each painter before the next one begins.
 const state={};
 function mood(e){
   const a=e.act,q=state;
   q.seed=e.xiuSeed??seed(e.hx,e.hy);q.v=q.seed*3|0;
   const span=a&&(a.tell||(e.k==='wolf'?.46/(e.el?1.3:1):e.k==='crow'?.52/(e.el?1.3:1):e.k==='ox'?.82/(e.el?1.25:1):.36));
   q.u=a&&!a.go&&!e.dead&&(!a.tell||a.t<a.tell)?cl((a.t||0)/span):0;
   q.tell=ss(0,.72,q.u);
   q.hit=cl(max(e.fl||0,e.st==='hurt'?1-ss(.02,.28,e.t||0):0));
   q.death=e.dead?ss(0,.53,e.dt||0):0;
   q.broken=cl(max(e.broken||0,e.st==='broken'||e.st==='down'||e.st==='stun'?1:0)*4);
   q.wind=cl(abs(e.vx||0)/245);
   return q;
 }
 // A narrow ridge and two distinct edge normals carry the gradient even at half resolution.
 // Keep the projected registration of a fold while moving its ridge towards the camera.
 let r0,g0,b0,i0,m0,p0,u0,v0;
 function begin(id,sp){
   r0=M.r;g0=M.g;b0=M.b;i0=M.id;m0=M.mat;p0=M.sp;
   const u=UVS.flat;u0=(u[0]+u[2])*.5;v0=(u[1]+u[3])*.5;
   M.id=id;M.sp=sp;M.mat=0;
 }
 function end(){M.r=r0;M.g=g0;M.b=b0;M.id=i0;M.mat=m0;M.sp=p0}
 function vertex(x,y,z,c,nx=0,ny=-.09){
   M.r=(c>>>16&255)/255;M.g=(c>>>8&255)/255;M.b=(c&255)/255;
   M.v(x,y,z,nx,ny,1,u0,v0);
 }
 function point(a,c){vertex(a[0],a[1],a[2],c)}
 function tri(a,b,c,col,id=61,sp=.22){
   const n=M.n;begin(id,sp);point(a,col);point(b,col);point(c,col);M.t(n,n+1,n+2);end();
 }
 function quad(a,b,c,d,col,id=61,sp=.22){
   const n=M.n;begin(id,sp);point(a,col);point(b,col);point(c,col);point(d,col);M.q(n,n+1,n+2,n+3);end();
 }
 function ridge(x,y,z,nx,ny,w,c,d){
   const r=w*.30;
   vertex(x-nx*w,y-ny*w,z,d,-nx*.56,-ny*.56);
   vertex(x,y-r*M.ob,z+r,c);
   vertex(x+nx*w,y+ny*w,z,d,nx*.56,ny*.56);
 }
 function band(a,b,r,s,c,d,id=61,sp=.22){
   const n=M.n,dx=b[0]-a[0],dy=b[1]-a[1]+M.ob*(b[2]-a[2]),l=Math.hypot(dx,dy)||1;
   begin(id,sp);
   ridge(a[0],a[1],a[2],-dy/l,dx/l,r,c,d);
   ridge(b[0],b[1],b[2],-dy/l,dx/l,s,c,d);
   M.q(n,n+1,n+4,n+3);M.q(n+1,n+2,n+5,n+4);end();
 }
 function leaf(a,b,w,bend,c,d,id=61,sp=.22){
   const n=M.n,x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],dy=y+M.ob*z,l=Math.hypot(x,dy)||1,nx=-dy/l,ny=x/l;
   begin(id,sp);
   ridge(a[0],a[1],a[2],nx,ny,w*.32,c,d);
   ridge(a[0]+.46*x+nx*bend,a[1]+.46*y+ny*bend,a[2]+.46*z,nx,ny,w,c,d);
   point(b,c);M.q(n,n+1,n+4,n+3);M.q(n+1,n+2,n+5,n+4);
   M.t(n+3,n+4,n+6);M.t(n+4,n+5,n+6);end();
 }
 function gem(a,w,h,c,d,id=62,sp=.8){
   const n=M.n,x=a[0],y=a[1],z=a[2],r=w*.48;begin(id,sp);
   vertex(x,y-h,z,c,0,-.6);vertex(x+w,y,z,d,.8,0);
   vertex(x,y+h,z,d,0,.7);vertex(x-w,y,z,d,-.8,0);
   vertex(x-w*.18,y-h*.25-M.ob*r,z+r,c,-.24,-.31);vertex(x+w*.1,y+h*.35-M.ob*r,z+r,c,.32,.24);
   M.t(n,n+1,n+4);M.t(n+3,n,n+4);M.t(n+3,n+4,n+5);M.t(n+4,n+1,n+5);
   M.t(n+5,n+1,n+2);M.t(n+3,n+5,n+2);end();
 }
 // Local ornamental planes. Project the bone's up axis and follow its tilt.
 // Reuse point storage: no per-frame buffers or extra pieces in the simulation.
 const pool=[];let cursor=0;
 function xyz(x,y,z){
   const v=pool[cursor]||(pool[cursor]=[0,0,0]);cursor++;
   v[0]=x;v[1]=y;v[2]=z;return v;
 }
 function plane(o,f,s,x=0,y=-1){
   const k=s/(Math.hypot(x,y)||1),u=x*k,v=y*k;
   return (a,b,z=0)=>xyz(o[0]-v*f*a+u*b,o[1]+u*f*a+v*b-z*s*M.ob,o[2]+z*s);
 }
 function attach(F,j,B){return plane(F.J[j],F.f,F.sc,B.U[0],B.U[1]+B.U[2]*M.ob)}
 function between(a,b,t,z=0){
   return xyz(lp(a[0],b[0],t),lp(a[1],b[1],t)-M.ob*z,lp(a[2],b[2],t)+z);
 }
 // Render-only counterposes. Solve into a different set of bones, never into the
 // joints read by action(), shoot_(), the hitboxes or cloth simulation.
 const gestures={
   spear:{x:-5,y:-5,cP:9,nP:-11,hY:9,ax:-8,ay:4,wr:7,lx:-3},
   blade:{x:-3,y:-4,cY:16,cP:-9,nP:12,ax:-4,ay:6,wr:19,lx:7,ly:-5},
   bow:{x:-3,y:-3,hY:-10,cY:13,cP:-9,nP:8,ax:-6,ay:3,lx:4,ly:3},
   ci:{x:-5,y:-6,cP:14,cY:-12,nP:-10,ax:-6,ay:5,lx:4,ly:8,la:21},
   wu:{x:-2,y:3,cP:-9,nP:-12,cY:9,ay:7,lx:7,ly:8},
   shield:{x:-4,y:-6,cP:13,nP:-9,lx:-5,ly:5,ax:-7,ay:-6},
   chui:{x:-4,y:-5,hY:12,cP:-11,nP:13,ax:-7,ay:5,wr:12}
 };
 const copies=new WeakMap();
 function poseFor(e){
   const F=e.F,g=gestures[e.k];
   if(!g||!e.act||e.dead||e.broken>0||e.frz>0)return F;
   const q=mood(e),u=q.u,k=ss(.01,.53,u)*(1-ss(.70,1,u));
   if(!k)return F;
   let v=copies.get(F);
   if(!v){
     v=Object.create(F);
     v.P=new Float32Array(NP);v.J={};for(const j of JN)v.J[j]=v3();
     v.C=fr();v.N=fr();v.H=fr();v.fR=v3();v.fL=v3();v.uR=v3();v.uL=v3();
     copies.set(F,v);
   }
   v.P.set(F.P);v.lw=F.lw;
   for(const n in g)v.P[PX[n]]+=g[n]*k;
   v.solve();return v;
 }

 // Copper hems, bindings and punched openings. A facet shares its outline id
 // with its inlay so the engine only lines the outside of the motif.
 function piping(a,b,r,c=gold,id=115){
   band(a,b,r,r*.72,c,brass,id,.53);
 }
 function arc(at,x,y,z,r,thick,a,b,n,c,d,id){
   let p=at(x+r*cos(a),y+r*sin(a),z);
   for(let i=1;i<=n;i++){
     const t=lp(a,b,i/n),q=at(x+r*cos(t),y+r*sin(t),z);
     band(p,q,thick*(.84+.26*sin(i*PI/n)),thick,c,d,id,.46);p=q;
   }
 }
 // Large divided skirt panels hung on the hip. The ink stroke along the selvage
 // widens on the turn, leaving an unpainted wedge between the two halves.
 function panel(at,s,x,y,u,v,w,bend,light,dark,trim,id){
   const a=at(x,y,9),b=at(u,v,12),c=at(x-w,y+1,10),d=at(u-w+bend,v+6,12);
   quad(a,b,d,c,dark,id);
   tri(at(x,y,9.5),at(u-.6,v+1,12.7),at(u-.8*w+bend,v+7,12.7),light,id);
   band(at(x-w,y+1,11),at(u-w+bend,v+6,13),1.3*s,.44*s,trim,dark,id,.26);
   // Nested broken lozenge. It is cut into the cloth instead of floating over the hem.
   const p=(t,l)=>between(between(a,c,l),between(b,d,l),t,1.8*s);
   quad(p(.30,.45),p(.62,.71),p(.94,.45),p(.62,.16),trim,id);
   tri(between(p(.42,.45),b,0,.3*s),between(p(.72,.58),b,0,.3*s),between(p(.72,.30),b,0,.3*s),dark,id);
   band(p(.15,.08),p(.93,.08),.33*s,.92*s,trim,dark,id);
   tri(at(u,v,13.4),at(u-w+bend,v+6,13.4),at(u-.8,v+3,13.4),trim,id);
 }
 function sleeve(F,c,d,trim){
   const J=F.J,s=F.sc,A=J.shR,B=J.elR;
   const p=(t,z)=>between(A,B,t,z*s);
   band(p(-.2,4),p(.64,5),5.2*s,6.3*s,c,d,113);
   band(p(.52,7),p(.69,7),6.1*s,6.3*s,trim,d,113,.4);
   const q=(t,z)=>between(J.elR,J.haR,t,z*s);
   band(q(.24,4),q(.34,4),4.4*s,4.1*s,trim,d,114,.42);
 }
 function soldiers(e,F){
   const q=mood(e),{seed,v,tell,hit,broken,death,wind}=q;
   const J=F.J,s=F.sc,f=F.f,H=attach(F,'head',F.N),C=attach(F,'chest',F.C),B=attach(F,'hip',F.H);
   const wave=sin(F.t*3+seed*9),trail=wind*8+hit*9+death*15,drop=broken*8+death*20,fan=tell*9+hit*12;
   const toss=death*(1-death)*56,accent=v===1?gold:v===2?0xeaca90:ivory;
   switch(e.k){
    case 'spear':{
     // 竹海。笠后压两根新竹，蓑衣的叶鞘一层一层揭起，收枪时背后开成扇。
     const straw=v===1?0xe7bd65:0xcbdc86,jade=0x397965,deep=0x163e43;
     if(!F.nohat){
       const a=(F.hx-12)*DG,hat=(x,y,z)=>H(x*cos(a)+y*sin(a),y*cos(a)-x*sin(a),z);
       for(let i=0;i<2;i++){
         const side=i?1:-1;
         tri(hat(-1,20,4),hat(side*(20+seed*2),4,8),hat(0,4,19),i?0x93a663:0x587b51,110);
         for(let j=1;j<=3;j++)band(hat(0,19,6),hat(j*side*5,4,19-j*2),.37*s,.75*s,j===1?straw:0x8aab66,deep,110);
         piping(hat(0,4.2,20),hat(side*(21+seed*2),4,10),1.35*s,straw,110);
       }
       leaf(hat(-9,8,15),hat(-26-seed*6,12+v*4+fan*.4,7),3.4*s,f*s*2,straw,deep,111);
       leaf(hat(-10,8,16),hat(-23,3+wave*2,13),2.4*s,-f*s,0x97c27a,deep,111);
     }
     panel(B,s,4,3,-5-trail*.45,-21+wave,12,-6,0x448275,deep,straw,112);
     // Reed mantle. Break the lower edge into uneven nibs, separated by dark veins.
     for(let j=0;j<8;j++){
       const u=j/7,z=lp(-3,12,u),x=-34+u*33-trail-fan*(1-u);
       const y=-12-u*6+(j%3-1)*4+wave+fan*(1-u)-drop;
       const a=C(-6+u*10,5-u*3,z+1),b=C(x,y,z+2);
       leaf(a,b,(7-u*2)*s,3.2*s*f,j%2?jade:0x82b579,deep,116+j%2);
       const l=C(x+1,y+1,z+5),h=C(-5+u*9,5-u*3,z+5);
       leaf(h,l,1.55*s,2.9*s*f,j%2?0x9bba74:straw,deep,116+j%2);
     }
     sleeve(F,jade,deep,straw);
     band(C(-10,3,13),C(6,1,13),2.5*s,1.8*s,straw,deep,118);
     gem(C(-4,2,15),3*s,3.6*s,accent,brass,118);
     break;
    }
    case 'blade':{
     // 西荒。一块破砚，断面露出白石。刀客原来的红头带和长巾都留着。
     const rock=0x536582,edge=0xe6dbc2,shade=0x252338;
     const x=-31-v*4-trail*.52,y=13+fan*.78+wave*2-drop;
     for(let i=0;i<3;i++){
       const a=H(-9,8-i*2,3+i),b=H(x+7*i,y+6-6*i,1+i);
       leaf(a,b,(5-i*.5)*s,(5-i)*s*f,rock,ink,110);
       leaf(H(-9,9-i*2,6+i),b,.75*s,(5-i)*s*f,edge,rock,110);
     }
     gem(H(-11,10,10),2.8*s,3*s,accent,brass,111);
     // White reverse curve below the eye, broken by the cheek strap.
     tri(H(9,-.6,7),H(2,-7,11),H(-5,-3,11),edge,112);
     tri(H(3,-6,11.3),H(-3,-7,11.3),H(-5,-3,11.3),rock,112);
     // 刀客腰间只留一截崩口的砚条，砚尾拖出飞白。
     const end=B(-24-trail*.88,-13+fan*.67+wave,13),root=B(-1,3,11);
     const stone=(t,z)=>between(root,end,t,z*s);
     band(root,end,4.8*s,3.7*s,rock,shade,116);
     band(stone(.12,2),stone(.24,2),5*s,5*s,edge,rock,116);
     band(stone(.34,2),stone(.39,2),4.6*s,4.6*s,gold,brass,116);
     for(let i=0;i<2;i++){
       const b=B(-34+i*7-trail-toss*.5,-12-i*8+fan+wave*3-drop*.6,12);
       leaf(stone(.7,2),b,(3.5-i)*s,f*s*(3-i),i?rock:edge,shade,116);
     }
     // Two crossed, ink-filled stone plates and their pale cleavage lines.
     sleeve(F,rock,shade,edge);
     for(let i=0;i<3;i++){
       const y1=7-4*i;
       const a=C(-15-2*i,y1-2,8+i),b=C(-4,y1+1,14+i),c=C(6,y1-2,11+i),d=C(-8,y1-9,12+i);
       quad(a,b,c,d,i===0?0xa1aeac:rock,119+i);
       tri(a,d,C(-4,y1-3,16+i),shade,119+i);
       band(C(-16-2*i,y1-1,10+i),C(-5,y1+1,16+i),1.55*s,.8*s,edge,rock,119+i);
       tri(C(-5,y1+1,16+i),C(6,y1-2,13+i),C(-3,y1-2,16+i),edge,119+i);
     }
     gem(C(-6,2,19),2.6*s,3*s,accent,brass,120);
     break;
    }
    case 'bow':{
     // 枫崖。战场上捡来的箭背在一副枫木骨架上，白羽张开像反弓。
     const blue=0x356885,dark=0x182f47,cork=0xc68242;
     const x=-21-3*seed-trail*.44,y=14-drop*.6;
     const box=C(x,y,0),base=C(-8,-23,-2);
     band(base,box,5*s,7.8*s,cork,0x512e29,110,.32);
     for(let j=0;j<3;j++)band(between(base,box,j*.43+.02,3*s),between(base,box,j*.43+.10,3*s),6*s,6.4*s,pale,brass,110,.56);
     for(let j=0;j<4+v;j++){
       const u=j/(3+v),dx=-(1-u)*(18+fan*1.7+death*27)-9+u*10;
       const dy=9+u*15+(j%2)*4+wave+fan*.5;
       const a=C(x+(u-.5)*10,y-5,-2+u*4),b=C(x+dx,y+dy+toss*u-death*35,1+u*4);
       band(a,b,1.2*s,.8*s,gold,ink,111+j%2);
       const t=between(a,b,.17+death*.45,1.8*s);
       const shaft=between(a,b,.65,2*s);
       for(let h=0;h<2;h++){
         const quill=between(a,b,.36+.15*h,2.7*s);
         tri(quill,xyz(shaft[0]-f*s*(4+h),shaft[1]+s*(2-h*2),shaft[2]),between(a,b,.56+.14*h,3*s),ivory,111+j%2);
       }
       leaf(t,b,3.4*s,1.45*s*f,ivory,0x7096ac,111+j%2);
       leaf(between(a,b,.72+death*.12,2*s),between(a,b,1.08,1.9*s),2*s,.54*s*f,dark,ink,111+j%2);
     }
     // Hood crest and a bleached falcon cheek.
     for(let i=0;i<3;i++)leaf(H(-3,4-i*3,12),H(-23+i*3,18-i*8+fan*.4-drop,9),4.8*s,1.7*s*f,i===1?ivory:0x99b2bd,dark,114);
     leaf(H(8,6,9),H(-14,2,15),2*s,1.2*s*f,pale,brass,115);
     sleeve(F,blue,dark,cork);
     for(let i=0;i<3;i++)leaf(C(7-i*4,6,10),C(-10-i*4,-7+i*3,14),4*s,2.3*f*s,i===0?ivory:0x97b3c1,blue,116+i);
     gem(C(3,1,15),2.7*s,4*s,gold,brass,116);
     break;
    }
    case 'ci':{
     // 青丘。白狐半面，一条腰绦写成两笔长撇，伏低时反向剪开。
     const violet=0x825985,night=0x332241,lilac=0xe3bfde;
     for(let j=0;j<2;j++){
       const dx=j?-27:-9,dy=j?14:24+v*2;
       const a=H(-6+j*3,7,4+j*7),b=H(dx-3*wind-fan*.68,dy-drop+j*3,6+j*5);
       leaf(a,b,5.1*s,-f*s,ivory,night,110+j);
       leaf(between(a,b,.04,2*s),between(a,b,.78,2*s),2.25*s,-f*s,violet,night,110+j);
     }
     // The eye slit is real negative space. Keep the ember eye exposed.
     tri(H(11,4,7),H(-10,11,13),H(-3,3,14),ivory,112);
     tri(H(11,-2,7),H(-8,-6,13),H(2,-9,12),ivory,112);
     tri(H(-10,10,13),H(-3,3,14),H(-9,-6,13),lilac,112);
     for(let i=0;i<2;i++)leaf(H(-4,-1-i*3,15),H(-12-i*2,-2-i*4,15),1.25*s,f*s*.8,gold,night,112);
     sleeve(F,violet,night,lilac);
     for(let j=0;j<2;j++){
       const sign=j?1:-1;
       const x=-48-trail+v*2+j*9,y=-5+sign*(12+fan+wave*4)+wind*7-drop;
       const a=B(-5,3,4+j*5),b=B(x,y,6+j*5);
       leaf(a,B(x+5,y-sign*4,4+j*5),7.7*s,sign*f*3*s,lilac,night,116+j);
       leaf(a,B(x+11,y+sign*7,4+j*5),4.8*s,sign*f*7*s,ivory,violet,116+j);
       leaf(a,b,7*s,sign*f*6*s,violet,night,116+j);
       leaf(B(-6,5,7+j*5),B(x+2,y+.8,9+j*5),2.4*s,sign*f*6*s,j?accent:lilac,violet,116+j);
     }
     panel(B,s,8,2,-2,-14,10,-6,violet,night,lilac,119);
     gem(B(-5,4,13),4*s,5*s,pale,brass,115);
     break;
    }
    case 'wu':{
     // 钟山。昼夜从漏刻里滴下来。背轮留空，长纸垂下来压住紫袍。
     const plum=0x805087,shade=0x342641,linen=0xedd397;
     const x=-16-5*seed-trail*.33,y=5-drop,r=18+fan*.51;
     arc(C,x,y,-6,r,2.25*s,.57,TAU-.21,15,gold,0x68402d,110);
     arc(C,x,y,-5,r-4,.85*s,.18+wave*.22,4.7+wave*.22,11,linen,brass,110);
     for(let i=0;i<5;i++){
       const t=1.63+i*.77+.14*wave+tell*.77;
       gem(C(x+r*cos(t)-death*i*2,y+r*sin(t)+toss-death*28,-3),2.8*s,4.5*s,i===v?ivory:gold,brass,111);
     }
     if(!F.nohat){
       band(H(-17,5,9),H(16,3,9),1.7*s,1.4*s,linen,brass,113);
       gem(H(-5,9,13),4*s,6*s,pale,brass,113);
       gem(H(-5,9,15),2*s,3.7*s,plum,shade,113);
       for(let i=0;i<2;i++)piping(H(-16-i*2,5,8),H(-17-i*4,-9-i*6+wave,9),.88*s,linen);
     }
     sleeve(F,plum,shade,linen);
     for(let i=0;i<3;i++){
       // 三张漏刻纸签各记一道时辰。长短错开，下半张受风掀起。
       const x0=3-i*7,x1=-1-i*11-trail*.85-3*i*tell;
       const y0=(i===1?-35:i===0?-24:-15)+wave*(3-i)+fan*.71-i*death*5;
       const a=B(x0,4,13-i),b=B(x1,y0,15-i),m=B((x0+x1)*.5+wave*2,.40*y0,14-i);
       band(a,m,3.2*s,3.3*s,ivory,0xbc8c56,119+i);
       band(m,b,3.3*s,3.8*s,linen,0x98683b,119+i);
       band(between(a,m,.24,s*1.5),between(a,m,.52,s*1.5),1.7*s,1.7*s,0xa44736,0x6c3029,119+i);
       for(let j=0;j<(i===1?4:2);j++){
         const t=.07+j*.216;
         band(between(m,b,t,s*1.5),between(m,b,t+.13,s*1.5),1.9*s,.72*s,ink,shade,119+i);
       }
     }
     break;
    }
   }
 }

// 竹海的月影被地上的墨吃掉。月牙断在胁下，白毫顺着竹叶的分叉走到尾尖。
function wildWolf(e,at,hp,jw,tailPt){
 const {seed,v,tell,hit,broken,death,wind}=mood(e),s=e.sc,f=e.f;
 const fold=max(death,broken,e.st==='down'?.74:0),fan=tell*12+hit*15-fold*12;
 const bend=wind*6+(e.act?.go?3:0),p=T*5+seed*23;
 const light=v===0?0xc5e0bf:v===1?0xf4e2bf:0xd4e3e8, jade=v===0?0x4b9988:v===1?0x698b75:0x5499a0;
 const dark=0x142532,ink=0x131320;
 // Two serrated ranks, with the near rank breaking up the larger masses.
 for(let i=0;i<10;i++){
  const x=39-7.1*i,y=i<3?61-i*3:53-.55*i,z=i<3?7:6;
  const long=(i<4?24:16)+(i%2?2:-2)+(v-1)*1.5;
  const dy=sin(p-i*.9)*(1.35+wind)+fan*(1-.055*i)+(i<4?12:8)-(i%3)*3.1;
  const base=at(x,y-4,z-3),end=at(x-long-bend,y+dy,z+1);
  leaf(base,end,(i<4?7.2:5.4)*s,(i%2?3.6:1.9)*f*s,i%3?0x386a71:jade,ink,71,.1);
  leaf(at(x+2,y-4,z),at(x-long-bend+3,y+dy-4,z+3),3.7*s,2*f*s,i%3===1?0x74aa96:0x244450,ink,71,.08);
  if(i%2===v%2)leaf(at(x-2,y+1,z+3),at(x-long-bend+5,y+dy-3,z+4),1.12*s,1.3*f*s,light,jade,71,.14);
 }
 // The white bib and split whiskers remain attached to the turning skull.
 for(let i=0;i<5;i++){
  const x=7-i*3.2,y=3-i*1.15;
  leaf(hp(x,y,7+i),hp(x-19-4*(i%2)-bend,y-6.5-i*2.4+fan*.53,10+i),
       (4.4-.27*i)*s,-f*2.4*s,i<3?light:jade,i<3?0x567579:dark,72,.08);
 }
 leaf(hp(7,6.4,7),hp(-15-v*3,15+fan*.45,8),2.3*s,1.1*f*s,light,0x477775,73,.18);
 leaf(hp(12,-.1,6),hp(23,-1.8,4),1.4*s,-f*.56*s,0x8aaea3,dark,73,.1);
 tri(hp(-2,6,7),hp(-6,10,7),hp(-9,15,7),jade,73);
 tri(hp(10,5,6),hp(15,3.6,6),hp(6.2,7.4,7),light,73);
 tri(jw(1,-5,4),jw(12,-6,4),jw(-7,-15-fold*4,5),light,74,.1);
 for(let i=0;i<3;i++){
  const x=28-i*5.2,y=43-i*2;
  leaf(at(x,y,13+i*.7),at(x-16-bend*.7,y-10-i*2.5+fan*.5,16+i),4.6*s,-f*2*s,
       i===0?light:jade,dark,75,.1);
 }
 // A nock of unpainted fur. The tips join at both ends.
 const arc=(t,k)=>{
  const a=.83+t*4.68,u=sin(t*PI)*k;
  return at(-7+cos(a)*(13-4*u)+3*u,44+sin(a)*(10.5-3.9*u),12.6);
 };
 let outer=arc(0,0),inner=outer;
 for(let i=1;i<=9;i++){
  const B=arc(i/9,0),C=arc(i/9,1);
  if(i===1)tri(outer,B,C,light,76,.1);
  else if(i===9)tri(outer,B,inner,light,76,.1);
  else quad(outer,B,C,inner,i===4||i===5?0xe8e8cb:light,76,.1);
  outer=B;inner=C;
 }
 leaf(at(1,47,13),at(-8,37,13),1.55*s,-1.8*f*s,jade,0x385e63,76,.1);
 for(let i=0;i<3;i++)leaf(at(-17-i*5,51-i,11),at(-29-i*4,44-i*3+hit*5,13+i),2.33*s,-1.3*f*s,i===1?jade:0x3c6366,ink,76,.08);
 if(!e.tail)return;
 // Derive the rake from the live tail, including its motion through a turn.
 const b=tailPt(1),a=tailPt(4),u=(a[0]-b[0])/s,h=(a[1]-b[1])/s;
 const l=Math.hypot(u,h)||1,dx=u/l,dy=h/l;
 for(let i=-1;i<=1;i++){
  const split=(5+tell*6+hit*7+v)*i,dl=7+v*2+(i===0?6:0);
  const end=[a[0]+(dl*dx-split*dy)*s,a[1]+(dl*dy+split*dx+death*10)*s,a[2]+s*(4+i)];
  const base=[b[0],b[1],b[2]+s*(4+i)];
  leaf(base,end,(i?4.7:5.8)*s,(i*2.3+sin(p)*1.7)*s,i===0?light:jade,i===0?jade:dark,77,.09);
 }
}
// Tufts hug the outside of the shin instead of floating above a foot during recoil.
function wildLeg(e,m,t,hind){
 const {tell,hit,death,v}=mood(e),ox=e.k==='ox',s=e.sc*(ox?1.56:1),f=e.f;
 const anchor=(u,x,y,z)=>[lp(m[0],t[0],u)+f*s*x,lp(m[1],t[1],u)+s*y,lp(m[2],t[2],u)+z*s];
 for(let i=0;i<3;i++){
  const long=(i===v?3:0)+(hind?2:0)+hit*3;
  leaf(anchor(.1+.17*i,.7,-1,3.2),anchor(.25+.18*i,-7-long+1.5*i,5+i*.7-tell*4+death*3,3.5),
   s*(2.9-i*.42),f*1.1*s,ox?i===0?0xb9884b:0x80634a:i===0?0x90b5a0:0x335758,ox?0x271e25:0x11212b,78,.08);
 }
 band(anchor(.6,-2.8,0,3.35),anchor(.67,2.9,0,3.35),s*1.6,s*.86,ox?0xf0bf6b:0xc9d8b7,ox?0x71462d:0x467270,78,.26);
}
// 天山食日鸦。残字的三撇成尾，翅根半枚蚀日随折翼一起缩短。
function wildCrow(e,at,w1,w2,dv){
 const {seed,v,tell,hit,broken,death}=mood(e),s=e.sc*1.05,f=e.f,M=GL.M;
 const ink=0x151423,gold=0xf3c05a,rust=0xa25a29,blue=v===0?0x334777:v===1?0x44385d:0x2b576a;
 const drop=max(death,broken),fan=tell+hit*.75;
 const old=M.gw;M.gw=e.act?.56:.15;
 gem(at(14,5,6.5),2.55*s,2.1*s,e.act?0xff612c:0xffefad,e.act?0xb12916:0xf3bc4d,3,.4);M.gw=old;
 leaf(at(15,7,5),at(-6-v*2,16+fan*8-drop*8,6),2.8*s,-f*1.3*s,0xffda7b,rust,70,.23);
 leaf(at(9,7.4,4),at(-11,11+fan*5-drop*5,4),3.4*s,f*2*s,blue,ink,70,.1);
 tri(at(21,1,4),at(32,-1.3,1.5),at(24,-2-4*tell,4),0xe3a43d,2,.22);
 leaf(at(13,-1,6),at(-1,-13-fan*3,6),4*s,-1.3*s*f,0xd2c5a7,0x624435,71,.12);
 for(let i=-1;i<=1;i++){
  const h=2+i*(9+v+fan*9)+sin(T*5.3+i+seed*11)*2.1-drop*8;
  const tip=at(-52-(!i?9:2*v)-hit*6,h,3+i*3);
  leaf(at(-16,0,5+i),tip,(i?4.4:5.7)*s,(2*i-2)*s*f,!i?0x67558a:blue,ink,72,.1);
  if(!i)tri(at(-37,5,7),at(-38,1,8),tip,gold,72,.1);
 }
 for(let z=-1;z<=1;z+=2){
  const phase=(z===1?0:.2*sin(e.fp||0))+hit*z*.26,alpha=w1+phase,beta=w2+phase;
  const sa=sin(alpha),ca=cos(alpha),sb=sin(beta),cb=cos(beta),id=73+z;
  const root=(x,y,k)=>at(x-y*.10,4+y*sa,z*(5+y*ca)+k);
  const end=(x,y,k)=>at(x-2.7-(dv?.92:.30)*y,4+27*sa+y*sb,z*(5+27*ca+y*cb)+k);
  quad(root(6,0,0),root(6,27,0),root(-22,27,0),root(-17,0,0),0x262339,id,.1);
  quad(root(6,0,1),root(6,27,1),root(-4,27,1),root(-6,0,1),blue,id,.1);
  quad(root(6,27,0),end(5,13,0),end(-19,13,0),root(-22,27,0),ink,id,.12);
  for(let i=0;i<5;i++){
   const dl=38-i*3+((i+v)%3===0?3:0)-drop*i*2;
   leaf(end(2-i*5,1,i*.19),end(6-i*(8+fan*1.5),dl,1+i*.33),
      (5.1-i*.26)*s,f*(i-2)*1.25*s,i===1?gold:i%2?0x7974a4:blue,i===1?rust:ink,id,.13);
  }
  if(z<0)continue;
  // Inlay sits on the inner wing, so it disappears edge-on rather than
  // becoming a round ornament floating in the air.
  const moon=(a,r)=>root(-7+cos(a)*r,15+sin(a)*r,5);
  let a=moon(.1,10),b=moon(.1,5.7);
  for(let i=1;i<=6;i++){
   const t=.1+i*.87,c=moon(t,10),d=moon(t,5.7);
   quad(a,c,d,b,i<4?gold:0xd98836,id,.1);a=c;b=d;
  }
 }
}
// 西荒驮碑牛。三截断崖是半埋的残碑，身侧悬一方铜印，长髯如流沙。
function wildOx(e,at,hp){
 const {seed,v,tell,hit,broken,death,wind}=mood(e),s=e.sc,f=e.f;
 const dark=0x251e24,slate=0x36464c,patina=0x60837b,sand=0xe0b775,gold=0xffdb83;
 const bow=broken+death,shake=sin(T*3+seed*17),w=wind*7+hit*9,run=e.act?.go;
 // The split planes catch the light along only one edge of each stone.
 for(let i=0;i<3;i++){
  const x=-27+i*25,y=i===2?85:80,z=10+i,dx=-7-w*.9-tell*7+hit*(i-1)*8;
  const h=(i===1?40:27)+(i===v?5:0)+tell*4+hit*8-bow*16;
  const b=(u,t,k)=>at(x+u+dx*t+death*(i-1)*17*t,y+h*t+k,z+3+u*.07);
  quad(b(-12,0,0),b(-11,.81,0),b(7,1,-2),b(10,0,0),slate,75,.08);
  tri(b(-11,.81,0),b(-6,1,1),b(7,1,-2),0x809288,75,.07);
  quad(b(7,1,-2),b(12,1,-8),b(14,0,0),b(10,0,0),patina,75,.12);
  const face=(u,t)=>at(x+u+dx*t+death*(i-1)*17*t,y+h*t,z+5);
  band(face(-9,.74),face(7,.86),s*1.6,s*1.1,sand,0xa6804a,75,.15);
  tri(face(-6,.8),face(-3,.8),face(-2,.4),dark,75,.02);
  tri(face(7,.83),face(8,.12),face(5,.57),0xa2b2a4,75,.07);
  if(i===1){
   band(face(-5,.64),face(4,.64),1.1*s,1.6*s,sand,0x986032,75,.1);
   band(face(0,.71),face(0,.38),1.5*s,.9*s,gold,sand,75,.1);
  }
 }
 // The back fringe and long guard hairs obscure the base of the tablets.
 for(let i=0;i<11;i++){
  const x=36-7*i,y=(i<5?89:85-i*.38)+1.6*sin(T*4+.8*i),z=18-abs(i-5)*1.7;
  const t=(i%3===v?7:0)+hit*12-bow*9;
  leaf(at(x,y-5,z),at(x-16-w,y+8+t,z+3),6.5*s,2.6*f*s,i%2?0x816348:0x574846,dark,76,.05);
  leaf(at(x+3,y-4,z+5),at(x-15-w,y+3+t,z+6),2.4*s,1.7*f*s,i%3===v?sand:0x9c7648,dark,76,.1);
 }
 for(let i=0;i<10;i++){
  const x=27-i*7.6,y=64-abs(i-4)*1.2,z=28-abs(i-4)*2;
  const d=(i%3===v?8:0)+hit*6+3*sin(T*3+i*.7);
  leaf(at(x,y,z),at(x-6-w,y-31-d+8*bow,z+4),6.1*s,-f*s*2.6,
       i%2?0x82614a:0x58423f,dark,77,.05);
  leaf(at(x+2,y-8,z+5),at(x-4-w,y-25-d+8*bow,z+5),1.8*s,-f*s,
       i%2?0xbf9050:0x977652,0x47333a,77,.11);
 }
 // The seal is rigid while the straps pivot with the hump.
 const sway=shake*.04-(run?.22:0)+tell*.13-hit*.36+death*.44;
 const plate=(x,y,z=0)=>at(-3+x*cos(sway)-y*sin(sway)-5*death,66+y*cos(sway)+x*sin(sway)-13*death,32+z);
 for(let j=-1;j<=1;j+=2)band(at(-3+34*j,89,18),plate(9*j,11),3.7*s,2.9*s,sand,0x4a3028,78,.31);
 quad(plate(0,19),plate(20,0),plate(0,-19),plate(-20,0),dark,78,.05);
 quad(plate(0,17,1),plate(18,0,1),plate(0,-17,1),plate(-18,0,1),sand,78,.31);
 quad(plate(0,14,2),plate(15,0,2),plate(0,-14,2),plate(-15,0,2),slate,78,.04);
 const etch=(x,y,u,z)=>band(plate(x,y,3),plate(u,z,3),1.7*s,1.15*s,gold,0xbe8e55,78,.14);
 etch(0,-10,-11,0);etch(-10,0,0,10);etch(0,10,10,0);etch(10,0,3,-6);
 etch(3,-6,-3,0);etch(-3,0,1,4);
 gem(plate(0,-18,2),3.5*s,4.2*s,gold,0x875535,79,.45);
 // The layered shoulders expose the foreleg during the pawing tell.
 for(let i=0;i<4;i++){
  const x=42-i*5.5,y=80-i*2;
  leaf(at(x,y,22+i*2),at(x+5+tell*2,y-21-3*i+hit*7,25+i*2),
       (5+i*.3)*s,-3*s*f,i%2?0xaf8157:0x836447,dark,79,.13);
 }
 // Old ivory tipped with bright bronze. The near horn is not mirrored across the eye.
 for(let j=-1;j<=1;j+=2){
  const z=j===1?31:-15;
  leaf(hp(7,20,z),hp(33,32+v*.8,z),3.7*s,-f*s*2,gold,0x81532d,80,.25);
  band(hp(2.5,16,z),hp(9,24,z),4.9*s,3.9*s,patina,0x263535,80,.22);
  band(hp(8,25,z+1),hp(11,22,z+1),1.5*s,1.8*s,gold,0xc88039,80,.25);
 }
 leaf(hp(22,10,15),hp(-5,16+tell*4,16),2.95*s,2*s*f,sand,0x472c22,81,.1);
 leaf(hp(29,1,11),hp(7,-7,14),2.2*s,-1*s*f,sand,0x56351e,81,.1);
 gem(hp(34,-2.5,10),2.8*s,1.6*s,dark,0x171220,81,.1);
 for(let i=0;i<6;i++){
  const y=-14-2*(i%3)-i*2+hit*5,x=14-3.8*i;
  leaf(hp(x,-4-i*.5,12+i*.75),hp(x-6-w+shake*2,y-9+tell*7+i*.4,14+i),
   (4.7-i*.13)*s,f*s*(1.3+hit),i===v?sand:0x895e39,dark,82,.1);
 }
}

// Local ornaments use the same axial frames as the original meshes. Only the
// transformed points reach the ink pass. Keep a tiny scratch ring for the quills.
const regionPoints=Array.from({length:32},()=>[0,0,0]);
let regionIndex=0;
function rgPoint(x,y,z){
 const p=regionPoints[regionIndex++&31];p[0]=x;p[1]=y;p[2]=z;return p;
}
// 文鳐与夜叉的鳍。前段按笔、后段提锋，鳍丝顺着同一条弧线收细。
// 远侧羽只画底色，近侧羽留两道飞白。宽大的鱼骨鳍多取两段。
function brushFin(a,b,w,bend,c,d,id,veins=2){
 const n=M.n,dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],v=dy+M.ob*dz;
 const len=Math.hypot(dx,v)||1,x=-v/len,y=dx/len;
 const dot=(t,h,col,z=0)=>{
   const off=4*t*(1-t)*(1.48-.96*t)*bend+w*h;
   vertex(a[0]+dx*t+x*off,a[1]+dy*t+y*off-M.ob*z,a[2]+dz*t+z,col);
 };
 begin(id,.16);
 point(a,d);
 dot(.16,-.67,d);dot(.16,.67,c);
 dot(.36,-1,d);dot(.36,1,c);
 dot(.60,-.78,d);dot(.60,.78,c);
 dot(.82,-.35,d);dot(.82,.35,c);
 point(b,c);
 M.t(n,n+1,n+2);
 for(let j=n+1;j<n+7;j+=2)M.q(j,j+1,j+3,j+2);
 M.t(n+7,n+8,n+9);
 if(veins===1){
   dot(.17,-.54,ivory,w*.17);dot(.18,-.18,ivory,w*.17);dot(.59,-.13,ivory,w*.17);
   dot(.33,.12,d,w*.17);dot(.35,.42,d,w*.17);dot(.8,.06,d,w*.17);
   M.t(n+10,n+11,n+12);M.t(n+13,n+14,n+15);
 }else if(veins===2){
   for(let j=-1;j<=1;j+=2){
     const i=M.n,col=j<0?0xfffee9:0x13213b,z=w*.17;
     dot(.09,j*.19,col,z);
     dot(.28,j*.35-.16,col,z);dot(.28,j*.35+.16,col,z);
     dot(.5,j*.31-.1,col,z);dot(.5,j*.31+.1,col,z);
     dot(.69,j*.2-.064,col,z);dot(.69,j*.2+.064,col,z);
     dot(j<0?.87:.79,j*.07,col,z);
     M.t(i,i+1,i+2);M.q(i+1,i+2,i+4,i+3);M.q(i+3,i+4,i+6,i+5);M.t(i+5,i+6,i+7);
   }
 }
 end();
}
function regions(e){
 const {seed,v,tell,hit,broken,death}=mood(e),s=e.F?e.F.sc:e.sc,f=e.f;
 const knock=max(hit,broken*.48),sway=sin(T*3.3+seed*TAU);
 if(e.k==='haozhi'){
  // 西荒 · 一身简牍。白簪有焦墨锋，肋侧露出系简的两道黑绳。
  // Shooting splays the outer row like a fan, charging lays it down.
  const at=(x,y,z)=>wolfAt(e,x,y,z,rgPoint()),shoot=e.act?.k==='ci';
  const pitch=cl(.18+.24*(e.qu||0)+(shoot?.62:-.28)*tell+.57*knock-.36*broken,0,1);
  const grow=(.22+.78*(e.ql??1))*(1-.51*death),base=v===1?0x436264:v===2?0x77574b:0x61464a;
  for(let i=0;i<8;i++){
   const x=25-i*7.2,[yc,rz,ry]=bo3(x),z=rz*.62;
   const r=(i===0||i===7?.81:1)*(i===2+v?.8:1),u=.5+i*.173+seed;
   const an=.31+.13*sin(u*5)+pitch*(1.42-i*.104),len=(25+6*sin(i*.73+seed)+(i%3===1?6:0))*r*grow;
   const dx=-cos(an)*len,dy=sin(an)*len,w=(i%2?2.85:3.7)*s*grow;
   const y=yc+ry*.79,drift=i%3-1,yFly=death*(28*death-9-drift*11);
   const p=(k,h=0)=>at(x+dx*k-death*(i-2)*4,y+dy*k-yFly,z+(6+drift)*k+h);
   band(p(-.18),p(.74),w*.7,w,0xfff0c5,base,64,.36);
   band(p(.55,.9),p(.63,.9),w*.99,w,0x665149,0x140f16,64,.35);
   band(p(.71),p(1),w,.1*s,0x4c3941,0x100d18,64,.38);
   // stepped shoulder mantle, alternating the colour of each piece
   const a=at(x+2,y-1,z),b=at(x-10-knock*5,y-13+4*sin(i*1.3)-broken*3,rz+2);
   leaf(a,b,5.7*s,f*1.8*s,i%2?0x9f7c54:base,0x231a22,65);
   leaf(at(x,y-2,z+2),at(x-9-knock*5,y-12+4*sin(i*1.3)-broken*3,rz+3),2.6*s,f*1.2*s,0xffedbb,0x9d774d,65);
  }
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){
   const p=k=>{const x=22-12*k,[y,z,r]=bo3(x);return at(x,y+r*(.62-.30*j)+sin(k*1.5),z+1.7)};
   band(p(i),p(i+1),.96*s,1.2*s,0x7b4f32,0x1d1119,65);
   if((i+j+v)%2===0)gem(p(i),2*s,2.4*s,0xffebae,0x8c5930,65);
  }
  // Stone brow and curled temple whiskers follow the independent head pivot.
  const h=at(31,31,0),d=at(41,31,0);
  const angle=Math.atan2(h[1]-d[1],(d[0]-h[0])*f)-.36-(e.hd||0)*.55+sin(T*1.9+e.hx)*.04;
  const cx=cos(angle),sy=sin(angle),hp=(x,y,z)=>rgPoint(h[0]+f*s*(x*cx-y*sy),h[1]-s*(x*sy+y*cx),z*s);
  for(let i=0;i<3;i++){
   const l=13+i*2+(i===v?5:0)+knock*6;
   leaf(hp(7,6-i*4,10),hp(1-l,8-i*6+tell*(shoot?6:-6)-broken*8,13),4*s,-3*f*s,0xf2d9a4,base,66);
  }
  band(hp(-2,12,7),hp(17,7,7.7),4*s,1.4*s,0x72503a,0x281822,66,.45);
  leaf(hp(4,10,8),hp(19,9,7),1.55*s,-1.5*f*s,0xffead3,0xc19362,66);
  leaf(hp(1,8,1),hp(-8+tell*19,24+v*2+knock*5-13*broken,3),4.3*s,f*2*s,0xfff4cb,0x382327,66);
  return;
 }
 if(e.k==='wenyao'){
  // 北冥 · 月刀鳐。交叠的深海蓝扇骨，白头上两条月牙，尾作分开的浪钩。
  const a=e.act,dive=a&&a.go,flat=e.st==='flop',fp=e.fp||0;
  const t=(dive?Math.atan2(e.vy,abs(e.vx)):a?Math.atan2(sin(a.an||0),abs(cos(a.an||0)))*.8:cl(e.vy*.0016,-.6,.6))+(e.rl||0);
  const c=cos(t),h=sin(t),at=(x,y,z,body=false)=>{
   if(body)y+=sin(fp*1.25+x*.13)*(20-x)*(flat?.22:.085);
   return rgPoint(e.x+f*(x*c+y*h)*s,e.y+(x*h-y*c)*s,(z+.14*x)*s);
  };
  const w1=dive?1.25:flat?1+.5*sin(fp):sin(fp)*.95+.18,w2=dive?.9:flat?.6+.6*sin(fp-.8):sin(fp-.9)*1.1+.05;
  const spread=1+tell*.66+knock*.42-.6*death,teal=v===0?0x37b2bd:v===1?0x96cccf:0x65a1e1;
  for(let k=-1;k<=1;k+=2){
   for(let i=0;i<3;i++){
    const r=9+9*i,u=(dive?-.95:-.34),x=2.7+r*u-i*2,y=2.4+23*sin(w1)+r*sin(w2),z=(5+23*cos(w1)+r*cos(w2))*k;
    const X=x-(20-i*2+v)*spread,Y=y+(r-13)*sin(w2)+tell*(i-1)*11-death*14;
    brushFin(at(x,y,z),at(X,Y,z+7*k),5.2*s,-f*4.6*s,i===1?0xfff5d1:teal,0x102340,68+i,k>0?1:0);
   }
   const x=-46-4*v,y=k*(17+4*sway+tell*7+knock*4)-death*14;
   brushFin(at(-22,0,1,true),at(x,y,2,true),5.1*s,k*f*6.8*s,teal,0x10233e,71,1);
  }
  brushFin(at(13,6,2,true),at(-7,21+4*v+6*tell-10*death,2,true),4*s,f*5*s,0xfffbe9,0x245377,72,0);
  brushFin(at(10,3,7,true),at(-4,10+3*tell,8,true),3*s,f*3*s,0xfff5d4,0x397897,72,0);
  brushFin(at(11,-2,6,true),at(-1,-12+tell*7,6,true),2.6*s,-3*s*f,0xffefa5,0x875735,72,0);
  gem(at(6,0,8,true),3.7*s,4.8*s,0xffefae,0x183759,72);
  return;
 }
 if(e.k==='xiegou'){
  // 瘴林 · 倒挂的鸩兰。背上长出一簇有毒眼斑的花羽，喉囊被花萼托住。
  const z=e.z,o=cl(z.sp),nk=z.nk,cy=cos(e.yw??0),sy=sin(e.yw??0),front=cy<0?-1:1;
  const p=(e.pi||0)-(e.rl||0),at=(x,y,w)=>xgAt(e,x,y,w*front,rgPoint());
  const fall=e.k3==='fall',fold=e.k3==='lie'?1:broken;
  const flare=.22+.78*tell+.42*knock+(fall?.76:0),drop=fold*.73+death;
  const h=at(lp(22,35,cl(nk*.6+.35)),lp(27,13,cl(nk*.6+.3)),0);
  const a=p*.45+z.na-max(0,nk*.1),ca=cos(a),sa=sin(a);
  const hp=(x,y,d)=>{
   const X=x*ca-y*sa;
   return rgPoint(h[0]+s*(X*cy-d*front*sy),h[1]-s*(x*sa+y*ca),h[2]+s*(X*sy+d*front*cy));
  };
  const iris=v===0?0xedd675:v===1?0xbef0c0:0xffddb0;
  // A comb bending over the bill. Avoid the yellow eye and the warning line.
  for(let i=0;i<3;i++){
   const X=-11-6*i+flare*(12-i*3),Y=17-6*i+5*flare+2*sway-11*drop;
   leaf(hp(2,5-i,1+i),hp(X,Y,2),4.4*s,f*3*s,0x7dedd6,0x183440,73+i,.58);
   leaf(hp(-1,6-i,5+i),hp(X-2,Y,5),1.9*s,f*2.5*s,iris,0x3a6c6d,73+i);
  }
  // Eye spots in the fan contract in a dive; the short row follows the wing hinge.
  for(let i=0;i<5;i++){
   const phase=i*.65+T*4.3+seed,ax=4-i*4.5,ay=7-i*.5;
   const size=(1-.6*death)*(1+.15*sin(i*2.1))+knock*.1;
   const angle=.03+i*.19+flare*(.18+i*.14)+sin(phase)*.044-drop*.72;
   const len=(22+i*3+(i===v+1?6:0))*size;
   const dx=-cos(angle)*len,dy=sin(angle)*len+sin(z.w)*o*7;
   const q=(k,d=0)=>at(ax+k*dx,ay+k*dy,10.5+k*6+d);
   leaf(q(0),q(1.12),6.4*s,3.7*f*s,0x97598f,0x351f45,76+(i&1));
   leaf(q(.1,2),q(.94,2),4.5*s,2.8*f*s,i%2?0x68b999:0x4a9398,0x143438,76+(i&1),.63);
   const m=at(ax+.74*dx-1.4*sin(angle),ay+.74*dy-1.4*cos(angle),19);
   gem(m,3.6*s,4.1*s,iris,0x9f7841,78);
   gem(rgPoint(m[0],m[1]-.6*s,m[2]+2.3*s),1.7*s,2.6*s,0x692665,0x150e23,78);
  }
  for(let i=0;i<4;i++){
   const x=9-i*4.5,y=7+i*.3,d=13.6+2*o;
   const X=x-18+7*o,Y=y-12+sin(z.w)*o*17+knock*6-drop*5;
   leaf(at(x,y,d),at(X,Y,d+3),5.7*s,-2*f*s,0x4ba195,0x1c2436,79+i%2,.44);
   leaf(at(x-1,y-1,d+2),at(X,Y,d+4),1.5*s,-2*f*s,iris,0x22152f,79+i%2);
  }
  // Keep the middle open so its inflated poison sac remains visible.
  const r=(5+9*z.sw)*(1+.05*sin(T*9+e.hx));
  const cx=lp(21,24,cl(nk)),y=lp(6,-1,z.sw*.6);
  for(let i=-1;i<2;i+=2){
   leaf(at(cx,y+r*.8,.32*r),at(cx+i*r*.81,y-r*.83,.73*r),3.2*s,i*f*4.1*s,0x84eec0,0x22564d,81);
   leaf(at(cx+i*r*.34,y+r*.72,.80*r),at(cx+i*r*.64,y-r*.48,.88*r),1.2*s,i*f*2*s,iris,0x81572f,81);
  }
  // The rat tail is already simulated. A barbed thorn whips about its last joint.
  const n=e.tl[8],m=e.tl[6],dx=n[0]-m[0],dy=n[1]-m[1],q=s/(Math.hypot(dx,dy)||s);
  if(q<2){
   const tip=rgPoint(n[0]+(dx*3+dy*10)*q,n[1]+(dy*3-dx*10)*q,n[2]+2*s);
   leaf(m,tip,2.9*s,5*s,0xe9cfec,0x522357,82);
   gem(n,3*s,4*s,iris,0xb16fa2,82,.57);
  }
  return;
 }
 if(e.k==='yanhuo'){
  // 炎火山 · 负窑。背负烧松烟墨的窑，吸气时窑片张开，露出整条炭缝。
  const F=e.F,bl=F.belly||0,breath=e.act?.n==='HUO'?tell:tell*.46;
  const heat=cl(bl+breath*.57+(e.act?.go&&e.act.n==='HUO'?.66:0));
  const gap=breath*11+heat*5+knock*6,drop=broken*10+death*18;
  const ash=v===0?0xc6ad8d:v===1?0xaaa396:0xe0bc81;
  const coal=heat>.6?0xffed94:0xffad43,slag=heat>.32?0xcc5523:0x6f382c;
  const rel=(j,b,x,y,z)=>rgPoint(
   j[0]+s*(b.R[0]*x+b.U[0]*y+b.F[0]*z),
   j[1]+s*(b.R[1]*x+b.U[1]*y+b.F[1]*z),
   j[2]+s*(b.R[2]*x+b.U[2]*y+b.F[2]*z));
  const hd=(x,y,z)=>rel(F.J.head,F.N,x,y,z),bd=(x,y,z)=>rel(F.J.chest,F.C,x,y,z);
  // A pair of burnt timber antlers with one snapped tine.
  for(let k=-1;k<=1;k+=2){
   const up=(k===1&&v===2?17:23)+3*breath-drop*.54,back=-8-gap*.33;
   const root=hd(k*6,5,4),knee=hd(k*12,12+breath*3,back*.4),end=hd(k*13,up,back-3);
   band(root,knee,4.3*s,3.8*s,0x91694c,0x22181c,83,.5);
   band(knee,end,3.8*s,1.7*s,ash,0x31212b,83,.44);
   leaf(hd(13*k,up-3,back-1),hd(k*11,up+3,back+4),2.2*s,-f*1.2*s,0xffecbe,0x6d5039,83);
   leaf(hd(k*12,11,back*.4),hd(k*18,up-2,back-9),3.1*s,-f*2*s,ash,0x2f1f20,83);
   leaf(hd(k*7,6,4),hd(k*12,up-3,back),1.25*s,-1.4*f*s,coal,slag,83);
  }
  leaf(hd(1,5,11),hd(11,8+knock*4,6),2*s,-f*2*s,0xffddb1,0x8e5630,84);
  leaf(hd(6,-4,10),hd(13,-12+breath*6,-6),4*s,3*f*s,ash,0x45302d,84);
  // A cracked kiln seen from the side, with vents held apart by hot air.
  for(let i=0;i<4;i++){
   const y=8-i*7,x=-14-(2-i*.46)*gap*.23,flap=gap*(1-i*.39);
   const h=bd(8,y-1,-3),edge=bd(13+i*.8,y+flap-drop,x-8-i*1.45);
   const rim=bd(12+i,y+flap+4.5-drop,x-10-i*1.45);
   const tip=bd(11+i*1.3,y+8+flap-drop+sway,x-15-3*(i===v)-knock*5);
   band(h,edge,6.8*s,5.9*s,coal,slag,85,.64);
   band(bd(10,y+2,-4),rim,5.2*s,4*s,0x655453,0x201922,86+i%2,.26);
   leaf(bd(12,y+3,-6),tip,4*s,2.5*s*f,ash,0x352526,86+i%2,.34);
   leaf(bd(14,y+3,-8),bd(16+i,y+flap+3-drop,x-9-i),1.6*s,1.8*s*f,0xffda94,0x694933,86+i%2,.54);
   gem(edge,2.2*s,3*s,coal,slag,85);
   if(!i)for(let q=0;q<3;q++){
    const b=bd(12+q*1.5,10+flap-drop,x-5-q*3);
    const X=bd(13+q*1.5,17+q*3+flap+heat*8-drop+sway,x-14-q*5+sin(T*6+q)*2);
    leaf(b,X,(2.9-q*.5)*s,f*2*s,q===1?coal:0xcb7c43,q===1?slag:0x32202a,85);
   }
  }
  // Carbon scales on the nearer arm split and flare with the blow.
  const el=F.J.elR,hand=F.J.haR;
  const cuff=(u,x,y,d)=>rgPoint(lp(el[0],hand[0],u)+s*f*x,lp(el[1],hand[1],u)-s*y,lp(el[2],hand[2],u)+s*d);
  for(let j=0;j<4;j++){
   const u=.12+j*.205,r=(1-u)*8+4,dx=-r-knock*6-gap*.26,dy=5+7*breath+r*.3-drop*.31;
   leaf(cuff(u,1,-2,6),cuff(u,dx,dy,8),4.3*s,1.5*f*s,j%2?ash:0x8c7262,0x2a1b20,89+j%2);
   leaf(cuff(u,0,-1,8),cuff(u,dx*.78,dy*.77,9),1.5*s,1*f*s,coal,slag,89+j%2);
  }
  // Heat runs down the dry bark hanging from the lower edge.
  for(let i=0;i<4;i++){
   const a=bd(8,-17,1-i*4),x=-12-i*5-knock*8-heat*6,y=-35+i*2+sway-drop*.4;
   leaf(a,bd(9,y,x),4.8*s,-f*3.2*s,i===1?ash:0x735345,0x241b22,91+i%2);
   leaf(bd(10,-18,1-i*4),bd(11,y+3,x+2),1.3*s,-f*3.2*s,coal,slag,91+i%2);
  }
 }
}

 // 词缀各自选身体上的落点。背面的玉璧用共顶点圆环，转动的是玉纹和嵌金。
 function bi(a,x,y,z,r,n,t){
   const start=M.n,aspect=.83+.11*cos(t*.7);
   begin(137,.55);
   for(let i=0;i<n;i++){
     const u=t+TAU*i/n,c=cos(u)*aspect,h=sin(u),j=start+i*2,k=start+((i+1)%n)*2;
     const q=i%(n/2),rim=q===0?gold:q===1?ivory:0x92e3c5;
     point(a(x+c*r,y+h*r,z),rim);
     point(a(x+c*r*.63,y+h*r*.63,z+.8),q===0?brass:0x145152);
     M.q(j,k,k+1,j+1);
   }
   end();
 }
 // Two long, tapering vanes. The flexible part lags behind the shoulder.
 function streamers(e,F,C,fall,fan,wave,lean){
   const s=F.sc,f=F.f,h=cl((e.y-F.J.chest[1])/s,32,84);
   for(let j=0;j<2;j++){
     const n=lean?7:11,drag=14*j+wave*4+fan;
     begin(131+j,.24);
     for(let i=0;i<=n;i++){
       const t=i/n,u=1-t,b=3*t*u,a=b*u,c=b*t,d=t*t*t;
       const x=-7-a*(35+drag*.6)-c*(20+drag)-d*(54+drag);
       const y=3*u*u*u+a*(13+fan*.5)-c*(h-2-14*j)-d*(h-2-6*j);
       const p=C(x,y+sin(t*PI)*wave*3+fall*t*16,-6-j*2),k=M.n;
       const dx=-u*u*(28+drag*.6)+2*u*t*(15-drag*.4)-34*t*t;
       const dy=u*u*(10+fan*.5)-2*u*t*(h+11-14*j+fan*.5)-8*j*t*t;
       const l=Math.hypot(dx,dy)||1,r=s*(.14+sin(PI*t)*5.3+u*1.9);
       ridge(p[0],p[1],p[2],dy*f/l,dx/l,r,j?pale:0xa9ffde,j?0x7c482b:0x164050);
       if(i){M.q(k-3,k-2,k+1,k);M.q(k-2,k-1,k+2,k+1)}
     }
     end();
   }
 }
 function mantle(e,F,q){
   const C=attach(F,'chest',F.C),H=attach(F,'head',F.N),s=F.sc,f=F.f,k=e.k;
   const lean=k==='wuyong'||k==='chang'||k==='huapi'||k==='wutou'||k==='zhunu';
   const wave=sin(T*3+q.seed*8),fall=max(q.broken,q.death),fan=q.tell*6+q.hit*8;
   const rise=fan-fall*10,scale=e.af.length>1?.87:1;
   for(const aff of e.af)switch(aff){
    case 'ji':
     streamers(e,F,C,fall,fan+q.wind*10,wave,lean);
     break;
    case 'jian':{
     // A bowed carapace buckled over the rear shoulder. Each scute has a high gold rim.
     const x=-18-fan*.55,w=scale*17,y=rise*.55;
     const a=(u,v,z)=>C(x+u*w,y+v*scale*23,z);
     const top=a(.3,1,7),side=a(-.75,.64,7),heel=a(-1,-.39,7),foot=a(-.45,-1.12,7);
     quad(top,side,heel,foot,0x385554,133);
     quad(top,foot,a(.87,-.66,6),a(.92,.37,6),0x172b32,133);
     band(top,side,2.1*s,2.6*s,pale,brass,133,.65);
     band(side,heel,2.6*s,1.6*s,gold,brass,133,.65);
     band(heel,foot,1.6*s,s,pale,brass,133,.65);
     for(let i=0;i<3;i++){
       const v=.48-i*.58;
       quad(a(-.71,v+.12,9),a(-.18,v+.27,12),a(-.18,v-.26,12),a(-.68,v-.13,9),i===1?0x599082:0x366756,134);
       quad(a(-.18,v+.27,12),a(.48,v+.13,9),a(.45,v-.12,9),a(-.18,v-.26,12),0x294946,134);
       tri(a(-.71,v+.12,10),a(-.18,v+.27,13),a(.48,v+.13,10),pale,134);
       if(!lean)band(a(-.14,v+.23,13),a(-.15,v-.31,13),1.45*s,.65*s,0xc9deab,0x355452,134);
     }
     band(C(-5,5,13),C(6,-5,13),2.5*s,1.6*s,gold,brass,134);
     break;
    }
    case 'fen':
     // A pair of open oil lamps on the pauldrons, the far one behind the jaw.
     for(let j=0;j<2;j++){
       const x=j?-17:15,z=j?17:-10,y=2+rise*.35+j*2;
       const a=(u,v,d=0)=>C(x+u*scale,y+v*scale,z+d);
       quad(a(-10,2),a(10,2),a(4,-5),a(-4,-5),0x85522c,135);
       band(a(-10,2,1),a(10,2,1),1.7*s,1.9*s,pale,brass,135,.7);
       leaf(a(0,2),a(-5+wave*2,21+rise+wave*3),6*s,3.2*s*f,0xffbd33,0xbe501b,135);
       leaf(a(-2,1,2),a(4-wave,13+rise*.5,2),3.8*s,-2*s*f,ivory,0xf8a420,135);
       if(!lean){
         leaf(a(-5,1,1),a(-11,14+wave*3,1),3*s,2*s*f,gold,0xac4316,135);
         gem(a(0,-2,3),3*s,4*s,gold,brass,135);
       }
     }
     break;
    case 'ying':{
     // A second face, staggered behind the first. Keep the outline of the original head free.
     const x=-29-wave*2-q.hit*8-(k==='bow'||k==='chui'?8:0),y=-3+wave*2+rise;
     const a=(u,v,z=0)=>H(x+u*scale,y+v*scale,14+z);
     leaf(a(-5,3,-2),a(-15,-25,-3),8*s,6*f*s,0x77658f,ink,136);
     quad(a(12,9),a(-9,11),a(-12,-3),a(4,-14),0x38294b,136);
     tri(a(12,9,1),a(4,-14,1),a(1,2,2),0xb094b0,136);
     for(let j=-1;j<=1;j+=2){
       leaf(a(6*j,5),a(14*j,19+wave),3.3*s,-f*j*2*s,pale,0x59405d,136);
       tri(a(10*j,5,3),a(j,2,3),a(6*j,-1,3),ivory,136);
       tri(a(6*j,-4,2),a(3*j,-5,2),a(5*j,-10,2),gold,136);
     }
     gem(a(0,7,3),2.4*s,4*s,pale,brass,136);
     if(!lean)leaf(a(-6,2,-2),a(-25,-14,-1),5*s,3*f*s,0x9d85b2,ink,136);
     break;
    }
    case 'hu':{
     const t=T*1.42+q.seed*TAU,r=(26+fan*.6-fall*5)*scale;
     const x=(k==='wu'||k==='chui'?-34:-28)-fan*.38,y=wave*3-3-fall*8;
     bi(C,x,y,-12,r,lean?20:28,t);
     if(!lean)for(let i=0;i<3;i++){
       const u=t+i*TAU/3;
       gem(C(x+cos(u)*r*(.83+.11*cos(.7*t)),y+sin(u)*r,-10),3*s,4.8*s,ivory,brass,137);
     }
     break;
    }
    case 'lie':{
     // The lower piece rotates down, exposing a broken light edge on both halves.
     const gap=fan*.58+fall*7,back=e.af.includes('jian')?10:0;
     const a=(x,y,z)=>C(x*scale+back-3,y*scale-2,19+z);
     for(let j=-1;j<=1;j+=2){
       const b=(x,y,z=0)=>a(x,j*(y+gap),z);
       quad(b(6,0),b(-6,3),b(-29,15),b(-12,16),j>0?0x52455d:0x776452,138);
       tri(b(-29,15),b(-6,3),b(-18,2),ink,138);
       tri(b(-18,2,1),b(-6,3,1),b(-9,.6,1),ivory,138);
       band(b(-29,15,1),b(-18,2,1),1.3*s,2*s,pale,brass,138,.65);
       band(b(-12,16,1),b(6,0,1),1.6*s,2.6*s,gold,brass,138,.6);
       if(!lean)gem(b(-10,9,2),3*s,3.6*s,ivory,brass,138);
     }
     break;
    }
   }
 }
 // 兽形直接沿颈、肩与尾根落笔。三条词缀合计至多 50 个顶点。
 function insignia(e,F){
   const q=mood(e);
   if(F)return mantle(e,F,q);
   const {tell,hit,death,broken,seed}=q,k=e.k,f=e.f,s=e.sc;
   const big=k==='ox',ground=k==='wolf'||k==='haozhi',short=k==='ghost'||k==='shegu';
   const zoom=big?2.48:ground?1.68:short?.8:k==='sheying'?1.55:k==='huoshu'?1.18:1;
   let C;
   if(ground)C=(x,y,z)=>wolfAt(e,zoom*x,(k==='wolf'?46:35)+zoom*y,zoom*z,xyz());
   else if(k==='shegu'){
     const p=e.pt[0];if(p[1]>e.y+7)return;
     C=plane(xyz(p[0],p[1]-6*s,0),f,s*zoom);
   }else if(k==='huoshu')C=(x,y,z)=>rtAt(e,x*zoom,y*zoom+20,z*zoom);
   else if(k==='sheying')C=(x,y,z)=>zyAt(e,x*zoom,y*zoom+24,z*zoom*(cos(e.yw??0)<0?-1:1),xyz());
   else{
     let t=0;
     if(k==='qinyuan'){const u=xuQ(e);t=Math.atan2(u.sp,u.cp)}
     else if(k==='xiegou')t=e.pi-(e.rl||0);
     else if(k==='crow'||k==='wenyao'){
       const a=e.act,look=k==='crow'?-.35-tell*.23:Math.atan2(sin(a?.an||0),abs(cos(a?.an||0)))*.8;
       t=(a?.go?Math.atan2(e.vy,abs(e.vx)):a?look:cl(e.vy*.0014,-.6,.6))+(e.rl||0)+(k==='crow'&&e.dead?(e.rot||0)*DG:0);
     }
     C=plane(xyz(e.x,e.y-(big?64*s:0),0),f,s*zoom,f*sin(t),-cos(t));
   }
   const wing=k==='crow'||k==='wenyao',back=short?19:ground?19:big?16:wing?33:18,w=zoom*s;
   // Keep a collar on the near side of the flapping wing root.
   const P=wing?(x,y,z)=>C(x-6,y-3,z+22):C;
   const up=4*tell+4*hit-8*max(death,broken),osc=sin(T*4+seed*6);
   for(const aff of e.af)switch(aff){
    case 'ji':
     for(let i=0;i<2;i++)leaf(C(-back*.65,-i*3,11),C(-back-25-i*10,-17+osc*3+i*20+up,12),
       3.8*w,(i?4:-5)*f*w,i?pale:0x83edce,i?brass:0x1f4650,131+i);
     break;
    case 'jian':
     quad(P(-11,4,16),P(-6,16+up,15),P(6,12+up,15),P(8,3,16),0x456965,133);
     tri(P(-11,4,16),P(8,3,16),P(-1,-6,17),0x274348,133);
     band(P(-6,16+up,17),P(6,12+up,17),1.7*w,1.1*w,pale,brass,133);
     quad(P(-8,4,18),P(-1,9+up*.5,18),P(7,6,18),P(-1,7+up*.5,18),pale,133);
     break;
    case 'fen':
     for(let j=-1;j<=1;j+=2){
       const x=j*8;
       leaf(P(x,6,12),P(x-3,22+up+j*osc*3,12),4.7*w,2.5*w*f,pale,0xd5651b,135);
     }
     tri(P(-13,9,14),P(13,9,14),P(0,4,14),gold,135);
     break;
    case 'ying':{
     const x=-back-osc*2-(short?7:0),y=up+(wing?17:short?3:9);
     quad(C(x+8,y+4,15),C(x-8,y+10,15),C(x-6,y-1,15),C(x+3,y-8,15),0x433555,136);
     tri(C(x+6,y+3,16),C(x-5,y+5,16),C(x+1,y,16),ivory,136);
     leaf(C(x-4,y+4,16),C(x-12,y+15,16),2.5*w,f*2*w,pale,brass,136);
     break;
    }
    case 'hu':
     bi(C,-back-6,(wing?24:short?14:16)+up+osc,-8,13,8,T*1.7+seed*5);
     break;
    case 'lie':
     for(let j=-1;j<=1;j+=2){
       const tip=11+up*.5;
       quad(P(8,1,19),P(1,j*7,19),P(-13,j*tip,19),P(-6,j*2,19),j<0?0x564966:brass,138);
       tri(P(-13,j*tip,20),P(-6,j*2,20),P(4,j*2,20),pale,138);
     }
     break;
   }
 }

 function other(e,F){
   const k=e.k;
   if(k==='chang'||k==='wuyong'||k==='huapi'||k==='ghost'||k==='shegu')return spirit(e,F);
   if(k==='yecha'||k==='yumin'||k==='qinyuan'||k==='sheying'||k==='huoshu')return late(e,F);
   if(!F)return;
   const {v,tell,hit,broken,death,wind,seed}=mood(e);
   const J=F.J,s=F.sc,f=F.f,H=attach(F,'head',F.N),C=attach(F,'chest',F.C),B=attach(F,'hip',F.H);
   const wave=sin(F.t*3+seed*11),fan=tell*9+hit*9,drop=broken*11+death*18;
   const trail=wind*6+hit*8+death*(1-death)*49,bright=v===1?ivory:v===0?gold:pale;
   switch(k){
    case 'tong':
    case 'qi':{
     // A knotted charm at the existing bronze belt. Leave mask, mane and flag intact.
     const ox=k==='tong',cu=ox?0x427975:0x457563;
     const x=-7-trail*.4-fan*.32,y=-10-v*1.5+wave-drop*.32;
     piping(B(-4,1,13),B(x,y,14),.85*s,bright,102);
     gem(B(x,y,14),3.4*s,4.4*s,gold,brass,102);
     gem(B(x,y,16),1.9*s,2.6*s,cu,ink,102);
     for(let i=0;i<2+v;i++){
       const a=C(-7-2.3*i,-3-i*3.2,14);
       gem(a,(i===v?1.7:1.2)*s,2.1*s,i===0?ivory:gold,brass,103);
     }
     break;
    }
    case 'shield':{
     // 常羊山，背着一道青石关。城堞从兜鍪绕到背甲，城门上留一线天。
     const teal=0x57817c,blue=0x223741,stone=0xc2d4bc;
     const x=-23-2*seed-trail*.42,y=9+fan-drop;
     for(let i=0;i<3;i++){
       const u=x+6*i,a=y-3*i+5*(i%2);
       const p=C(u,a,0),q=C(u+5,a+1,0),r=C(u+7,a-25,1),t=C(u+1,a-28,1);
       quad(p,q,r,t,i%2?blue:teal,102);
       band(p,q,1.6*s,s,stone,brass,102);
       band(C(u+2,a-4,2),C(u+3,a-16,2),1.3*s,.75*s,stone,blue,102);
     }
     // 一整道青石阙，券洞从下端镂进去。厚边只在背光侧露出。
     const tilt=.30+.15*tell+.035*trail+.02*wave;
     const gate=(x,y,z)=>B(-8+x*cos(tilt)+y*sin(tilt),1+y*cos(tilt)-x*sin(tilt),12+z);
     quad(gate(-10,2,0),gate(10,2,0),gate(10,-15,0),gate(-10,-15,0),teal,103);
     quad(gate(-10,2,0),gate(-13,-1,-1),gate(-13,-25,-1),gate(-10,-27,0),blue,103);
     for(let j=-1;j<=1;j+=2){
       quad(gate(10*j,-15,0),gate(4*j,-15,0),gate(4*j,-27,0),gate(10*j,-27,0),teal,103);
       band(gate(4*j,-17,1),gate(4*j,-27,1),1.1*s,1.6*s,stone,blue,103);
       band(gate(10*j,-26,1),gate(4*j,-26,1),1.6*s,1.1*s,stone,blue,103);
     }
     arc(gate,0,-17,1,4.5,1.52*s,0,PI,7,stone,blue,103);
     band(gate(-10,1,1),gate(10,1,1),1.6*s,1.4*s,stone,blue,103);
     for(let j=-1;j<=1;j++)
       band(gate(5*j,-3,1),gate(5*j,-8,1),1.55*s,1.4*s,ink,blue,103);
     // An alternating pair of merlons creates a stepped nasal crest.
     for(let j=0;j<3;j++){
       const u=-3-6*j,h=15+(j===v?5:0)-j*2+fan*.48-drop*.4;
       band(H(u,6-j*3,5),H(u-4,h,6),3.6*s,2.7*s,stone,blue,107);
       band(H(u-4,h,8),H(u+1,h-1,8),1.55*s,.8*s,gold,brass,107);
     }
     for(let i=0;i<3;i++){
       const p=C(x+3+6*i,y-5-3*i+5*(i%2),5);
       gem(p,2.1*s,3.6*s,stone,blue,106);
     }
     const p=C(-6,6,14);
     gem(p,11*s,10*s,teal,blue,108);
     gem(C(-6,6,18),6*s,7*s,bright,brass,108);
     gem(C(-6,5,21),3.1*s,4*s,ink,teal,108);
     piping(C(-17,4,17),C(-7,-5,17),1.2*s,stone,108);
     break;
    }
    case 'chui':{
     // 钟山，背负一只开口向下的残甬钟。落锤前钟口仰起，悬舌反摆。
     const bronze=0xa16c39,patina=0x38635e,shade=0x382234;
     const x=-16-trail*.58,y=10+fan*.75-drop*.7;
     const A=(u,v,z)=>C(x+u+v*(.31+tell*.24),y+v-u*tell*.45,z);
     arc(A,0,2,0,5,2*s,-.25,PI+.4,6,pale,brass,102);
     for(let j=0;j<4;j++){
       const a=-8+j*4,u=-15+j*7;
       quad(A(a,1,1),A(a+4,1,1),A(u+8,-26,2),A(u,-27,2),j%2?patina:shade,102);
       band(A(a,0,3),A(u,-27,4),.9*s,2*s,j%2?gold:bronze,brass,102,.75);
       for(let i=0;i<3;i++)gem(A(a-1.1-i*.7,-6-i*6,6),2.1*s,2*s,i===v?ivory:gold,brass,102);
     }
     band(A(-10,0,5),A(9,0,5),2.4*s,2*s,bright,brass,102,.69);
     band(A(-17,-26,6),A(13,-26,6),2.4*s,2*s,pale,brass,102,.69);
     const h=A(-4+wave*4+fan,-36+broken*6,1);
     band(A(-2,-22,0),h,1.1*s,1.7*s,bronze,ink,103);
     gem(h,4*s,6*s,gold,brass,103);
     for(let j=0;j<3;j++){
       const q=C(-21+2*j-trail*.5,9-6*j+fan*.44,16+j);
       band(C(4,4-j*4,16+j),q,4.6*s,3.3*s,j===1?gold:patina,shade,104+j,.62);
       gem(q,3*s,4*s,bright,brass,104+j);
     }
     // 旧铜钟带与实心悬舌，抡锤时逆着背钟摆。
     band(B(6,2,12),B(-13,-1,13),3.3*s,4.4*s,patina,shade,108,.55);
     band(B(6,5,13),B(-13,3,14),1.2*s,1.6*s,pale,bronze,108,.7);
     const swing=wave*.22-.36-tell*.57-trail*.03+broken*.3;
     const tongue=(x,y,z)=>B(-8+x*cos(swing)-y*sin(swing),y*cos(swing)+x*sin(swing),14+z);
     band(tongue(0,0,0),tongue(0,-19,0),1.2*s,1.6*s,gold,brass,108,.64);
     band(tongue(0,-15,1),tongue(0,-23,1),2.6*s,5*s,pale,bronze,108,.76);
     band(tongue(0,-23,1),tongue(0,-27,1),5*s,2.7*s,bronze,shade,108,.52);
     band(tongue(-4,-22,3),tongue(4,-22,3),1.4*s,1.3*s,patina,shade,108);
     arc(B,-8,0,17,3.8,1.45*s,0,TAU,9,gold,brass,108);
     for(let j=0;j<2;j++){
       const r=j?1:-1;
       band(H(0,9,5),H(r*10,13,5),2.2*s,3*s,pale,brass,109,.71);
       leaf(H(r*9,11,6),H(r*(15+v*2),20+fan*.6-drop*.4,6),3.3*s,-r*f*2*s,gold,shade,109);
     }
     break;
    }
    case 'wutou':{
     // 常羊山，断颈后面长出三对残肋，露着胸腹的眼。假死时伏低。
     const bone=0xddd0aa,moss=0x4b6654,low=e.lie>0?10:0;
     for(let i=0;i<4;i++){
       const x=-25-i*2+v-trail*.45,y=21-i*10+fan-drop-low;
       const a=C(-5,2-i*5,1),b=C(x,y,3);
       leaf(a,b,(5-i*.35)*s,-5*s*f,bone,0x685149,102+i);
       leaf(C(-6,2-i*5,4),C(x+2,y-2,5),1.4*s,-5*s*f,ivory,brass,102+i);
       band(C(-11-i,4-i*6,7),C(-14-i,2-i*6,7),2*s,2.5*s,moss,ink,106);
     }
     for(let i=0;i<3;i++){
       const a=B(3-i*5,4,12),b=B(-6-i*7-trail*.65,-24+i*3+wave+fan*.5,13);
       leaf(a,b,6*s,3*f*s,i%2?bone:moss,soot,108+i);
       leaf(between(a,b,.2,2*s),between(a,b,.94,2*s),1.2*s,2.2*f*s,pale,brass,108+i);
     }
     band(B(-10,4,14),B(7,2,14),1.6*s,2*s,bone,brass,111);
     gem(B(-6,3,16),3.6*s,5*s,bright,brass,111);
     break;
    }
    case 'zhunu':{
     // 钟山，蜡油沿莲座流成玉帘。熄烛只留青灰冷蜡，灯芯仍归原模型。
     const lit=e.wick,c=lit?0xffe79a:0x83979d,green=lit?0x488667:0x3c4a54;
     for(let i=0;i<5;i++){
       const x=-12-i*5-trail*.5,y=19-i*7+fan-drop*.6,z=7-i;
       leaf(C(-6,3-i,0),C(x,y,z),5.6*s,3*s*f,green,ink,102+i);
       leaf(C(-6,3-i,z+1),C(x,y,z+1),1.5*s,3*s*f,c,green,102+i);
       const b=C(x-2-wave*1.5,y-14-6*(i%2)-v-drop*.7,z);
       band(C(x,y,z),b,1.2*s,.55*s,c,brass,108);
       gem(b,2*s,3.7*s,c,green,108);
     }
     for(let i=0;i<3;i++){
       const x=-4-4*i;
       leaf(H(x,3,5),H(x-7,11+fan*.44-i*4,7),3*s,2*f*s,c,green,110);
     }
     // 腰沿凝了一圈蜡壳，蜡泪在末端鼓成珠，熄火转灰。
     const wax=lit?0xfef1bf:0xa9bac1,base=lit?0xbb8043:0x51636b;
     band(B(6,1,12),B(-14,1,12),2*s,3.5*s,c,base,112,.46);
     for(let i=0;i<4;i++){
       const x=4-i*5.5,dx=x-i*2.4-trail*.54;
       const y=-11-i*3-(i===2?10:0)+fan*.34+(lit?wave*1.5:0);
       const a=B(x,2,13),b=B(dx,y,14);
       band(a,between(a,b,.38),3.3*s,1.25*s,wax,base,112,.43);
       band(between(a,b,.38),b,1.25*s,.93*s,wax,base,112,.52);
       band(b,B(dx,y-4,14),s,2.6*s,wax,base,112,.67);
       band(B(dx,y-4,14),B(dx,y-6,14),2.6*s,.88*s,c,base,112,.58);
     }
     break;
    }
    case 'hefu':{
     // 从极渊，一对逆游的冰鲤簪。盖头前方整面留给凝视，鱼尾随揭帕翻开。
     const ice=0xa1e2e9,deep=0x20445f,pearl=0xf6fff3;
     const lift=max(F.vl||0,(e.act?.n==='KAN'?1:.48)*tell);
     for(let i=0;i<2;i++){
       const x=-23-i*5-trail*.65,y=6-i*9+lift*13+fan*.44-drop;
       const a=H(-5,9-i*5,3),b=H(x,y,4);
       leaf(a,b,5*s,-4*f*s,ice,deep,102+i);
       leaf(H(-5,10-i*5,7),H(x,y+1,7),1.6*s,-4*f*s,pearl,ice,102+i);
       for(let j=0;j<2;j++){
         const u=j?1:-1;
         leaf(b,H(x-10,y+u*(6+lift*6),5),3.4*s,u*2*f*s,j?pearl:ice,deep,102+i);
       }
       const p=H(x+3+wave,y-18-i*8,5);
       piping(H(x+3,y,5),p,.88*s,bright,104);
       gem(p,2.5*s,(4+v)*s,pearl,deep,104);
     }
     gem(H(-7,9,10),4.6*s,6*s,pale,brass,105);
     gem(H(-7,9,13),2.7*s,3.8*s,ice,deep,105);
     for(let j=0;j<3;j++){
       const x=-12-j*10-trail*.72,y=-42+j*7+lift*16+wave*2;
       const a=B(-2-j*3,4,6-j*3),b=B(x,y,6-j*3);
       leaf(a,b,7*s,6*s*f,j%2?ice:deep,ink,106+j);
       leaf(between(a,b,.25,3*s),between(a,b,.96,3*s),2.7*s,4*s*f,j%2?pearl:ice,deep,106+j);
       for(let i=0;i<3;i++){
         const d=.24+i*.18;
         gem(between(a,b,d,5*s),2*s,3*s,i===v?bright:pearl,brass,106+j);
       }
     }
     break;
    }
   }
 }

 // 瘴林、炎山、冰渊和悬圃。头颈、翻壳、蜷身都沿用原模型的局部坐标。
 function late(e,F){
   const {seed,v,tell,hit,broken,death,wind}=mood(e),s=F?F.sc:e.sc,f=F?F.f:e.f;
   const fall=cl(broken+death),wave=sin(T*3.6+seed*14),toss=death*(1-death)*4;
   if(e.k==='sheying'){
     // 射影的蜮背负一面日晷。晷针沿甲缝转向，曳出的黑影与针成对。
     const z=e.z,cy=cos(e.yw??0),sy=sin(e.yw??0),side=cy<0?-1:1;
     const at=(x,y,d)=>zyAt(e,x,y,d*side,xyz()),fold=cl(cos(e.rl||0)*.7+.5);
     const op=max(z.dw,tell),jade=v===0?0x62c9ad:v===1?0xa2bb5f:0x83bdda,deep=0x163538;
     const rise=(op*16+hit*8+3*wave)*(1-fall),burst=hit*7+toss*12;
     // 双层菌褶从壳缘向后揭开，壳翻过来就合拢。
     for(let i=0;i<5;i++){
       const x=-27+10*i,[yc,rz,ry]=zyb(x),k=sin(i*.69+.28);
       const h=fold*(1-.66*fall)*(9+4*k+rise+((v+i)%3)*2);
       const a=at(x+4,yc+ry*.35,rz*.76),b=at(x-11-3*k-burst,yc+ry*.72+h,rz*.55);
       leaf(a,b,(5+k)*s,side*s*3,jade,deep,118+(i&1));
       piping(between(a,b,.22,2*s),between(a,b,.93,1*s),1.1*s,pale,118+(i&1));
       const c=at(x-15-burst,yc+ry*.54+.52*h,rz*.85);
       leaf(a,c,3.6*s,side*s,pale,brass,117,.6);
     }
     // 釉面甲片嵌入两侧，晷盘遮挡近侧中央一道甲缝。
     for(let j=-1;j<=1;j+=2){
       const x=-4+j*16;
       for(let i=0;i<3;i++){
         const y=17+i*8,u=x+j*(14-i*2+burst),a=at(x-j*7,y,21),b=at(u,y+6-3*i,15-i);
         leaf(a,b,(6-i*.5)*s,j*side*2*s,jade,deep,118+i);
         leaf(between(a,b,.1,s*2),between(a,b,.86,s*2),3*s,j*side*1.5*s,ink,deep,118+i);
         gem(between(a,b,.55,4*s),2.8*s,1.8*s,pale,brass,118+i);
       }
     }
     const ax=-4-4*hit,ay=25-5*fall,turn=.5+seed*.65+op*.65+hit*.45-fall*.72;
     const disk=(r,t,d)=>at(ax+r*cos(t),ay+r*sin(t),d);
     const n=10+v*2;
     for(let i=0;i<n;i++){
       const a=TAU*i/n,b=a+TAU/n;
       tri(disk(0,0,24),disk(13,a,24),disk(13,b,24),i%2?deep:ink,121);
       band(disk(13,a,24.6),disk(13,b,24.6),1.3*s,1.1*s,pale,brass,121,.75);
       tri(disk(11.5,a-.105,25),disk(11.5,a+.105,25),disk(i%2?9.5:6.8,a,25),i%2?gold:jade,121);
     }
     arc(at,ax,ay,25,7,.75*s,.26+turn,5.9+turn,12,jade,deep,121);
     leaf(disk(0,0,26),disk(12,turn+PI,26),2.8*s,0,0x120c1b,ink,121);
     leaf(disk(0,0,26),disk(14+op*6,turn,26),3*s,0,ivory,gold,122,.9);
     gem(at(ax,ay,27),4*s,4*s,pale,brass,122);
     gem(at(ax,ay,29),2.2*s,2.2*s,op>.58?ivory:jade,deep,122);
     // 触角沿原颈转动，给张开的口弓让出正前方。
     const na=z.na+z.pit*.4-(e.rl||0),ca=cos(na),sa=sin(na);
     const o=at(26+15*z.nk*cos(z.na),16+15*z.nk*sin(z.na)+8*z.op,0);
     const hp=(x,y,d)=>{const X=x*ca-y*sa,Y=x*sa+y*ca,Z=d*side;
       return xyz(o[0]+(X*cy-Z*sy)*s,o[1]-Y*s,o[2]+(X*sy+Z*cy)*s)};
     for(let i=0;i<3;i++){
       const a=hp(1,2-i*2,9),b=hp(-13-i*2-burst,16-10*i+(op*13+wave*2)*(1-i)-fall*9,9-i);
       leaf(a,b,(4-i*.55)*s,side*1.6*s,jade,deep,123+i);
       leaf(between(a,b,.18,1.5*s),between(a,b,.92,s),1.3*s,side*s,pale,brass,123+i);
     }
     arc(hp,0,1,10,4,1.15*s,-2.5,2.5,8,gold,brass,123);
     gem(hp(0,1,11),2.8*s,3*s,ivory,deep,123);
     return;
   }
   if(e.k==='huoshu'){
     // 火浣布：焦壳下露出三缕亮丝。卷起时随身体绕成纺轮，脱壳后显白。
     const hot=e.ck>.5,light=hot?(v===1?0xffda72:ivory):0xfffaf3;
     const edge=hot?0xe57825:0x7897ab,base=hot?0x301e29:0x49587a;
     if(e.ba>.5){
       const p=(r,t,z)=>xyz(e.x+r*cos(t)*s,e.y+(r*sin(t)-20)*s,z*s);
       for(let i=0;i<4;i++){
         const g=e.ro*f+i*PI*.5+seed,u=p(3,g,21),w=p(18+hit*3,g+f*.69,13);
         leaf(u,w,4.4*s,-4*f*s,edge,base,118);
         leaf(between(u,w,0,2*s),between(u,w,1,2*s),1.8*s,-4*f*s,light,edge,118);
         gem(p(12,g+f*.22,21),2*s,2*s,light,gold,118);
       }
       gem(p(0,0,22),5*s,5*s,light,edge,119);
       return;
     }
     const at=(x,y,d)=>rtAt(e,x,y,d),fan=12*tell+9*hit+11*toss;
     for(let i=0;i<4;i++){
       const x=9-i*8,y=30-i*.45,k=1-.11*i;
       const a=at(x,y-7,11),b=at(x-13-wind*6-6*hit,y+(13+fan+wave*2)*k-12*fall+(v===i?7:0),7);
       leaf(a,b,4.8*s,2*f*s,edge,base,118+(i&1));
       leaf(between(a,b,.12,s*2),between(a,b,.98,s),2*s,1.8*f*s,light,edge,118+(i&1));
     }
     // 往复交织的梭纹，亮丝在黑地上压两次。
     for(let i=0;i<3;i++){
       const x=-18+11*i;
       const a=at(x-5,21,14),b=at(x+9,23,15);
       for(let j=-1;j<=1;j+=2){
         const p=at(x+1,22+j*(7+tell*2),15);
         band(a,p,2*s,3.5*s,edge,base,121);
         band(p,b,3.5*s,1.3*s,light,edge,121);
       }
       gem(at(x+1,22,16),2.2*s,3.1*s,light,edge,121);
     }
     const o=at(19,25,0),ha=-.24-(e.pch||0)*.6+sin(T*2.6+e.hx)*.07-(e.act&&!e.act.go?.25:0)+(e.flp||0)*PI+(e.rot||0)*DG;
     const ca=cos(ha),sa=sin(ha),hp=(x,y,d)=>xyz(o[0]+f*(x*ca-y*sa)*s,o[1]-(x*sa+y*ca)*s,d*s);
     for(let i=0;i<=v+1;i++){
       const a=hp(4-i*2,5,10),b=hp(1-5*i-7*hit,17+fan-3*i+wave-10*fall,10);
       leaf(a,b,2.7*s,-2*f*s,light,edge,122+i);
     }
     arc(hp,-4,12,11,5,1.35*s,1.2,5.9,7,light,base,122);
     gem(hp(-4,9,12),2.5*s,4*s,light,edge,122);
     leaf(hp(14,-1,7),hp(-1,-4,12),2.3*s,1.1*f*s,light,edge,123);
     return;
   }
   if(e.k==='qinyuan'){
     // 鸳冠上挑，蜂腹蜷起时苔金的六角巢眼逐个翻出紫色毒蜜。
     const {cp,sp}=xuQ(e),cy=cos(.34),sy=sin(.34);
     const at=(x,y,z=0)=>{const X=x*cp+y*sp,Y=y*cp-x*sp;
       return xyz(e.x+f*(X*cy-z*sy*.6)*s,e.y-Y*s,(z*cy+X*sy)*s)};
     const venom=v===0?0xa57ee8:v===1?0x81d9d3:0xee92c8,deep=0x341847;
     const fan=tell*10+hit*7+toss*9,drop=cl(fall+(e.nst?1:0));
     for(let i=0;i<3;i++){
       const a=at(18-i*2,12,6),b=at(15-i*7-fan*.5,26-i*3+fan+wave*2-13*drop,5);
       leaf(a,b,3.7*s,-2*f*s,i===1?venom:gold,deep,118+i);
       leaf(between(a,b,.23,2*s),between(a,b,.89,2*s),1.5*s,-1.2*f*s,pale,brass,118+i);
     }
     leaf(at(19,6,8),at(5,1,9),4.4*s,1.8*f*s,ivory,gold,121);
     leaf(at(16,7,10),at(8,4,11),1.8*s,1*f*s,venom,deep,121);
     let x=-6,y=-2,g=lp(.10,.55,e.ab);
     for(let i=0;i<8;i++){
       if(i===1||i===3||i===5){
         const r=(i===3?5.5:4.4)+tell,lit=tell>(6-i)*.15&&!e.nst;
         for(let j=0;j<6;j++){
           const p=(k,d,l)=>at(x+l*cos(g+k*PI/3),y+l*sin(g+k*PI/3),d);
           quad(p(j,11,r),p(j+1,11,r),p(j+1,12,r*.63),p(j,12,r*.63),j<3?ivory:gold,122);
           tri(p(j,12,r*.63),p(j+1,12,r*.63),at(x,y,14),j<3&&lit?venom:deep,122);
         }
         gem(at(x,y,14.5),1.3*s,2*s,lit?ivory:venom,deep,122);
       }
       g+=lp(.06,.46,e.ab);x-=cos(g)*5;y-=sin(g)*5;
     }
     if(e.nst)return;
     for(let j=-1;j<=1;j+=2){
       const a=at(x+6*cos(g),y+6*sin(g),3),r=g+.2+j*(.65+.5*tell);
       leaf(a,at(x-6*cos(r),y-6*sin(r),3),2.3*s,j*f*s,venom,deep,123);
     }
     const w=sin(e.fp||0),dx=f*(-.35+.12*w),dy=-.62-.62*w,h=s/Math.hypot(dx,dy,.72),o=at(4,9,4.6);
     const wing=(k,d,z)=>xyz(o[0]+k*dx*h+d*f*s,o[1]+k*dy*h,o[2]+k*.72*h+z*s);
     leaf(wing(0,0,1),wing(34+v*2,0,0),4.6*s,3*f*s,ivory,0x6995ac,124);
     leaf(wing(2,0,2),wing(30,0,2),1.45*s,3*f*s,venom,deep,124);
     return;
   }
   if(e.k!=='yecha'&&e.k!=='yumin')return;
   const H=attach(F,'head',F.N),C=attach(F,'chest',F.C),B=attach(F,'hip',F.H);
   if(e.k==='yecha'){
     // 鱼骨冰刀的主人把一整副鱼骨背在身上。冲刺前尾鳍拱起，撞散后骨刺倒伏。
     const ice=v===1?0xc9ecfc:0x92e7ee,rime=0x306087,sea=0x192947;
     const fan=tell*16+hit*13+toss*17,lag=wind*7+hit*6,slump=fall*14;
     const spine=(t,d)=>C(-4-16*t-t*lag,-12+29*t+t*fan-slump*t,d);
     const a=spine(0,3),b=spine(1,5);
     band(a,b,3*s,2*s,ivory,rime,118,.68);
     for(let i=0;i<5;i++){
       const k=.15+i*.16,p=spine(k,4),x=-21-5*i-lag,y=-19+6*i+fan*.75-slump;
       const tip=C(x-(v===i?5:0),y+wave,3);
       brushFin(p,tip,5.3*s,(3.5+.4*i)*f*s,ice,sea,119+(i&1));
       gem(spine(k,8),3.5*s,2.7*s,pale,brass,118);
     }
     // 双叉尾叶，内侧留出燕尾豁口。
     for(let j=-1;j<=1;j+=2){
       const t=C(-37-lag+9*j,24+fan+10*j-slump,4);
       brushFin(b,t,(6+j)*s,f*j*4.6*s,ice,rime,121);
     }
     for(let i=0;i<3;i++){
       const a=H(-5+i*3,6,12),b=H(-24+i*9-hit*6,10+i*6+fan*.5-slump*.6+v*1.6,11);
       brushFin(a,b,4.7*s,3.5*f*s,ice,rime,122+(i&1));
     }
     gem(H(-5,5,14),5*s,7*s,pale,brass,124);
     gem(H(-5,5,17),3*s,4*s,ice,sea,124);
     // 腰鳍长短相间，从胯侧向后舒开，疾滑时顺势卷起。
     for(let j=0;j<3;j++){
       const root=B(5-j*3.8,4-j,14-j),x=1-j*14-lag,y=-31+6*j+wave*2+fan*(.23+.2*j)-slump*.32;
       brushFin(root,B(x,y,15-j),(6+j*.65)*s,(-4.8-j*.65)*f*s,j===1?0x4eb8cc:ice,sea,125+j%2);
     }
     sleeve(F,ice,rime,pale);
     for(let i=0;i<2;i++){
       const p=i?F.J.anL:F.J.anR,u=i?F.uL:F.uR;
       const foot=plane(p,f,s,u[0],u[1]+M.ob*u[2]);
       brushFin(foot(2,2,5),foot(-15-lag*.5,10+tell*8,5),4.1*s,3.5*f*s,ice,rime,126);
       brushFin(foot(0,1,6),foot(-12,3,6),2.5*s,2*f*s,ivory,rime,126,0);
       gem(foot(-1,2,8),2.4*s,3*s,pale,brass,126);
     }
     return;
   }
   // 悬圃羽民。长颅上簪金钩，腰后垂一套管长各异的排箫，起飞时外翻。
   const open=cl(F.wz?.q||0),call=max(tell,F.gl||0),lag=wind*8+hit*9;
   const fan=(open*12+call*16+wave*2)*(1-fall),sink=fall*14;
   const enamel=v===0?0x5ad5c5:v===1?0x90bbea:0x8dc585,deep=0x173453;
   const hook=H(-16,18,10);
   arc(H,-19,23+call*3,11,7+call*3,1.65*s,-1.3,3.64,10,pale,brass,118);
   piping(H(-4,3,10),hook,2.3*s,gold,118);
   gem(hook,4.5*s,6*s,pale,brass,118);
   gem(H(-16,18,13),2.8*s,3.8*s,enamel,deep,118);
   for(let i=0;i<3;i++){
     const a=H(-21,26+call*4,10),b=H(-25-10*i-lag,44-7*i+fan*.46-sink+wave*3,8);
     leaf(a,b,(4.5-i*.5)*s,3*f*s,i===v?ivory:enamel,deep,119+i);
     piping(between(a,b,.14,2*s),between(a,b,.9,1.5*s),.94*s,pale,119+i);
   }
   const n=4+v;
   for(let i=n-1;i>=0;i--){
     const u=i/(n-1),z=7-i*2;
     const x=-8-12*u,y=5-4*u,dx=-14-28*u-lag-(1-u)*fan*.54-12*toss*u;
     const dy=-34+19*u+fan*(.35+u)-sink*u+wave*u*3-16*death*u;
     const a=B(x,y,z),b=B(dx,dy,z+2),pt=(k,l)=>between(a,b,k,l*s);
     const id=119+(i&1);
     band(a,b,1.8*s,3.9*s,i%2?ivory:enamel,deep,id,.6);
     band(pt(.7,1.5),pt(.81,1.6),3.3*s,3.6*s,pale,brass,id,.65);
     band(pt(.92,1.6),pt(1,1.8),3.8*s,4.1*s,gold,brass,id,.65);
     // 羽民的腰箫，管身绕两圈细丝，留出管口。
     band(pt(.39,2),pt(.44,2),2.9*s,3*s,ivory,deep,id,.28);
     band(pt(.49,2),pt(.53,2),3*s,3.1*s,enamel,deep,id,.28);
     gem(pt(.98,2.2),2.5*s,1.6*s,ink,deep,id);
     // 穗脚换成两根长曳尾翎，失翼坠落时反向扬起。
     if(i===0||i===n-1){
       const tip=B(dx-20-lag-5*wave,dy-18+9*u+fan*.72+27*fall,z+3);
       leaf(b,tip,3.9*s,5*f*s,enamel,deep,id);
       leaf(pt(1,2),tip,.8*s,5*f*s,ivory,enamel,id);
     }
   }
   // 羽根穿玉璧，把胸前的浅色和箫管相接，留出手上的飞羽。
   for(let i=0;i<4;i++){
     const x=-13+6*i;
     leaf(C(x,7,11),C(x-6-lag*.4,-10+abs(i-1)*3+call*6,13),4*s,f*1.5*s,i%2?ivory:enamel,deep,123+(i&1));
   }
   arc(C,-3,5,15,6.4,1.9*s,.05,TAU,10,pale,brass,125);
   gem(C(-3,5,16),3.4*s,4.4*s,enamel,deep,125);
 }

 function spirit(e,F){
   if(e.hid||e.nob)return;
   const {seed,v,tell,hit,broken,death,wind}=mood(e),s=F?F.sc:e.k==='ghost'?e.sc*1.12:e.sc,f=F?F.f:e.f;
   const sway=sin(T*3.8+seed*13),flutter=hit*8+death*(1-death)*42,fall=broken*9+death*22;
   if(e.k==='ghost'){
     // 青丘。三张面具各携三笔尾焰，打回去时九尾翻金，拖向出手的反方向。
     const o=xyz(e.x,e.y+sin(T*4+e.ph*9)*2,0),H=plane(o,f,s);
     const lit=e.lit>0,hue=lit?0xffb33f:v===0?0x51a4f9:v===1?0x3de7ce:0xa2aeff;
     const dark=lit?0x8f341b:0x213262,trail=lit||e.act?.go;
     const a=trail?Math.atan2(e.vy,e.vx):PI*.5-f*(.68+sway*.15-tell*.4);
     const fan=trail?.30:.48+.07*v+tell*.46+hit*.24;
     for(let i=-1;i<=1;i++){
       const u=a+i*fan,l=(i?23+v*1.4:30)+tell*7+flutter+(trail?9:0);
       const dx=-cos(u)*l,dy=-sin(u)*l+fall,tip=(k,z)=>H(f*dx*k,-dy*k,z);
       const bend=f*(sway*2.1+i*3-2.5)*(trail?.6:1)*s;
       leaf(H(0,0,-11),tip(1,-9),5.6*s,bend,hue,dark,120+i,.4);
       leaf(H(0,0,-8),tip(.88,-6),2.5*s,bend,ivory,hue,120+i,.55);
     }
     leaf(H(-5,4,11),H(-15-v,12+tell*5-fall*.4,6),2.5*s,-f*s,ivory,hue,122);
     leaf(H(-5,3,12),H(-16-hit*6,1+sway*2-fall*.35,9),2.5*s,f*s,hue,dark,122);
     gem(H(-3,6,13),2.6*s,4.1*s,pale,brass,123);
     leaf(H(-5,-7,5),H(-8-sway*3-wind*6,-19+hit*4,2),2.5*s,-f*s,pale,brass,123,.7);
     return;
   }
   if(e.k==='shegu'){
     // 相柳泽。蛇背上的藕节跟着原来的蛇迹，入土的节和头面一起裁掉。
     const h=e.pt[0],lotus=v===1?0xffe1ac:v===2?0xe694bd:0xffbbaa,deep=0x183d40;
     for(let i=0;i<5;i++){
       const d=24+i*13,t=1-abs(i-2)*.13;
       const a=back3(e,xyz(0,0,10*s),(d-6)*s),b=back3(e,xyz(0,0,10*s),(d+6)*s);
       if(max(a[1],b[1])>e.y+3||Math.hypot(b[1]-a[1],b[0]-a[0])<1)continue;
       a[1]-=s*2.4;b[1]-=s*2.4;
       const j=between(a,b,.55,s);
       leaf(a,b,6*t*s,0,0x63b697,deep,123,.73);
       tri(between(a,b,.14,s),xyz(j[0]+1.2*s,j[1]-4*t*s,j[2]),between(a,b,.88,s),pale,123,.8);
     }
     if(h[1]>e.y+7)return;
     const o=back3(e,xyz(0,0,0),16*s),lie=e.k3==='lie'||e.k3==='sink';
     const a=lie?-.12+.10*sin(T*3):cl(Math.atan2(h[1]-o[1],abs(h[0]-o[0])+.01),-1.1,1.1)*.8;
     const H=plane(xyz(h[0]+f*2*s,h[1]-7*s,2),f,s,f*sin(a),-cos(a));
     const open=e.k3==='leap'?ss(0,.12,e.t3):0;
     for(let i=0;i<5;i++){
       // The outer sepals open away from the jaw at the start of the leap.
       const t=(i-2)*(.34+.32*open+.03*v)+.61+hit*.38,l=25+(i%2)*3+v+flutter;
       const x=-l*sin(t),y=l*cos(t)+1-fall;
       leaf(H(-4,1,-8),H(x,y,-6),7*s,f*s*(i-2),0x58b292,deep,124+i%2);
       band(H(-5,3,-5),H(x*.91,y*.91,-4),2.2*s,.72*s,i%2?lotus:pale,deep,124+i%2);
     }
     for(let i=-1;i<=1;i++)leaf(H(-6,10,10),H(-10+i*6,20-abs(i)*4+open*5-fall*.25,9),3.2*s,f*s*i,lotus,0x842949,126,.55);
     gem(H(-6,11,12),2.4*s,3*s,pale,brass,126);
     return;
   }
   if(!F)return;
   const J=F.J,H=attach(F,'head',F.N),C=attach(F,'chest',F.C),B=attach(F,'hip',F.H);
   if(e.k==='chang'){
     // 天山。伥鬼披着虎口里撕下来的纸幡。它举灯时，青铜灯罩上的兽牙跟着张开。
     const ice=v===0?0x94faff:v===1?0xc5edcf:0xa9cef8,deep=0x153447,blue=0x488798;
     const roar=e.act?.n==='HU'?tell:tell*.52,reach=roar*15+flutter;
     if(F.lamp&&!F.hideW){
       const a=F.pd?.[0]||0,z=J.haR[2]+F.wd[2]*66*s;
       const D=plane(xyz(F.lamp[0],F.lamp[1]-z*M.ob,z),f,s,-sin(a),-cos(a));
       for(let i=-1;i<=1;i+=2){
         const x=i*(10+roar*6),y=6+roar*5-hit*5;
         band(D(0,9,5),D(x,y,5),2.7*s,3.4*s,gold,deep,120,.6);
         leaf(D(x-2*i,y,6),D(x*.63,-6+roar*5,7),2.8*s,-i*f*s*2.6,ivory,brass,120,.63);
         leaf(D(x*.8,y+1,3),D(x*1.4,15+roar*4+v,4),3*s,f*s*i,ice,blue,120);
         gem(D(x*.63,y+1,8),2.5*s,2.1*s,ice,deep,120);
       }
       band(D(-5,-9,6),D(5,-9,6),1.7*s,1.7*s,pale,brass,121,.66);
     }
     // Folded talisman, broad black tiger stripes and the exposed paper reverse.
     const l=-26-v*3-reach*.74-wind*6+sway*2,y=7+reach-fall;
     const a=C(-6,6,-4),b=C(l,y,-4),c=C(l-5-wind*5,y-37+v*4,-4),d=C(-10,-26,-5);
     quad(a,b,c,d,deep,122);
     const p=(t,w,z=1)=>between(between(a,b,w),between(d,c,w),t,z*s);
     tri(p(0,0),p(0,1),p(1,.83),ice,122);
     tri(p(.06,.13),p(1,.74),p(1,.18),blue,122);
     for(let i=0;i<3;i++)tri(p(.09+i*.20,1,2),p(.23+i*.19,.35,2),p(.18+i*.20,1,2),ink,122);
     leaf(p(0,.84,2),p(-.36,.99,2),4*s,f*s*1.8,ivory,brass,123);
     leaf(p(.76,.6,2),p(1.43,.87,2),5*s,-f*s*2,ice,deep,123);
     piping(a,b,1.8*s,pale,123);
     // A broken mourning circlet. The inscription and ends flutter independently.
     band(H(-10,7,10),H(9,4,11),2.4*s,1.8*s,ivory,blue,124);
     leaf(H(-6,6,12),H(-19-hit*7,17+v*3+roar*4-fall*.6,5),4*s,f*s*1.8,ivory,blue,124);
     leaf(H(-8,6,11),H(-22,7+sway*2+reach*.5-fall,7),3.2*s,f*s,ice,deep,124);
     gem(H(-3,6,12),3*s,3.9*s,gold,brass,124);
     // 幡脚撕成两股，破口露出一截深色纸背。
     for(let i=0;i<2;i++){
       const x=-1-i*8,d=-wind*12-flutter-i*9-roar*7,y=-29+i*10+sway*3+reach*.43;
       const p=(u,t,z)=>B(x+u+d*t+sin(t*5+sway)*3*t,2+y*t,12-i*2+z);
       quad(p(-3,0,0),p(3,0,0),p(4,.54,0),p(-3,.54,0),ice,125+i);
       quad(p(-3,.54,0),p(4,.54,0),p(3,.86,0),p(-4,.8,0),blue,125+i);
       tri(p(-4,.8,0),p(1,.82,0),p(-3,1.34,0),deep,125+i);
       tri(p(0,.8,1),p(3,.84,1),p(2,1.13,1),ice,125+i);
       band(p(2,0,1),p(2,.58,1),.5*s,1.3*s,ivory,blue,125+i);
       tri(p(-3,.28,1),p(2,.51,1),p(-3,.4,1),deep,125+i);
     }
     sleeve(F,ice,blue,pale);
     band(C(-7,3,12),C(5,-3,12),2.7*s,1.8*s,ivory,blue,126);
     gem(C(-5,3,14),3*s,5*s,pale,brass,126);
     return;
   }
   if(e.k==='huapi'){
     // 青丘。美人背后是描桃花的绢扇。蜕下的空皮留着扇面，本相只剩一架白骨。
     const hollow=!!e.sk_,bare=e.ak==='gui',quiet=e.dz||hollow;
     const rose=hollow?0xe8cba4:v===2?0xff9f88:v?0xf294c8:0xf4869e;
     const dark=bare?0x2e493b:hollow?0x66424b:0x84213c,light=bare?0xd6e8ac:ivory;
     const bloom=quiet?.12:tell,spread=.92+bloom*1.30+hit*.6+bare*.48-broken*.55-death*.46;
     const start=C(-6,-8,-3),turn=.16+bloom*.58+flutter*.027-fall*.043;
     let last=null;
     for(let i=0;i<=6;i++){
       const u=i/6-.5,a=turn+u*spread,rad=30+v*2+flutter*.62+5*cos(u*3);
       const x=-6-rad*cos(a),y=-8+rad*sin(a)+sway;
       const b=C(x,y,-5),c=C(x+cos(a)*5,y-sin(a)*5,-4);
       if(last&&!bare){
         tri(start,last,b,(i+v)%2?rose:light,121,.28);
         // Prints that read across the whole fan, cut into separate gores.
         quad(between(start,last,.71,s),between(start,b,.71,s),between(start,b,.81,s),between(start,last,.81,s),dark,121);
         if(!hollow)tri(between(start,last,.56,s),between(start,b,.56,s),between(start,b,.39,s),dark,121);
       }
       band(start,b,1.1*s,(bare?2.4:1)*s,light,bare?dark:brass,121,.54);
       if(bare)leaf(c,C(x-5*sin(a)-4,y-8*cos(a),-2),2.7*s,f*s*2.5,light,dark,122);
       last=b;
     }
     // Blossoms pull apart into hooks. On the empty skin the petals have fallen.
     const height=bare?4:12;
     for(let i=0;i<(hollow?2:5);i++){
       const a=i*TAU/5+seed*.72,r=bare?16:10+bloom*4;
       const x=-7+r*cos(a)-hit*3,y=height+r*sin(a)-fall*.38;
       leaf(H(-7,height,10),H(x,y,9),(bare?3:4.5)*s,f*s*(bare?3:.6),bare?light:rose,dark,123+i%2,.44);
     }
     gem(H(-7,height,12),3.6*s,4.1*s,hollow?ink:pale,brass,125);
     if(hollow){
       tri(H(-5,5,13),H(-2,-7,13),H(2,1,13),ink,125);
       tri(H(-1,0,13),H(5,8,13),H(2,0,13),ink,125);
     }
     // 人皮从腰侧向外揭，反卷露出桃色的里子。蜕尽后本相不挂皮。
     if(!bare){
       const edge=(t,u,z)=>B(5-12*t-t*t*(10+12*bloom+wind*7+flutter)+u*(1-.36*t),
         2-40*t+(18+9*bloom+sway*2)*t*t*t+u*t*.74,12+t*3+z);
       for(let i=0;i<5;i++){
         const t=i/5,k=(i+1)/5;
         quad(edge(t,-5,0),edge(t,5,0),edge(k,5,0),edge(k,-5,0),i<3?light:rose,127);
         band(edge(t,-5,1),edge(k,-5,1),1.1*s,1.2*s,dark,rose,127);
       }
       leaf(edge(.22,1,2),edge(.62,1,2),2.1*s,f*s*2,rose,dark,127);
       const tip=edge(1,0,0);
       leaf(tip,edge(1.15,-4,0),3*s,-2*f*s,light,rose,127);
       leaf(tip,edge(1.12,5,0),2.3*s,-f*s,rose,dark,127);
     }
     sleeve(F,light,dark,rose);
     if(!quiet){
       for(let j=0;j<2;j++){
         const a=j?J.haL:J.haR,b=j?J.elL:J.elR;
         const p=(t,z)=>between(a,b,t,z*s);
         band(p(.08,3),p(.30,4),4.5*s,5.6*s,light,dark,128,.67);
         gem(p(.15,6),2.4*s,(2.8+bloom*1.8)*s,rose,dark,128);
         leaf(p(.21,4),p(.85,4),3.2*s,f*s*(3+bloom*4),light,dark,128);
       }
     }
     band(C(-9,4,9),C(6,-6,10),2.2*s,1.8*s,light,dark,129);
     gem(C(-5,1,12),3.6*s,5*s,rose,brass,129);
     return;
   }
   if(e.k==='wuyong'){
     // 天山。陶俑头顶的排箫和裙边的八件小编磬，都随原来转身的骨架转。
     const jade=v===0?0x47b8a2:v===1?0x5c9dbb:0x99bf61,deep=0x184545,clay=0x994827;
     const spinning=e.act?.n==='XUAN'&&e.act.go===1,flare=spinning?1:tell;
     const pipe=(x,y,z)=>{
       const N=F.N,o=J.head,r=N.R,u=N.U,w=N.F;
       return xyz(o[0]+s*(r[0]*x+u[0]*y+w[0]*z),o[1]+s*(r[1]*x+u[1]*y+w[1]*z),o[2]+s*(r[2]*x+u[2]*y+w[2]*z));
     };
     for(let i=-2;i<=2;i++){
       const x=i*4.7,y=23+v*1.8-abs(i)*3+flare*6-fall*.42;
       const a=pipe(i*3,8,-3),b=pipe(x*(1+flare*.96+hit*.6),y,-4-flutter*.48);
       band(a,b,2*s,2.3*s,i%2?gold:jade,i%2?clay:deep,120+i%2,.65);
       band(between(a,b,.8),b,2.45*s,2.6*s,ivory,clay,122,.55);
     }
     band(pipe(-12,10,3),pipe(12,10,3),2.4*s,2.2*s,gold,clay,123,.65);
     gem(pipe(0,10,6),3.2*s,4.3*s,ivory,deep,123);
     const hem=between(J.anL,J.anR,.5),base=between(J.hip,hem,.75),r=F.H.R,w=F.H.F;
     const reach=flare*11+flutter*.6;
     for(let i=0;i<8;i++){
       const a=i*PI*.25+seed,x=cos(a),z=sin(a)*.94;
       const p=(o,d,y)=>xyz(o[0]+s*d*(r[0]*x+w[0]*z),o[1]+s*(y+d*(r[1]*x+w[1]*z)),o[2]+s*d*(r[2]*x+w[2]*z));
       const h=p(base,13.5,-6),b=p(hem,22+reach,-1-reach*.6+2*sway);
       band(h,b,1.6*s,4.4*s,i%2?jade:gold,i%2?deep:clay,124+i%2,.51);
       band(between(h,b,.70),b,4*s,4.95*s,ivory,i%2?clay:deep,126,.64);
     }
   }
 }

 // The game calls this inside Foe.shake and before GL.M.split. Figure.build
 // resets material state on exit, so reapply its hit, tint and dissolve here.
 function build(e,z){
   cursor=0;
   const F=e.F?poseFor(e):null;
   if(F)F.build(z);else BUILD[e.k](e);
   if(!XIAO[e.k]||e.hid||e.nob)return;
   const t=F&&F.tn_;
   if(F){
     M.z=z;M.fl=F.flash;M.ds=F.dis;M.gw=F.glow;
     if(t){M.tr=t[0];M.tg=t[1];M.tb=t[2]}
   }
   if(gestures[e.k]&&e.k!=='shield'&&e.k!=='chui')soldiers(e,F);
   else if(e.k==='xiegou'||e.k==='yanhuo'||e.k==='haozhi'||e.k==='wenyao')regions(e);
   else other(e,F);
   if(e.el&&e.af.length)insignia(e,F);
   if(F){
     M.fl=M.ds=M.gw=0;
     if(t)M.tr=M.tg=M.tb=1;
   }
 }
 // A late corpse can consume two complete meshes. Match M.lay's reserve for
 // the hero. In a saturated batch draw it whole, then skip surplus corpses.
 function crowded(m,k){
   if(m[0]<=111000&&m[1]<=446000)return false;
   const limit=k==='chui'||k==='shield'?11000:gestures[k]||k==='tong'||k==='qi'?6500:4500;
   return m[0]+limit>122000||m[1]+limit*4>490000;
 }
 function canSplit(m){
   const end=M.mark();
   return 2*end[0]-m[0]<=122000&&2*end[1]-m[1]<=490000;
 }
 return {build,seed,crowded,canSplit,mood,wildWolf,wildLeg,wildCrow,wildOx};
})();
