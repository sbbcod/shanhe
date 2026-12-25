'use strict';
/* ---- the mountain. every column of it is a list of gaps cut through rock, going down: [ceiling, floor, ceiling, floor …].
   a floor of VOID has no bottom, a ceiling of SKY is open, a column with no gaps is solid all the way ---- */
const COL=8,VOID=1e9,SKY=-1e9,TALL=74;
const und=x=>3.5*sin(x/83)+2.5*sin(x/37);
const val=(f,x)=>typeof f==='function'?f(x):f;
/* cut air out of the rock, or put rock back. a and b are heights, or what gives the height at x */
function dig(co,x0,x1,a,b){for(let i=max(0,Math.round(x0/COL)),e=min(co.length,Math.round(x1/COL));i<e;i++){const x=(i+.5)*COL;let c=val(a,x),f=val(b,x);if(f<=c)continue;const o=[];for(let j=0;j<co[i].length;j+=2){const p=co[i][j],q=co[i][j+1];if(q<c||p>f)o.push([p,q]);else{c=min(c,p);f=max(f,q)}}o.push([c,f]);o.sort((u,v)=>u[0]-v[0]);co[i]=o.flat()}}
function fill(co,x0,x1,a,b){for(let i=max(0,Math.round(x0/COL)),e=min(co.length,Math.round(x1/COL));i<e;i++){const x=(i+.5)*COL,c=val(a,x),f=val(b,x),o=[];if(f<=c)continue;for(let j=0;j<co[i].length;j+=2){const p=co[i][j],q=co[i][j+1];if(q<=c||p>=f)o.push(p,q);else{if(p<c)o.push(p,c);if(q>f)o.push(f,q)}}co[i]=o}}
/* a floor deeper than VOID is a pit; what is left over says at what height one is lost in it */
/* the far side of the mountain is only there to be looked at: whoever comes down on it, lower than where he left, is lost too */
const pitY=(x,y)=>{const i=Math.floor(x/COL),c=L.co[i];if(!c||!c.length)return 1e9;if(L.out&&L.out[i]&&y<c[1]+8)return P.safe?P.safe[1]+(P.gr?170:430):1e9;const f=c[gap_(c,y)+1];return f>=VOID?f-VOID:1e9};
/* the ground under someone whose feet are at y: the floor of the gap he is in. inside rock it is the floor above him, so rock ahead always reads as something higher than his feet.
   loose blocks (doors, pestles, cracked walls) count as rock while they stand */
const gap_=(c,y)=>{let j=0;while(j+2<c.length&&c[j+2]<y-6)j+=2;return j};
const colY=(x,y=P?P.y:0)=>{if(lock&&(x<lock[0]||x>lock[1]))return-1e5;const c=L.co[Math.floor(x/COL)];if(!c)return-1e5;if(!c.length)return y-2e3;let f=c[0]>y-6?y-2e3:c[gap_(c,y)+1];for(const b of L.bk)if(!b.off&&x>b.x0&&x<b.x1&&b.y1>y-62&&b.y0<f)f=b.y0;return f>=VOID?null:f};
/* the same, whatever the ink has closed off */
const colY_=(x,y)=>{const k=lock;lock=null;const v=colY(x,y);lock=k;return v};
/* what lies under something that flies. the ink that shuts a ring is no floor to it: read as one, it stood a hundred thousand steps up, and so did they */
const flyY=(x,y)=>{const f=colY_(x,y);return f===null||f<-9e4?null:f};
/* the floor itself, for blows, blots and fires: the board at that height if there is one there, else the rock. colY only knows the rock, and whatever asked it on a bridge happened a storey lower */
const floorY=(x,y=P?P.y:0)=>{let f=colY(x,y);for(const l of L.led)if(!l.off&&x>l.x0-3&&x<l.x1+3&&l.y>y-24&&(f===null||l.y<f))f=l.y;return f};
const ceil_=(x,y)=>{const c=L.co[Math.floor(x/COL)];if(!c||!c.length)return y;let t=c[gap_(c,y)];for(const b of L.bk)if(!b.off&&x>b.x0&&x<b.x1&&b.y1<=y-30&&b.y1>t)t=b.y1;return t};
const inRock=(x,y)=>{const c=L.co[Math.floor(x/COL)];if(!c||!c.length)return true;const j=gap_(c,y);if(y>c[j+1]||y<c[j])return true;for(const b of L.bk)if(!b.off&&x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1)return true;return false};
/* can one see the other? rock between them hides both */
function clear_(x0,y0,x1,y1){const n=Math.ceil(Math.hypot(x1-x0,y1-y0)/26);for(let i=1;i<n;i++)if(inRock(lp(x0,x1,i/n),lp(y0,y1,i/n)))return false;return true}
/* how far every spot is from the skin of the rock (+ inside, − in the open), how deep it lies under the ground above it, and whether there is a wall behind it.
   exact along columns, then the lower envelope of parabolas along rows */
function landField(L){const s=4,w=Math.ceil(L.len/s),h=Math.ceil((L.y1-L.y0)/s),A=new Float32Array(w*h),B=new Float32Array(w*h),D=new Float32Array(w*h*4),M=1e6;
 for(let i=0;i<w;i++){const c=L.co[min(L.co.length-1,(i+.5)*s/COL|0)];let j=0;for(let k=0;k<h;k++){const y=L.y0+(k+.5)*s,q=k*w+i;while(j<c.length&&c[j+1]<=y)j+=2;
   // gap j ends below y; if it has begun we are in it, otherwise in the rock between j-2 and j
   if(j<c.length&&c[j]<y){A[q]=0;B[q]=min(M,min(y-c[j],c[j+1]-y))**2;D[q*4+1]=-min(900,c[j+1]-y)}else{const u=j>0?y-c[j-1]:M,d=j<c.length?c[j]-y:M;A[q]=min(M,min(u,d))**2;B[q]=0;D[q*4+1]=min(900,u)}}}
 const v=new Int32Array(w),z=new Float32Array(w+1),r=new Float32Array(w),env=(F,o)=>{let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;for(let q=1;q<w;q++){let t;for(;;){const p=v[k];t=((F[o+q]+q*q*16)-(F[o+p]+p*p*16))/(32*(q-p));if(t<=z[k]&&k>0)k--;else break}if(t<=z[k])k=0;else k++;v[k]=q;z[k]=k?t:-1e20;z[k+1]=1e20}k=0;for(let q=0;q<w;q++){while(z[k+1]<q)k++;const p=v[k];r[q]=(q-p)*(q-p)*16+F[o+p]}for(let q=0;q<w;q++)F[o+q]=r[q]};
 for(let k=0;k<h;k++){env(A,k*w);env(B,k*w)}
 // beyond the end of a road there is no ground above to measure from: count from the nearest that there is, round the corner, or a bright band stands at the foot of the last wall
 {const X=new Float32Array(w*h).fill(-1),g=(q,p,c)=>{if(A[q]<=0||A[p]<=0||D[q*4+1]<=420)return;const v=(X[p]>=0?X[p]:D[p*4+1]>420?900:D[p*4+1])+c;if(v<(X[q]>=0?X[q]:900))X[q]=v};
  for(let k=1;k<h;k++){const o=k*w;for(let i=1;i<w;i++){g(o+i,o+i-1,3.6);g(o+i,o+i-w,3.6);g(o+i,o+i-w-1,5.1);if(i<w-1)g(o+i,o+i-w+1,5.1)}}
  for(let k=h-2;k>=0;k--){const o=k*w;for(let i=w-2;i>=0;i--){g(o+i,o+i+1,3.6);g(o+i,o+i+w,3.6);g(o+i,o+i+w+1,5.1);if(i>0)g(o+i,o+i+w-1,5.1)}}
  for(let q=0;q<w*h;q++)if(X[q]>=0)D[q*4+1]=X[q]}
 // how deep under the crown a stone lies jumps at every cliff: let one side run into the other, or the paint shows a seam
 {const n=8,S_=new Float64Array(w+1),C_=new Int32Array(w+1);for(let e=0;e<2;e++)for(let k=0;k<h;k++){const o=k*w;let any=0;for(let i=0;i<w;i++){const r=A[o+i]>0?1:0;any|=r;S_[i+1]=S_[i]+(r?D[(o+i)*4+1]:0);C_[i+1]=C_[i]+r}if(any)for(let i=0;i<w;i++)if(A[o+i]>0){const p=max(0,i-n),r=min(w,i+n+1);D[(o+i)*4+1]=(S_[r]-S_[p])/(C_[r]-C_[p])}}}
 for(let q=0;q<w*h;q++){const a=Math.sqrt(A[q]),b=Math.sqrt(B[q]);D[q*4]=a>0?min(900,a-(b>0?0:1.4)):-min(900,b-1.4)}
 for(const b of L.back||[])for(let k=max(0,(b.y0-L.y0)/s|0),e=min(h,(b.y1-L.y0)/s|0);k<e;k++)for(let i=max(0,b.x0/s|0),n=min(w,b.x1/s|0);i<n;i++){const x=(i+.5)*s,y=L.y0+(k+.5)*s,t=min(1,min(x-b.x0,b.x1-x,(y-b.y0),(b.y1-y))/90),q=(k*w+i)*4+2;D[q]=max(D[q],t*(b.a??1))}
 // round holes in the wall behind, to look out of
 for(const o of L.win||[]){const R=o.r+26;for(let k=max(0,(o.y-R-L.y0)/s|0),e=min(h,(o.y+R-L.y0)/s|0);k<e;k++)for(let i=max(0,(o.x-R)/s|0),n=min(w,(o.x+R)/s|0);i<n;i++){const d=Math.hypot((i+.5)*s-o.x,L.y0+(k+.5)*s-o.y)-o.r,q=(k*w+i)*4+2;D[q]*=cl(d/14+.5)}}
 return{w,h,s,D}}
