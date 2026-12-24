'use strict';
/* ---- 一句一段: the old book gives each beast two or three sentences, and each sentence is a way of fighting.
   FT.name.ph = [[1,'first sentence'],[share of blood left,'the next'],…]. e.cn is the sentence it is on ---- */
/* blood never runs past the line. the blow that would cross it only opens the next sentence */
function chHold(e,d){const q=e.B.ph,n=(e.cn||0)+1;if(!q||n>=q.length)return;const lim=e.mx*q[n][0];if(e.hp<=lim){e.hp=lim;e.due=n}}
const turning=e=>!!(e.act&&e.act.k==='turn');
/* called at the top of a brain. true while the page is being turned: it roars, he is pushed off, nothing can hurt it.
   on(n) runs once, at the roar */
function chTurn(e,h,on,o={}){let a=e.act;if(e.due&&!e.exq&&!(a&&a.k==='turn')&&(e.gr||e.B.fly||o.air)){e.broken=0;e.po=0;e.exd=0;e.st='idle';e.frz=0;e.kx=0;a=e.act={k:'turn',t:0,tell:o.tell||.62,go:0,red:0,n:e.due,l:o.l||1.25};e.due=0;for(const s of shots)if(s.src===e)s.t=99;SND.play('charge',.5,.8,pan(e.x));if(e.F&&e.tr&&e.tr.end)e.tr.end();if(e.F)e.F.gl=0}
 if(!a||a.k!=='turn')return false;a.t+=h;if(!a.go&&a.t>a.tell){a.go=1;e.cn=a.n;e.enr=e.cn>0?1:0;const x=e.x,y=e.y-e.cy;pageSay(e.B.ph[a.n][1]);SND.play('roar',1,o.p||1.1,pan(x),.6);SND.play('gong',.7,.7,0,.4);FX.ring(x,y,440,32,.65);FX.ring(x,y,280,22,.45);PST.zx=x;PST.zy=y;PST.zoom=calm?0:.8;shove(0,-.5,2);slowmo(.35,.28);bloom(x,y,620,1.2);if(!P.dead&&P.act?.n!=='EX'){const d=sgn(P.x-x)||1,w=cl(1-(abs(P.x-x)-120)/420);if(w>0){P.kx=0;P.vx=d*620*w;P.inv=max(P.inv,.5);if(P.gr){P.vy=-190*w;P.gr=false;P.jumped=1}}}if(on)on(a.n)}
 if(a.t>a.tell+a.l){e.act=null;e.cd=max(e.cd,.35);return false}return true}
/* ---- the sentence itself, written across the sky behind everyone, one stroke of the hand per word ---- */
let skyW=null;const pageSay=s=>{skyW={s,t:0,l:3.6}};
function pageStep(h){if(skyW&&(skyW.t+=h)>skyW.l)skyW=null}
function pageDraw(w,h,k,ox,oy){if(!skyW)return;GL.setView(1,0,0);const q=skyW,n=q.s.length,z=min(h*.20,w*.80/n),gap=z*1.06,x0=w/2-(n-1)*gap/2,y=h*(W>H?.27:.24),out=min(1,(q.l-q.t)*1.6);for(let i=0;i<n;i++){const u=q.t-i*.085;if(u<=0)continue;const s=q.s[i],b=u<.10?lp(1.7,1,u/.10):1,a=min(1,u*9)*out,k_=z/96*b;GL.putr(FXS['spl'+((i*3+n)&3)],x0+i*gap,y+z*.02,i*2.1,z/150,z/170,a*.20,C_INK);GL.putr(text(s,96,i===0?1:0),x0+i*gap,y+(i%2?1:-1)*z*.04,(i%3-1)*.035,k_,k_,a*.92)}GL.setView(k,ox,oy)}
/* where the lines are cut on its bar of blood */
const cutsOf=k=>FT[k].ph?FT[k].ph.slice(1).map(q=>q[0]):k==='kun'?[.75,.5,.25]:[.5];
/* ---- three wait at each altar, one is met. whoever has not been seen comes first. the number of the map settles it, and it is written down, so the same map keeps the same one ---- */
const ALT=[[],[],[]],altOf=k=>ALT.findIndex(a=>a.includes(k));
const altPick=b=>{if(run&&run.demo)return ALT[b][0];if(run&&run.ap&&ALT[b].includes(run.ap))return run.ap;if(!run)return ALT[b][0];if(run.al&&run.al[0]===run.sd&&ALT[b].includes(run.al[1]))return run.al[1];const u=ALT[b].filter(k=>!save.seen['b_'+k]),q=u.length?u:ALT[b],k=q[Math.floor(h1(run.sd%9973,b)*q.length)%q.length];run.al=[run.sd,k];return k};
