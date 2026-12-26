'use strict';
/* ---- the GPU side: painted sprites, lit figures with an ink outline, torn-ink trails,
   the colour that seeps back into the land, and the final print ---- */
const GL=(()=>{
let g=null,W=1,H=1,ss=1,P={},cur=null,lost=false,white=null,noise=null,brist=null;
const HEAD='#version 300 es\nprecision highp float;precision highp int;\n';
/* flat painted sprites: tint, plus a colour laid on top; add.a turns the pixel into pure light */
const SPV=`in vec2 p;in vec2 uv;in vec4 c;in vec4 a;uniform vec4 V;out vec2 vU;out vec4 vC,vA;void main(){vU=uv;vC=c;vA=a;gl_Position=vec4(p*V.xy+V.zw,0.,1.);}`;
const SPF=`in vec2 vU;in vec4 vC,vA;uniform sampler2D T;out vec4 o;void main(){vec4 t=texture(T,vU);o=vec4(t.rgb*vC.rgb+vA.rgb*t.a,t.a)*vC.a;o.a*=1.-vA.a;}`;
/* All four exposed sides share the same cloud. The two spare bytes give size and side.
   Plain cells (paving and the old heads) already carry their own alpha. */
const XUF=`in vec2 vU;in vec4 vC,vA;uniform sampler2D T;out vec4 o;
void main(){
 o=texture(T,vU)*vC.a;
 float side=255.*vA.a;
 if(side>.5){
  vec2 p=(fract(vU*(vA.r>.5?2.:4.))-.5)*(260./112.);
  float d=side<1.5?p.x:side<2.5?p.y:side<3.5?-p.y:(p.x+p.y)*.70710678;
  o*=smoothstep(-.89,-.17,d)*(1.-smoothstep(.68,1.04,length(p))*(1.-smoothstep(-.18,.62,d)));
 }
}`;
/* figures */
const CHV=`in vec3 p;in vec4 n;in vec2 uv;in vec4 c;in vec4 x;in float d;uniform vec4 V;out vec3 vN;out vec2 vU;out vec4 vX;out vec3 vC;out float vD;out vec3 vP;flat out float vM,vI;
void main(){vN=n.xyz;vM=n.w*127.;vU=uv;vC=c.rgb;
 if(vM>3.5){
   int a=int(round(vM))-4;ivec3 h=ivec3(round(c.rgb*255.));
   ivec2 texel=h.xy+256*ivec2(h.z&15,h.z>>4)+4096*ivec2(a&3,(a>>2)&3);
   vC=vec3(vec2(texel)/16384.,0.);vM=4.+float(a>>4);
   // paletteSlot in hucast.js: resolve the pair once per vertex.
   if(vM>8.5){
     int line=int(round(c.a*255.));
     if(line==1)vM+=2.;
     else if(line==6||line==56||line==106)vM+=4.;
     else if(line>=10&&line<=15&&vM>9.5)vM=15.;
   }
 }
 vI=c.a;vX=x;vD=d;vP=p;gl_Position=vec4(p.xy*V.xy+V.zw,1.-p.z/4096.,1.);}`;
const CHF=`in vec3 vN;in vec2 vU;in vec4 vX;in vec3 vC;in float vD;in vec3 vP;flat in float vM,vI;uniform sampler2D T,N,Tpaint;uniform float castHeat[10];uniform vec3 castScale[7],castTint;uniform float grey;uniform vec4 L[6];uniform vec3 Lc[6];layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
void main(){if(vD<0.)discard;vec3 n=normalize(vN);vec2 u=vU;bool cloth=vM>.5&&vM<2.5;if(cloth&&n.z<0.)u.x+=.125;vec4 t=texture(T,u);if(t.a<.45)discard;bool gh=vI>.975&&vI<.985;
 vec3 q=texture(N,vU*3.1).rgb;float br=0.;if(vX.y>.003){float e=q.g*.72+texture(N,vP.xy*.011).g*.5-.10;if(e<vX.y)discard;br=gh?0.:smoothstep(.16,.0,e-vX.y);}
 if(n.z<0.)n=-n;vec3 al=t.rgb/t.a*vC;
 // The old UV still drives alpha, paper grain and dissolution. Only albedo changes.
 vec2 dx=dFdx(vC.xy),dy=dFdy(vC.xy);
 if(vM>3.5){
   al=textureGrad(Tpaint,vC.xy,dx,dy).rgb;
   // Only Jiang's sack uses palette slot 2. Its original fox cell already
   // carries seven vermilion motifs. Red minus blue isolates their gold
   // rims too. Reuse the filtered source UV before the live heat tint.
   if(vM==11.){
     float mark=smoothstep(.16,.46,(t.r-t.b)/t.a);
     al=mix(al,t.rgb/t.a*vec3(249.,178.,61.)/255.,mark);
   }
   if(vM>8.5)al*=castScale[int(vM)-9];
   else if(vM==8.){
     // The ice collars already carry the travelling light in their glow.
     // Recover its chroma too, without freezing a wave in the painted sheet.
     bool rose=vI>.2;
     float pulse=max(0.,vX.w-.03-.06*castHeat[rose?1:0]);
     if(rose)al.g*=1.-.9*pulse;else al.r*=1.-1.6*pulse;
   }
   else if(vM>6.5)al*=mix(vec3(.98,.93,.80),vec3(1.,.62,.40),castHeat[9])/vec3(.98,.93,.80);
   else if(vM>5.5)al*=castHeat[clamp(int(round(vI*255.))-40,0,8)];
   else if(vM>4.5)al=vec3(1.,.22,.10);
   else al*=castTint;
 }
 float w=texture(N,vP.xy*.0045+vU*.6).r;
 float k=dot(n,normalize(vec3(-.44,-.70,.56)))*.5+.5+(w-.5)*.26;
 vec3 sh=al*vec3(.38,.36,.47)+vec3(.012,.010,.022);vec3 col=mix(sh,al,smoothstep(.36,.50,k));col=mix(col,al*1.16+vec3(.045,.038,.022),smoothstep(.70,.86,k));
 if(cloth){float s=pow(max(0.,dot(n,normalize(vec3(-.30,-.38,.87)))),22.);float st=.45+.9*q.b;col+=vec3(1.,.80,.58)*s*st*vX.z*1.24;float s2=pow(max(0.,dot(n,normalize(vec3(.62,-.10,.78)))),14.);col+=al*s2*st*vX.z*1.1;}
 else{float s=pow(max(0.,dot(n,normalize(vec3(-.30,-.52,.80)))),mix(26.,60.,step(2.5,vM)*(1.-step(3.5,vM))));col+=vec3(1.,.95,.86)*s*vX.z*2.;}
 float rim=pow(1.-abs(n.z),2.6)*smoothstep(-.1,.7,dot(n,vec3(.78,-.60,.0)));col+=rim*(al*.55+vec3(.20,.16,.11))*.75;
 float kf=k,tb=0.;for(int i=0;i<6;i++){if(L[i].w<=0.)break;vec2 d=L[i].xy-vP.xy;float r=length(d)/L[i].z;if(r>=1.)continue;float e=dot(n,normalize(vec3(d,34.)))*.62+.38+(w-.5)*.22,f=(1.-r*r)*L[i].w;if(i==0)kf=mix(k,e,min(1.,f*1.6));float s=e*sqrt(f),b=min(.42*smoothstep(.32,.37,s)+.68*smoothstep(.58,.64,s),1.1-tb);tb+=b;col=mix(col,col*.62,(1.-smoothstep(.16,.24,e))*min(1.,f)*.8);col+=Lc[i]*(al*1.2+.20)*b*min(1.,.35+f);}
 col+=al*vX.w*2.2;col=mix(col,vec3(1.,.42,.12),br*step(.003,vX.y));col=mix(col,mix(al*.42+vec3(.045,.03,.05),vec3(1.,.965,.90),smoothstep(.33,.42,kf)),smoothstep(.04,.62,vX.x));if(gh)col=vC*(.86+.28*w);
 o0=vec4(col,1.);float z=clamp(vP.z/4096.,0.,1.)*65535.;o1=vec4(floor(z/256.)/255.,mod(z,256.)/255.,vI,1.);}`;
/* a brush line round every silhouette and wherever one part passes in front of another */
const FSV=`out vec2 vU;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vU=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const OLF=`in vec2 vU;uniform sampler2D C,A,N;uniform vec2 px;uniform float r;uniform vec3 ink;uniform vec4 V;out vec4 o;
float dz(vec4 a){return a.r*65280.+a.g*255.;}
// how far one thing must stand before another to be inked: little between strangers, much within one body, half that between ids 128 apart (a sleeve and its coat)
float kin(float d){return d<.002?92.:abs(d-.50196)<.002?54.:16.;}
void main(){vec4 a0=texture(A,vU);float hit=a0.a;for(int i=0;i<4;i++){vec2 d=vec2(i<2?(i==0?1.:-1.):0.,i>1?(i==2?1.:-1.):0.);hit+=texture(A,vU+d*px*r*1.5).a;}if(hit<.5)discard;
 vec2 w=(gl_FragCoord.xy-V.zw)/V.xy;float nr=r*(.55+1.05*texture(N,w*vec2(.013,-.013)).r),z0=dz(a0),e=0.;
 for(int i=0;i<14;i++){float t=float(i)*2.39996,q=i<10?1.:.55;vec2 d=vec2(cos(t),sin(t))*q;vec4 a=texture(A,vU+d*nr*px);float dd=dz(a)-z0;float f=a0.a<.5?step(.5,a.a):step(.5,a.a)*step(kin(abs(a.b-a0.b)),dd);e+=f;}
 float l=smoothstep(.02,.26,e/14.);vec4 c=texture(C,vU);o=vec4(mix(c.rgb*c.a,ink,l),max(c.a,l));}`;
const CPF=`in vec2 vU;uniform sampler2D C;uniform float a;out vec4 o;void main(){o=texture(C,vU)*a;}`;
/* a brush stroke through the air: u runs head to tail, v across; it tears into flying white as it ages */
const TRV=`in vec2 p;in vec4 q;in vec4 c;in vec4 h;uniform vec4 V;out vec4 vQ,vC,vH;void main(){vQ=q;vC=c;vH=h;gl_Position=vec4(p*V.xy+V.zw,0.,1.);}`;
const TRF=`in vec4 vQ,vC,vH;uniform sampler2D B,N;out vec4 o;void main(){float u=vQ.x,v=vQ.y,l=vQ.z,s=vQ.w;float b=texture(B,vec2(u*.55+s,v*.86+s*.31)).r,n=texture(N,vec2(u*1.3+s,v*.5+s)).r;
 float e=l*1.25+u*u*.62-.16;float a=smoothstep(e-.10,e+.14,b*.72+n*.30+.10*v);a*=smoothstep(0.,.10,v)*smoothstep(1.,.955,v)*smoothstep(1.,.90,u);
 float hot=smoothstep(.70,.95,v)*pow(max(0.,1.-u),1.6)*pow(max(0.,1.-l),2.);float core=smoothstep(.86,.96,v)*smoothstep(1.,.965,v)*pow(max(0.,1.-u*.8),2.)*pow(max(0.,1.-l),1.5);
 vec3 col=vC.rgb*(.80+.5*b);float A=a*vC.a;o=vec4(col*A,A);o=mix(o,vec4(vH.rgb*A,A*.75),clamp(hot*vH.a,0.,1.));o+=vec4(vH.rgb,.35)*core*a*vH.a*.95;}`;
/* where colour has come back */
const MKV=`in vec2 p;in vec4 q;out vec4 vQ;void main(){vQ=q;gl_Position=vec4(p,0.,1.);}`;
const MKF=`in vec4 vQ;out vec4 o;void main(){float d=length(vQ.xy);if(d>1.)discard;float k=1.-d;o=vec4(smoothstep(0.,.42,k),smoothstep(0.,.10,k)*(1.-smoothstep(.10,.30,k))*vQ.z,0.,1.);}`;
const WLF=`in vec2 vU;uniform sampler2D C,M,N;uniform vec4 V;uniform vec2 sz;uniform vec3 ga,gb,gc;uniform float hk;out vec4 o;void main(){vec4 c=texture(C,vU);vec3 c0=c.rgb;vec2 w=(gl_FragCoord.xy-V.zw)/V.xy;vec3 n=texture(N,w*vec2(.0016,-.0016)).rgb,n2=texture(N,w*vec2(.0062,-.0062)).rgb;vec2 m=texture(M,vU+(n.rg-.5)*.05).rg;
 float k=smoothstep(.40,.60,m.r+(n.r-.5)*.55*step(.01,m.r)+(n2.g-.5)*.22*step(.01,m.r));float L=dot(c.rgb,vec3(.30,.59,.11));vec3 g=mix(ga,gb,L);c.rgb*=gc;
 float e=k*(1.-k)*4.;vec3 col=mix(g,c.rgb,k);col*=1.-.16*e;col+=vec3(.95,.62,.22)*m.g*.35*smoothstep(.35,.9,n2.r+.2);
 // a land may keep its fire: what is red hot stays so, grey or not, and burns as bright as it is told
 if(hk>0.){float t=(c0.r-min(c0.g,c0.b))/max(c0.r,.01);col=mix(col,c0*hk,smoothstep(.70,.86,t)*smoothstep(.24,.52,c0.r)*step(c0.g,c0.r)*step(c0.b,c0.g+.03));}o=vec4(col,1.);}`;
/* the rock: S says how far the skin is and how deep one lies, C is the scene's own texture stroke, I the far country that shows inside a thick wall.
   edges are walked on, so tops stay where they are; walls and undersides may wander */
const LDF=`in vec2 vU;uniform sampler2D S,N,C,I,Rim,Roof,OldC,OldI;uniform vec4 fade;uniform vec3 stone;uniform vec4 V,B;uniform vec3 pal[12];uniform vec4 cap,kn,bk;uniform vec3 ink,pap,gold;uniform vec2 ts;uniform float md;out vec4 o;
// long streaks that never break off square: two rows of them, one melting into the other
float stk(vec2 w,float f){return mix(texture(N,vec2(w.x*f,.09)).b,texture(N,vec2(w.x*f*1.17+.3,.60)).b,smoothstep(.34,.66,texture(N,w*vec2(.0013,-.0027)+.4).r));}
void main(){vec2 w=(gl_FragCoord.xy-V.zw)/V.xy,uv=(w-B.xy)/B.zw;if(uv.y<0.)discard;/* past its last column the land goes on as it was */uv=vec2(clamp(uv.x,0.,1.),min(uv.y,1.));
 vec4 s=texture(S,uv);vec3 n0=texture(N,w*vec2(.0021,-.0021)).rgb,n1=texture(N,w*vec2(.0127,-.0127)).rgb,n2=texture(N,w*vec2(.051,-.051)).rgb;
 vec2 e=vec2(7.)/B.zw;vec2 g=vec2(texture(S,uv+vec2(e.x,0.)).r-texture(S,uv-vec2(e.x,0.)).r,texture(S,uv+vec2(0.,e.y)).r-texture(S,uv-vec2(0.,e.y)).r);g=g/(length(g)+1e-3);
 float up=smoothstep(.30,.80,g.y),dn=smoothstep(.15,.75,-g.y),sd=1.-up-dn;
 float edgeMix=md>1.5?mix(fade.z,fade.w,dn):0.;
 bool painted=edgeMix>0.;
 float px=1./abs(V.x),D=s.r,a=0.;vec4 fringe=vec4(0.);
 if(painted){
  // Positive distance goes into the rock. The lip of a cave may hang outside it.
  if(D< -52.&&edgeMix>=1.)discard;
  if(D<40.){
   float r=(16.+2.*D)/96.,h=(56.-2.*D)/160.;
   float lod=max(0.,log2(px*float(textureSize(Rim,0).x)/256.));
   if(r>=0.&&r<1.){
    if(up>0.)fringe+=fade.z*up*textureLod(Rim,vec2(w.x/256.,r),lod);
    if(sd>0.){
     vec4 wall=textureLod(Rim,vec2(w.y/256.,r),lod);
     wall.rgb*=.87+.09*g.x;fringe+=fade.z*sd*wall;
    }
   }
   if(dn>0.&&h>=0.&&h<1.)fringe+=fade.w*dn*textureLod(Roof,vec2(w.x/256.,h),lod);
  }
  a=smoothstep(0.,max(px,1.8),D);
  if(a<=0.&&fringe.a<.002&&edgeMix>=1.)discard;
 }
 if(edgeMix<1.){
 float fang=max(0.,texture(N,vec2(w.x*.0135,.37+w.y*.00012)).r-.44)*kn.x*95.+max(0.,texture(N,vec2(w.x*.047,.11+w.y*.0002)).g-.52)*kn.x*46.;
 D=s.r+up*((n2.r-.5)*2.2+max(0.,n2.g-.60)*9.)+sd*((n1.r-.5)*15.*kn.x+(n2.g-.5)*7.)+dn*((n1.g-.5)*9.+fang);
 float inkAlpha=clamp(D/px+.5,0.,1.);
 a=painted?mix(inkAlpha,a,edgeMix):inkAlpha;
 if(md>1.5&&a<=0.&&fringe.a<.002)discard;
 }
 // the wall behind: only where the scene has one
 float bw=md>1.5?0.:smoothstep(.16,.46,s.b+(n1.r-.5)*.34+(n0.g-.5)*.22)*bk.a;
 if(md<1.5){if(bw<=.003||D>5.)discard;a=0.;}
 // pigment: blue and green at the crown, earth below, then nothing but silk
 float q=clamp((n0.r-.18)*4.2,0.,2.999),m=floor(q),f=smoothstep(.12,.88,q-m);int k=int(m)*3;vec3 p0=mix(pal[k],pal[k+3],f),p1=mix(pal[k+1],pal[k+4],f),p2=mix(pal[k+2],pal[k+5],f);
 float t=s.g+(stk(w,.0127)-.5)*30.+(stk(w+300.,.0040)-.5)*64.;vec3 c=mix(p0,p1,smoothstep(0.,96.,t));c=mix(c,mix(p2,pap,.12),smoothstep(70.,240.,t));c=mix(c,mix(p2,pap,.62),smoothstep(210.,430.,t));
 // away from any crown the rock is its own shade, and thins into mist where it is thick
 float in_=max(D,0.);c=mix(c,mix(mix(p1,p2,.45),ink,.22),smoothstep(260.,420.,t)*(1.-smoothstep(60.,300.,in_)));c=mix(c,mix(p2,pap,.70),smoothstep(150.,360.,in_)*.9);
 float ed=exp(-in_/42.);c=mix(c,ink,ed*(sd*(g.x<0.?.62:.34)+dn*.66)*kn.w);c=mix(c,ink,exp(-in_/170.)*.20*kn.w);
 vec4 cu=texture(C,w/ts.x);if(fade.x<1.)cu=mix(texture(OldC,w/ts.x),cu,fade.x);float ca=cu.a*kn.y*(.30+.70*exp(-in_/150.))*(1.-smoothstep(200.,420.,in_)*.55);c=mix(c,cu.rgb/max(cu.a,.01),ca);
 vec4 il=texture(I,w/vec2(ts.y,ts.y*.5));if(fade.y<1.)il=mix(texture(OldI,w/vec2(ts.y,ts.y*.5)),il,fade.y);c=mix(c,il.rgb/max(il.a,.01),il.a*smoothstep(105.,240.,in_)*kn.z);
 // what lies on top: moss, snow, sand
 float ct=cap.a*(.55+.9*n1.g)+max(0.,texture(N,vec2(w.x*.031,.7)).r-.5)*cap.a*2.2,cp=(up+max(0.,sd*.0))*(1.-smoothstep(ct-1.5,ct+1.5,D));if(cap.a>0.)c=mix(c,cap.rgb*(.90+.2*n2.r),cp);
 if(edgeMix<1.){
 // the brush goes round: thick, thin, and a thread of gold under the crown
 float lw=(2.1+4.6*n1.r)*(.9*up+1.15*sd+1.0*dn),li=1.-smoothstep(lw-px,lw+px*1.2,D);li*=mix(1.,smoothstep(.16,.34,n2.b+n1.g*.5),.35*(1.-up));
 float go=up*smoothstep(lw+1.6-px,lw+1.6,D)*(1.-smoothstep(lw+3.4,lw+3.4+px,D))*(cap.a>9.?0.:.92);c=mix(c,gold,go*(1.-edgeMix));c=mix(c,ink*.55,li*.96*(1.-edgeMix));
 }
 if(painted){
  // Premultiplied ink. Keep the black line and the highlights when tinting the stone.
  float v=dot(fringe.rgb,vec3(.299,.587,.114))/max(fringe.a,.001);
  vec3 dye=mix(stone,p1,.4);
  if(cap.a>0.)dye=mix(dye,cap.rgb,up*.5);
  fringe.rgb=mix(fringe.rgb,dye*fringe.a,.18*smoothstep(.12,.38,v)*(1.-smoothstep(.68,.93,v)));
  o=fringe+vec4(c*a,a)*(1.-fringe.a);return;
 }
 // the wall behind is the same stone, further off
 vec3 cb=mix(mix(bk.rgb,pap,.16),ink,.16*smoothstep(.25,.8,n0.g));vec2 wc=(w+vec2(133.,71.))/(ts.x*1.7);vec4 cv=texture(C,wc);if(fade.x<1.)cv=mix(texture(OldC,wc),cv,fade.x);cb=mix(cb,ink,cv.a*.20);cb=mix(cb,pap,smoothstep(.45,.85,stk(w+90.,.0052))*.16);cb=mix(cb,ink,.30*exp(-max(0.,-s.r)/60.));
 vec3 x=mix(cb,c,a);float A=mix(bw,1.,a);o=vec4(x*A,A);}`;
/* the print: shock rings bend the paper, the edge darkens, a heavy blow flips one frame to black and white */
const PSF=`in vec2 vU;uniform sampler2D C,N;uniform vec2 sz;uniform vec4 R[6];uniform vec4 fx;uniform vec4 tn;uniform float zb;uniform vec2 zc;out vec4 o;
void main(){vec2 p=vU*sz,d=vec2(0.);float ch=0.;for(int i=0;i<6;i++){if(R[i].w==0.)continue;vec2 q=p-R[i].xy;float l=length(q),w=R[i].z*.22+14.,k=(l-R[i].z)/w;float f=exp(-k*k)*R[i].w;d-=q/max(l,1.)*f;ch+=abs(f)*.03;}ch=min(ch,sz.y*.0016);{float dl=length(d),cp=sz.y*.013;if(dl>cp)d*=cp/dl;}
 vec2 u=(p+d)/sz;if(zb>.001)u=zc+(u-zc)*(1.-zb*.026);vec3 c=texture(C,u).rgb;if(ch>.05){vec2 q=vec2(ch,0.)/sz;c.r=texture(C,u+q).r;c.b=texture(C,u-q).b;}
 if(zb>.001){vec3 s=c;for(int i=1;i<6;i++)s+=texture(C,mix(u,zc,zb*.0085*float(i))).rgb;c=mix(c,s/6.,min(1.,zb*1.4));}
 if(fx.x>.001){float L=dot(c,vec3(.3,.59,.11));float red=smoothstep(.12,.30,c.r-max(c.g,c.b));vec3 b=mix(vec3(smoothstep(.38,.46,L)),vec3(.80,.10,.07),red);c=mix(c,b*vec3(.97,.95,.90),fx.x);}
 float gr=texture(N,p*.0041).r-.5;c*=1.+gr*.055;vec2 v=vU-.5;float e=dot(v,v);c*=1.-smoothstep(.16,.62,e)*.40;c=mix(c,vec3(.52,.05,.03),smoothstep(.10,.55,e+gr*.12)*fx.y);c=mix(c,tn.rgb,tn.a);c+=fx.z;o=vec4(c,1.);}`;
function prog(vs,fs,at){const mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,HEAD+s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(o)+'\n'+s.slice(0,120));return o},p=g.createProgram();g.attachShader(p,mk(g.VERTEX_SHADER,vs));g.attachShader(p,mk(g.FRAGMENT_SHADER,fs));(at||[]).forEach((a,i)=>g.bindAttribLocation(p,i,a));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)&&!g.isContextLost())throw Error(g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i),k=a.name.replace(/\[0\]$/,'');u[k]=g.getUniformLocation(p,a.name)}return{p,u}}
/* textures and targets */
function tex(c,o={}){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);if(c.getContext||c.data)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);const w=o.wrap?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,o.wrapX?g.REPEAT:w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);if(o.mip===0)g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);else{if(o.lod)g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAX_LOD,o.lod);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}return{t,w:c.width,h:c.height}}
const drop=t=>{if(t&&t.t)g.deleteTexture(t.t)};
function cell(t,x,y,im){
 g.bindTexture(g.TEXTURE_2D,t.t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 g.texSubImage2D(g.TEXTURE_2D,0,x,y,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D)
}
function target(o,w,h,n=1,depth=0,near=0){if(o){o.c.forEach(t=>g.deleteTexture(t));if(o.z)g.deleteRenderbuffer(o.z);g.deleteFramebuffer(o.f)}o={f:g.createFramebuffer(),c:[],w,h};g.bindFramebuffer(g.FRAMEBUFFER,o.f);for(let i=0;i<n;i++){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);const f=near&&i?g.NEAREST:g.LINEAR;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,f);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,f);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+i,g.TEXTURE_2D,t,0);o.c.push(t)}if(depth){o.z=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,o.z);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT24,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,o.z)}g.drawBuffers(o.c.map((_,i)=>g.COLOR_ATTACHMENT0+i));return o}
let F={},VW=[1,1,0,0],vk=1,vx=0,vy=0,th=1;
const bind=(o,w,h)=>{g.bindFramebuffer(g.FRAMEBUFFER,o?o.f:null);cur=o;g.viewport(0,0,w||(o?o.w:W),h||(o?o.h:H));th=o?o.h:H};
/* sprite batch: quads pile up in one buffer, whatever their pictures, and go to the card together. BT: [picture, first quad, how many] */
const Q=8192,BT=[],SB=new ArrayBuffer(Q*4*24),SF=new Float32Array(SB),SU=new Uint32Array(SB);let sn=0,s0=0,st=null,sv,svb;
const TB=new ArrayBuffer(24000*32),TF=new Float32Array(TB),TU=new Uint32Array(TB);let tn=0,tv,tvb,tib;
/* M.room checks before the last soldier. Reserve space for it and the hero after 120k vertices / 480k indices. */
const CB=new ArrayBuffer(140000*32),CF=new Float32Array(CB),CI=new Int8Array(CB),CH=new Uint16Array(CB),CU=new Uint8Array(CB),CL=new Uint32Array(CB),CX=new Uint32Array(560000);let cn=0,cx=0,cv,cvb,cib,mv,mvb;
const rgb8=(r,gg,b,a)=>((a*255&255)<<24|(b*255&255)<<16|(gg*255&255)<<8|(r*255&255))>>>0,hexc=(h,a=1)=>{const n=parseInt(h.slice(1),16);return((a*255&255)<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
const WHITE=0xffffffff;
function setView(k,ox,oy){flush();vk=k;vx=ox;vy=oy;const w=cur?cur.w:W,h=th;VW=[2*k/w,-2*k/h,2*ox/w-1,1-2*oy/h]}
let spritePass=null;
function flush(){if(!sn)return;if(sn>s0)BT.push(st,s0,sn-s0);const p=spritePass||P.sp;g.useProgram(p.p);g.uniform4fv(p.u.V,VW);g.activeTexture(g.TEXTURE0);g.uniform1i(p.u.T,0);g.bindVertexArray(sv);g.bindBuffer(g.ARRAY_BUFFER,svb);g.bufferSubData(g.ARRAY_BUFFER,0,SF,0,sn*24);for(let i=0;i<BT.length;i+=3){g.bindTexture(g.TEXTURE_2D,BT[i]);g.drawElements(g.TRIANGLES,BT[i+2]*6,g.UNSIGNED_SHORT,BT[i+1]*12)}BT.length=0;sn=s0=0}
function clouds(draw){
 if(!P.xu)P.xu=prog(SPV,XUF,['p','uv','c','a']);
 if(!draw)return;
 flush();spritePass=P.xu;
 try{draw()}finally{flush();spritePass=null}
}
function quad(t,x0,y0,x1,y1,x2,y2,x3,y3,u0,v0,u1,v1,c,a){if(sn>=Q-1)flush();if(t!==st){if(sn>s0){BT.push(st,s0,sn-s0);s0=sn}st=t}let o=sn*24;SF[o]=x0;SF[o+1]=y0;SF[o+2]=u0;SF[o+3]=v0;SU[o+4]=c;SU[o+5]=a;o+=6;SF[o]=x1;SF[o+1]=y1;SF[o+2]=u1;SF[o+3]=v0;SU[o+4]=c;SU[o+5]=a;o+=6;SF[o]=x2;SF[o+1]=y2;SF[o+2]=u1;SF[o+3]=v1;SU[o+4]=c;SU[o+5]=a;o+=6;SF[o]=x3;SF[o+1]=y3;SF[o+2]=u0;SF[o+3]=v1;SU[o+4]=c;SU[o+5]=a;sn++}
/* s: {t,x,y,w,h,(u0,v0,u1,v1)} placed at x,y with its own origin */
function put(s,x,y,kx=1,a=1,ky=kx,c=WHITE,ad=0){if(a<=0)return;if(s.prev){put(s.prev,x,y,kx,a*(1-s.blend),ky,c,ad);a*=s.blend}const A=a>=1?255:a*255|0;c=((c&0xffffff)|A<<24)>>>0;const X0=x+s.x*kx,Y0=y+s.y*ky,X1=X0+s.w*kx,Y1=Y0+s.h*ky;quad(s.t.t,X0,Y0,X1,Y0,X1,Y1,X0,Y1,s.u0||0,s.v0||0,s.u1??1,s.v1??1,c,ad)}
function putr(s,x,y,r=0,kx=1,ky=kx,a=1,c=WHITE,ad=0){if(a<=0)return;if(s.prev){putr(s.prev,x,y,r,kx,ky,a*(1-s.blend),c,ad);a*=s.blend}const A=a>=1?255:a*255|0;c=((c&0xffffff)|A<<24)>>>0;const cs=Math.cos(r),sn_=Math.sin(r),x0=s.x*kx,y0=s.y*ky,x1=x0+s.w*kx,y1=y0+s.h*ky;quad(s.t.t,x+x0*cs-y0*sn_,y+x0*sn_+y0*cs,x+x1*cs-y0*sn_,y+x1*sn_+y0*cs,x+x1*cs-y1*sn_,y+x1*sn_+y1*cs,x+x0*cs-y1*sn_,y+x0*sn_+y1*cs,s.u0||0,s.v0||0,s.u1??1,s.v1??1,c,ad)}
/* figure mesh: callers write vertices through M, then draw */
const M={r:1,g:1,b:1,tr:1,tg:1,tb:1,id:0,mat:0,fl:0,ds:0,sp:0,gw:0,z:0,ob:.24,
 v(x,y,z,nx,ny,nz,u,v){const i=cn++,f=i*8,b=i*32;CF[f]=x;CF[f+1]=y+z*M.ob;CF[f+2]=z+M.z;const m=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)*127;CI[b+12]=nx*m;CI[b+13]=ny*m;CI[b+14]=nz*m;CI[b+15]=M.mat;CH[i*16+8]=u*65535;CH[i*16+9]=v*65535;{const r=M.r*M.tr,q=M.g*M.tg,e=M.b*M.tb;CU[b+20]=r>=1?255:r*255;CU[b+21]=q>=1?255:q*255;CU[b+22]=e>=1?255:e*255}CU[b+23]=M.id;CU[b+24]=M.fl>=1?255:M.fl*255;CU[b+25]=M.ds>=1?255:M.ds*255;CU[b+26]=M.sp>=2?255:M.sp*127;CU[b+27]=M.gw>=1?255:M.gw*255;CF[f+7]=1;return i},
 t(a,b,c){CX[cx++]=a;CX[cx++]=b;CX[cx++]=c},q(a,b,c,d){CX[cx++]=a;CX[cx++]=b;CX[cx++]=c;CX[cx++]=a;CX[cx++]=c;CX[cx++]=d},
 /* a modelled part, all of it at once: o where it sits, A B C its three axes in the world (already scaled), nk what brings a normal back to length, q its cell, s how its loose ends are dragged, t a tint */
 part(m,o,A,B,C,nk,q,s,t){const{P,N,H,K,T,I,n}=m,b0=cn,ob=M.ob,z0=M.z,o0=o[0],o1=o[1],o2=o[2],a0=A[0],a1=A[1],a2=A[2],b_0=B[0],b1=B[1],b2=B[2],c0=C[0],c1=C[1],c2=C[2],s0=s?s[0]:0,s1=s?s[1]:0,s2=s?s[2]:0,u0=q[0]*65535,v0=q[1]*65535,uk=(q[2]-q[0])*65535,vk_=(q[3]-q[1])*65535,h8=x=>x>=1?255:x<=0?0:x*255&255,idb=(M.id&255)<<24,fx=(h8(M.fl)|h8(M.ds)<<8|(M.sp>=2?255:M.sp*127&255)<<16|h8(M.gw)<<24)>>>0,mt=(M.mat&255)<<24,tr=M.tr*(t?t[0]:1),tg=M.tg*(t?t[1]:1),tb=M.tb*(t?t[2]:1),pl=tr===1&&tg===1&&tb===1,c8=x=>x>255?255:x|0;
  for(let i=0,j=0;i<n;i++,j+=3){const f=(b0+i)*8,p=P[j],u=P[j+1],r=P[j+2],x=N[j],y=N[j+1],w=N[j+2],h=H?H[i]:0,z=o2+a2*p+b2*u+c2*r+s2*h;CF[f]=o0+a0*p+b_0*u+c0*r+s0*h;CF[f+1]=o1+a1*p+b1*u+c1*r+s1*h+z*ob;CF[f+2]=z+z0;CL[f+3]=((a0*x+b_0*y+c0*w)*nk&255)|((a1*x+b1*y+c1*w)*nk&255)<<8|((a2*x+b2*y+c2*w)*nk&255)<<16|mt;CL[f+4]=(u0+uk*T[i*2])|(v0+vk_*T[i*2+1])<<16;const k=K[i];CL[f+5]=(pl?k:c8((k&255)*tr)|c8((k>>8&255)*tg)<<8|c8((k>>16&255)*tb)<<16)|idb;CL[f+6]=fx;CF[f+7]=1}
  for(let i=0,l=I.length;i<l;i++)CX[cx+i]=I[i]+b0;cx+=I.length;cn+=n},
 mark:()=>[cn,cx],get n(){return cn},F:CF,room:()=>cn<120000&&cx<480000,
 /* lift a finished figure out as a stencil, and lay stencils back in: x,y shift, flat colour, dissolve */
 grab(m0){const n=cn-m0[0],k=cx-m0[1],v=CB.slice(m0[0]*32,cn*32),x=new Uint16Array(k);for(let i=0;i<k;i++)x[i]=CX[m0[1]+i]-m0[0];return{n,k,z:M.z,v:new Uint8Array(v),x}},
 lay(s,z,r,q,e,ds,dx=0,dy=0){if(cn+s.n>122000||cx+s.k>490000)return;const b0=cn;CU.set(s.v,cn*32);for(let i=0;i<s.n;i++){const f=(b0+i)*8,b=(b0+i)*32;CF[f]+=dx;CF[f+1]+=dy;CF[f+2]=(CF[f+2]-s.z)*.25+z;CU[b+20]=r;CU[b+21]=q;CU[b+22]=e;CU[b+23]=250;CU[b+24]=0;CU[b+25]=ds*255;CU[b+26]=0;CU[b+27]=150}for(let i=0;i<s.k;i++)CX[cx+i]=s.x[i]+b0;cn+=s.n;cx+=s.k},
 /* one figure becomes two along a line: keep one side, copy the other, each with its own motion */
 split(m0,nx,ny,d,A,B){const n=cn-m0[0],k=cx-m0[1],b0=cn;if(cn+n>130000||cx+k>520000)return;CF.copyWithin(cn*8,m0[0]*8,cn*8);cn+=n;for(let i=0;i<k;i++)CX[cx++]=CX[m0[1]+i]+n;const mv=(a,b,s,T)=>{const c=Math.cos(T.r),q=Math.sin(T.r);for(let i=a;i<b;i++){const f=i*8,x=CF[f],y=CF[f+1];CF[f+7]=s*(x*nx+y*ny-d);const X=x-T.cx,Y=y-T.cy;CF[f]=T.cx+T.x+X*c-Y*q;CF[f+1]=T.cy+T.y+X*q+Y*c}};mv(m0[0],b0,1,A);mv(b0,cn,-1,B)}};
/* the brightest few flashes of this frame: [x,y,radius,strength,colour] in the world's own measure */
const LP=new Float32Array(24),LQ=new Float32Array(18);function light(a){LP.fill(0);for(let i=0;i<6&&i<a.length;i++){const q=a[i],c=q[4];LP[i*4]=q[0];LP[i*4+1]=q[1];LP[i*4+2]=q[2];LP[i*4+3]=q[3];LQ[i*3]=(c&255)/255;LQ[i*3+1]=(c>>8&255)/255;LQ[i*3+2]=(c>>16&255)/255}}
function figures(T,o={}){if(!cx)return;flush();const C=F.ch;bind(C);g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.clearColor(0,0,0,0);g.clearDepth(1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);const k=vk*ss,ox=vx*ss,oy=vy*ss,V=[2*k/C.w,-2*k/C.h,2*ox/C.w-1,1-2*oy/C.h];g.useProgram(P.ch.p);g.uniform4fv(P.ch.u.V,V);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,T.t);g.uniform1i(P.ch.u.T,0);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,HuCast.texture()||T.t);g.uniform1i(P.ch.u.Tpaint,2);g.uniform1fv(P.ch.u.castHeat,HuCast.heat);g.uniform3fv(P.ch.u.castScale,HuCast.scale);g.uniform3fv(P.ch.u.castTint,HuCast.tint);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,noise.t);g.uniform1i(P.ch.u.N,1);g.uniform4fv(P.ch.u.L,LP);g.uniform3fv(P.ch.u.Lc,LQ);g.bindVertexArray(cv);g.bindBuffer(g.ARRAY_BUFFER,cvb);g.bufferSubData(g.ARRAY_BUFFER,0,CF,0,cn*8);g.bufferSubData(g.ELEMENT_ARRAY_BUFFER,0,CX,0,cx);g.drawElements(g.TRIANGLES,cx,g.UNSIGNED_INT,0);
 // bounds of everything drawn, in pixels of the figure target
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<cn;i++){const x=CF[i*8],y=CF[i*8+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}cn=cx=0;const pd=8*ss*Math.max(1,vk);x0=Math.max(0,Math.floor(x0*k+ox-pd));x1=Math.min(C.w,Math.ceil(x1*k+ox+pd));y0=Math.max(0,Math.floor(y0*k+oy-pd));y1=Math.min(C.h,Math.ceil(y1*k+oy+pd));g.disable(g.DEPTH_TEST);if(x1<=x0||y1<=y0){bind(F.mn);g.enable(g.BLEND);return}
 g.enable(g.SCISSOR_TEST);bind(F.ol);g.scissor(x0-8,C.h-y1-8,x1-x0+16,y1-y0+16);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.scissor(x0,C.h-y1,x1-x0,y1-y0);g.useProgram(P.ol.p);const U=P.ol.u;[C.c[0],C.c[1],noise.t].forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});g.uniform1i(U.C,0);g.uniform1i(U.A,1);g.uniform1i(U.N,2);g.uniform2f(U.px,1/C.w,1/C.h);g.uniform1f(U.r,(o.line||1.75)*k);g.uniform3f(U.ink,.085,.072,.090);g.uniform4f(U.V,k,-k,ox,C.h-oy);g.bindVertexArray(null);g.drawArrays(g.TRIANGLES,0,3);
 bind(F.mn);g.scissor(Math.floor(x0/ss),H-Math.ceil(y1/ss),Math.ceil((x1-x0)/ss)+1,Math.ceil((y1-y0)/ss)+1);g.enable(g.BLEND);g.useProgram(P.cp.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,F.ol.c[0]);g.uniform1i(P.cp.u.C,0);g.uniform1f(P.cp.u.a,o.a??1);g.drawArrays(g.TRIANGLES,0,3);g.disable(g.SCISSOR_TEST)}
/* trails: strips of [x,y, u,v,life,seed] */
function strip(n,at,col,hot){if(n<2)return;flush();if(tn+n*2>23000)trails();const b=tn;for(let i=0;i<n;i++){const s=at(i),o=(b+i*2)*8;TF[o]=s[0];TF[o+1]=s[1];TF[o+2]=s[4];TF[o+3]=0;TF[o+4]=s[5];TF[o+5]=s[6];TU[o+6]=col;TU[o+7]=hot;TF[o+8]=s[2];TF[o+9]=s[3];TF[o+10]=s[4];TF[o+11]=1;TF[o+12]=s[5];TF[o+13]=s[6];TU[o+14]=col;TU[o+15]=hot}tn+=n*2;ts.push(b,n)}
let ts=[];function trails(){if(!tn)return;flush();g.useProgram(P.tr.p);g.uniform4fv(P.tr.u.V,VW);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,brist.t);g.uniform1i(P.tr.u.B,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,noise.t);g.uniform1i(P.tr.u.N,1);g.bindVertexArray(tv);g.bindBuffer(g.ARRAY_BUFFER,tvb);g.bufferSubData(g.ARRAY_BUFFER,0,TF,0,tn*8);for(let i=0;i<ts.length;i+=2)g.drawArrays(g.TRIANGLE_STRIP,ts[i],ts[i+1]*2);ts=[];tn=0}
/* the land in grey, colour where blooms lie; list: [x,y,r,edge] in px */
function world(B){flush();const m=F.mk;bind(m);g.disable(g.BLEND);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendEquation(g.MAX);g.useProgram(P.mk.p);const a=[];for(const b of B){const x=b[0]/W*2-1,y=1-b[1]/H*2,rx=b[2]/W*2,ry=b[2]/H*2;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])a.push(x+i*rx,y+j*ry,i,j,b[3]||0,0)}if(a.length){g.bindVertexArray(mv);g.bindBuffer(g.ARRAY_BUFFER,mvb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.STREAM_DRAW);g.drawArrays(g.TRIANGLES,0,a.length/6)}g.blendEquation(g.FUNC_ADD);g.disable(g.BLEND);
 bind(F.mn);g.useProgram(P.wl.p);const U=P.wl.u;[F.bg.c[0],m.c[0],noise.t].forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});g.uniform1i(U.C,0);g.uniform1i(U.M,1);g.uniform1i(U.N,2);g.uniform4f(U.V,vk,-vk,vx,H-vy);g.uniform3fv(U.ga,GR[0]);g.uniform3fv(U.gb,GR[1]);g.uniform3fv(U.gc,GR[2]);g.uniform1f(U.hk,GR[3]||0);g.bindVertexArray(null);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.BLEND)}
/* two inks for a land without colour: its darkest and its lightest; what light falls on it once it has colour; and, fourth, how brightly its fire burns through the grey (none: not at all) */
const GR0=[[.030,.0275,.032],[1,.98,.923],[1,1,1]];let GR=GR0;const grade=a=>{GR=a||GR0};
/* the rock, over whatever has been painted so far. o: S C I textures, box [x0,y0,w,h], pal 36 numbers, and the scene's few measures */
function land(o,md){flush();g.useProgram(P.ld.p);const U=P.ld.u,texs=[o.S.t,noise.t,o.C.t,o.I.t],edge=md===2&&(o.rim||o.roof);
 if(edge)texs.push((o.rim||edge).t,(o.roof||edge).t);
 g.uniform1i(U.Rim,edge?4:0);g.uniform1i(U.Roof,edge?5:0);
 g.uniform1i(U.OldC,o.C.prev?texs.push(o.C.prev.t)-1:2);
 g.uniform1i(U.OldI,o.I.prev?texs.push(o.I.prev.t)-1:3);
 g.uniform4f(U.fade,o.C.blend??1,o.I.blend??1,o.rim?o.rim.blend??1:0,o.roof?o.roof.blend??1:0);
 g.uniform3fv(U.stone,o.stone);
 texs.forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});g.uniform1i(U.S,0);g.uniform1i(U.N,1);g.uniform1i(U.C,2);g.uniform1i(U.I,3);g.uniform4f(U.V,vk,-vk,vx,th-vy);g.uniform4fv(U.B,o.box);g.uniform3fv(U.pal,o.pal);g.uniform4fv(U.cap,o.cap);g.uniform4fv(U.kn,o.kn);g.uniform4fv(U.bk,o.bk);g.uniform3fv(U.ink,o.ink);g.uniform3fv(U.pap,o.pap);g.uniform3fv(U.gold,o.gold);g.uniform2fv(U.ts,o.ts);g.uniform1f(U.md,md);g.bindVertexArray(null);g.drawArrays(g.TRIANGLES,0,3);g.activeTexture(g.TEXTURE0)}
/* a sheet of numbers, read smoothly */
function field(f){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,f.w,f.h,0,g.RGBA,g.FLOAT,f.D);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);return{t,w:f.w,h:f.h}}
function print(o){flush();trails();bind(null);g.disable(g.BLEND);g.useProgram(P.ps.p);const U=P.ps.u;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,F.mn.c[0]);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,noise.t);g.uniform1i(U.C,0);g.uniform1i(U.N,1);g.uniform2f(U.sz,W,H);const R=new Float32Array(24);(o.rings||[]).slice(0,6).forEach((r,i)=>{R[i*4]=r[0];R[i*4+1]=H-r[1];R[i*4+2]=r[2];R[i*4+3]=r[3]});g.uniform4fv(U.R,R);g.uniform4f(U.fx,o.impact||0,o.hurt||0,o.flash||0,0);g.uniform4fv(U.tn,o.tint||[0,0,0,0]);g.uniform1f(U.zb,o.zoom||0);g.uniform2f(U.zc,(o.zx??W/2)/W,1-(o.zy??H/2)/H);g.bindVertexArray(null);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.BLEND)}
/* seamless noise: soft cloud, dissolve cloud, long streaks */
function mkNoise(){const n=256,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),im=q.createImageData(n,n);const lat=(p,s)=>{const a=new Float32Array(p*p);let x=s*7919+13|0;for(let i=0;i<p*p;i++){x=x+0x6D2B79F5|0;let t=Math.imul(x^x>>>15,1|x);t=t+Math.imul(t^t>>>7,61|t)^t;a[i]=((t^t>>>14)>>>0)/4294967296}return a},smp=(a,px,py,x,y)=>{const X=x*px,Y=y*py,i=Math.floor(X),j=Math.floor(Y),f=X-i,h=Y-j,u=f*f*(3-2*f),v=h*h*(3-2*h),A=(i,j)=>a[(j%py+py)%py*px+(i%px+px)%px];return(A(i,j)*(1-u)+A(i+1,j)*u)*(1-v)+(A(i,j+1)*(1-u)+A(i+1,j+1)*u)*v},L=[];for(let o=0;o<6;o++)L.push(lat(4<<o,o+1),lat(4<<o,o+31));const s1=lat(64,77),s2=lat(128,78);const S=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++){let a=0,b=0,w=.5;for(let o=0;o<6;o++){const p=4<<o;a+=w*smp(L[o*2],p,p,x/n,y/n);b+=w*smp(L[o*2+1],p,p,x/n,y/n);w*=.55}a/=1.08;b/=1.08;const i=(y*n+x)*4;a=Math.max(0,Math.min(1,(a-.5)*1.7+.5));b=Math.max(0,Math.min(1,(b-.5)*1.7+.5));const st=smp(s1,64,64,x/n,y/n*.0+(y>>6)/64)*.6+smp(s2,128,128,x/n,(y>>5)/128)*.4;im.data[i]=a*255;im.data[i+1]=b*255;im.data[i+2]=st*255;im.data[i+3]=255}q.putImageData(im,0,0);return tex(c,{wrap:1})}
function mkBristle(){const n=256,c=document.createElement('canvas');c.width=512;c.height=n;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,512,n);let x=99;const R=()=>{x=x+0x6D2B79F5|0;let t=Math.imul(x^x>>>15,1|x);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};for(let i=0;i<620;i++){const y=R()*n,h=.5+R()*R()*4.5,w=40+R()*420,X=R()*512,a=.15+R()*.75;q.fillStyle=`rgba(0,0,0,${a})`;for(const d of[-512,0,512]){q.beginPath();q.moveTo(X+d,y);q.quadraticCurveTo(X+d+w*.5,y-h,X+d+w,y);q.quadraticCurveTo(X+d+w*.5,y+h,X+d,y);q.fill()}}for(let i=0;i<120;i++){q.fillStyle=`rgba(255,255,255,${.3+R()*.5})`;const y=R()*n,X=R()*512,w=60+R()*300,h=.5+R()*2;for(const d of[-512,0,512])q.fillRect(X+d,y,w,h)}return tex(c,{wrap:1})}
function init(cv_){g=cv_.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,powerPreference:'high-performance'});if(!g)return false;cv_.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});cv_.addEventListener('webglcontextrestored',()=>location.reload());
 P={sp:prog(SPV,SPF,['p','uv','c','a']),ch:prog(CHV,CHF,['p','n','uv','c','x','d']),ol:prog(FSV,OLF),cp:prog(FSV,CPF),tr:prog(TRV,TRF,['p','q','c','h']),mk:prog(MKV,MKF,['p','q']),wl:prog(FSV,WLF),ld:prog(FSV,LDF),ps:prog(FSV,PSF)};
 const vao=(v,b,fn)=>{g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,b);fn()},A=(i,n,t,nm,s,o)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,t,nm,s,o)},ib=(d)=>{const b=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b);g.bufferData(g.ELEMENT_ARRAY_BUFFER,d,g.STATIC_DRAW);return b};
 sv=g.createVertexArray();svb=g.createBuffer();vao(sv,svb,()=>{g.bufferData(g.ARRAY_BUFFER,SB.byteLength,g.DYNAMIC_DRAW);A(0,2,g.FLOAT,false,24,0);A(1,2,g.FLOAT,false,24,8);A(2,4,g.UNSIGNED_BYTE,true,24,16);A(3,4,g.UNSIGNED_BYTE,true,24,20);const x=new Uint16Array(Q*6);for(let i=0;i<Q;i++)x.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);ib(x)});
 cv=g.createVertexArray();cvb=g.createBuffer();vao(cv,cvb,()=>{g.bufferData(g.ARRAY_BUFFER,CB.byteLength,g.DYNAMIC_DRAW);A(0,3,g.FLOAT,false,32,0);A(1,4,g.BYTE,true,32,12);A(2,2,g.UNSIGNED_SHORT,true,32,16);A(3,4,g.UNSIGNED_BYTE,true,32,20);A(4,4,g.UNSIGNED_BYTE,true,32,24);A(5,1,g.FLOAT,false,32,28);cib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,cib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,CX.byteLength,g.DYNAMIC_DRAW)});
 tv=g.createVertexArray();tvb=g.createBuffer();vao(tv,tvb,()=>{g.bufferData(g.ARRAY_BUFFER,TB.byteLength,g.DYNAMIC_DRAW);A(0,2,g.FLOAT,false,32,0);A(1,4,g.FLOAT,false,32,8);A(2,4,g.UNSIGNED_BYTE,true,32,24);A(3,4,g.UNSIGNED_BYTE,true,32,28)});
 mv=g.createVertexArray();mvb=g.createBuffer();vao(mv,mvb,()=>{A(0,2,g.FLOAT,false,24,0);A(1,4,g.FLOAT,false,24,8)});g.bindVertexArray(null);
 noise=mkNoise();brist=mkBristle();const w=document.createElement('canvas');w.width=w.height=4;const q=w.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,4,4);white=tex(w);g.disable(g.CULL_FACE);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);return true}
function size(w,h,s){W=w;H=h;ss=s||1;F.bg=target(F.bg,w,h);F.mn=target(F.mn,w,h);F.mk=target(F.mk,Math.max(2,w>>2),Math.max(2,h>>2));F.ch=target(F.ch,w*ss|0,h*ss|0,2,1,1);F.ol=target(F.ol,w*ss|0,h*ss|0)}
return{init,size,tex,cell,clouds,drop,land,field,grade,put,putr,quad,flush,setView,M,light,figures,strip,trails,world,print,rgb8,hexc,WHITE,
 get pic(){return F.ol&&F.ol.c[0]},begin(r=.913,gg=.858,b=.737){bind(F.bg);g.enable(g.BLEND);g.clearColor(r,gg,b,1);g.clear(g.COLOR_BUFFER_BIT)},main(){bind(F.mn)},clearMain(r,gg,b){bind(F.mn);g.clearColor(r,gg,b,1);g.clear(g.COLOR_BUFFER_BIT)},
 rect(x,y,w,h,c){quad(white.t,x,y,x+w,y,x+w,y+h,x,y+h,0,0,1,1,c,0)},
 /* one colour running into another without a step: down the page, or across it */
 fade(x,y,w,h,c,d,over){over?quad(white.t,x,y+h,x,y,x+w,y,x+w,y+h,0,0,1,1,c,0):quad(white.t,x,y,x+w,y,x+w,y+h,x,y+h,0,0,1,1,c,0);const o=(sn-1)*24;SU[o+16]=SU[o+22]=d},get white(){return white},get noise(){return noise},get W(){return W},get H(){return H},get k(){return vk},get ss(){return ss},get lost(){return lost},ctx:()=>g,finish(){const p=new Uint8Array(4);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p)}}
})();
