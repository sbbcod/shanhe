'use strict';
/* 兵器装銮。局部横轴沿兵器，纵轴横过杆身，第三轴朝外。图案只写顶点，不动骨骼。
   seat: head 到握点的距离，r 到外轮廓，z 到器面，k 雕件比例。宽器传真实横轴。
   新笔从 PENS 读尺寸，只需登记座和一支神品画法。 */
const WEN=(()=>{
 const seats={
  lang:{head:57,r:3.6,z:4.1,k:1},dou:{head:50,r:5,z:5.6,k:1.1},
  fei:{head:55,r:3.4,z:4,k:.96},zhu:{head:57,r:3.7,z:4.4,k:1},
  pan:{head:34,r:3.3,z:4,k:.79},quan:{head:0,r:6,z:6,k:.69},
  yin:{head:62,r:16,z:13,k:1},shan:{head:46,r:3,z:3.2,k:.84},
  bian:{head:12,r:3,z:3.5,k:.78},juan:{head:0,r:13,z:5,k:.78},
  mo:{head:29,r:10.5,z:7.6,k:.82},san:{head:49,r:4,z:4,k:.86},
  suan:{head:40,r:14,z:3.9,k:.94},
  cai:{head:13,r:3.5,z:2.8,k:.64},dou2:{head:6,r:6,z:7,k:.8},
  chi:{head:22,r:6,z:3,k:.84},gong:{head:0,r:3,z:3.4,k:.75},
  yanchui:{head:0,r:14,z:9,k:1}
 };
 const gold=0xf4b743,pale=0xffedaa,bronze=0xa96227,teal=0x186760,sea=0x23bda6,
       jade=0x93f2d3,ivory=0xfff7d7,blue=0x31447f,ink=0x211829,black=0x120f21,
       iris=0x9055aa,lilac=0xe2b2ff,silver=0xd9eaff;
 // Reused pen. Each section is a four-sided ridge, with its own width and lit face.
 let M,X,Y,Z,O,unit,base,time,beat,r,z,uv,rail;
 const col=[0,0,0];
 function metal(c,i=0,light=0){
   col[0]=(c>>16)/255;col[1]=((c>>8)&255)/255;col[2]=(c&255)/255;
   M.id=62+i;M.gw=base+light;M.sp=(c===gold||c===pale||c===silver)?.64:.28;
 }
 function vertex(x,y,h,a,b,c,power){
   M.r=col[0]*power;M.g=col[1]*power;M.b=col[2]*power;
   M.v(O[0]+unit*(X[0]*x+Y[0]*y+Z[0]*h),O[1]+unit*(X[1]*x+Y[1]*y+Z[1]*h),
       O[2]+unit*(X[2]*x+Y[2]*y+Z[2]*h),
       X[0]*a+Y[0]*b+Z[0]*c,X[1]*a+Y[1]*b+Z[1]*c,X[2]*a+Y[2]*b+Z[2]*c,uv[0],uv[1]);
 }
 // p = (x,y,half-width) samples. dy is measured outwards from the guard.
 function stroke3(c,h,p,s=1,dy=0,dx=0,i=0,light=0){
   metal(c,i,light);
   for(let j=0;j<p.length;j+=3){
     const a=j===0?j:j-3,b=j+3===p.length?j:j+3,
        x=dx+p[j],y=s*(dy+p[j+1]),w=p[j+2],u=s*(p[b+1]-p[a+1]),v=p[a]-p[b],
        l=1/(Math.sqrt(u*u+v*v)||1),nx=u*l,ny=v*l,k=M.n;
     vertex(x+nx*w,y+ny*w,h,nx,ny,.38,.51);
     vertex(x,y,h+w*.73,-nx*.24,-ny*.24,1,1.18);
     vertex(x-nx*w,y-ny*w,h,-nx,-ny,.38,.77);
     vertex(x,y,h-w*.65,0,0,-1,.57);
     if(j)for(let e=0;e<4;e++){const f=(e+1)%4;M.q(k-4+e,k-4+f,k+f,k+e)}
   }
 }
 // Faceted inset or sculpted boss. Specular face is eccentric, never a flat printed dot.
 function cab(c,x,y,h,w,b,d,i=0,light=0){
   metal(c,i,light);const k=M.n;
   vertex(x-w*.2,y+b*.18,h+d,-.15,.28,1,1.2);
   vertex(x,y,h-d,0,0,-1,.55);
   for(let j=0;j<8;j++){
     const a=j*PI*.25,n=cos(a),m=sin(a);
     vertex(x+n*w,y+m*b,h,n,m,.4,.65+.19*m);
     const u=k+2+j,v=k+2+(j+1)%8;
     M.t(k,u,v);M.t(k+1,v,u);
   }
 }
 function jewel(x,y,h,size,c,gl=0){
   cab(ink,x,y,h,size*1.24,size*1.16,.82,2);
   cab(c,x,y,h+.9,size,size*.91,1.15,3,gl);
 }
 function loop(c,x,y,h,w,b,thick,part=1,light=0){
   metal(c,part,light);const k=M.n;
   for(let j=0;j<12;j++){
     const a=j*PI/6,n=cos(a),m=sin(a),v=k+3*j,u=k+3*((j+1)%12);
     vertex(x+n*(w-thick),y+m*(b-thick),h,-n,-m,.5,.63);
     vertex(x+n*(w-thick*.46),y+m*(b-thick*.46),h+thick*.64,0,0,1,1.1);
     vertex(x+n*w,y+m*b,h,n,m,.35,.78);
     M.q(v,u,u+1,v+1);M.q(v+1,u+1,u+2,v+2);M.q(v+2,u+2,u,v);
   }
 }
 function axes(o,d,n,along,S){
   X=d;
   if(n)Y=n;
   else{
     const h=Math.hypot(d[0],d[1]);
     Y=h>.001?[d[1]/h,-d[0]/h,0]:[0,-1,0];
   }
   Z=nrm(crs(X,Y));if(Z[2]<0){Z[0]*=-1;Z[1]*=-1;Z[2]*=-1}
   O=mad3(o,d,along*S);
 }
 const pair=[1,-1];
 // On frames the inset lives on a rail. Leave the four charge marks and seven bead rows clear.
 function inset(){
   if(!rail)return;
   O=mad3(O,Y,unit*(r+1.2),Z,unit*z*.33);
   unit*=.74;
 }
 // 良：矩尺般齐整的铜榫，有两道外翻的唇口。
 function tenon(){
   for(const s of pair){
     stroke3(bronze,z*.62,[-6,-1,1.3,-6,2.4,2.1,-3,3,1.95,2,3,1.95,4,2.3,1.8,4,-1,1.2],s,r);
     stroke3(pale,z*.62+1.25,[-5,1,.4,-4,2.8,.8,2,2.8,.8,4,1,.4],s,r,0,1);
   }
   inset();cab(gold,-1,0,z+.3,3.5,3.1,1.5,1);
 }
 // 珍：同一方青白玉，随器形取势。以一处留白或一片阔面为主。
 const jades={
   lang:'cloud',dou:'carp',fei:'cicada',zhu:'lotus',pan:'carp',quan:'disc',
   yin:'lotus',shan:'lotus',bian:'carp',juan:'cloud',mo:'carp',san:'cicada',suan:'disc',
   cai:'cicada',dou2:'lotus',chi:'cloud',gong:'carp',yanchui:'disc'
 };
 function carving(w,side){
   const type=w==='pan'&&side?'cicada':jades[w];
   if(type==='carp'){
     // 鱼首朝前，分尾如剪，腹下留一道透水的缝。
     stroke3(teal,z*.62,[-11,3,1.7,-6,5,2.5,0,7,5.5,5,6,4.7,10,3,.25],1,r);
     stroke3(jade,z*.62+2.6,[-10,3,.4,-4,7,1.2,0,9,2.2,5,8,1.9,9,4,.2],1,r,0,1);
     stroke3(sea,z*.55,[-20,11,.18,-15,6,3.2,-10,3,1.9,-15,1,2.4,-21,-1,.14],1,r);
     stroke3(silver,z*.55,[-9,7,.1,-4,2,2.6,2,0,1.6,6,-1,.2],-1,r);
     cab(ink,4,r+5,z*.62+3.6,2.5,2.5,1.35,2);
     cab(ivory,4.7,r+5.6,z*.62+5,1.2,1.2,.7,3);
     stroke3(blue,z+.25,[-5,-1,.2,-3,2,2,2,3,2.5,7,1,1.4,10,0,.22],1,r+(rail?1.7:0));
   }else if(type==='lotus'){
     // 三瓣莲。侧瓣反卷，中瓣上挑，花心嵌银。
     for(const s of pair){
       stroke3(teal,z*.58,[0,-1,1.6,s*5,2,3,s*10,6,3.2,s*13,12,.14],1,r);
       stroke3(jade,z*.58+1.85,[s*3,1,.15,s*8,3,1.6,s*12,9,.15],1,r,0,1);
     }
     stroke3(sea,z*.64,[0,-1,2,0,4,3,0,9,4.5,0,17,.18],1,r);
     stroke3(ivory,z*.64+3,[-1,4,.18,-1,9,1.3,0,15,.13],1,r,0,1);
     stroke3(teal,z*.58,[-9,6,.12,-6,2,1.9,0,0,3,6,2,1.9,9,6,.12],-1,r);
     jewel(0,r+1,z+.75,3.45,silver,.07);
   }else if(type==='cicada'){
     // 双翼向后收，翅脉只留一笔。头胸压在笔箍上。
     for(const s of pair){
       stroke3(teal,z*.6,[4,-2,1.8,0,2,2.2,-6,6,3.6,-14,8,3.8,-22,12,.1],s,r);
       stroke3(jade,z*.6+2.2,[0,2,.2,-7,7.4,1.8,-14,9.2,1.8,-21,11.8,.2],s,r,0,1);
       stroke3(silver,z*.53,[-1,2,1.6,-14,3,.14],s,r);
       cab(silver,4,s*(r-.7),z+.2,2.6,2.4,1.4,1);
     }
     stroke3(blue,z+1,[-13,0,.15,-4,0,3.2,4,0,4.2,8,0,.35]);
     jewel(1,0,z+3.7,3.1,sea,.06);
   }else if(type==='disc'){
     // 璧外有银边，璧孔必须透出底色。算盘配两颗悬珠，镇纸取圆环。
     const b=w==='quan'?8.7:7.1;
     loop(teal,0,r+b-1,z*.57,b+1.2,b,3.9);
     loop(jade,0,r+b-1,z*.57+2,b+.65,b-.5,1.9,2);
     for(const s of pair)stroke3(silver,z*.58,[s*11,0,.16,s*8,2,1.9,s*6,4,1.75,s*6,7,.3],1,r);
     if(w==='suan')for(const s of pair)cab(jade,9*s,-r-1.35,z*.55,2.8,3.5,2.2,1,.05);
     inset();jewel(0,0,z+1,3.2,sea,.08);
   }else{
     // 如意云，双涡一大一小，风尾从箍下翻出。
     stroke3(teal,z*.51,[-15,-1,.22,-10,2,2.1,-5,3,2.6,0,8,3.1,5,9,2.7,9,6,2.3,8,2,2.2,4,2,1.1],1,r);
     stroke3(jade,z*.51+1.7,[-13,0,.18,-5,3.8,1.1,0,9.4,1.35,5.5,10,1.15,8,6,.42],1,r,0,1);
     cab(jade,-5,r+4,z*.7,4,4.2,2.7,1);
     stroke3(silver,z*.4,[-10,6,.13,-5,3,2,1,1,2.1,4,-1,1.1],-1,r);
     cab(blue,0,0,z,6,3.8,1.6);jewel(1,.2,z+1.5,2.7,jade,.09);
   }
 }
 // 绝。每行从左至右是鼻端、鼻尖高度、开口、腮深、比例和后冠。
 // Mouth opens along +X. Cast the cheek and jaw as separate volumes, with
 // a dark throat between them. Keep the teeth and iris on the same part ID
 // as the cheek, so the outline pass cannot close up the small gaps.
 const soot=0x150f20,honey=0xe99122,patina=0x174b50;
 const beasts={
   cai:[14,7,5.8,1,.67,()=>{ // 飞廉，风耳向后叉出
     stroke3(gold,0,[-6,5,4,-12,11,4,-20,17,2.6,-25,24,.1]);
     stroke3(patina,1,[-9,6,2,-16,6,3.5,-24,10,.1]);
     stroke3(pale,2,[-10,10,1.2,-18,16,1,-24,23,.1]);
   }],
   bo:[11,8,5,2,.69,()=>{ // 驳，额上短独角和下翻的马鬃
     stroke3(pale,0,[-3,8,4,1,16,2,0,23,.1]);
     stroke3(honey,0,[-6,8,5,-15,10,4.5,-21,7,2.7,-25,1,.1]);
     stroke3(soot,2,[-9,7,1.6,-16,7,1.5,-20,5,.1]);
   }],
   dou2:[13,7.2,5,0,.86,()=>{ // 螭吻，鳃鳍向上卷，鱼口吐线
     stroke3(patina,0,[-6,3,4,-11,10,5,-12,17,4,-18,22,.1]);
     stroke3(gold,1,[-10,5,2,-14,13,2.5,-15,18,1.8,-21,21,.12]);
     stroke3(pale,1.2,[-4,9,3.4,-6,15,2.4,-4,22,.1]);
     stroke3(honey,0,[-8,1,3,-16,0,3,-20,5,.1]);
   }],
   chi:[15,7,5,1,.85,()=>{ // 夫诸，双枝四角，朝尺端的日轮
     for(let i=0;i<2;i++){
       const x=i*10,y=i*5;
       stroke3(gold,.5,[-5-x,7,2.7,-11-x,13+y,2.5,-17-x,14+y,1.9,-21-x,22+y,.12]);
       stroke3(pale,1.4,[-11-x,13+y,1.9,-12-x,19+y,1.6,-10-x,24+y,.1]);
     }
     stroke3(patina,0,[-8,4,2.9,-16,6,3.4,-22,4,.1]);
   }],
   gong:[14,8.7,4.8,1,.82,()=>{ // 金翅大鹏，翎冠向后，喙尖下勾
     stroke3(honey,0,[-5,6,4.4,-13,14,4,-22,17,2.6,-28,22,.15]);
     stroke3(pale,2,[-10,12,1.2,-18,16,1.5,-27,21,.13]);
     stroke3(patina,0,[-9,5,3.6,-18,7,3.6,-24,11,.12]);
     stroke3(gold,5,[9,6,2,14,5,2.6,16,1,1.7,14,-3,.12]);
   }],
   yanchui:[11,8,6.7,3,.87,()=>{ // 白虎，折耳，三道墨斑咬进白鬃
     stroke3(ivory,0,[-8,0,6,-12,9,5,-11,18,4,-17,23,.1]);
     stroke3(gold,.5,[-4,8,4,-5,15,5,1,16,.1]);
     stroke3(ivory,0,[-7,-3,4,-12,-10,4,-17,-14,.2]);
     for(let i=0;i<3;i++)stroke3(soot,3,[-15,3+i*5,.3,-12,4+i*5,1.8,-6,3+i*5,.1]);
   }],
   lang:[15,6.8,5.9,1,.99,()=>{ // 睚眦，剑脊长角
     stroke3(honey,0,[-4,8,3.7,-10,13,3.5,-18,16,2.4,-27,21,.1]);
     stroke3(pale,1.8,[-7,13,1.2,-15,16,1,-26,21,.12]);
     stroke3(gold,0,[-7,5,5,-15,7,3.4,-22,11,.12]);
   }],
   dou:[10,10,6,3,1.12,()=>{ // 狻猊，沉重的三卷鬃
     for(let j=0;j<3;j++){
       const x=j===1?-14:-9,y=12-8.5*j;
       cab(patina,x,y,-.8,7.4,7.6,1.6);
       loop(gold,x,y,.5,6.9,6.9,3.45);
     }
   }],
   fei:[16,9,4.7,0,.96,()=>{ // 螭吻，分水鱼尾
     stroke3(patina,-.2,[-6,1,5.9,-15,4,5.1,-19,9,5,-22,19,.12]);
     stroke3(gold,1,[-8,6,3,-16,11,3.1,-22,19,.11]);
     stroke3(gold,0,[-7,1,4.5,-14,-5,4,-24,-9,2.1,-29,-15,.12]);
     stroke3(pale,2.2,[-9,1,1,-18,-6,1.3,-28,-14,.08]);
   }],
   zhu:[13,7,5.2,1,1,()=>{ // 麒麟，火焰卷角
     stroke3(gold,0,[-6,7,4,-11,14,4,-8,19,3,-9,24,2,-14,27,.1]);
     stroke3(pale,1.6,[-10,11,1,-14,17,2.2,-14.5,22,.1]);
     stroke3(honey,0,[-7,4,4,-16,7,4,-23,16,.12]);
   }],
   pan:[13,6,4.8,1,.85,()=>{ // 右管獬豸，独角如判笔
     stroke3(gold,0,[.5,8,3.6,-3,14,3.6,-7,23,1.8,-15,28,.13]);
     stroke3(pale,1.6,[-3,12,1,-6,20,1.6,-14,27,.08]);
   }],
   left:[10,7.6,5.8,3,.86,()=>{ // 左管狴犴，圆耳虎颊
     cab(gold,-9,10,0,6.6,7,2.4);cab(soot,-10,11,1.8,3.5,3.5,1.4);
     stroke3(honey,.2,[-8,2,4.8,-13,2,6.3,-18,-2,3,-21,-7,.12]);
     for(let i=0;i<2;i++)stroke3(soot,4,[-18+i*4,4+i*2,1.7,-14+i*4,-1,.13]);
   }],
   quan:[10,8,8.2,1,.75,()=>{ // 蒲牢，张口吼，颔下垂钟
     stroke3(gold,.2,[-6,6,3,-10,12,3,-7,17,2,0,18,.12]);
     stroke3(honey,0,[-6,-4,1.6,-6,-10,3.6,-6,-15,5,-6,-18,7.5]);
     stroke3(pale,2.9,[-13,-17,1.2,1,-17,1.2]);
     cab(soot,-6,-19,0,2.3,2.9,1.1);
   }],
   yin:[12,6.5,4.5,1,.97,()=>{ // 赑屃，龟背负印
     shell(honey,0,[-18,-6,4,-14,-10,12,-8,-11,16,0,-10,16,5,-6,10]);
     stroke3(pale,2,[-17,3,1,-13,11,1.6,-7,15,1.5,0,15,1.4,5,10,.6]);
     stroke3(soot,2.4,[-12,11,.8,-8,8,1,-10,0,.58]);
   }],
   shan:[13,6.8,5,1,.89,()=>{ // 白泽，羽扇冠
     for(let j=0;j<3;j++){
       const x=-26+j*9,y=8+j*8;
       stroke3(j===1?patina:gold,0,[-5,4,3.5,x*.73,y*.76,4.5,x,y,.2]);
       stroke3(pale,2,[-6,6,.2,x*.72,y*.76,1.3,x,y,.09]);
     }
   }],
   bian:[15,6,4.6,0,.87,()=>{ // 囚牛，回环如琴轸
     loop(gold,-13,11,0,10.5,10,3.8);
     stroke3(pale,.9,[-9,14,.2,-13,8,1.6,-14,4,2,-8,0,1.9]);
   }],
   juan:[11,10,5,1,.86,()=>{ // 角端，高额玉角，长吻上扬
     stroke3(gold,.6,[-4,8,4,-8,15,4,-5,22,2,1,23,.08]);
     stroke3(patina,0,[-6,4,3.5,-14,4,3.5,-19,8,.1]);
     stroke3(pale,1,[6,6,2,11,11,2.3,10,16,1.8,14,19,.1]);
   }],
   mo:[11,7,5,2,.85,()=>{ // 椒图，螺壳封墨
     cab(patina,-11,8,-.1,9.7,10,2);
     stroke3(gold,1,[-8,4,.5,-15,4,2,-19,9,2.7,-15,16,2.3,-10,21,2.3,-5,20,1.8,0,9,.4]);
     cab(pale,-12.5,10,2,2.6,2.9,1.2);
   }],
   san:[14,9,5.2,0,.95,()=>{ // 避水兽，背后一道浪钩
     stroke3(gold,.2,[-4,7,3.5,-9,13,3.7,-18,15,3.4,-24,11,2.6,-24,5,2,-20,4,.13]);
     stroke3(patina,-.6,[-6,5,4,-15,11,3,-19,8,.1]);
     stroke3(pale,2,[-4,8,1,-10,15,2,-19,16,1.2,-24,12,.2]);
   }],
   suan:[11,8.6,5.4,2,.87,()=>{ // 貔貅，方孔钱冠
     for(let j=0;j<4;j++){
       const u=j<2?1:-1;
       stroke3(gold,.4,[-12+(j%2?10*u:0),10+(j%2?0:10*u),2.7,
                        -12+(j%2?0:10*u),10+(j%2?-10*u:0),2.7]);
     }
     stroke3(patina,.6,[-7,3,3,-18,0,3.4,-26,1,.1]);
   }]
 };
 // One cross-section per change in silhouette: axial position, bottom, top.
 function shell(color,h,p){
   metal(color);const b=M.n;
   for(let j=0;j<p.length;j+=3){
     const x=p[j],lo=p[j+1],hi=p[j+2],k=M.n;
     vertex(x,lo,h,0,-.55,.7,.64);
     vertex(x,lp(lo,hi,.64),h+1.5,-.13,.04,1,1.09);
     vertex(x,hi,h,0,.52,.8,.94);
     vertex(x,(lo+hi)/2,h-2,0,0,-1,.45);
     if(j)for(let i=0;i<4;i++){const q=(i+1)%4;M.q(k-4+i,k-4+q,k+q,k+i)}
   }
   M.q(b,b+1,b+2,b+3);M.q(M.n-1,M.n-2,M.n-3,M.n-4);
 }
 // Large iris set in a single dark socket. A black pupil holds up at 1x.
 function enamel(c,x,y,h,a,b){
   metal(c);M.sp=.04;
   const k=M.n;
   vertex(x,y,h+.37,0,0,1,1);
   for(let i=0;i<10;i++){
     const u=cos(i*PI*.2),v=sin(i*PI*.2);
     vertex(x+a*u,y+b*v,h,.16*u,.16*v,1,1);
     M.t(k,k+1+i,k+1+(i+1)%10);
   }
 }
 function beast(F,w,side,op){
   const animal=w==='pan'&&side?'left':w==='cai'&&side?'bo':w;
   const [snout,rise,gap,cheek,k,crown]=beasts[animal]||beasts.lang;
   const S=F.sc,ob=M.ob??.24;
   const cat=animal==='dou'||animal==='left'||animal==='suan'||animal==='yanchui',
         long=animal==='fei'||animal==='bian'||animal==='juan'||animal==='chi'||animal==='dou2',
         fanged=animal==='lang'||animal==='pan'||animal==='left'||animal==='zhu'||animal==='cai'||animal==='gong';
   // The seal cuts on its -N face. The stand for a framed object sits just
   // outside the reading area. Angle the relief to meet the projected shaft.
   let d=X,up=Y,front=z*unit,back=F.f||1;
   if(w==='yanchui'){
     // Bite back towards the last link. Keep the ink well open at the centre.
     O=mad3(O,X,-22.5*S);d=[-X[0],-X[1],-X[2]];
     front+=(3+7*abs(X[2]))*S;
   }
   else if(w==='dou2')O=mad3(O,X,18.7*S,Y,2.4*S);
   else if(w==='chi'){
     stroke3(honey,.4,[1,5,1,6,7,2.6,14,7,2.7,22,6,.1]);
     O=mad3(O,X,9*S,Y,13.3*S);
   }
   else if(w==='yin'){
     d=[-Y[0],-Y[1],-Y[2]];up=X;
     // The red cutting face must remain legible when it turns towards us.
     const turn=ss(.3,.97,abs(Y[2]));
     O=mad3(O,X,turn*12*S);
     front+=8*S*turn;
   }
   else if(w==='juan'){
     // Ride the outside scroll roller, including its end cap, as the page opens.
     const span=18.6*(.55+.45*op)*(1-.78*ss(0,.6,F.gk||0));
     O=mad3(O,Y,17*S,X,span*S);
     front+=8*S;
   }
   else if(rail){
     // Keep the chin on the upper rim, clear of the charge marks and beads.
     // The ink is held close to the hat, so use its outer corner.
     O=mad3(O,Y,r*unit+(w==='mo'?9:7)*S,X,(w==='mo'?13:1)*S);
     front+=S*(abs(Y[2])*8+abs(X[2])*6);
   }
   else if(w==='san'){
     const open=ss(.12,.83,op);
     O=mad3(O,X,open*20*S);
     front+=open*25*S;
   }else if(w==='quan'){O=mad3(O,X,-1.3*S);front+=abs(X[2])*6*S}
   else if(w==='shan')O=mad3(O,X,-2*S);
   else if(w==='bian')O=mad3(O,X,2*S);
   const dx=d[0],dy=d[1]+ob*d[2],l=Math.hypot(dx,dy);
   if(w==='yin'||rail||w==='juan'||w==='shan'||w==='cai'||w==='gong'||w==='yanchui')back=dy*up[0]-dx*(up[1]+ob*up[2])<0?-1:1;
   else if(!F.bare&&(w==='dou'||w==='fei'||w==='bian'))back*=-1;
   if(w==='cai'&&!F.bare)back*=-1;
   const a=l>.02?dx/l:back,b=l>.02?dy/l:0;
   // The moon sits 10 units above the slab. As it turns edge-on, slide
   // the relief back along the projected chain, keeping the jaw on the ring.
   if(w==='yanchui'){
     const shift=10*(a*Z[0]+b*(Z[1]+ob*Z[2]))+21-22.5*l;
     O=mad3(O,[a,b,0],cl(shift,0,13)*S);
   }
   X=[a,b,0];Y=[b*back,-a*back,0];Z=[0,-ob,1];unit=S*k;
   O=mad3(O,Z,front);
   crown();
   // Cut the lower jaw to match the animal. Keep a dark gap below the teeth.
   const chin=cat?4:long?-1:0,brow=cat?2:long?-1:0;
   shell(soot,1.55,[-10,-3,5,-5,-gap,7,3,-gap-.5,5,snout-1,-gap+1,3]);
   shell(gold,2.6,[-9,-5,0,-4,-gap-3-cheek,-gap+2,3,-gap-3-chin,-gap,
                   snout-2,-gap-1-chin,-gap+1.5,snout,-gap+1-chin,-gap+2.5]);
   if(animal==='lang')stroke3(honey,2.4,[-3,-4,2.3,-6,-9,2.2,-13,-13,.12]);
   else if(animal==='zhu')stroke3(honey,2.4,[-3,-5,2.3,-4,-11,2.5,0,-16,2.1,-4,-19,.15]);
   shell(gold,3,[-12,-2,6,-8,-5-cheek,11,-4,-3,12+brow,0,1.5,10.5+brow,
                  5,2,6.8+brow,snout-2,2.4,rise+1,snout,3.6,rise]);
   if(cat)stroke3(honey,4.5,[-10,6,1,-11,-2,3.3,-7,-8,2.7,-3,-10,.2]);
   else if(long)stroke3(patina,4.8,[-16,4,.14,-11,-.3,2,-6,-5,.25]);
   // One continuous ivory bridge against the darker muzzle. No whiskers.
   stroke3(soot,4.6,[.5,8+brow,.8,5,5.7+brow,1.55,snout-1,rise-1,.4]);
   stroke3(pale,5.65,[-10,10.7,.22,-3,11.9+brow,1.35,4.5,7.4+brow,1.25,snout-1,rise+.5,1]);
   enamel(soot,snout-.55,rise-1,6,cat?2.9:2.16,cat?2.45:1.8);
   const width=(snout-1)/3;
   metal(ivory);M.gw=base+.09;M.sp=.07;
   for(let i=0;i<3;i++){
     const x=.2+i*width,m=M.n;
     vertex(x,2.35,5,0,.25,1,1);
     vertex(x+width*.86,2.6,5,.1,.25,1,1);
     const fang=i===2||cat&&i===0;
     vertex(x+width*(fanged?.36:.56),fang?-gap+.75:-gap*.37,5.5,.1,-.24,.96,.97);
     M.t(m,m+1,m+2);
   }
   // A lowered brow for the biting beasts; a raised arch over the shell and fish.
   const e=cat?-3:long?-5.2:-4.1,t=cat?5.85:long?4.45:4.96;
   enamel(soot,e,t,5.1,5.65,4.94);
   enamel(long||w==='yanchui'?0x96f8ff:cat?0xffeb96:0x56f7cc,e+.15,t,5.64,3.98,3.45);
   enamel(soot,e+1,t+.2,6.15,fanged?1.5:1.89,2.56);
   enamel(ivory,e-.5,t+1.29,6.6,.94,.96);
   if(fanged||cat){
     stroke3(soot,6.8,[e-7,t+6,.2,e-1,t+3.9,1.56,e+5,t+1.5,.95]);
     stroke3(pale,7.4,[e-8,t+7.2,.1,e-2,t+5.7,1.3,e+5,t+2.45,.6]);
   }else if(animal==='san'||animal==='quan'){
     stroke3(gold,6.6,[e-7,t+2,.1,e-2,t+4.4,1.8,e+3,t+3,1]);
   }
 }
 // 逸：四种残法各留一道缺口。偏紫的旧漆之上，用冷银、褪色符纸和灰绿老藤分材质。
 const damage={
   lang:'rivet',dou:'vine',fei:'shard',zhu:'seal',pan:'shard',quan:'rivet',
   yin:'rivet',shan:'shard',bian:'vine',juan:'seal',mo:'shard',san:'vine',suan:'seal',
   cai:'shard',dou2:'vine',chi:'seal',gong:'shard',yanchui:'rivet'
 };
 function ruin(w,side){
   const type=w==='pan'&&side?'seal':damage[w],f=sin(time*1.5);
   if(type==='rivet'){
     // 锔瓷：一面崩下，两片错位，亮钉横跨裂缝。
     stroke3(ink,z*.58,[-11,13,.15,-8,9,4.6,-7,4,5,-7,-2,4.1],1,r);
     stroke3(iris,z*.58,[1,17,.12,5,14,4.2,4,8,5.5,5,4,4.9,4,-1,4.1],1,r);
     stroke3(lilac,z*.58+2.8,[1,16,.1,6,14,1.7,8,11,.85,7,6,.12],1,r,0,1);
     stroke3(black,z*.58+3.1,[-1,0,1,-3.2,5,1,-.4,7.4,1,-2,11,.37],1,r);
     for(const y of [3,9])stroke3(silver,z*.58+4.3,[-6,-2,.9,-6,.8,1.2,2,1.8,1.2,2,.2,.8],1,r+y,0,1);
     stroke3(ink,z*.55,[-8,-1,2.7,-6,5,3.2,-3,8,2.6,3,8,1.8,6,12,.15],-1,r);
     stroke3(iris,z*.55,[8,-1,2,7,3,2.8,9,7,.1],-1,r);
     cab(lilac,10,r+16+f,z*.45,2,3.5,1.2,2,.1);
     stroke3(silver,z+1.4,[-4,-5,.15,-3,-1,.8,1,0,1,3,5,.1]);
   }else if(type==='seal'){
     // 封条：一条压住箍，一条脱胶折起，断角留在空中。
     const paper=0xffe9ce;
     stroke3(ink,z*.7,[4,-1,3.7,3,8,4,-4,12,4.2,-14,11+f,4.1,-19,16+f,3.8],1,r);
     stroke3(paper,z*.7+2.2,[4,0,2.4,3,8,2.7,-4,12,2.9,-14,11+f,2.8,-19,16+f,2.6],1,r,0,1);
     stroke3(iris,z*.7+4.4,[-6,12,.52,-9,12,1.9,-12,11+f,.62],1,r,0,2);
     stroke3(lilac,z*.7,[-20,15+f,2.5,-24,15+f,.2],1,r);
     stroke3(iris,z*.7,[-17,16+f,1.9,-20,21+f,.15],1,r);
     stroke3(ink,z*.57,[-6,-1,3,-6,5,3.5,-3,11,3.6,4,14+f,3.3],-1,r);
     stroke3(lilac,z*.57+2.1,[-6,0,1.95,-6,5,2.1,-3,11,2,4,14+f,1.95],-1,r,0,1);
     inset();
     stroke3(ink,z+1,[-6,-5,2.9,3,5,3.3]);
     stroke3(paper,z+3.2,[-6,-5,1.7,3,5,1.8],1,0,0,1);
     stroke3(iris,z+2.8,[6,-4,2.2,-4,5,2.9]);
     jewel(-1,0,z+4,2.55,lilac,.1);
   }else if(type==='shard'){
     // 断刃：斜贯的半截刀锋，一面切得齐，一面豁口，尖端另悬一块。
     stroke3(ink,z*.61,[-6,-2,3,-1,3,4.7,2,8,4.8,5,10,2.6,5,14,3.2,9,17,.1],1,r);
     stroke3(iris,z*.61+2.7,[-3,1,2.9,1,5,3,2,8,2.4,5,9,.35],1,r);
     stroke3(silver,z*.61+2.5,[-7,0,.14,-2,7,1.45,2,14,1.4,8,17,.15],1,r,0,1);
     stroke3(lilac,z*.61,[7,19+f,2.4,10,20+f,1.7,14,24+f,.15],1,r);
     stroke3(ink,z*.56,[-4,-2,3.9,-9,6,3.2,-15,11,3.2],-1,r);
     stroke3(iris,z*.56+2,[-5,0,2.1,-9,6,2.3,-15,11,1.7],-1,r,0,1);
     stroke3(silver,z*.56+2.8,[-11,5,.9,-7,9,.9],-1,r,0,2);
     inset();
     stroke3(black,z+1.2,[-11,4,.18,-5,0,2.4,1,-3,2,5,-7,.1]);
     jewel(-4,0,z+3,2.9,lilac,.11+.08*f);
   }else{
     // 蛀藤：虫眼通透，弯根钻出，尾梢翻成一片灰绿小叶。
     const leaf=0x8fbda3;
     loop(ink,-2,r+6,z*.59,8,7.1,3.65);
     stroke3(iris,z*.59+1.7,[-12,-1,.3,-10,7,1.9,-5,12,2,2,12,1.65,7,8,.13],1,r);
     stroke3(ink,z*.53,[-12,-1,.15,-7,3,2.7,0,6,2,6,5,2.3,8,10+f,2,4,15+f,1.4,1,14+f,.2],-1,r);
     stroke3(lilac,z*.53+1.6,[-7,2,.1,0,5,1.15,5,5,.9,8,8,.17],-1,r,0,1);
     stroke3(leaf,z*.5,[-6,11,1.4,-12,14+f,3.1,-19,15+f,.14],1,r);
     stroke3(leaf,z*.5,[0,7,.9,-4,12,2.7,-10,15,.16],-1,r);
     stroke3(ink,z+1.4,[-7,4,1.9,-5,0,2.3,1,-4,1.8,6,-4,.14]);
     jewel(3,0,z+1.8,2.5,lilac,.12);
   }
 }
 // 神。动态只读装束时钟。翅、角、飞白和山水留出可穿透的白地。
 const gods={
  cai(left){ // 比翼。刀脊是一只鸟的背，刃口作喙，双刀交剪时合成一对翅膀。
   const back=left?jade:ivory,tip=left?ivory:sea,lift=sin(time*1.8+(left?.4:0));
   for(let i=0;i<3;i++){
     const x=-21+10*i,y=19+5*i+lift*(1+i*.7);
     stroke3(i===1?teal:back,.8,[-3,1,3, x*.45,10,4.2, x*.85,y-4,2.9, x,y,.12]);
     stroke3(i===1?gold:tip,3,[-3,4,.3,x*.62,12,1.55,x,y,.09],1,0,0,1);
   }
   stroke3(gold,3,[-13,-1,.1,-6,4,3,2,6,2,9,7,.1]);
   stroke3(teal,3,[-8,-3,.1,-3,3,4.1,3,4,4.7,10,2,3,19,-1,.2]);
   stroke3(back,5.7,[-6,-2,.2,2,1,2.5,11,0,.9,23,-3,.1]);
   stroke3(pale,4,[8,4,2,16,3,1.65,23,-2,.1]);
   jewel(6,4,7,2.45,left?gold:jade,.26);
   stroke3(tip,1,[-1,-2,1.2,-7,-6,3,-17,-10+lift,.1]);
  },
  dou2(){ // 鲲。风车作鳃，尾在轮后分水，背上喷出两束水柱。
   const tail=2.8*beat;
   stroke3(teal,0,[-12,-1,4,-21,2,6,-27,7+tail,4.3,-31,8+tail,2]);
   for(const s of pair){
     const y=8+tail;
     stroke3(teal,.8,[-26,y,3.8,-31,y+7*s,5.6,-39,y+12*s,4,-46,y+17*s,.1]);
     stroke3(s>0?sea:jade,4,[-27,y,.25,-33,y+8*s,3.2,-41,y+14*s,1.8,-46,y+17*s,.1]);
     stroke3(ivory,6.8,[-30,y+5*s,.2,-36,y+11*s,1.35,-45,y+16.8*s,.1]);
   }
   stroke3(sea,2,[6,7,1,10,16,2.8,9,22+beat,3,4,26+beat,2,-2,23,.1]);
   stroke3(ivory,4,[10,13,.3,12,21,2,18,23+beat,2,23,20,.1]);
   for(let j=0;j<3;j++)cab(j===1?gold:jade,1+j*9,29-3*j+2*sin(time*1.6-j),3,1.55,2.35,1,2,.24);
   stroke3(teal,5,[18,0,.4,12,-5,4.4,4,-11,4.7,-6,-13+beat,2.6,-14,-17+beat,.1]);
   stroke3(ivory,8,[16,-2,.1,9,-7,2.5,2,-11,2,-12,-16+beat,.1]);
   stroke3(gold,5.4,[8,11,.3,11,13,1.25,18,13,1.6,26,10,.2]);
   cab(ivory,22.9,6.1,7.4,.9,.9,.5,2,.44);
  },
  chi(side,op,F){ // 夸父逐日。沿尺背奔跑，杖尖点地，伸手追原有的拍点日轮。
   const step=sin(time*2.35),hop=1.4*step*step,b=F.cBeat||0,origin=O;
   // Lean ahead of the hat brim and keep the planted foot on the ivory edge.
   O=mad3(O,X,7*unit,Y,.8*unit);unit*=.9;
   stroke3(teal,.4,[3,6,.2,8,9,3.4,15,7,1.7,20,8,2,27,6,.2]);
   // Back leg, trailing sash and peach staff.
   stroke3(teal,1,[22,18+hop,2.9,15,12+step,2.5,7,9,1.5,4,11,.1]);
   stroke3(gold,1,[11,6,.3,12,12,1.3,16,29+step,1.15,15,33,.15]);
   stroke3(jade,2,[21,20+hop,2.5,13,19,2,7,16+step,1.85,2,18+step,.12]);
   stroke3(teal,2,[23,23+hop,2.5,18,25+hop,2.2,13,20,1.6]);
   // Body leans toward the sun. The leading knee is high.
   stroke3(teal,3,[20,16+hop,2.6,24,22+hop,4.2,28,25+hop,3.6,31,27+hop,1.3]);
   stroke3(ivory,4,[20,17+hop,2.8,29,18+2*step,2.55,33,8,1.6,37,7,.4]);
   stroke3(gold,6,[18,18+hop,.3,22,17+hop,1.9,25,15+hop,.2]);
   stroke3(ivory,5,[26,24+hop,2.3,34,22+hop,1.96,41+b,15,1.24,45+b,13,.13]);
   stroke3(teal,3,[32,32+hop,2,25,33+hop,3,19,30+step,2,14,31+step,.15]);
   cab(gold,32,29+hop,4.5,3.9,4.6,2);cab(pale,33,29+hop,6.1,2.75,3.1,1.2,1);
   stroke3(ink,7,[31,31+hop,.6,35,30+hop,.94,36,29+hop,.1]);
   unit=F.sc;O=origin;
   for(let j=0;j<5;j++){
     const a=j*PI*.25-PI*.5,x=cos(a),y=sin(a),r=7.35+4.1*b,d=11.2+1.1*(j%2)+beat+3.5*b;
     stroke3(j%2?ivory:gold,0,[49.4+r*x,r*y,1.7,49.4+d*x,d*y,.1],1,0,0,1,.16+.4*b);
   }
   stroke3(jade,1,[11,-6,.15,18,-11,2.1,24,-9,2,32,-13,2.45,41,-6,.4]);
  },
  gong(side,op,F){ // 毕方。上弭单足、长颈、金喙；下弭拖三支火羽。
   const drift=beat*1.7+(F.gDraw||0)*2;
   if(side>0){
     stroke3(gold,3,[-8,8,.5,-4,9,1.8,1,0,1.65,5,-2,.25]);
     stroke3(teal,.6,[-15,4,.1,-6,9,5,2,10,4.3,7,16+drift,3,4,21+drift,4.8,1,22+drift,1.8]);
     stroke3(ivory,3.1,[-8,6,.2,0,7,3,4,12,2.6,5,17+drift,1.6,1,21+drift,.24]);
     stroke3(sea,1,[4,21+drift,2.4,11,19+drift,2.9,18,12,.12]);
     stroke3(pale,3.5,[4,22+drift,2.66,1,26+drift,2,-5,32+drift,.1]);
     stroke3(jade,4,[1,9,1.4,-7,14,3.9,-19,17+drift,.1]);
     stroke3(pale,6,[-4,13,.2,-9,16,1.5,-15,17+drift,.1]);
     cab(ink,4,21+drift,4,3.2,3.1,1.1);cab(gold,4,21.5+drift,5,2.04,1.95,.8,1,.28);
   }else for(let j=0;j<3;j++){
     const x=-7+j*15,y=17+j*4+drift;
     stroke3(j===1?teal:gold,1,[-2,0,2.7,x*.48,8,3.4,x*.58,y-5,3.8,x,y,.1]);
     stroke3(j===1?jade:ivory,3.6,[-1,3,.3,x*.52,10,2,x*.62,y-4,1.9,x,y,.1]);
   }
  },
  yanchui(side,op,F){ // 玄武。蛇沿龟甲的外沿行走，让出墨池里的月。
   const spin=F.ySpin||0,u=sin(time*1.38)*1.7+spin*2;
   for(const s of pair){
     for(const k of pair){
       const a=beat*k*1.3;
       stroke3(teal,3,[k*8,10,3,k*11,15,4,k*16,19+a,3,k*22,19+a,.1],s);
       stroke3(jade,6,[k*9,11,.3,k*14,17,2.3,k*21,19+a,.12],s);
       stroke3(pale,6.7,[k*8,12,.8,k*13,15,1.45,k*16,18+a,.12],s);
     }
     stroke3(ink,8,[12,9,2.8,17,10,3.8,22,6,3.9,22,1,1],s);
   }
   stroke3(gold,9,[11,-13,.2,18,-12,3,23,-6,3.2,23,4,3.3,16,13,3.1,9,17,2.6,4,18,.1]);
   stroke3(teal,10,[18,-12,.15,24,-5,2,23,5,2.45,16,13,2,6,16,3,-3,15,3.6,-8,19,3,-6,25+u,3.7,0,27+u,3.5,6,25+u,1.4]);
   stroke3(ivory,12,[19,9,.2,10,15,1.75,1,14,1.45,-6,15,1.4,-10,20,1.46,-7,26+u,.2]);
   shell(jade,12,[-5,23+u,26+u,0,22+u,31+u,6,23+u,29+u,10,24+u,26+u]);
   jewel(3,27+u,14,2.6,gold,.28);
   stroke3(gold,12,[8,25+u,1.1,14,24+u,.87,17,26+u,.1]);
   for(let i=0;i<3;i++){
     const a=time*.66+i*2.094,r=15.3;
     cab(i===1?gold:ivory,r*cos(a),r*sin(a),9.8,1.65,1.7,1,2,.14+.46*spin);
   }
  },
  lang(){ // 应龙：龙首咬住狼毫，两翼错开，金鳞从颈后向前亮起
   for(const s of pair){
     const y=s>0?beat*1.7:-beat;
     stroke3(teal,z*.53,[-1,-2,2.4,-7,5,4,-13,9+y,3,-23,11+y,2,-30,17+y,.1],s,r);
     stroke3(pale,z*.53+2.1,[0,0,.7,-10,8,1.3,-23,12+y,1,-29,16+y,.12],s,r,0,1);
     stroke3(jade,z*.55,[-2,-1,1,-11,3.6,2,-22,5+y,.12],s,r);
     stroke3(gold,z*.54,[3,1,1.4,6,7,2,4,12,.11],s,r);
   }
   // A second, curling silhouette around the shaft separates the dragon from the paired birds.
   stroke3(teal,z-.3,[-40,-7,.12,-37,-2,1.8,-32,1,2.7,-26,2,2.6,-22,-1,2.3,-21,-6,1.85,-25,-8,1.3,-28,-5,.2]);
   stroke3(gold,z+1.6,[-38,-2,.2,-33,2,.95,-27,3,1.2,-23,1,.65,-22,-4,.15]);
   stroke3(pale,z+1,[2,3,1.9,8,9,1.7,8,14,1.5,15,17+beat,.1]);
   cab(gold,1,0,z+.2,9,5.8,2,1);cab(ivory,7,0,z+1,6,3.2,1.9,2);
   jewel(2,1.5,z+2,2.1,teal,.16);
   for(let j=0;j<4;j++)cab(j%2?jade:gold,-6-j*4,0,z+.7,2.4,2,1.5,2,.24+.24*cos(time*2+j));
  },
  dou(){ // 旋龟：龟甲驮墨、鸟喙吐锋、蛇尾回钩
   const y=sin(time*1.35);
   stroke3(gold,z*.55,[-9,1,2.4,-18,5,2.8,-22,11+y,2.1,-19,15+y,1.6,-14,13+y,.24]);
   for(const s of pair)stroke3(jade,z*.58,[4,5,3,-1,10,3.6,-6,16+y,2.7,-13,18+y,.12],s);
   cab(teal,-1,0,z*.46,13,13,5.6);loop(gold,-1,0,z*.61,13,13,2.5);
   for(let j=0;j<6;j++){const a=j*PI/3+time*.26;cab(j%2?sea:jade,-1+7*cos(a),7*sin(a),z+1,3.45,3.7,1.35,1,.08)}
   cab(gold,-1,0,z+3,5,5,2,2);jewel(-1,0,z+5,2.7,ivory,.16);
   stroke3(pale,z*.68,[7,4,2,12,6,3.8,17,4,2,18,1,.2]);jewel(12,6,z*.68+2,1.25,ink);
  },
  fei(){ // 比翼鸟：一青一白，各展一翼，合成飞白的两笔
   for(const s of pair){
     const y=2.4*sin(time*1.9+s*.45);
     stroke3(s>0?blue:teal,z*.61,[-25,14+y,.11,-15,14+y,3,-8,10,4,-4,4,3,4,2,1],s,r);
     stroke3(s>0?ivory:jade,z*.61+2,[-30,18+y,.13,-17,16+y,2,-12,14+y,1.7,-6,7,.22],s,r,0,1);
     stroke3(pale,z*.65,[-26,6,.14,-13,7+y,2.2,-6,2,1.2],s,r);
     cab(s>0?ivory:jade,3,s*4,z,5,4,2.1,1);
     stroke3(gold,z+1,[4,4,2.1,10,5,1.2,17,8,.1],s);
     jewel(4,s*4,z+2.1,1.3,ink);
   }
  },
  zhu(){ // 毕方：独足扣杆，舒一簇长冠，保留朱砂原锋
   const f=2*beat;
   stroke3(gold,z*.62,[-13,0,1.5,-8,7,1.7,1,9,2.3,6,6,3,12,4,.2]);
   stroke3(sea,z,[-6,-2,2.4,0,4,4.7,0,10,3.8,-5,15,2.2,-4,22+f,.09]);
   stroke3(pale,z+1.7,[-6,0,.4,1,6,1.52,0,12,1.18,-4,18,.1],1,0,0,1);
   stroke3(gold,z*.72,[1,9,2.6,6,14,2.3,5,20,1.5,10,24+f,.1]);
   stroke3(jade,z*.6,[1,6,2,-6,10,2.6,-10,13,1.8,-12,18-f,.14]);
   for(let j=0;j<3;j++)stroke3(j?gold:teal,z*.77,[-2,1,1.5,2,-4-j*2,2,7,-6-j*2,1.8,14-j,-6-j*3+f,.1]);
   jewel(3,7,z+2.3,1.95,blue,.2);
  },
  pan(which){ // 烛阴：两管一开一阖，昼夜两轮
   const s=which?-1:1,y=beat*s;
   for(const a of pair)stroke3(a===s?gold:jade,z*.53,[-10,7,.15,-9,12,2,-4,15,2.1,2,15,2.35,7,11,2.4,6,6,2,0,3,.15],a);
   stroke3(gold,z*.63,[-11,0,.12,-7,5,2,0,7,2.6,7,5,2,11,0,.14],s);
   cab(ink,0,0,z,10,5,2.6,1);cab(ivory,0,0,z+2,8,3.5+y,1.6,2,.1);
   cab(which?blue:teal,y,0,z+3.4,2.4,3.5+y,.84,3,.25);
   cab(which?silver:gold,-2,s*(11+y),z,2.45,2.45,2,2,.23);
  },
  quan(which){ // 夔：一足的雷鼓，双拳错拍
   const f=sin(time*2+(which?PI:0));
   stroke3(gold,z*.56,[-11,3,.2,-12,12,2,-6,19,2.4,5,19,2.1,10,11,.19]);
   stroke3(jade,z*.6,[-5,21,.1,-1,16,2.3,-3,13,1.8,4,9,.2]);
   stroke3(teal,z*.51,[-10,7,.2,-3,10,3,6,10,2,11,5,.15]);
   stroke3(gold,z*.72,[-2,-5,2,2,-10,3,1,-16,2.5,-6,-20+f,.16]);
   cab(teal,0,0,z,10.2,9.7,2.8,1);loop(pale,0,0,z+1.7,10.7,10.7,2.2);
   for(let j=0;j<5;j++){const a=j*TAU/5;cab(gold,6.6*cos(a),6.6*sin(a),z+3,1,1,1,2)}
   jewel(0,0,z+3,3.7+.55*f,ivory,.19+.16*f);
  },
  yin(){ // 昆仑：三层玉山负印，山口悬日
   for(let i=-1;i<=1;i++){
     const x=i*7,y=i?7:14;
     stroke3(i?teal:sea,z*.62,[x-2,-3,4,x+1,4,4.1,x-1,y,2.7,x+1,y+4,.19],1,r);
     stroke3(i?jade:ivory,z*.62+2.1,[x+2,1,.15,x-2,y-1,1.6,x+1,y+4,.09],1,r,0,1);
   }
   cab(pale,7,r+14+beat*1.6,z*.65,3.4,3.4,2,2,.27);
   stroke3(gold,z+1,[-12,10,1.5,-6,8,1.4,1,11,1,7,8,1.6,12,10,.6]);
   stroke3(gold,z+.8,[-12,-11,.1,-3,-8,1.7,3,-10,1.1,11,-7,.12]);
  },
  shan(which,op){ // 九尾狐：扇骨开合时九尾沿外弧逐渐排开
   const spread=.05+op*2.42;
   for(let j=-4;j<=4;j++){
     const a=j*spread/8,m=sin(a),n=cos(a),f=1.4*sin(time*1.65+j*.8);
     const u=-43+n*42,v=m*42+j*2.5*(1-op),e=j%2?1:-1;
     stroke3(j%2?gold:teal,z*.87,[u-11*n,v-9*m,.6,u-2*n+e*2*m,v-e*2*n,2.8,u+7*n,v+7*m+f,2.35,u+16*n-e*3*m,v+16*m+e*(3+f)*n+j*1.5*(1-op),.1]);
     stroke3(j%2?pale:jade,z+.96,[u+2*n,v+2*m,.15,u+8*n,v+8*m+f,1.55,u+15*n-e*3*m,v+15*m+e*(3+f)*n+j*1.5*(1-op),.15],1,0,0,1);
   }
   cab(ink,-3,0,z+1,7.75,5.6,2.2);cab(ivory,-3,0,z+2,6.5,4.2,2.2,1);
   for(const s of pair){stroke3(gold,z+2.4,[-2,2,1.7,-7,4,2.1,-11,9,.1],s);cab(ink,-1,s*1.8,z+4.4,1.6,.67,.7,2)}
  },
  bian(){ // 巴蛇：扣柄的蛇口，鞭身另有一列逆行金鳞
   const f=beat*1.6;
   stroke3(teal,z*.6,[-5,-9,.2,-11,-5,1.9,-9,3,3,-5,10,3.5,2,15+f,3.2,8,12+f,3,9,7,2,5,5,.3]);
   stroke3(pale,z*.6+1.8,[-8,-6,.1,-8,2,1.2,-4,9,1.2,3,14+f,1,9,10,.13],1,0,0,1);
   for(const s of pair)stroke3(gold,z*.66,[0,2,3,5,5,2.2,12,6,1.5,15,2,.14],s);
   cab(jade,-1,0,z+1,7,4,2,1);jewel(1,1,z+3,1.55,blue,.23);
  },
  juan(){ // 扶桑：贴着外轴抽枝，枝梢托日
   const a=beat*1.9;
   stroke3(bronze,z*.45,[-12,-2,2,-5,2,3,-2,6,2.5,-4,12,1.6,-1,20,.1],1,r);
   stroke3(gold,z*.5,[-3,6,1.8,2,5,2,9,8,1.3,11,16,.1],1,r);
   stroke3(gold,z*.55,[-3,9,1.5,-9,9,1.6,-13,12,1.3,-12,15,.19],1,r);
   cab(gold,4,r+14+a,z,4.9,4.9,2.6,1,.29);
   cab(ivory,4,r+14+a,z+2,2.8,2.8,.88,2,.26);
   for(let j=0;j<3;j++)cab(j?jade:sea,-12+j*4,r+16-j*2+sin(time+j),z,2.6,2.9,1.8,2);
   for(const s of pair)stroke3(teal,z,[-7,0,.26,1,3,2.1,8,0,.13],s,r);
  },
  mo(){ // 精卫填海：一只衔石小鸟，下面是墨浪
   const f=beat*1.55;
   stroke3(blue,z*.64,[-11,0,.2,-3,2,3,2,7,2.5,7,8,2,8,4,.1],1,r);
   stroke3(jade,z*.64+2,[-10,1,.08,0,5,1,5,9,.86,9,5,.11],1,r,0,1);
   stroke3(ink,z*.71,[-15,15+f,.11,-8,11+f,3,-2,12+f,3.8,3,15+f,3,10,12+f,.1],1,r);
   stroke3(gold,z*.71,[-1,12+f,2,-6,16+f,3,-7,22+f,2.4,-13,25+f,.1],1,r);
   cab(pale,3,r+15+f,z*.8+2,1.4,1.4,.8,2,.1);
   cab(sea,10,r+9+f,z*.8,2.4,2.5,1.3,1,.16);
   stroke3(teal,z*.64,[-14,0,.2,-9,4,1.9,-1,1,1.6,3,0,.2],-1,r);
  },
  san(){ // 不周山：断峰托伞，碎石在缺口里缓慢上浮
   for(const s of pair){
     stroke3(teal,z*.6,[-17,2,.15,-9,7,3.3,-3,8,3.8,5,15,3.7,6,9,.12],s);
     stroke3(gold,z*.59+2,[-15,4,.12,-3,11,1.5,1,15,1.62,6,17,.12],s,0,0,1);
     for(let j=0;j<2;j++)cab(j?jade:ivory,-6-j*7,s*(14-j*3+1.8*sin(time*1.44+j+s)),z,2.3,3.3,1.55,2,.18);
   }
   jewel(1,0,z+1,3.4,gold,.18);
  },
  suan(){ // 帝江：无面、六足、四翼，两对翅膀错拍
   for(const s of pair){
     for(let j=0;j<2;j++){
       const y=beat*(j?-1.9:2.2);
       stroke3(j?teal:gold,z*.58,[s*3,1,2,s*(9+j*3),4,3,s*(15+j*3),9-j*4+y,3.5,s*(17+j*6),16-j*9+y,.1],1,r);
       stroke3(j?jade:ivory,z*.58+2.6,[s*6,1,.1,s*(14+j*3),7-j*4+y,1,s*(17+j*6),15-j*9+y,.2],1,r,0,1);
     }
   }
   cab(gold,0,r+3,z+.5,6.1,6,3,1);cab(pale,-1,r+5,z+3.1,2.1,1.5,.7,2,.2);
   for(let j=0;j<6;j++)stroke3(j%2?gold:teal,z*.8,[0,-1,1.3,1,3,1.8,-1,6+.65*sin(time*2+j),.2],-1,r,(j-2.5)*6.2);
  }
 };
 // Carved stops on a spare brush. No second large animal behind the face.
 function spare(g){
   for(const s of pair){
     if(g===1)stroke3(bronze,z*.55,[-3,1,.4,-2,4,1.3,2,4,1.3,3,1,.4],s);
     if(g===2)stroke3(jade,z*.6,[-7,7,.1,-2,6,1.9,3,2,1.2],s);
     if(g===3)stroke3(gold,z*.65,[-9,4,.1,-5,8,1.4,0,8,1.65,3,2,1.2],s);
     if(g===4)stroke3(pale,z*.6,[-13,9,.1,-6,6+beat,1.6,-2,7,2,3,2,1],s);
     if(g===5)stroke3(iris,z*.6,[-6,10,.1,-5,4,2,3,2,1.1],s);
   }
   if(g>1)jewel(0,0,z,2.6,g===5?lilac:g===4?sea:g===3?gold:jade,.11);
 }
 // Keep the face in front as an ornament or cord swings across it. Positions
 // already include oblique projection in M.v, so only affect depth, never x/y.
 function clearFace(F,start){
   if(F.bare||!F.J.head)return;
   const m=GL.M,h=F.J.head,b=m.F,S=F.sc,cy=h[1]+h[2]*m.ob,
         back=h[2]+m.z-9*S,outer=20*20*S*S,inner=12*12*S*S;
   for(let i=8*start,end=8*m.n;i<end;i+=8){
     const x=b[i]-h[0],y=b[i+1]-cy,d=x*x+y*y;
     if(d<outer&&b[i+2]>back)b[i+2]=lp(back,b[i+2],ss(inner,outer,d));
   }
 }
 // Short barbs on the nocked arrow and the peg mirror the loose projectiles.
 function barb(g){
   for(const s of pair){
     stroke3(g===3?gold:jade,2,[3,0,1,-1,2,2,-7,g===3?4:7,.1],s);
     if(g===4)stroke3(ivory,3.6,[1,1,.25,-3,3,1,-6,6,.1],s);
   }
   if(g===3)cab(sea,-1,0,3.5,1.65,1.65,1);
 }
 function lowerLimb(g){
   // Echo the upper carving without putting a second face on the bow.
   for(const s of pair){
     if(g===2)stroke3(s>0?jade:teal,2,[-11,0,.1,-5,3,2.5,1,4,3.4,9,10,.1],s,r);
     if(g===3)stroke3(s>0?gold:patina,2.7,[9,-3,.1,5,1,3.2,-4,4,3.4,-15,12,.1],s,r);
     if(g===5)stroke3(s>0?lilac:iris,2,[6,0,1.1,3,6,3.4,5,9,.1],s,r);
   }
 }
 function trim(F,w,o,d,n,side=0,extra=0){
   const g=F.pin||0;if(!g)return;
   const pen=PENS[w],seat=seats[w]||{head:pen.b-2,r:pen.r*1.4,z:pen.r*1.65,k:1};
   M=GL.M;uv=UVS.flat;
   const start=M.n,id=M.id,sp=M.sp,gw=M.gw,mat=M.mat,red=M.r,green=M.g,bl=M.b;
   const S=F.sc,mini=extra!==0,scale=mini?extra<0?.37:.79:seat.k,op=F.fo||0;
   base=F.glow||0;time=F.t||0;beat=sin(time*1.62);
   M.mat=0;unit=S*scale;
   axes(o,d,n,mini?abs(extra):seat.head,S);
   r=seat.r/scale;z=seat.z/scale;rail=w==='mo'||w==='suan';
   const point=!mini&&(w==='dou2'&&side===1||w==='gong'&&side===2);
   if(point){
     O=o;unit=S*(w==='dou2'?.82:1);
   }else if(!mini&&g===4){
     if(w==='mo')O=mad3(O,X,7*S);
     if(w==='juan')O=mad3(O,X,10*S);
     if(w==='dou2'||w==='chi'){O=o;unit=S}
     if(w==='gong')unit=S*.87;
   }else if(!mini&&g!==3){
     // Mount above the ruler's measuring edge, outside the turning crank,
     // and on the rim rather than across the crescent inside the stone.
     if(w==='chi'){
       if(g===1)O=mad3(o,d,6*S);
       else {
         O=g===5?mad3(o,X,9*S,Y,15*S,Z,-5*S):mad3(O,Y,10*S);
         r=0;
       }
     }
     if(w==='dou2')O=mad3(O,X,(g===1?4.5:8)*S,Y,3*S,Z,-S);
     if(w==='yanchui'){
       if(g===2)rail=true;
       else {O=mad3(O,X,(g===1?-13:16)*S);r=11}
     }
   }
   if(w==='shan'&&!mini&&g!==4){
     // Follow the outside batten instead of disappearing into the open fan.
     const a=.025+op*1.21,cn=cos(a),sn=sin(a);
     const axis=mad3([0,0,0],d,cn,n,sn),across=mad3([0,0,0],n,cn,d,-sn);
     axes(mad3(o,d,3*S),axis,across,42,S);
   }
   if(w==='san'&&!mini&&op>.18)axes(o,d,n,lp(seat.head,34,ss(.18,.94,op)),S);
   if(mini){z=4;spare(g)}
   else if(point)barb(g);
   else if(w==='gong'&&side<0&&g!==1&&g!==4)lowerLimb(g);
   else if(g===1)tenon();
   else if(g===2)carving(w,side);
   else if(g===3)beast(F,w,side,op);
   else if(g===4)(gods[w]||gods.lang)(side,op,F);
   else ruin(w,side);
   if(!mini&&w==='bian'&&F.wpts&&g>1){
     // The scales ride the simulated lash, never the collision segments.
     const chain=F.wpts;
     for(let j=0;j<g;j++){
       const t=g===4?1+((time*2.1+j*3.7)%15+15)%15:2+j*3,b=t|0;
       if(!chain[b+1])break;
       const a=chain[b],h=chain[b+1],v=nrm([h[0]-a[0],h[1]-a[1],h[2]-a[2]]);
       axes(a,v,null,Math.hypot(h[0]-a[0],h[1]-a[1],h[2]-a[2])*(t-b),1);
       if(g===4)unit=S*scale*ss(0,1,min(t-1,16-t));
       cab(g===2?jade:g===5?lilac:gold,0,0,1.2,3.6,g===4?3.7:3,1.8,1,g===4?.22:0);
       if(g===4||g===5)stroke3(g===4?sea:iris,.9,[-6,6,.1,-2,3,1.7,2,0,1],j%2?-1:1);
     }
   }
   clearFace(F,start);
   M.mat=mat;M.gw=gw;M.sp=sp;M.id=id;M.r=red;M.g=green;M.b=bl;
 }
 // Shape the existing perimeter. Even with a folded fan the finial stays visible.
 const hems=[
  [0],[0,3.5],[0,3,7,3],[0,7,1,7],[0,9,3,6,0,6,3,9],[0,1,9,4,0,8,2,12]
 ];
 function notch(g,i){const h=hems[g]||hems[0];return h[i%h.length]}
 // Static prints for slips and weapon choices. Keep a reduced copy of the two
 // material rows used here, never a reference to the 2048 x 4096 source.
 const prints=new Map();
 let pigments;
 function palette(cv){
   if(pigments)return;
   const sw=document.createElement('canvas');sw.width=512;sw.height=384;
   const c=sw.getContext('2d');
   c.drawImage(cv,0,1024,2048,1024,0,0,512,256);
   c.drawImage(cv,1152,3840,896,256,0,256,448,128);
   pigments=c.getImageData(0,0,512,384).data;
 }
 // Capture the same geometry as Figure.weapon, into scratch storage rather than
 // the live batch. No pose update, world time, game random calls or readPixels.
 const points=[],faces=[],depth=new Float32Array(256*96);
 const pen={
   v(x,y,h,nx,ny,nz,u,v){
     const l=.8+(.32*nz-.32*ny-.15*nx)/(Math.hypot(nx,ny,nz)||1)+this.gw*.25;
     const last=v>=.9375;
     points.push(x,y+.24*h,h,last?1024*u-576:512*u,last?2048*v-1664:1024*v-256,
                 this.r*l,this.g*l,this.b*l);
     return this.n++;
   },
   t(a,b,c){faces.push(8*a,8*b,8*c)},
   q(a,b,c,d){this.t(a,b,c);this.t(a,c,d)}
 };
 function impression(w,g){
   const p=points,d=[1,0,0],l=w==='pan'?(g>=2?[-14,-24,-4]:[-17,-19,-4]):w==='juan'?[-32,8,-4]:[-26,0,0];
   const f={wp:'brush',pen:w,pin:g,fo:w==='shan'?.46:w==='san'?.4:.86,wd:d,ld:d,tl:d,wn:[0,-1,0],
     t:1.25,f:1,nosw:1,bare:1,sc:1,glow:0,gl:0,J:{haR:[0,0,0],haL:l,elR:[-12,0,0],elL:[-38,0,0]}};
   // Display the bow with the string below so the crane stands on the limb.
   if(w==='gong'&&g)f.f=-1;
   if(w==='bian')f.wpts=Array.from({length:19},(_,j)=>[14+4*j,9*sin(j*.32),0]);
   p.length=faces.length=0;Object.assign(pen,{n:0,gw:0,r:1,g:1,b:1,sp:0,mat:0,id:0});
   const batch=GL.M;
   try{GL.M=pen;Figure.prototype.weapon.call(f)}finally{GL.M=batch;M=batch}
   let L=Infinity,R=-Infinity,T=Infinity,B=-Infinity;
   for(let i=0;i<p.length;i+=8){
     L=min(L,p[i]);R=max(R,p[i]);T=min(T,p[i+1]);B=max(B,p[i+1]);
   }
   // Consistent scale within a family, even when one has no pendant.
   const k=min(248/(R-L),88/max(42,B-T)),W=min(256,Math.ceil((R-L)*k)+8),H=96;
   const top=(H-(B-T)*k)*.5;
   for(let i=0;i<p.length;i+=8){p[i]=4+(p[i]-L)*k;p[i+1]=top+(p[i+1]-T)*k}
   const cv=document.createElement('canvas');cv.width=W;cv.height=H;
   const c=cv.getContext('2d'),img=c.createImageData(W,H),rgba=img.data;
   depth.fill(-Infinity);
   for(let i=0;i<faces.length;i+=3){
     const a=faces[i],b=faces[i+1],e=faces[i+2],x=p[a],y=p[a+1],
       bx=p[b]-x,by=p[b+1]-y,ex=p[e]-x,ey=p[e+1]-y,det=bx*ey-by*ex;
     if(abs(det)<.0001)continue;
     const x0=min(x,min(x+bx,x+ex))|0,x1=max(x,max(x+bx,x+ex))|0,
           y0=min(y,min(y+by,y+ey))|0,y1=max(y,max(y+by,y+ey))|0;
     for(let j=y0;j<=y1;j++)for(let m=x0;m<=x1;m++){
       const dx=m+.5-x,dy=j+.5-y,u=(dx*ey-dy*ex)/det,v=(bx*dy-by*dx)/det,t=1-u-v;
       if(u<0||v<0||t<0)continue;
       const at=j*W+m,h=t*p[a+2]+u*p[b+2]+v*p[e+2];
       if(h<depth[at])continue;
       depth[at]=h;
       const tx=t*p[a+3]+u*p[b+3]+v*p[e+3],ty=t*p[a+4]+u*p[b+4]+v*p[e+4],src=4*((ty|0)*512+(tx|0));
       for(let n=0;n<3;n++)rgba[4*at+n]=pigments[src+n]*(t*p[a+5+n]+u*p[b+5+n]+v*p[e+5+n]);
       rgba[4*at+3]=255;
     }
   }
   // One dark edge outside, a thinner crease where a raised part crosses the shaft.
   for(let j=W+1;j<W*(H-1)-1;j++){
     const h=depth[j],dh=max(max(depth[j-1],depth[j+1]),max(depth[j-W],depth[j+W]));
     if(h===-Infinity&&dh>h){rgba[4*j]=28;rgba[4*j+1]=20;rgba[4*j+2]=27;rgba[4*j+3]=255}
     else if(dh>h+3.8)for(let n=0;n<3;n++)rgba[4*j+n]*=.52;
   }
   c.putImageData(img,0,0);
   return cv;
 }
 function icon(w,g,css){
   if(!pigments||!PENS[w]||!PIN[g])return null;
   const key=w+'-'+g;
   let tile=prints.get(key);
   if(!tile){
     tile=impression(w,g);
     if(prints.size>=18)prints.delete(prints.keys().next().value);
     prints.set(key,tile);
   }
   const cv=document.createElement('canvas');cv.width=tile.width;cv.height=tile.height;
   cv.style.cssText='display:block;object-fit:contain;pointer-events:none;'+css;
   cv.setAttribute('aria-hidden','true');cv.getContext('2d').drawImage(tile,0,0);
   return cv;
 }
 // Only the outer lists are rebuilt by the game. Leave all buttons, descriptions
 // and move illustrations in place. The scroll choices are boons, not weapons.
 function adorn(root){
   if(!pigments)return;
   if(root.id==='cards'){
     const hand=run.ws?.[run.si];
     if(!hand)return;
     const art=icon(hand.w,hand.q||0,'position:absolute;right:5%;top:var(--it);width:18%;');
     if(!art)return;
     const panel=root.parentNode;
     if(stamp)stamp.remove();
     stamp=art;panel.append(art);place();
     return;
   }
   Array.from(root.children).forEach((el,i)=>{
     const w=WK[i];
     if(el.classList.contains('card')&&w&&el.title===WPN[w].d){
       const art=icon(w,ren('tie')?1:0,'width:94%;height:clamp(16px,4vh,34px)');
       if(art){el.style.gap='3px';el.prepend(art)}
     }else if(el.classList.contains('arm')){
       const hand=run.ws[i],box=el.querySelector('.big');
       if(hand&&box){
         const art=icon(hand.w,hand.q||0,'width:100%;height:46px;transform:rotate(-29deg) scale(1.06)');
         if(art){box.style.fontSize='0';box.style.lineHeight='0';box.append(art)}
       }
     }
   });
 }
 let stamp;
 function place(){
   if(!stamp||!stamp.isConnected)return;
   const room=document.getElementById('cards').offsetTop-stamp.offsetTop-14;
   stamp.style.height=max(0,min(54,room))+'px';
 }
 for(const id of ['perm','cards']){
   const root=document.getElementById(id);
   if(root)new MutationObserver(records=>{
     if(records[0]?.type==='childList')adorn(root);
   }).observe(root,{childList:true});
 }
 window.addEventListener('resize',place);
 return {seats,gods,trim,notch,palette,icon,clearFace};
})();
