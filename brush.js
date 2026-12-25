'use strict';
/* two things that phones a few years old do not know (before Safari 16, Chrome 99). without them the game would not even open there */
if(![].at)for(const k of[Array,String])Object.defineProperty(k.prototype,'at',{configurable:true,writable:true,value(i){return this[i<0?this.length+i:i]}});
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r=0){const q=[].concat(r);let a=q[0]||0,b=q[1]??a,c=q[2]??a,d=q[3]??b;const k=Math.min(1,...[[w,a+b],[w,c+d],[h,a+d],[h,b+c]].map(([l,s])=>s>0?l/s:1));a*=k;b*=k;c*=k;d*=k;this.moveTo(x+a,y);this.lineTo(x+w-b,y);this.arcTo(x+w,y,x+w,y+b,b);this.lineTo(x+w,y+h-c);this.arcTo(x+w,y+h,x+w-c,y+h,c);this.lineTo(x+d,y+h);this.arcTo(x,y+h,x,y+h-d,d);this.lineTo(x,y+a);this.arcTo(x,y,x+a,y,a);this.closePath()};
const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lp=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let S=1;const R=()=>{S=(S+0x6D2B79F5)|0;let q=Math.imul(S^S>>>15,1|S);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296},rr=(a,b)=>a+(b-a)*R(),seed=s=>{S=s*7919+13};
const h1=(i,s)=>{let x=Math.imul((i|0)^0x9E3779B9,0x85EBCA6B)^Math.imul((s*1000)|0,0xC2B2AE35);x^=x>>>13;x=Math.imul(x,0x27D4EB2F);x^=x>>>15;return(x>>>0)/4294967296};
const n1=(x,s=0)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lp(h1(i,s),h1(i+1,s),u)*2-1},fb=(x,s=0,o=4)=>{let v=0,a=.5,k=1;for(let i=0;i<o;i++){v+=a*n1(x*k,s+i*17.3);a*=.5;k*=2.1}return v};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rgba=(h,a)=>{const c=Array.isArray(h)?h:hx(h);return`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`},mx=(a,b,k)=>{a=Array.isArray(a)?a:hx(a);b=Array.isArray(b)?b:hx(b);return a.map((v,i)=>lp(v,b[i],k))};
const INK='#1d1a1e',GOLD='#cda44a',MOSS='#27463d';
/* one brush stroke: pressure swells and lifts, bristles split where the brush runs dry */
function stroke(c,p,w,col,al,q={}){const n=p.length;if(n<2)return;const L=[],Rr=[],sd=q.seed??R()*999;let len=0;const D=[0];for(let i=1;i<n;i++){len+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);D.push(len)}
 const pr=q.pr||(k=>Math.pow(sin(PI*cl(k*.92+.06)),.6));for(let i=0;i<n;i++){const a=p[max(0,i-1)],b=p[min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,k=D[i]/len,ww=w*pr(k)*(1+.35*fb(D[i]*.05/(q.f||1),sd))*.5;L.push([p[i][0]-dy/m*ww*(1+.3*n1(D[i]*.3,sd+3)),p[i][1]+dx/m*ww*(1+.3*n1(D[i]*.3,sd+3))]);Rr.push([p[i][0]+dy/m*ww*(1+.3*n1(D[i]*.3,sd+7)),p[i][1]-dx/m*ww*(1+.3*n1(D[i]*.3,sd+7))])}
 c.fillStyle=rgba(col,al);c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let i=n-1;i>=0;i--)c.lineTo(Rr[i][0],Rr[i][1]);c.closePath();c.fill();
 if(q.dry&&w>5){c.save();c.globalCompositeOperation='destination-out';const b=Math.round(w*.5);for(let j=0;j<b;j++){const o=rr(-.46,.46),s=(rr(.30,.85)*n)|0,e=min(n-1,s+(rr(.10,.5)*n|0));if(e-s<2)continue;c.strokeStyle=`rgba(0,0,0,${rr(.3,.9)*q.dry})`;c.lineWidth=rr(.5,1.6)*(q.dw||1);c.beginPath();for(let i=s;i<=e;i++){const x=lp(L[i][0],Rr[i][0],o+.5),y=lp(L[i][1],Rr[i][1],o+.5);i==s?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}c.restore()}}
const line=(x0,y0,x1,y1,n=14,wob=2,s=R()*999)=>{const p=[],m=Math.hypot(x1-x0,y1-y0)||1;for(let i=0;i<=n;i++){const k=i/n,o=fb(k*3,s)*wob*sin(PI*k)*2;p.push([lp(x0,x1,k)-(y1-y0)/m*o,lp(y0,y1,k)+(x1-x0)/m*o])}return p};
const PAL={up:['#b93a26','#cf6d45','#e0a878','#ecd6b2'],dn:['#1f6f68','#3f8f7f','#86b59a','#d3dcc0'],au:['#e0a51c','#f4c83e','#ffe07e','#fff1c4']};
/* a year of prices as a hanging crag: flat top, cracked cliff, torn underside */
function rock(c,w,h,sd,pal,q={}){seed(sd);const ta=min(h*.55,150)+5,H=h,N=max(18,Math.round(H/5));
 const pf=y=>{const k=y/H;return .90+.10*ss(0,.10,k)-.10*ss(.55,1,k)},ang=(y,k)=>{const q=y/34+k*9,i=Math.floor(q),f=q-i;return lp(h1(i,sd+k),h1(i+1,sd+k),ss(.55,1,f))*2-1},eL=y=>-w/2*pf(y)*(1+.10*ang(y,1)+.045*n1(y*.13,sd+2)),eR=y=>w/2*pf(y)*(1+.10*ang(y,2)+.045*n1(y*.13,sd+42));
 const nt=6+(R()*4|0),tip=[];for(let i=0;i<=nt;i++){const u=i/nt*2-1;tip.push(cl(1-Math.pow(abs(u),1.5)-(i%2?rr(.04,.20):rr(.22,.62))*(1-abs(u)*.4),0,1))}{let m=0;tip.forEach((v,i)=>{if(v>tip[m])m=i});tip[m]=1}
 const yB=x=>{const q=cl((x/w+.5))*nt,i=min(nt-1,Math.floor(q)),f=q-i;return H-ta+ta*lp(tip[i],tip[i+1],f<.5?ss(0,.5,f)*.5:.5+ss(.5,1,f)*.5)+3*n1(x*.3,sd+8)};
 const topY=x=>-3+5*fb(x*.05,sd+9)+abs(x/w)*8;
 const path=()=>{c.beginPath();const l=eL(0),r=eR(0);for(let i=0;i<=16;i++){const x=lp(l,r,i/16);i?c.lineTo(x,topY(x)):c.moveTo(x,topY(x))}const Y=H-ta;for(let i=1;i<=N;i++)c.lineTo(eR(Y*i/N),Y*i/N);for(let i=0;i<=60;i++){const x=lp(eR(Y),eL(Y),i/60);c.lineTo(x,max(yB(x),Y*.98))}for(let i=N;i>=1;i--)c.lineTo(eL(Y*i/N),Y*i/N);c.closePath()};
 const P=PAL[pal];c.save();path();c.fillStyle='#efe4c8';c.fill();c.clip();
 // pigment wash, heavy at the summit, thinning into silk
 let G=c.createLinearGradient(0,-6,0,H);G.addColorStop(0,P[0]);G.addColorStop(min(.5,34/H+.05),P[1]);G.addColorStop(min(.86,.30+60/H),P[2]);G.addColorStop(1,P[3]);c.fillStyle=G;c.fillRect(-w,-20,2*w,H+40);
 for(let i=0;i<26;i++){const y=rr(-10,H),x=rr(-w/2,w/2),r=rr(14,46);const g=c.createRadialGradient(x,y,0,x,y,r);const d=R()<.5;g.addColorStop(0,rgba(d?P[0]:'#f6ecd4',d?.16:.22));g.addColorStop(1,rgba(d?P[0]:'#f6ecd4',0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
 // shade side and foot in ink wash
 G=c.createLinearGradient(-w/2,0,w/2,0);G.addColorStop(0,rgba(INK,.10));G.addColorStop(.32,rgba(INK,0));G.addColorStop(.60,rgba(INK,.06));G.addColorStop(1,rgba(INK,.50));c.fillStyle=G;c.fillRect(-w,-20,2*w,H+40);
 G=c.createLinearGradient(0,H-ta*1.1,0,H);G.addColorStop(0,rgba(INK,0));G.addColorStop(1,rgba(INK,.42));c.fillStyle=G;c.fillRect(-w,H-ta*1.1,2*w,ta*1.2);
 // cracks: long falling strokes splitting the cliff into columns
 const nc=5+(R()*3|0),cx=[];for(let i=1;i<nc;i++)cx.push((i/nc-.5)*w*.92+rr(-7,7));
 cx.forEach((x,i)=>{const y0=topY(x)+rr(0,10),y1=min(H,y0+H*rr(.55,1.0)),p=[];const s=R()*999;for(let j=0;j<=26;j++){const y=lp(y0,y1,j/26);p.push([x*pf(y)+7*fb(y*.035,s)+3*n1(y*.12,s+4),y])}
  c.save();for(let k=0;k<3;k++){const o=k*5+2;c.globalAlpha=.10;c.beginPath();p.forEach((a,j)=>j?c.lineTo(a[0]+o*1.7,a[1]):c.moveTo(a[0]+o*1.7,a[1]));c.strokeStyle=INK;c.lineWidth=12-k*3;c.stroke()}c.restore();stroke(c,p,rr(2.4,5.2),INK,rr(.66,.92),{pr:k=>.35+.9*Math.pow(1-k,.7)*(.6+.4*sin(k*17+s)),f:.6})});
 // axe-cut texture strokes hanging off the cracks
 const m=Math.round(H*w/640);for(let i=0;i<m;i++){const b=R()<.72?cx[(R()*cx.length)|0]+rr(0,15):rr(-w/2,w/2),y=rr(4,H*.96),l=rr(7,26)*(1+.4*(H>200)),a=rr(.9,1.35);const x=b*pf(y);stroke(c,line(x,y,x+cos(a)*l*.5,y+sin(a)*l,6,1),rr(1.2,4.6),INK,rr(.16,.55)*(.55+.6*ss(-w/2,w/2,x)),{pr:k=>Math.pow(1-k,.55)})}
 for(let i=0;i<H/26;i++){const y=rr(14,H*.9),x=rr(-w/2,w/2*.8),l=rr(12,40);stroke(c,line(x,y,x+l,y+rr(-3,7),8,1.5),rr(1,2.6),INK,rr(.20,.5))}
 // light catching the left faces
 for(let i=0;i<m*.35;i++){const b=cx[(R()*cx.length)|0]-rr(6,17),y=rr(2,H*.8),l=rr(8,24);stroke(c,line(b*pf(y),y,b*pf(y)+rr(-2,2),y+l,5,1),rr(1.5,4),'#f8efd8',rr(.10,.34))}
 c.restore();
 // outline: thick and thin, broken
 const Y1=H-ta;const cont=(f,al,w0,sgn)=>{const p=[];for(let i=0;i<=N;i++)p.push([f(Y1*i/N),Y1*i/N]);let s=0;while(s<N-2){const e=min(N,s+(rr(.18,.55)*N|0)+3);stroke(c,p.slice(s,e+1),w0*rr(.7,1.3),INK,al,{pr:k=>.4+.7*sin(PI*cl(k+.05)),f:.7});s=e-(R()<.6?1:-1)}};cont(eL,.80,3.6);cont(eR,.94,5.4);
 {const p=[];for(let i=0;i<=70;i++){const x=lp(eL(Y1),eR(Y1),i/70);p.push([x,max(yB(x),Y1*.98)])}for(let s=0;s<68;s+=17)stroke(c,p.slice(s,s+19),rr(2.4,4.4),INK,.86,{pr:k=>.5+.6*sin(PI*k)})}
 {const p=[],l=eL(0),r=eR(0);for(let i=0;i<=20;i++){const x=lp(l-2,r+2,i/20);p.push([x,topY(x)])}stroke(c,p,5,INK,.92,{pr:k=>.45+.6*sin(PI*k)});stroke(c,p.slice(1,16).map(a=>[a[0]+1,a[1]+4.5]),1.8,GOLD,.95,{pr:k=>1});}
 {const p=[];for(let i=1;i<=N*.6;i++)p.push([eL(H*i/N)+4.5,H*i/N]);if(p.length>3)stroke(c,p,1.5,GOLD,.8,{pr:k=>1-k*.8});cx.slice(0,3).forEach(x=>{const q=[];for(let i=1;i<=N*.42;i++)q.push([x*pf(H*i/N)-4+4*fb(i*.2,x),H*i/N]);if(q.length>3)stroke(c,q,1.1,GOLD,.55,{pr:k=>1-k})})}
 // torn roots under the crag
 for(let i=0;i<9;i++){const x=rr(-w*.38,w*.38),y=yB(x)-2;stroke(c,line(x,y,x+rr(-9,9),y+rr(9,34),7,3),rr(1.2,3.2),INK,rr(.4,.8),{pr:k=>1-k})}
 // moss dots and grass on the ledge
 for(let i=0;i<34;i++){const x=rr(eL(0),eR(0)),y=topY(x)+rr(-4,3);c.fillStyle=rgba(R()<.75?INK:MOSS,rr(.55,.95));c.beginPath();c.ellipse(x,y,rr(1.2,3.6),rr(1,2.6),rr(-.6,.6),0,7);c.fill()}
 for(let i=0;i<m*.4;i++){const s=R()<.5?eL:eR,y=rr(4,H*.85);c.fillStyle=rgba(INK,rr(.35,.8));c.beginPath();c.ellipse(s(y)+rr(-7,7),y,rr(1,3),rr(.9,2.4),0,0,7);c.fill()}
 for(let i=0;i<9;i++){const x=rr(eL(0)+6,eR(0)-6),y=topY(x);stroke(c,line(x,y,x+rr(-7,7),y-rr(7,17),5,1),1.6,INK,.8,{pr:k=>1-k})}}
/* upper shadow: a lone pine whose tip is the year's high */
function pine(c,x,y,h,sd){if(h<14)return;seed(sd);const ln=rr(-1,1)*min(26,h*.18),s=R()*99,T=[];const n=18;for(let i=0;i<=n;i++){const k=i/n;T.push([x+ln*sin(k*2.4)+fb(k*4,s)*min(15,h*.10)*sin(PI*k),y-h*k])}
 const tw=cl(h*.055,3.2,9);stroke(c,T,tw*1.7,INK,.94,{pr:k=>1.05-.85*k,f:.6});stroke(c,T.map(a=>[a[0]-tw*.28,a[1]]),tw*.4,'#8a5a3c',.6,{pr:k=>1-k*.9});
 const nb=Math.round(cl(h/17,3,17));for(let i=0;i<nb;i++){const k=lp(.26,.985,i/(nb-1)),a=T[Math.round(k*n)],sg=i%2?1:-1,l=lp(cl(h*.32,16,72),cl(h*.10,7,17),Math.pow(k,.9))*rr(.75,1.2),dy=rr(-.12,.22)*l,e=[a[0]+sg*l,a[1]+dy];
  if(k<.96)stroke(c,line(a[0],a[1],e[0],e[1],8,3),tw*.6,INK,.88,{pr:k=>1-.7*k});const pad=(px,py,r)=>{c.save();c.translate(px,py);c.scale(1,.42);const g=c.createRadialGradient(0,0,0,0,0,r*1.15);g.addColorStop(0,rgba('#274f45',.62));g.addColorStop(1,rgba('#274f45',0));c.fillStyle=g;c.fillRect(-r*1.2,-r*1.2,r*2.4,r*2.4);c.restore();
   const m=Math.round(r*1.5);for(let j=0;j<m;j++){const u=(j/(m-1)*2-1),b=px+u*r,q=py+abs(u)*r*.16,a=-PI/2+u*1.05+rr(-.18,.18),L=r*rr(.32,.52);c.strokeStyle=rgba(R()<.7?INK:'#1f4a3f',rr(.6,.95));c.lineWidth=rr(.8,1.5);c.beginPath();c.moveTo(b*.75+px*.25,q);c.lineTo(b+cos(a)*L,q+sin(a)*L*.8);c.stroke()}};
  pad(lp(a[0],e[0],.62),lp(a[1],e[1],.62)-1,l*.46);if(l>26)pad(e[0]*.96+a[0]*.04,e[1],l*.34)}}
