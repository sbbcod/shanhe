/* ---- a pad: which make it is, what its buttons are called, how they look on the glass, and whose turn it is to be told what to press ---- */
let padUI=0,padB='xb',padI=-1;
// buttons are written [A] [LB] in the texts, by where they sit on an Xbox pad; each make prints its own name there
const PADN={xb:{BK:'视图',ST:'菜单'},ps:{A:'✕',B:'○',X:'□',Y:'△',LB:'L1',RB:'R1',LT:'L2',RT:'R2',BK:'创建',ST:'选项'},nin:{A:'B',B:'A',X:'Y',Y:'X',LB:'L',RB:'R',LT:'ZL',RT:'ZR',BK:'－',ST:'＋'}},
 PADC={xb:{A:'#2c7a4b',B:'#b8261c',X:'#2a5f93',Y:'#a8700f'},ps:{A:'#2f5f9c',B:'#b8261c',X:'#a5447c',Y:'#23806a'},nin:{}};
const padBrand=id=>/045e|xbox|xinput/i.test(id||'')?'xb':/054c|playstation|dualsense|dualshock/i.test(id||'')?'ps':/057e|nintendo|switch|joy-?con|pro controller/i.test(id||'')?'nin':'xb';
const padL=k=>PADN[padB][k]||k,padC=k=>PADC[padB][k]||'#1d1a1f',round_=k=>'ABXY'.includes(k);
/* one line for the keyboard, one for the glass, one for the pad */
const by=(key,glass,pad)=>padUI?pad:touch?glass:key;
/* a line of text with its keys drawn as keys */
const keyed=s=>s.split(/(\[[A-Z]+\]|Shift|\b[A-Z]\b)/).filter(t=>t).map(t=>{const p=/^\[([A-Z]+)\]$/.exec(t);if(!p&&!/^(Shift|[A-Z])$/.test(t))return t;const e=document.createElement('kbd');e.textContent=p?padL(p[1]):t;if(p){e.className=round_(p[1])?'pb':'pb lg';e.style.setProperty('--c',padC(p[1]))}return e});
/* lines break between clauses, never inside a word or between a key and what it does */
const clauses=(s,re)=>(s.match(re)||[s]).map(t=>{const e=document.createElement('span');e.className='cl';e.append(...keyed(t));return e});
/* the same button, painted for the world */
function pcap(k){const s=padL(k),id='cap|'+padB+k;let t=TXT.get(id);if(t){t.use=performance.now();return t}const K=2,h=32,c=mk(4,4),q=c.getContext('2d'),F='700 17px system-ui,"Segoe UI",Arial,sans-serif';q.font=F;const w=round_(k)?h:max(34,q.measureText(s).width+18);c.width=Math.ceil((w+4)*K);c.height=(h+6)*K;q.scale(K,K);const box=(x,y,W,H,r)=>{q.beginPath();if(q.roundRect)q.roundRect(x,y,W,H,r);else q.rect(x,y,W,H);q.fill()};
 q.fillStyle='#fffaf0';box(1,1,w+2,h+2,h/2+1);q.fillStyle=padC(k);box(3,3,w-2,h-2,h/2-1);q.fillStyle='#fffaf0';q.font=F;q.textAlign='center';q.textBaseline='middle';q.fillText(s,w/2+2,h/2+3);t={t:GL.tex(c,{lod:2}),x:-c.width/K/2,y:-c.height/K/2,w:c.width/K,h:c.height/K,use:performance.now()};TXT.set(id,t);return t}
/* the right stick draws. a push to the side is a cut, up raises the hill, down calls the lightning, once around is the sun */
const RS={on:0,s:0,t:0,x:0,y:0,m:0,a:0};
function padStroke(x,y,dt){const m=Math.hypot(x,y);if(!RS.on){if(m>.6)Object.assign(RS,{on:1,s:0,t:0,x,y,m,a:Math.atan2(y,x)});return''}
 let k='';if(RS.on===1){RS.t+=dt;if(m>.45){const a=Math.atan2(y,x);let d=a-RS.a;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;RS.s+=d;RS.a=a;if(m>RS.m){RS.m=m;RS.x=x;RS.y=y}}
  const turn=abs(RS.s);if(turn>TAU*.8||m<.35&&turn>TAU*.55)k='ri';else if(m<.35||RS.t>.2&&turn<.4)k=abs(RS.x)>=abs(RS.y)?'zhan':RS.y<0?'shan':'lei';if(k)RS.on=2}
 if(m<.3)RS.on=0;return k}
