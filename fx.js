'use strict';
/* ---- the mark a swing leaves: a ribbon laid down by the bristles, smoothed, then torn dry ---- */
class Trail{
 constructor(){this.s=[];this.cur=null}
 begin(o={}){this.cur={p:[],ttl:.20,col:GL.hexc('#16131a',.96),hot:GL.hexc('#fff3d8',1),seed:Math.random(),inn:.46,out:1.06,...o};this.s.push(this.cur);return this.cur}
 /* hand and tip in space; between two samples the hand slides and the brush turns, so the arc stays round */
 add(h,t,now,bw=0){const c=this.cur;if(!c)return;const dx=t[0]-h[0],dy=t[1]-h[1],dz=t[2]-h[2],L=Math.hypot(dx,dy,dz)||1;c.p.push([h[0],h[1],h[2],dx/L,dy/L,dz/L,L,now,bw])}
 end(){this.cur=null}
 shift(dx,dy){for(const s of this.s)for(const p of s.p){p[0]+=dx;p[1]+=dy}}
 clear(){this.s=[];this.cur=null}
 update(now){this.s=this.s.filter(s=>s===this.cur||s.p.length&&now-s.p[s.p.length-1][7]<s.ttl)}
 draw(now,front){
  const OB=GL.M.ob;
  for(const s of this.s){
   const P=s.p,n=P.length;if(n<2)continue;
   const t1=P[n-1][7],t0=P[0][7],sp=Math.max(.03,t1-t0),S=[];
   for(let i=0;i<n-1;i++){
    const a=P[i],b=P[i+1],d=cl(a[3]*b[3]+a[4]*b[4]+a[5]*b[5],-1,1),w=Math.acos(d),m=Math.min(14,1+Math.ceil(w/.11)),sw=sin(w);
    for(let j=0;j<m+(i===n-2?1:0);j++){
     const t=j/m,ka=sw>.02?sin((1-t)*w)/sw:1-t,kb=sw>.02?sin(t*w)/sw:t,L=lp(a[6],b[6],t),X=a[3]*ka+b[3]*kb,Y=a[4]*ka+b[4]*kb,Z=a[5]*ka+b[5]*kb;
     const hx=lp(a[0],b[0],t),hy=lp(a[1],b[1],t),hz=lp(a[2],b[2],t),tm=lp(a[7],b[7],t),u=cl((t1-tm)/sp),l=cl((now-tm)/s.ttl),k=cl(u*.7+l*.35),I=lp(s.inn,s.out,k*.86)*L,O=s.out*L*(1+l*.05);
     // a flat thing leaves a band as wide as itself where its far end went, not a blade: full across the picture, thin where it turns away and at its head
     if(a[8]||b[8]){const q=lp(a[8],b[8],t)*(1-k*.45)*(.16+.84*Math.sqrt(min(1,abs(Z)*1.15)))*min(1,.3+u*6),x=hx+X*L,y=hy+Y*L+(hz+Z*L)*OB;S.push([x,y-q,x,y+q*.8,u,l,s.seed,hz+Z*L*.8]);continue}
     S.push([hx+X*I,hy+Y*I+(hz+Z*I)*OB,hx+X*O,hy+Y*O+(hz+Z*O)*OB,u,l,s.seed,hz+Z*L*.8]);
    }
   }
   let r=[];const out=()=>{if(r.length>1){const q=r;GL.strip(q.length,i=>q[i],s.col,s.hot)}r=[]};
   for(let i=0;i<S.length;i++){const q=S[i];if((q[7]>=0)!==front){if(r.length){r.push(q);out()}continue}if(!r.length&&i)r.push(S[i-1]);r.push(q)}
   out();
  }
 }
}
