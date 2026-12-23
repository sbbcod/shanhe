'use strict';
/* blue-green mountains in the manner of A Thousand Li of Rivers and Mountains */
const PG=[['#1f5f8c','#3f8f9a','#b98f5c'],['#1d7a6c','#58a184','#c79a62'],['#2a6f9a','#4c9c8c','#c08a55'],['#2b8a72','#86b48a','#cfa870']];
function mound(c,x,y,w,h,sd,k,q={}){seed(sd);const P=q.pg||PG[(R()*4)|0],as=rr(-.22,.22),n=64,E=[],e1=rr(.92,1.35),s1=rr(.26,.46),h1_=rr(.42,.74),s2=-rr(.28,.52),h2_=rr(.36,.66);
 const bump=(u,m,W,H,e)=>{const v=abs(u-m)/W;return v<1?H*Math.pow(1-v,e):0},sh=u=>{const v=u<0?-u/(1+as):u/(1-as);return max(Math.pow(cl(1-v),e1),bump(u,s1,.46,h1_,.8),bump(u,s2,.44,h2_,.8))};
 for(let i=0;i<=n;i++){const u=i/n*2-1,a=sh(u);E.push([x+u*w*.5,y+h*(1-a)+(1-u*u)*(h*.050*fb(u*5.2,sd)+h*.022*n1(u*23,sd+1))])}
 const top=E.reduce((a,b)=>b[1]<a[1]?b:a),pale=q.pale||0,PP='#e9dcbd';c.save();c.beginPath();E.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineTo(x+w*.52,y+h*1.3);c.lineTo(x-w*.52,y+h*1.3);c.closePath();
 const G=c.createLinearGradient(0,top[1],0,y+h*1.0);G.addColorStop(0,rgba(mx(P[0],PP,pale),1));G.addColorStop(.22,rgba(mx(P[1],PP,pale),1));G.addColorStop(.50,rgba(mx(P[2],PP,pale*.8+.12),.97));G.addColorStop(.76,rgba(PP,.80));G.addColorStop(1,rgba(PP,0));c.fillStyle=G;c.fill();c.clip();
 const g2=c.createLinearGradient(x-w*.5,0,x+w*.5,0);g2.addColorStop(0,rgba('#fff3d6',.18*(1-pale)));g2.addColorStop(.45,rgba(INK,0));g2.addColorStop(1,rgba(INK,.34*(1-pale)));c.fillStyle=g2;{const y0=top[1],b=h*.038;c.fillRect(x-w,y0,2*w,h*.34);for(let i=0;i<16;i++){c.globalAlpha=1-(i+1)/17;c.fillRect(x-w,y0+h*.34+i*b,2*w,b)}c.globalAlpha=1}
 const at=u=>E[cl(Math.round((u+1)/2*n),0,n)],nf=7+(w/260|0);for(let i=0;i<nf;i++){const u=(i+rr(.2,.8))/nf*1.7-.85,b=at(u),p=[],s=R()*99,L=(y+h-b[1])*rr(.45,.95),dr=(u-(b[0]<x?-.1:.1))*w*rr(.06,.22);for(let j=0;j<=16;j++){const v=j/16;p.push([b[0]+dr*Math.pow(v,.8)+w*.028*fb(v*5,s),b[1]+h*.012+L*v])}
  c.save();c.globalAlpha=.13*(1-pale);c.strokeStyle=INK;c.lineCap='round';for(let z=0;z<3;z++){c.lineWidth=w*(.050-.014*z);c.beginPath();p.slice(0,11).forEach((a,j)=>j?c.lineTo(a[0]+w*.017,a[1]):c.moveTo(a[0]+w*.017,a[1]));c.stroke()}c.restore();
  stroke(c,p.slice(0,13),k*rr(7,16),INK,.70*(1-pale*.8),{pr:k=>1.1-k,f:k});if(R()<.55)stroke(c,p.slice(0,8).map(a=>[a[0]-k*10,a[1]]),k*5,GOLD,.85*(1-pale),{pr:k=>1-k,f:k})}
 const nh=Math.round((w*h/42000)*(1-pale));for(let i=0;i<nh;i++){const u=rr(-.9,.9),b=at(u),Y=b[1]+(y+h-b[1])*Math.pow(R(),1.4)*.62,l=rr(60,150)*(k/3+.4);stroke(c,line(b[0],Y,b[0]+u*l*.7+rr(-15,15),Y+l,6,2),k*rr(3,7),INK,rr(.14,.36),{pr:k=>1-k,f:k})}
 c.restore();
 const cut=y+h*.70,E2=E.filter(p=>p[1]<cut),n2=E2.length-1;for(let s=0;s<n2-3;){const e=min(n2,s+4+(R()*20|0));stroke(c,E2.slice(s,e+1),k*rr(7,16),INK,.86*(1-pale*.75),{pr:k=>.45+.7*sin(PI*k),f:k});s=e}
 stroke(c,E2.slice(2,n2-2).map(a=>[a[0],a[1]+k*12]),k*5.5,GOLD,.95*(1-pale),{pr:k=>1,f:k});
 if(!pale){const m=3+(R()*4|0);for(let j=0;j<m;j++){const u=rr(-.8,.8),b=at(u);for(let i=0;i<9;i++){const r=k*rr(4,10);c.fillStyle=rgba(R()<.6?'#16352f':INK,rr(.55,.92));c.beginPath();c.ellipse(b[0]+rr(-70,70)*k/3,at(cl(u+rr(-.04,.04),-1,1))[1]-r*.7,r*.7,r*1.1,0,0,7);c.fill()}}}}
const mist=(c,x,y,w,h,a)=>{c.save();c.translate(x,y);c.scale(w,h);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(243,233,209,${a})`);g.addColorStop(.5,`rgba(243,233,209,${a*.55})`);g.addColorStop(1,'rgba(243,233,209,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()};
