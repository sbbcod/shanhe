'use strict';
// The same two world-space segments feed the idle fittings, the attack trail
// and the point of discharge. Scratch coordinates never survive a call.
const ciMount=(()=>{
 const A={},B={},screen=v=>v[1]+.24*v[2],zero=[0,0,0];
 function span(p,h,t,sag=0){
  p.x=h[0];p.y=screen(h);p.X=t[0];p.Y=screen(t);
  p.sag=sag;p.lash=null;p.hair=0;p.other=null;
  return p
 }
 function axes(D,f){
  return broad_(D,Math.hypot(D[0],D[1])<.12?[0,-f,0]:nrm([D[1]*f,-D[0]*f,0]),.8)
 }
 return F=>{
  const J=F.J,h=J.haR,S=F.sc,w=F.pen,p=PENS[w],W=F.wd,f=F.f||1;
  if(w==='bian'&&F.wpts){
   span(A,h,F.wpts[18]);A.lash=F.wpts
  }else if(!p.mk){
   span(A,h,J.tip);
   const n=(p.b+5+p.L)*S,d=1.5*p.L*p.fl*S;
   A.hair=(p.b+5)*S/n;A.bx=(F.tl[0]-W[0])*d;A.by=(screen(F.tl)-screen(W))*d;
   A.X=A.x+W[0]*n+A.bx;A.Y=A.y+screen(W)*n+A.by
  }else if(w==='cai'||w==='dou2'){
   const H=gouOff(F),u=ss(0,.60,F.gk||0),D=u?nrm(mad3(zero,F.ld,1-u,F.H.U,-.90*u,F.H.F,.48*u)):F.ld,
    N=axes(W,f)[0];
   if(w==='cai'){
    span(A,h,mad3(h,W,36*S,N,-3*S));span(B,H,mad3(H,D,36*S,axes(D,f)[0],3*S));
    if(P.act?.A?.left){B.other=A;return B}
    A.other=B
   }else{
    const mouth=mad3(h,W,32*S,N,4*S);
    span(A,h,mouth);
    if(!F.dLine){
     const b=mad3(H,D,-5*S);
     span(B,mouth,b,min(Math.hypot(mouth[0]-b[0],mouth[1]-b[1])*.9,32));
     B.peg=mad3(H,D,11*S);A.other=B
    }
   }
  }else if(w==='gong'){
   const [N,Z]=axes(W,f),d=cl(F.gDraw||0),mid=mad3(h,N,12.8*S);
   if(d){
    const rest=mad3(h,W,3.5*S,Z,1.8*S);
    for(let i=0;i<3;i++)mid[i]=lp(mid[i],J.haL[i],ss(0,.18,d));
    const D=nrm([rest[0]-mid[0],rest[1]-mid[1],rest[2]-mid[2]]);
    span(A,mad3(mid,D,-3*S),mad3(mid,D,57*S))
   }else{
    span(A,h,mad3(h,W,50.4*S,N,3.5*S));
    span(B,h,mad3(h,W,-50.4*S,N,3.5*S));A.other=B
   }
  }else if(w==='yanchui'){
   const d=F.A===MO.GD_yanchui?cl(F.P[PX.gw]):0,v=1-cl(F.ySpin||0),o=mad3(h,W,88*S);
   if(d)for(let i=0;i<3;i++)o[i]=lp(o[i],J.haL[i]+W[i]*18*S,d);
   if(F.ong!==0)o[1]=min(o[1]+v*(1-d)*S*(6+2.5*sin(F.t*3)),F.y-20*S-.24*o[2]);
   span(A,h,o,v*(48+8*sin(F.t*3))*S)
  }else if(w==='chi')span(A,h,mad3(h,W,55*S));
  else span(A,h,J.tip);
  return A
 }
})();

// One sprite batch, in front of the models and behind the combat signs.
const ciPaint=(()=>{
 const ink=HX('#171527'),ivory=HX('#fff7d0'),gold=HX('#ffc354'),amber=HX('#e5831b'),
  ice=HX('#adf1fb'),jade=HX('#70ddaf'),lilac=HX('#dacaff'),blue=HX('#5086b3'),
  lotus=HX('#e3abea'),plum=HX('#5c367b');
 let gain,left,hx,hy,alerts;
 const warn=new Float32Array(8*4);
 // Leave a hole over the eyes even in a cross-body swing.
 function opacity(x,y,a){
  if(abs(x-hx)<22&&abs(y-hy)<22)return a*gain*.09;
  for(let i=0;i<alerts;i+=4)if(abs(x-warn[i])<warn[i+1]&&y>warn[i+2]&&y<warn[i+3])return a*gain*.18;
  return a*gain
 }
 function put(cell,x,y,b,w,h,a,c){
  if(left<=0)return;
  left--;GL.putr(cell,x,y,b,w,h,opacity(x,y,a),c)
 }
 // A loaded stroke has two pressures. Sample white from the centre of the disc
 // to keep these triangles in the same sprite batch as petals, ink and sparks.
 function pen(x,y,X,Y,p,q,c,a){
  if(left<=0)return;
  left--;a=opacity((x+X)*.5,(y+Y)*.5,a);
  const d=FXS.disc,u=(d.u0+d.u1)*.5,v=(d.v0+d.v1)*.5,
   l=Math.hypot(X-x,Y-y)||1,n=(y-Y)/l,m=(X-x)/l;
  GL.quad(d.t.t,x+n*p,y+m*p,X+n*q,Y+m*q,X-n*q,Y-m*q,x-n*p,y-m*p,
   u,v,u,v,((c&0xffffff)|(cl(a)*255<<24))>>>0,0)
 }
 function inlay(x,y,X,Y,p,q,c,a){
  pen(x,y,X,Y,p,q,ink,a);pen(x,y,X,Y,p*.45,q*.45,c,a)
 }
 // Split a flame cell into four ribbons along its length. A running bend at
 // the shoulders and a faster, narrower tip break the regular cone silhouette.
 const honey=HX('#ffdd61'),bronze=HX('#aa5215'),turq=HX('#206661'),chalk=HX('#ffffef');
 function lick(cell,x,y,h,w,lean,bend,c,a){
  if(left<4)return;
  left-=4;a=opacity(x,y-.46*h,a);
  // parts.js anchors flame* at .94. The painted tip starts at row 46/96.
  const u=cell.u0,v=lp(cell.v0,cell.v1,.47),V=cell.v1-v,C=((c&0xffffff)|(cl(a)*255<<24))>>>0;
  let px=x,py=y+.065*h,pw=w,pv=cell.v1;
  for(let j=1;j<=4;j++){
   const t=j*.25,X=x+t*lean+(j===1?.76:j===2?.32:j===3?-.7:0)*bend,
    Y=y+(.065-1.085*t)*h,W=w*(j===1?1.14:j===2?.98:j===3?.86:.52),nv=v+V*(1-t);
   GL.quad(cell.t.t,X-W,Y,X+W,Y,px+pw,py,px-pw,py,u,nv,cell.u1,pv,C,0);
   px=X;py=Y;pw=W;pv=nv
  }
 }
 function coal(x,y,h,b,a,i=0){
  const k=h/88,v=h/45,cell=i&1?FXS.flame1:FXS.flame0;
  put(cell,x,y,b,k*.84,v,a,ink);put(cell,x,y,b,k*.64,v*.88,a,amber);
  put(i&1?FXS.flame0:FXS.flame1,x,y,b-.13,k*.38,v*.61,a,ivory)
 }
 // Embers are analytic particles. No random calls, even when the game is
 // drawing a paused frame. The frame-wide allowance includes projectile wakes.
 let motes;
 function embers(x,y,width,h,n,a,lean=0){
  n=min(motes,n);motes-=n;
  for(let i=0;i<n;i++){
   const phase=i*2.399,age=(T*(1.36+.15*(i%5))+i*.618)%1,
    u=x+sin(phase)*width+age*(lean+sin(phase+T*7)*8),v=y-h*age,
    k=1-age*.65,b=-.34+.6*cos(age*7+phase);
   put(FXS.drop,u,v,b-PI/2,.19*k,.26*k,a*(1-age*age),i%3?gold:ivory)
  }
 }
 function hearth(x,y,r,t,a){
  const v=cl(t*14+.55)*(1-ss(.85,1,t)*.75);
  put(FXS.jet0,x-r-9,y+2,0,(2*r+20)/226,.78,.95*a,ink);
  put(FXS.spl1,x-16,y+1,0,1.19,.15,.8*a,ink);
  put(FXS.glow,x,y-18,0,2.18,1.12,.44*a,gold);
  put(FXS.lens,x,y-4,0,.77,1.56,a,bronze);
  // Large curls downwind, split towards the base. Staggered flickers,
  // overlapping feet and little gaps between the crests.
  for(let i=0;i<8;i++){
   const p=i*2.399,u=(i+.46+.17*sin(p*4))/8*2-1,b=T*10.8+p*3,
    h=v*(52+16*sin(p)+15*sin(b)+8*cos(T*18+p))*(1-.37*u*u),
    m=x+r*u+sin(b*.7)*4,w=18+4*cos(p*2),
    l=h*(sin(b*.62)*.32+.11),k=h*(.18*sin(b+2)+.11*cos(p)),
    cell=i&1?FXS.flame0:FXS.flame1;
   lick(cell,m,y,h+2,w+2,l,k,ink,.87*a);
   lick(cell,m,y,h,w,l,k,i%3?amber:bronze,a);
   lick(cell,m-1,y-2,h*.76,w*.73,l*.65,k*.82,i%3?gold:honey,a);
   put(FXS.flame1,m+2,y,-sin(b)*.24,.38,h*.0108,a,ivory);
   if(i%2)put(FXS.puff0,m-l,y-h-8,-b*.07,.44,.64,.27*a,ink);
   else coal(m+10,y-4,h*.63,-.58+.27*sin(b),a,1)
  }
  put(FXS.jet2,x-r,y-4,0,2*r/226,.26,.9*a,honey);
  put(FXS.lens,x,y-4,0,.66,.77,a,chalk);
  embers(x,y-18,r,76,14,a,9)
 }
 // Bi Fang: one jointed leg below a long-tail silhouette, swept remiges,
 // turquoise shoulder, bright eye and a single pale chisel beak.
 function fireBird(x,y,f,t,a){
  const beat=sin(t*PI*3.5),h=24+14*beat,u=x+17*f,v=y-12+beat*2;
  inlay(x-f*6,y,x-21*f,y+14,2.5,1.9,gold,a);
  pen(x-21*f,y+14,x-36*f,y+11,1.9,0,ink,a);
  for(let i=0;i<3;i++)inlay(x,y-3+i*2,x-f*(45-6*i),y-3+6*i+beat*6,5,0,i===1?gold:jade,a);
  for(let i=0;i<5;i++){
   const m=x+f*(i*3-7),X=x-f*(39-8*i),Y=y-h-8*sin(.69*i)-i*2;
   pen(m,y,X,Y,7.3,0,ink,a);
   pen(m,y-3,X+4*f,Y+6,3.1,0,i===4?ivory:i===3?jade:gold,a)
  }
  put(FXS.drop,x-3*f,y,-.2*f,.65*f,.86,a,ink);
  inlay(x-10*f,y+1,x+8*f,y-3,7.2,6.3,jade,a);
  inlay(x+6*f,y-1,u,v,5.9,4.6,jade,a);
  pen(u,v,u-11*f,v-9,4.3,0,ink,a);
  inlay(u,v,u+24*f,v+1.5,4,0,ivory,a);
  put(FXS.dot,u,v,0,.44,.44,a,ink);put(FXS.dot,u+f,v-1,0,.17,.17,a,ivory)
 }
 function jewel(x,y,b,k,c,a){
  put(FXS.shard,x,y,b,.24*k,.36*k,a,ink);put(FXS.shard,x,y,b,.18*k,.21*k,a,c)
 }
 // Pulse along a continuous broken edge. Bend even a very short first
 // contact into a loop so that a strike at the nib still shows the bolt.
 function thunderLine(x,y,X,Y,a,strong=0){
  const dx=X-x,dy=Y-y,d=Math.hypot(dx,dy),L=d||1,
   h=strong?min(17,6+d*.054):min(6,d*.14),n=cl(Math.ceil(d/23),strong?6:4,strong?13:7),
   nx=d?-dy/L:0,ny=d?dx/L:1,curve=strong?(d<54?34:13)*(ny>0?-1:1):0;
  let px=x,py=y,w=strong?4.6:2.3;
  for(let i=1;i<=n;i++){
   const t=i/n,b=i===n?0:curve*sin(PI*t)+(i%2?1:-1)*h*(.74+.27*sin(T*26+i*4)),
    u=x+dx*t+nx*b,v=y+dy*t+ny*b,
    q=(strong?4.8:2.2)*(1-.45*t+.23*sin(T*21-i*2.2));
   pen(px,py,u,v,w,q,ink,a);
   if(strong)pen(px,py,u,v,w*.66,q*.66,lilac,a);
   pen(px,py,u,v,w*(strong?.35:.52),q*(strong?.35:.52),chalk,a);
   if(i<n)put(FXS.dot,u,v,0,q*.05,q*.05,a,lilac);
   if(strong&&i%3===2&&i<n){
    const U=u+dx*.059+nx*b*.65,V=v+dy*.059+ny*b*.65;
    inlay(u,v,U,V,2.5,1.6,lilac,a);
    inlay(U,V,U+nx*b*.57,V+ny*b*.57,1.6,0,ivory,a)
   }
   w=q;px=u;py=v
  }
  put(FXS.star,X,Y,T*.7,strong?.37:.16,strong?.42:.2,a,ivory)
 }
 function drum(x,y,p,t,a){
  const d=14+9*p;
  put(FXS.disc,x,y,0,d/49,d/49,.43*a,plum);
  put(FXS.ring,x,y,0,d/68,d/68,a,ink);
  put(FXS.ringS,x,y,.2*t,d/62,d/62,a,ivory);
  for(let i=0;i<6;i++){
   const b=i*PI/3+t*.2,U=x+d*cos(b),V=y+d*sin(b);
   put(FXS.dot,U,V,0,.32,.32,a,ink);
   put(FXS.dot,U,V,0,.18,.18,a,gold)
  }
 }
 // Four wing lobes. The pale crescents in the upper wings still read when grey.
 function moth(x,y,k,b,a){
  const up=.79+.23*sin(T*28+b),c=cos(b),s=sin(b);
  for(let f=-1;f<=1;f+=2){
   const d=f*up*k,U=x+10*d*c+6*k*s,V=y+10*d*s-6*k*c,B=b-.67*f;
   put(FXS.petal,x+7*d*c-4*k*s,y+7*d*s+4*k*c,b+.61*f,.65*d,.82*k,a,ink);
   put(FXS.petal,U,V,B,1.2*d,1.33*k,a,ink);
   put(FXS.petal,U,V,B,.71*d,.71*k,a,lilac);
   put(FXS.dot,U-2*d*c,V+2*k,.23,.18*k,.18*k,a,plum);
   put(FXS.line,x+3*d*c+6*k*s,y+3*d*s-6*k*c,b-1.05*f,.11*k,.49*k,a,ink)
  }
  put(FXS.lens,x,y,b+PI/2,.076*k,.37*k,a,ink)
 }
 function feather(x,y,b,k,a){
  const c=cos(b)*k,s=sin(b)*k;
  put(FXS.feather,x,y,b,1.02*k,2.3*k,a,ink);put(FXS.feather,x,y,b,.84*k,1.28*k,a,ice);
  for(let i=-1;i<=1;i++){
   const t=i*7;pen(x+c*t,y+s*t,x+c*(t-6)-s*6,y+s*(t-6)+c*6,1,0,ink,a)
  }
  inlay(x-c*29,y-s*29,x+c*22,y+s*22,2.25,.44,gold,a)
 }
 function bloomAt(x,y,b,k,a){
  for(let i=0;i<5;i++){
   const t=b+i*PI*.4,X=x+cos(t)*11*k,Y=y+sin(t)*11*k;
   put(FXS.petal,X,Y,t,.99*k,1.14*k,a,ink);put(FXS.petal,X,Y,t,.8*k,.84*k,a,lotus);
   put(FXS.line,X,Y,t,.13*k,.58*k,a,plum)
  }
  put(FXS.dot,x,y,0,.45*k,.45*k,a,ink);put(FXS.dot,x,y,0,.28*k,.28*k,a,gold)
 }
 // The ink figure is hollow under the hat. Ink first takes a step, the sleeve
 // follows, then the little line of gold across the eyes breaks into a cut.
 function double(x,y,X,Y,f,t,a){
  const u=ss(.03,.68,t),h=sin(u*PI),m=lp(x,X-f*48,u),n=lp(y,Y+45,u)-h*8,
   cx=m+f*(4+8*h),cy=n-60+5*h,hx=cx+f*5,hy=cy-13,b=lp(-1.7,.43,ss(.22,.83,t)),
   wx=cx+f*cos(b)*27,wy=cy+sin(b)*27;
  a*=min(1,t*10+.3)*.83;
  put(FXS.jet2,m,n-38,f>0?2.76:.38,.34,.81,a*.78,ink);
  pen(m,n-36,m+f*24,n-23,9,6,ink,a);pen(m+f*24,n-23,m+f*29,n,6,3,ink,a);
  pen(m,n-36,m-f*(30+15*h),n,9,3,ink,a);
  pen(cx,cy,m-f*5,n-25,11,17,ink,a);pen(cx-f*8,cy,m-f*19,n-21,1,0,lilac,a);
  put(FXS.disc,hx,hy,0,.17,.24,a,ink);
  pen(hx,hy-16,hx,hy-2,.3,22,ink,a);
  put(FXS.lens,hx,hy-2,.09*f,.2,.34,a,ink);
  put(FXS.line,hx+f*5,hy+2,-.12*f,.083,.6,a,ivory);
  pen(cx,cy,wx,wy,11,6,ink,a);inlay(wx,wy,wx+f*cos(b)*48,wy+sin(b)*48,3.4,0,ivory,a);
  if(t>.34){const k=ss(.34,.86,t);put(FXS.wave,X,Y,f*(k-.6),f*.43,.54*k,a,ink);put(FXS.wave,X+f*3,Y,f*(k-.6),f*.37,.48*k,a,lilac)}
 }
 function event(e,mount){
  if(e.t<0||e.t>=e.l)return;
  const {x,y,X,Y,k,r}=e,t=e.t/e.l,f=e.f||1,a=cl((1-t)*3),p=1-(1-t)**3;
  switch(k){
   case 'yan':{
    const u=ss(0,.76,t),h=sin(u*PI),dx=X-x,short=abs(dx)<62;
    for(let i=0;i<5;i++){
     const b=T*13-i*2.1,g=cl(u-i*.095),
      m=lp(x,X,g)+(short?f*(g-.5)*49:0),v=lp(y,Y,g)-sin(PI*g)*24;
     coal(m,v+10,(20+sin(b)*6+i*3)*(r?.72:1),-.48*f+sin(b)*.25,a,i)
    }
    embers(X,Y,18,55,5,a,14*f);
    if(!r)fireBird(lp(x,X,u)+(short?f*(u-.38)*56:0),lp(y,Y,u)-27-22*h,f,t,a);
    break
   }
   case 'wall':hearth(x,y,r,t,a);break;
   case 'ci':
    // Alternating hooks grow from the heel outwards. The top of the target stays clear.
    for(let j=-1;j<=1;j+=2){
     put(FXS.jet2,x,y-2,j>0?0:PI,r*p/226,.4,a,ink);
     for(let i=0;i<5;i++){
      const u=cl(t*4-i*.41),w=u*(2-u),d=x+j*r*(.09+i*.18),h=(32+9*(i%3))*w,
       q=d-j*9*w,b=y-h*.49,m=d+j*(8+i)*w;
      if(!w)continue;
      inlay(d,y,q,b,7*w,4*w,jade,a);inlay(q,b,m,y-h,4*w,0,ivory,a);
      pen(q,b,d-j*19*w,b-h*.21,3*w,0,ink,a)
     }
    }
    break;
   case 'lei':{
    const src=e.first&&mount,prev=e.from,next=e.to,
     u=src?src.X:prev?prev.x:x,v=src?src.Y:prev?prev.y-prev.cy:y,
     U=next?next.x:X,V=next?next.y-next.cy:Y;
    thunderLine(u,v,U,V,a,1);
    drum(U,V,p,t,a);
    break
   }
   case 'bing':
    for(let i=0;i<6;i++){
     const b=i*PI/3+.18,d=r*(.15+p*.69),U=x+cos(b)*d,V=y+sin(b)*d;
     inlay(x+cos(b)*d*.35,y+sin(b)*d*.35,U,V,1,2.7,ice,a*.84);
     jewel(U,V,b+t*(i%2?1:-1),1.24-.45*t,ice,a)
    }
    break;
   case 'ying':double(x,y,X,Y,f,t,a);break;
   case 'hua':
    // A peach stave forks under the opening flower.
    inlay(x-24*f,y+34,x-19*f,y+13,4,2.5,amber,a);
    inlay(x-19*f,y+13,x,y,2.6,1,amber,a);
    inlay(x-19*f,y+13,x-32*f,y-2,2,0,amber,a);
    put(FXS.petal,x-32*f,y-2,f*.64,.38,.62,a,jade);
    bloomAt(x,y,.75*p,.86+min(r/64,1.65)*sin(t*PI),a*.76);
    for(let i=0;i<5;i++){
     const b=i*PI*.4+t+.44,d=p*r,U=x+cos(b)*d,V=y+sin(b)*d;
     put(FXS.petal,U,V,b+t*2,.86,.82,a,ink);put(FXS.petal,U,V,b+t*2,.62,.51,a,ivory)
    }
    break;
   case 'xi':{
    const y0=y+26,d=r*(1-.67*ss(.19,1,t));
    for(let j=0;j<3;j++){
     const b=t*4+j*PI*2/3;
     let U=x+cos(b)*d,V=y0+sin(b)*d*.41;
     for(let i=1;i<=10;i++){
      const c=b+i*.24,m=d*(1-i*.079),u=x+cos(c)*m,v=y0+sin(c)*m*.41;
      inlay(U,V,u,v,(i-1)*.72,i*.72,jade,a);
      if(i>4)pen(U,V-2,u,v-2,.85,1.5,chalk,a);
      if(i%3===0)put(FXS.drop,U,V-9,c+PI/2,.32,.31,a,ink);
      U=u;V=v
     }
     put(FXS.drop,U,V,b-2.3,.62,.72,a,ink);put(FXS.drop,U,V,b-2.3,.44,.41,a,ivory)
    }
    break
   }
   case 'hu':
    put(FXS.ring,x,y,.4*p,r*p/68,r*p/68,a,ink);
    put(FXS.ringS,x,y,.4*p,r*p/62,r*p/62,a,gold);
    for(let i=0;i<8;i++){
     const b=i*PI*.25+p*.4,d=r*(.6+p*.42);
     jewel(x+cos(b)*d,y+sin(b)*d,b+1+t*2,1.35,i%2?ivory:jade,a)
    }
    break;
   case 'die':case 'yu':{
    // The stroke still lands at travel. The wing keeps flying past contact.
    const wing=k==='die',u=ss(0,1,e.t/e.travel),tail=ss(e.travel,e.l,e.t),
     h=sin(PI*u),j=e.side,f=sgn(X-x)||P.f,U=lp(x,X,u)+f*(tail*44+j*h*15),
     V=lp(y,Y,u)-h*(wing?54:27)*j-tail*j*28,b=Math.atan2(Y-y,X-x)-j*.35*cos(PI*t);
    inlay(U-f*55,V+14*j,U,V,0,4,wing?lilac:gold,a*.84);
    if(wing)moth(U,V,1.52+.21*h,sin(t*8)*.32,a);
    else feather(U,V,b,1.52,a);
    break
   }
   case 'yueyin':{
    const u=ss(0,.78,t),U=lp(x,X,u),V=lp(y,Y,u)-9*sin(PI*u),
     b=(f>0?0:PI)+f*(t-.5)*.34;
    put(FXS.wave,U-5*f,V,b,.86,1.04,a,ink);
    put(FXS.wave,U+2*f,V,b,.79,.98,a,ice);
    put(FXS.wave,U+5*f,V,b,.73,.96,a,chalk);
    put(FXS.star,U+23*f,V-38+76*t,T,.46,.42,a,gold);
    break
   }
  }
 }
 // Small, distinct devices with dry white cuts inside the ink.
 function knot(k,x,y,b,z,s){
  const c=cos(b)*z,d=sin(b)*z;
  switch(k){
   case 'ji':{
    // Five flying-white lines fill in from the grip with each successive hit.
    for(let i=0;i<5;i++){
     const h=i-2,live=i<s.fast,l=(14-abs(h)*2.1)*(live?1.63:1),m=sin(T*11-i)*3+i*2,
      X=x+c*m-d*h*4.1,Y=y+d*m+c*h*4.1;
     inlay(X-c*l*1.5,Y-d*l*1.5,X+c*l*.43,Y+d*l*.43,0,live?3.1:1.79,live?chalk:ivory,live?1:.79);
     if(live)pen(X-c*l-d,Y-d*l+c,X-c*l*1.99,Y-d*l*1.99,1.1,0,chalk,.91)
    }
    break;
   }
   case 'lei':thunderLine(x-15*c,y-15*d,x+15*c,y+15*d,.96);break;
   case 'bing':
    for(let i=0;i<4;i++){
     const t=(T*1.27+i*.25)%1,U=x+(i-1.5)*7*z+5*sin(t*5),V=y-t*32*z;
     put(FXS.puff0,U,V,t,.25*z,.37*z,.67*(1-t),ice);
     if(i%2)jewel(U,V,b+i+t,.42*z,ivory,1-t)
    }
    for(let i=-1;i<=1;i++)jewel(x-5*d*i,y+5*c*i,b+i*.78,z*(i?.78:1.08),i?ice:ivory,.96);
    break;
   case 'ying':
    // A second small hat and its trailing shadow follow the nib.
    put(FXS.jet1,x,y+1,b+PI,.13*z,.33*z,.84,ink);
    pen(x,y-10*z,x,y-.5*z,0,13*z,ink,.97);put(FXS.line,x,y,0,.24*z,.63*z,ivory,z);
    put(FXS.drop,x,y+3*z,-PI/2,.14*z,.57*z,.94,ink);
    break;
   case 'die':moth(x,y,z*.93,b+.7,.96);break;
   case 'hua':bloomAt(x,y,b+.3*sin(T*3),z*.54,.98);break;
   case 'xi':
    put(FXS.ring,x,y,T*2,.255*z,.255*z,.92,ink);
    for(let i=0;i<3;i++){
     const u=(T*1.25+i/3)%1,g=b+T*2.8+i*2.1,r=(1-u)*23*z;
     put(FXS.drop,x+cos(g)*r,y+sin(g)*r,g+2.4,.2*z,.3*z,.95,ivory)
    }
    break;
   case 'hu':
    put(FXS.ringS,x,y,b,.29*z,.29*z,.95,ink);jewel(x,y,b,1.09*z,s.shell?ivory:blue,1);
    break;
   case 'yu':feather(x,y,b+.48,.91*z,.98);break;
   case 'yueyin':
    put(FXS.wave,x,y,b,.29*z,.25*z,1,ink);put(FXS.wave,x+2*c,y+2*d,b,.23*z,.21*z,.96,ivory);
    break;
   // The older rules have smaller emblems so the shaft and fittings show through.
   case 'han':jewel(x,y,b,1.04,ice,.95);break;
   case 'jq':case 'bei':{
    const f=k==='jq'?1:-1;
    for(let i=-1;i<=1;i+=2)inlay(x-8*f*c-i*7*d,y-8*f*d+i*7*c,x+11*f*c,y+11*f*d,0,2.9,ivory,.88);
    break;
   }
   case 'bao':case 'xue':
    put(FXS.drop,x,y,PI/2,.35*z,.65*z,1,ink);
    put(FXS.drop,x+1,y+2,PI/2,.21*z,.41*z,.88,k==='bao'?blue:lotus);
    if(k==='xue')put(FXS.line,x,y,.12,.135*z,.5*z,1,ivory);
    break;
   case 'lin':
    inlay(x-7*z,y+3*z,x-2*z,y-7*z,0,2.4,ivory,.96);
    inlay(x-2*z,y-7*z,x+2*z,y+7*z,2.4,2.4,ivory,.96);
    inlay(x+2*z,y+7*z,x+7*z,y-3*z,2.4,0,ivory,.96);
    break;
   case 'zhong':case 'ding':
    if(k==='ding')inlay(x,y-14*z,x,y+14*z,3.5,0,ivory,.92);
    put(FXS.sealD,x,y,0,.16*z,.16*z,.97,ink);put(FXS.sealD,x,y,0,.13*z,.13*z,.88,ivory);
    break;
   case 'chuan':case 'fan':
    put(FXS.ring,x,y,b,.17*z,.12*z,.93,ink);
    if(k==='chuan')inlay(x-12*c,y-12*d,x+12*c,y+12*d,3.2,0,ivory,.96);
    else put(FXS.jet1,x+7*c,y+7*d,b+PI,.081*z,.25*z,.97,ivory);
    break;
   case 'wei':
    for(let i=0;i<2;i++)put(i?FXS.jet2:FXS.jet1,x-10*c,y-10*d,b+i*.32,(.1-.03*i)*z,.31*z,.96,i?ivory:ink);
    break;
   case 'po':case 'xian':
    if(k==='po')put(FXS.shard,x,y,b+PI/2,.21*z,.32*z,.91,ink);
    else put(FXS.star,x+14*c,y+14*d,b,.16*z,.16*z,.9,gold);
    inlay(x-6*c,y-6*d,x+15*c,y+15*d,4,0,ivory,.88);
    break;
   case 'shou':case 'zhen':
    put(k==='zhen'?FXS.crack:FXS.crown,x,y,b,.1*z,.11*z,.93,ink);
    put(FXS.dot,x,y,0,.15*z,.15*z,.9,gold);
    break;
   case 'gou':
    inlay(x-7*c,y-7*d,x+6*c-3*d,y+6*d+3*c,1,3.1,jade,.94);
    inlay(x+6*c-3*d,y+6*d+3*c,x+3*c+9*d,y+3*d-9*c,3.1,0,ivory,.94);
    break;
   case 'lao':case 'yue':
    for(let i=-1;i<=1;i+=2){
     const g=k==='lao'?8:-9;
     inlay(x+g*c-6*i*d,y+g*d+6*i*c,x-5*c-2*i*d,y-5*d+2*i*c,3,0,ivory,.91)
    }
    break;
   default:
    // Stone, gilt and a pale rivet for the older rules.
    jewel(x,y,b,.82*z,k==='leng'||k==='chu'?jade:gold,.94);
    if(k==='chu')jewel(x,y,b+PI/2,.73*z,ivory,.9);
    put(FXS.dot,x,y,0,.13*z,.13*z,.9,ivory)
  }
 }
 const y2=v=>v[1]+v[2]*.24;
 // Fit a point to the projected centreline, including the bending hair,
 // loose chain, whip links and the slack between the box and the nail.
 let px,py;
 function point(m,g){
  if(m.lash){
   const h=g*18,i=min(17,h|0),u=m.lash[i],v=m.lash[i+1];
   px=lp(u[0],v[0],h-i);py=lp(y2(u),y2(v),h-i);return
  }
  px=lp(m.x,m.X,g);py=lp(m.y,m.Y,g)+m.sag*g*(1-g);
  if(m.hair){
   const b=cl((g-m.hair)/(1-m.hair))**2-g;
   px+=m.bx*b;py+=m.by*b
  }
 }
 function vine(m,g,h,z,q){
  const count=min(q+3,Math.max(2,Math.ceil((h-g)*8)));
  point(m,g);let X=px,Y=py;
  for(let i=1;i<=count;i++){
   point(m,lp(g,h,i/count));
   const b=Math.atan2(py-Y,px-X),j=i%2?-1:1,c=cos(b)*z,d=sin(b)*z,
    U=px-j*4*d,V=py+j*4*c,k=12+sin(T*4+i)*1.8,
    u=U-(.55*c+d*j)*k,v=V-(.55*d-c*j)*k;
   inlay(X,Y,U,V,3*z,3.9*z,jade,1);
   inlay(U,V,u,v,5*z,1.9*z,jade,1);
   inlay(u,v,u+6*c-4*j*d,v+6*d+4*j*c,2.5*z,0,ivory,1);
   X=U;Y=V
  }
 }
 function blaze(m,g,h,z,q,on,small){
  const n=small?2:min(8,q+1+(on?2:0)+(q===4?1:0)),
   a=on||q>=3?1:q===2?.8:.36+.34*(1+sin(T*5.5));
  point(m,g);let X=px,Y=py;
  for(let i=1;i<=n;i++){
   point(m,lp(g,h,i/n));
   const b=T*12+i*2.35,d=(18+9*i/n+6*sin(b)+3*cos(b*1.44))*z*(on?1.49:1),
    lean=d*(sin(b*.57)*.23-.19*P.f),bend=d*.17*cos(b);
   if(on||q>=3)inlay(X,Y,px,py,4*z,5*z,honey,a);
   if(i%2||small)coal(px,py,d,lean/d,a,i);
   else{
    lick(FXS.flame1,px,py,d,9*z,lean,bend,ink,a);
    lick(FXS.flame1,px,py,d*.97,7*z,lean,bend,amber,a);
    lick(FXS.flame0,px,py,d*.73,5*z,lean*.79,bend*.8,ivory,a)
   }
   X=px;Y=py
  }
  if(!small)embers(X,Y,12*z,(on?60:42)*z,q+(on?4:0),a,-11*P.f)
 }
 // Grip -> decoration -> cutting edge. A short weapon also alternates sides.
 const rank=k=>k==='ji'?0:k==='ci'?1:k==='yan'?5:k==='chang'||k==='cui'?4:k==='lei'?3:2;
 function fit(m,w,s,on,small,part=0){
  const af=w.af,n=min(3,af.length),q=min(4,w.q),z=(.51+.16*q)*(small?.73:1),
   len=Math.hypot(m.X-m.x,m.Y-m.y),short=len<54;
  for(let i=0;i<n;i++){
   const k=af[i],r=rank(k);
   let j=0;
   for(let a=0;a<n;a++)if(rank(af[a])<r||rank(af[a])===r&&a<i)j++;
   // At rest the box, loose line and nail form one continuous weapon.
   // Divide three words across the two hands instead of stamping them twice.
   if(part&&n>1&&(part===1?j>0:j===0))continue;
   const count=part?part===1?1:max(1,n-1):n,slot=part===2?max(0,j-1):j,
    g=.06+.94*slot/count,h=.06+.94*(slot+1)/count;
   if(k==='ci'){vine(m,g,h,z,q);continue}
   if(k==='yan'||k==='cui'){
    const start=k==='cui'?h-.13:on?m.hair||min(.28,g):max(g,m.hair||.43);
    blaze(m,start,h,z,k==='cui'?1:q,on&&k==='yan',small||k==='cui');continue
   }
   if(k==='chang'){
    const l=ciVal(k,q)*.01;
    inlay(m.X,m.Y,m.X+(m.X-P.x)*l,m.Y,3.5,0,ivory,.91);continue
   }
   const u=k==='ji'?.1:count===1?.69:(g+h)*.5;
   point(m,u-.04);const x=px,y=py;
   point(m,u+.04);
   const b=Math.atan2(py-y,px-x),c=cos(b),d=sin(b);
   point(m,u);
   const side=k==='ji'?0:(j%2?-1:1)*(short?14:8)*z;
   let X=px-d*side,Y=py+c*side;
   if(abs(X-hx)<26&&abs(Y-hy)<27){X=px+d*side;Y=py-c*side}
   if(k==='lei'){
    const l=cl(len*(h-g)*.53,14,37)*z;
    thunderLine(X-l*c,Y-l*d,X+l*c,Y+l*d,.97)
   }else knot(k,X,Y,b,z,s)
  }
 }
 const attacking=()=>P.act?.A?.a!==undefined&&P.act.n!=='EX';
 // Sample simulation poses, including the ones between two screen captures.
 // Only a hand that has fire or speed ever allocates this 16-pose loop.
 function record(s){
  if(!s.grade||!attacking()||P.F.first||P.F.hideW||P.F.away||P.hs>0)return;
  if(!s.fast&&!cw().af.includes('yan'))return;
  if(!s.path){s.path=new Float64Array(16*5);s.count=0;s.start=T-.02}
  const a=s.path,i=(s.count-1&15)*5;
  if(s.count&&T-a[i]<.011)return;
  const m=ciMount(P.F),j=(s.count++&15)*5;
  a[j]=T;a[j+1]=m.x;a[j+2]=m.y;a[j+3]=m.X;a[j+4]=m.Y
 }
 // Lay a wick inside the same ribbon that Trail.draw projects. A cut may
 // turn through most of a half circle between two presented frames; use
 // the intermediate 3-D weapon directions from the combat clock.
 function litArc(tr,z,limit,since){
  const band=tr.s[tr.s.length-1],p=band?.p;
  if(!p||p.length<2||p[0][7]<since||T-p[p.length-1][7]>=band.ttl)return false;
  let x,y,used=0;
  for(let i=p.length-1;i>0&&used<limit;i--){
   const a=p[i],b=p[i-1],time=T-a[7];
   if(time>=band.ttl)break;
   const arc=Math.acos(cl(a[3]*b[3]+a[4]*b[4]+a[5]*b[5],-1,1)),
    parts=cl(Math.ceil(arc/.24),1,8),sw=sin(arc);
   for(let j=i===p.length-1?0:1;j<=parts&&used<limit;j++){
    const g=j/parts,t=cl((T-lp(a[7],b[7],g))/band.ttl),
     u=sw>.02?sin((1-g)*arc)/sw:1-g,v=sw>.02?sin(g*arc)/sw:g,
     d=lp(a[6],b[6],g)*.94,U=lp(a[0],b[0],g)+d*(a[3]*u+b[3]*v),
     V=lp(a[1],b[1],g)+.24*lp(a[2],b[2],g)+d*((a[4]+.24*a[5])*u+(b[4]+.24*b[5])*v);
    if(x!==undefined){
     const k=1-t,r=z*(3+7*k);
     inlay(x,y,U,V,r,r*.9,amber,k);pen(x,y,U,V,r*.32,r*.24,honey,k);
     if(!(used%2))coal(U,V,z*(14+23*k+6*sin(15*T+used)),cl((U-x)*.029,-1,1),k,used>>1);
     used++
    }
    x=U;y=V
   }
  }
  return used>0
 }
 function sweep(s,m,w,on){
  const a=s.path,f=P.f,z=.58+.13*w.q;
  if(a&&w.af.includes('yan')){
   const lit=litArc(P.tr,z,20,s.start);
   if(m.other)litArc(P.tr2,z*.83,10,s.start);
   // A straight thrust, whip or casting motion has no sword ribbon.
   if(!lit&&on){
    let x=m.X,y=m.Y;
    for(let j=1;j<=min(9,s.count);j++){
     const i=(s.count-j&15)*5,k=1-(T-a[i])/.15,U=a[i+3],V=a[i+4],d=Math.hypot(U-x,V-y);
     if(k<=0||d>85)break;
     if(d>1){
      inlay(x,y,U,V,7*z,5*z,honey,k);
      if(j%2)coal(U,V,z*(18+14*k),cl((U-x)*.035,-1,1),k,j);
      x=U;y=V
     }
    }
   }
  }
  if(!s.fast)return;
  // Distinct shafts and split white tips, spaced even through a hit stop.
  if(on||P.hs>0){
   const b=Math.atan2(m.Y-m.y,m.X-m.x),len=Math.hypot(m.X-m.x,m.Y-m.y);
   let stride=-f*.136;
   if(a)for(let j=1;j<=min(s.count,8);j++){
    const i=(s.count-j&15)*5;
    if(T-a[i]>.18)break;
    const side=cos(b)*(a[i+4]-a[i+2])-sin(b)*(a[i+3]-a[i+1]);
    if(abs(side)>3){stride=sgn(side)*cl(abs(side)/max(len,1),.128,.175);break}
   }
   for(let j=s.fast;j>=1;j--){
    // Clamp the angular lag during a reversal. The old tip may be on the
    // opposite side of the character, but the copies should read as one fan.
    const i=a?(s.count-j*2&15)*5:0,old=a&&s.count>=j*2&&T-a[i]<.21,
     angle=b+stride*j,c=cos(angle),d=sin(angle),offset=sgn(stride)*j*(len<50?5.8:2.6),
     x=m.x+(old?(a[i+1]-m.x)*.07:0)-c*j*3-d*offset,
     y=m.y+(old?(a[i+2]-m.y)*.07:0)-d*j*3+c*offset,
     v=1-j*.092,L=max(28,len-j*2),X=x+c*L,Y=y+d*L,
     u=lp(x,X,.67),r=lp(y,Y,.67);
    inlay(x,y,u,r,.7,3.3*z,chalk,v);
    inlay(u,r,X,Y,5.6*z,0,chalk,v);
    pen(u+d*3,r-c*3,X-c*8+d*5,Y-d*8-c*5,1.5,0,chalk,v);
    pen(u-d*3,r+c*3,X+c*4-d*2,Y+d*4+c*2,1,0,chalk,v)
   }
  }
  if(s.fast===5){
   const h=P.F.J.mid;
   for(let j=0;j<10;j++){
    const u=(T*3.8+j*.37)%1,X=h[0]-f*(12+u*37),Y=y2(h)-30+9*j,
     d=47+37*(1-u)+17*sin(j*4);
    inlay(X,Y,X-f*d,Y+3*sin(j*7),j%2?3:1.8,0,chalk,1-.7*u)
   }
  }
 }
 function plates(){
  const h=P.F.J.mid,x=h[0],y=y2(h)+3;
  // Two solid turtle scutes. Tapered sides and three interlocking facets.
  for(let f=-1;f<=1;f+=2){
   const d=x+f*(40+sin(T*3)*2);
   for(let j=-1;j<=1;j+=2){
    pen(d+f*3,y,d,y+j*28,17,12,ink,1);
    pen(d,y+j*28,d-f*7,y+j*43,12,0,ink,1);
    pen(d+f*3,y,d,y+j*26,13.5,9.5,turq,1);
    pen(d,y+j*26,d-f*6,y+j*38,9.5,0,jade,1);
    inlay(d-f*11,y+j*19,d+f*5,y+j*10,2.9,2.6,ivory,1);
    inlay(d+f*5,y+j*10,d+f*15,y+j*15,2.6,1.6,gold,1);
    pen(d+f*13,y,d+f*5,y+j*32,2.6,.6,jade,1)
   }
   inlay(d+f*5,y-10,d+f*5,y+10,2.7,2.7,gold,1);
   jewel(d-f*3,y,PI/2,.72,ivory,1)
  }
 }
 const line={};
 function flying(w,s){
  if(w.w!=='gong'&&w.w!=='dou2'&&w.w!=='chi')return;
  let n=0;
  for(const o of shots){
   if(o.source!==w||o.ciPast||o.km&&o.km!==1||o.t<0||o.t>=o.l||o.wait>o.t||o.rest)continue;
   if(n>=5||left<64)break;
   const x=o.x,y=o.y;
   if(o.k==='gArrow'){
    const v=o.sp?1.65:1,c=cos(o.a)*v,d=sin(o.a)*v;
    line.x=x-77*c;line.y=y-77*d;line.X=x;line.Y=y;line.sag=0;
    if(w.af.includes('yan')){
     inlay(x-12*c,y-12*d,x-122*c,y-122*d,7*v,0,gold,.93);
     embers(x-48*c,y-48*d,16,32,4,.96,-51*c)
    }
   }else if(o.k==='dCord'){
    const age=o.t-(o.pluck??-3);
    line.x=o.ox;line.y=o.oy;line.X=x;line.Y=y;
    line.sag=4*(o.set?sin(90*age)*Math.exp(-13*age)*13:6)
   }else if(o.k==='cRule'){
    const t=ss(-.19,0,o.t-o.fall);
    if(!t||o.done)continue;
    line.x=line.X=x;line.Y=y-(1-t)*200;line.y=line.Y-155;line.sag=0
   }else continue;
   fit(line,w,s,o.k==='gArrow',true);
   if(o.k==='dCord'){
    if(w.af.includes('yan'))coal(x,y,16+4*w.q,.2*sin(T*18),1);
    if(w.af.includes('lei'))thunderLine(x-16,y-11,x+12,y+9,1);
    jewel(x,y,T*2,.87,gold,1)
   }
   n++
  }
 }
 function paint(s){
  if(!s||!P||P.dead||!s.grade&&!s.fx.length)return;
  const w=cw(),F=P.F,act=P.act?.n,m=F.first||F.hideW||F.away?null:ciMount(F);
  // The game draws tells, projectiles, guard and the three glyphs on top.
  // During their wind-up also cut back the ink underneath the silhouettes.
  let fade=act==='EX'?.22:act==='GD'||act==='SKs'||act==='GP'||peaks.length ? .42:P.rg>0?.68:1;
  alerts=0;
  for(const e of foes){
   const a=e.act;
   if(e.dead||abs(e.x-P.x)>750)continue;
   if(e.wei||a&&!a.go&&(a.red||a.c?.red||a.tell&&a.t<a.tell)){
    if(abs(e.x-P.x)<410)fade=min(fade,(e.wei||a.red||a.c?.red) ? .37 : .78);
    warn[alerts++]=e.x;warn[alerts++]=(e.r||24)+25;
    warn[alerts++]=e.y-2*e.cy-54;warn[alerts++]=e.y+4;
    if(alerts===warn.length)break
   }
  }
  hx=F.J.head[0];hy=y2(F.J.head);motes=32;left=820;gain=fade;
  const armed=w&&w.q&&w.af.length;
  // Ground under the flying bird, shell on the body even with the weapon away.
  for(const e of s.fx)if(e.k==='wall')event(e,m);
  if(armed&&s.shell&&!F.first)plates();
  if(armed&&m){
   const on=attacking();
   sweep(s,m,w,on);
   const box=w.w==='dou2'&&m.other;
   fit(m,w,s,on,false,box?1:0);
   if(m.other){
    fit(m.other,w,s,on,true,box?2:0);
    if(box){
     const p=m.other.peg;
     jewel(p[0],y2(p),T*2,.8,gold,1);
     if(w.af.includes('yan'))coal(p[0],y2(p),23,.3*sin(15*T),1)
    }
   }
  }
  // Leave the first two links and the primary bird ahead of smaller echoes.
  for(const e of s.fx)if(e.k==='lei')event(e,m);
  for(const e of s.fx)if(e.k==='yan'&&!e.r)event(e,m);
  if(armed)flying(w,s);
  for(let i=s.fx.length-1;i>=0&&left>0;i--){
   const e=s.fx[i];
   if(e.k!=='lei'&&e.k!=='wall'&&(e.k!=='yan'||e.r))event(e,m)
  }
 }
 paint.record=record;
 return paint
})();

/* No part of the hand goes into run.ws. The hand dies with P on changing
   maps. Flights belong to one target; ground marks have no target at all.
   All secondary hits, including the old flying edge, take the eb route. */
const CIZ=(()=>{
 const fresh=()=>({base:WPN[run.w].dm*QM[cw().q],grade:cw().q,fx:[],jobs:[],until:{},ice:new WeakMap(),shell:false,charge:0,fast:0,beat:0,third:0}),
  ink=n=>{run.ink=min(maxInk(),run.ink+n)},heal=n=>{run.hp=min(maxHp(),run.hp+n)},
  cutCd=(w,t)=>{if(w.cd>0)w.cd=max(0,w.cd-t)},
  good=e=>alive(e)&&!e.ill&&!e.exq&&!e.B?.own&&!turning(e),
  small=e=>good(e)&&!zbig(e)&&!e.B.fly&&e.k!=='cao'&&!e.pull&&!(e.frz>0),
  nearOne=(x,y,r,ok)=>nearest(x,y,r,e=>good(e)&&ok(e)&&!thru_(x,y,e.x,e.y-e.cy));
 // Already-thrown weapons keep flying. A late glyph, a spray of needles or
 // an echo can finish its own move, but cannot borrow the next hand's words.
 function retire(i,j,base){
  for(;i<shots.length;i++)if(shots[i].own)shots[i].ciPast??=base;
  for(;j<timers.length;j++)timers[j].ciPast??=base
 }
 // Shadow power can be below OR above one. The original has no multiplier or exactly one.
 const source=s=>s.ciPast||((s.km!=null&&s.km!==1||s.gh)?P.ciz.base:0);
 let past=0;
 function detached(base,fn,s,h){
  const i=shots.length,j=timers.length,prev=past;
  past=base;try{fn(s,h)}finally{past=prev;retire(i,j,base)}
 }
 function reset(){
  // With two plain weapons there is no word to detach. Keep the original
  // hit, stagger, ink and combo rules for those ordinary projectiles.
  if(P.ciz.grade||cw().q)retire(0,0,P.ciz.base);
  P.lao=P.yue_=P.zhg=0;P.laoE=null;
  P.ciz=fresh();
  for(let i=shots.length-1;i>=0;i--)if(shots[i].ciWave)shots.splice(i,1);
  for(let i=arcs.length-1;i>=0;i--)if(arcs[i].ci)arcs.splice(i,1);
  for(const e of foes){
   if(e.pull?.ci){e.pull=null;e.gr=false}
   if(e.rock===2){e.frz=e.rock=0}
  }
 }
 function forget(e){
  if(P.laoE===e){P.laoE=null;P.lao=0}
  const s=P.ciz;if(!s)return;
  s.ice.delete(e);
  for(const f of s.fx){
   if(f.to===e){f.X=e.x;f.Y=e.y-e.cy;f.to=null}
   if(f.from===e){f.x=e.x;f.y=e.y-e.cy;f.from=null}
  }
  for(const j of s.jobs)if(j.e===e){j.e=null;j.gone=1;if(j.pic.t<j.at)j.pic.t=j.pic.l}
 }
 function readyOnce(k){
  const u=P.ciz.until;if(u[k]>T)return false;
  u[k]=T+ciGap[k];return true
 }
 // Never discard a hit because its drawing ran out of space.
 function show(k,x,y,l,r=0,X=x,Y=y,t=0){
  const fx=P.ciz.fx,f={k,x,y,X,Y,t,l,r,f:sgn(X-x)||P.f};
  if(fx.length>=24)fx.splice(fx.findIndex(f=>!f.job),1);
  fx.push(f);return f
 }
 function fromTip(k,X,Y,l,shot){
  const F=P.F,m=F.first?null:ciMount(F);
  let x=m?m.X:P.x+P.f*50,y=m?m.Y:P.y-52;
  // Keep the first thunder stroke tied to the weapon. Other effects can
  // leave a projectile's own nib, even well beyond the hand.
  if(shot&&k!=='lei'){
   x=shot.x;y=shot.y;
   if(shot.k==='gArrow'){x-=cos(shot.a)*18;y-=sin(shot.a)*18}
   if(shot.k==='cRule')y-=30
  }
  return show(k,x,y,l,0,X,Y)
 }
 function area(x,y,r,fn){
  let n=0;
  around(x,y,r,(e,p)=>{if(n<6&&good(e)&&!thru_(x,y,p[0],p[1])){n++;fn(e,p)}})
 }
 // A pull must end on this floor, inside the ring. Leave red attacks alone.
 function pull(e,x,y){
  if(!small(e)||e.act?.red||e.act?.c?.red||abs(e.x-x)<12)return false;
  const g=floorY(x,y-10);
  if(g===null||abs(g-y)>35||abs(g-e.y)>42||thru_(x,g-36,e.x,e.y-36))return false;
  e.act=null;e.tr?.end?.();e.pull={x0:e.x,y0:e.y,x1:x,y1:g,t:0,ci:1};return true
 }
 function drawIn(e,r,n,wet){
  const x=e.x,y=e.y-e.cy;
  show('xi',x,y,.58,r);
  for(let i=0;i<n;i++){
   const b=nearOne(x,y,r,b=>b!==e&&small(b)&&abs(b.x-x)>44&&abs(b.y-e.y)<42);
   if(!b||!pull(b,x+sgn(b.x-x)*26,e.y))break;
   if(wet)soak(b,2)
  }
 }
 // At most twelve things waiting to land. The clock is the simulation clock,
 // not the frame counter. A cut never homes on the next occupant of a slot.
 function flight(k,e,d,delay=0,shot){
  const s=P.ciz;if(s.jobs.length>=12||!good(e))return;
  const l=k==='die'?.28:k==='yu'?.18:.16,x=e.x,y=e.y-e.cy,
   pic=k==='ying'?show(k,P.x-P.f*24,P.y,l+.1,0,x,y):fromTip(k,x,y,l+.23,shot);
  pic.travel=l;pic.side=delay?-1:1;
  // A low sweep may plant the nib inside stone. Start the visible arc
  // at the grip in that case and check the line from the release point.
  if(k!=='ying'&&inRock(pic.x,pic.y)){pic.x=P.x;pic.y=P.y-50}
  pic.t=-delay;pic.job=1;s.jobs.push({e,pic,d,at:l,x:P.x,y:P.y-50})
 }
 function ground(pic,d,at){
  if(P.ciz.jobs.length<12){pic.job=1;P.ciz.jobs.push({pic,d,at})}
 }
 function land(j){
  const {pic:p,d,e}=j,{x,y,k}=p,q=cw().q;
  if(k==='wall'){
   area(x,y-28,p.r,b=>{if(abs(b.y-y)<38)eb(b,d,{fire:1,nc:5})});
   j.at+=.4;return j.at<p.l
  }
  if(k==='zhen'){slamHit(x,y,1,d,{lv:1,up:q>=3});return false}
  if(!good(e)||thru_(j.x,j.y,p.X,p.Y))return false;
  const r=eb(e,d,{stag:k==='ying'?1.3:.4});
  if(r&&k==='die'&&q===4)ink(2);
  if(!r||!alive(e))return false;
  if(k==='ying'&&q>=3)soak(e,2);
  if(k==='yu'&&q===4)ignite(e,1);
  return false
 }
 function step(h){
  const s=P.ciz;if(!s)return;
  if(P.dead){if(!s.done){reset();P.ciz.done=1}return}
  if(s.fast&&T>s.beat)s.fast=0;
  ciPaint.record(s);
  if(P.laoE&&!alive(P.laoE)){P.laoE=null;P.lao=0}
  const fx=s.fx;
  for(let i=0;i<fx.length;i++)fx[i].t+=h;
  for(let i=s.jobs.length-1;i>=0;i--){
   const j=s.jobs[i],e=j.e;
   if(j.gone||e&&!good(e)){j.pic.t=j.pic.l;s.jobs.splice(i,1);continue}
   if(e){j.pic.X=e.x;j.pic.Y=e.y-e.cy}
   if(j.pic.t>=j.at&&!land(j)){j.pic.job=0;s.jobs.splice(i,1)}
  }
  for(let i=fx.length-1;i>=0;i--)if(fx[i].t>=fx[i].l)fx.splice(i,1)
 }
 function fire(e,x,y,t,q,shot){
  fromTip('yan',x,y,.48,shot);ignite(e,t);
  if(q>=3){
   const b=nearOne(x,y,165,b=>b!==e);
   if(b){show('yan',x,y,.34,1,b.x,b.y-b.cy);ignite(b,t)}
  }
  if(q===4){
   const g=floorY(x,e.y-12);
   if(g!==null&&g>-9e4&&abs(g-e.y)<125)ground(show('wall',x,g,1.6,82),3,.12)
  }
 }
 function chain(e,d,q){
  const hit=new Set(),cap=min(6,(q>=3?3:2)+bv('z6'));
  let x,y,b=e,prev=null;
  SND.play('zap',.46,1.15,pan(e.x));
  while(b&&hit.size<cap){
   const X=b.x,Y=b.y-b.cy,wet=b.soak>0;
   const bolt=b===e?fromTip('lei',X,Y,.43):show('lei',x,y,.43,0,X,Y,-.018*hit.size);
   bolt.first=b===e;bolt.to=b;bolt.from=alive(prev)?prev:null;prev=b;
   hit.add(b);eb(b,d*(wet?1.7:1)*(bl('z6')?1.3:1),{nc:7,stag:wet?1.4:.6});
   if(alive(b)&&b.burn>0)overload(b);
   x=X;y=Y;b=hit.size<cap&&nearOne(x,y,wet?300:220,c=>!hit.has(c))
  }
  if(q===4)soak(e,2)
 }
 function crack(e,d,q){
  const s=P.ciz,x=e.x,y=e.y-e.cy,m=s.ice.get(e);
  if(!(m>T&&e.frost>0)){
   chill(e,.5);if(alive(e)&&e.frost>0)s.ice.set(e,T+3.4);
   show('bing',x,y,.22,22);return
  }
  s.ice.delete(e);e.frost=max(0,e.frost-.5);
  show('bing',x,y,.3,q>=3?98:54);SND.play('ice',.58,1.3,pan(x));
  eb(e,d,{nc:6});if(q>=3)area(x,y,98,b=>{if(b!==e){eb(b,d*.5,{nc:6});if(q===4)chill(b,.5)}})
 }
 function flower(x,y,d,q){
  show('hua',x,y,.44,128);
  area(x,y,128,b=>{eb(b,d);if(q>=3)soak(b,2)});
  if(q===4)heal(2)
 }
 function fly(k,e,d,q,x,y,shot){
  const first=good(e)?e:nearOne(x,y,220,()=>true);if(!first)return;
  flight(k,first,d,0,shot);
  if(q>=3){const b=nearOne(x,y,240,b=>b!==first);if(b)flight(k,b,d,.04,shot)}
 }
 function build(s,q){
  if(af('ji')){
   s.fast=min(5,s.fast+1);s.beat=T+1.4;
   if(s.fast===5&&q>=3){ink(1);if(q===4)rage(1)}
  }
  if(af('hu')&&!s.shell&&++s.charge>=af('hu')){
   s.charge=0;s.shell=true;show('hu',P.x,P.y-48,.4,55)
  }
 }
 // Hit-only rewards use the state from just before the blow. This matters for
 // a first strike, a guard break and a body which has already become a corpse.
 function broken(e){
  if(af('po')&&cw().q>=3&&!P.dead){ink(3);if(cw().q===4)tally(e,1)}
 }
 function hit(e,A,a,o,kill,fin,back,first,low,heavy){
  if(muted||P.dead||o.sh||o.el||o.sk||e.ill||!cw().q||cw().q===5||!cw().af.length)return;
  const s=P.ciz,q=cw().q,high=q>=3,god=q===4,x=e.x,y=e.y-e.cy,hand=!o.pj,
   last=o.fi||a;
  if(af('lao')&&(hand||run.w==='juan'||o.ciShot?.k==='gArrow'||o.ciShot?.k==='dCord')&&alive(e)){
   P.lao=P.laoE===e?min(10,P.lao+1):0;P.laoE=e;
   if(high&&P.lao===10){tally(e,1);if(god)rage(1)}
  }
  if(high){
   if(af('lin')&&low)rage(1);
   if(af('shou')&&fin&&!last?.ciEnd){if(last)last.ciEnd=1;ink(3);if(god)rage(3)}
   if(af('xian')&&first){tally(e,1);if(god&&alive(e))e.chl=max(e.chl,1)}
   if(af('chang')&&abs(x-P.x)>=105){tally(e,1);if(god)soak(e,1)}
   if(af('bei')&&back){tally(e,1);if(god)chill(e,.5)}
   if(af('wei')&&fin&&readyOnce('wei')){
    let other=nearOne(x,y,155,b=>b!==e);
    if(other){tally(other,1);if(god){const b=nearOne(x,y,155,b=>b!==e&&b!==other);if(b)tally(b,1)}}
   }
  }
  if(hand&&af('yue')&&!P.gr&&P.air>0&&P.yue_<af('yue')&&!a?.yue){
   if(a)a.yue=1;P.air--;if(!P.yue_&&high){P.adc=0;if(god)P.ac=0}P.yue_++
  }
  if(hand&&af('zhen')&&heavy&&a&&!a.zh){
   a.zh=1;const d=af('zhen'),g=P.y;
   ground(show('zhen',x,g,.08),d,.02);
   if(god)ground(show('zhen',x,g,.25),d*.5,.18)
  }
  build(s,q);
  if(kill&&e.dead){
   if(high&&af('xue')){ink(3);if(god)rage(2)}
   if(god&&af('leng'))cutCd(cw(),.5);
   if(af('hua'))flower(x,y,af('hua'),q)
  }
  if(af('yu')&&fin&&readyOnce('yu'))fly('yu',e,af('yu'),q,x,y,o.ciShot);
  if(af('die')&&readyOnce('die'))fly('die',e,af('die'),q,x,y,o.ciShot);
  if(af('yan')&&readyOnce('yan'))fire(e,x,y,af('yan'),q,o.ciShot);
  if(af('xi')&&readyOnce('xi'))drawIn(e,af('xi'),high?2:1,god);
  if(!good(e))return;
  if(af('ying')&&++s.third===3){
   s.third=0;flight('ying',e,af('ying'));if(god)flight('ying',e,af('ying')*.5,.17)
  }
  if(af('gou')&&hand&&A.id===CHAIN[run.w][2]){
   const X=P.x+P.f*62;
   if((x-X)*P.f>16&&pull(e,X,P.y))arcs.push({x0:P.x+P.f*24,y0:P.y-58,x1:x,y1:y,t:0,l:.2,s:7,rope:1,ci:1});
   if(high)soak(e,2);if(god)drawIn(e,130,1,false);
   eb(e,af('gou'))
  }
  if(af('bing')&&good(e))crack(e,af('bing'),q);
  if(af('lei')&&good(e)&&readyOnce('lei'))chain(e,af('lei'),q)
 }
 // Mix with the three schools here, before the finisher consumes their marks.
 function marks(e,pc,fin,crit,lv){
  const q=cw().q;
  if(af('cui')&&(q>=3&&crit||q===4&&lv>=2||Math.random()*100<af('cui')*pc))ignite(e);
  if(af('han')){
   chill(e,af('han')*pc+(q>=3&&fin?1:0));
   if(q===4&&fin){const n=nearOne(e.x,e.y-e.cy,155,b=>b!==e);if(n)chill(n,1)}
  }
  if((bl('m1')||af('bao'))&&Math.random()<pc){
   soak(e,bl('m1')?4.5:af('bao'));
   if(af('bao')&&(q>=3&&fin||q===4&&lv>=2)){
    const b=nearOne(e.x,e.y-e.cy,155,b=>b!==e);if(b)soak(b,af('bao'))
   }
  }
 }
 function full(e){
  if(!af('ding')||secondary||!good(e))return;
  const t=af('ding');if(zbig(e))e.chl=max(e.chl,t);else if(!(e.frz>0))freeze(e,t,2);
  if(cw().q>=3)ink(2);if(cw().q===4)rage(2)
 }
 // Kill splashes still write 正. They cannot re-arm a word through a death
 // caused by fire, a flying edge or another secondary hit.
 let secondary=0;
 // Built-in follow-ups still use their original stagger, schools, ink and
 // hit feedback. Mute only the words, including passive bonuses and 正.
 let muted=0;
 function after(s,e,p,A,o){muted++;try{return pj(s,e,p,A,o)}finally{muted--}}
 function indirect(e,o){secondary++;try{return e.hurt(o)}finally{secondary--}}
 function write(e,n){secondary++;try{tally(e,n)}finally{secondary--}}
 function roll(c){
  if(!af('chuan')&&!af('yueyin'))return;
  const q=cw().q,S=c.thr||(c.thr=new Set());
  for(const e of foes){
   if(!good(e)||S.has(e)||abs(e.x-P.x)>=e.r+16||abs(e.y-e.cy-P.y+46)>=e.cy+30)continue;
   S.add(e);const x=e.x,y=e.y-e.cy;
   if(af('chuan')){
    tally(e,af('chuan'));if(q>=3)e.chl=max(e.chl,1);if(q===4)ink(2);
    FX.add({s:'line',x,y,vx:P.f*420,r:0,k0:.9,k1:.3,ky:2.4,l:.2,c:C_INK,z:2});SND.play('cut',.4,1.5,pan(x))
   }
   if(af('yueyin')){
    show('yueyin',P.x+P.f*81,P.y-53,.44,0,x-P.f*48,y-10);
    eb(e,af('yueyin'));if(q>=3)soak(e,2);if(q===4)tally(e,1)
   }
  }
 }
 function guard(d){
  const s=P.ciz,q=cw().q;
  if(q===4&&af('lin')&&run.hp<maxHp()*.4)d*=.85;
  if(af('hu')&&s.shell&&!run.cur){
   s.shell=false;d*=.5;show('hu',P.x,P.y-48,.46,92);
   if(q>=3)ink(5);if(q===4)area(P.x,P.y-48,92,b=>eb(b,12));
   SND.play('clash',.42,1.35)
  }
  return d
 }
 function hurt(src){
  const q=cw().q;
  P.ciz.fast=0;
  if(af('fan')&&src?.hurt&&good(src)){
   tally(src,af('fan'));if(q>=3)src.chl=max(src.chl,1);if(q===4)ink(4);
   FX.ink(src.x,src.y-src.cy,-PI/2,10,320,{sp:1.2})
  }
  const r=af('ci');if(!r||run.hp<=0)return;
  show('ci',P.x,P.y,.45,r);
  area(P.x,P.y-34,r,e=>{
   if(abs(e.y-P.y)>85)return;
   eb(e,ciSpikes(q),{stag:1.5});if(!alive(e))return;
   if(q>=3&&small(e))freeze(e,.7,2);
   if(q===4)tally(e,1)
  })
 }
 function parry(){
  const q=cw().q;
  if(q>=3&&af('leng'))cutCd(cw(),.5);
  if(af('zhong')){P.zhg=af('zhong');if(q>=3)P.pg=0;if(q===4)heal(2)}
 }
 function slain(){
  if(!af('chu'))return;
  for(const w of run.ws)cutCd(w,w.cd*(w===cw()?af('chu')*.01:cw().q===4?1:cw().q===3?.5:0));
  SND.play('chime',.7,1.4);FX.say(P.x,P.y-146,'技',4,1)
 }
 function edge(f){
  wave_(f,af('jq'),38,{r0:rnd(-.3,.3)});
  shots[shots.length-1].ciWave=cw().q
 }
 function wave(s,e,p){
  if(eb(e,s.d*(p[3]??1),{x:p[0],y:p[1],dir:s.f})&&s.ciWave>=3&&alive(e))e.chl=max(e.chl,.5)
 }
 return {fresh,reset,step,forget,good,source,detached,get past(){return past},get muted(){return muted},after,broken,hit,marks,full,indirect,write,roll,guard,hurt,parry,slain,edge,wave}
})();
