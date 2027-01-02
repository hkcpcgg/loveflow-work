/* 지우개 따먹기: 책상 가로 1, 세로 FH. 톡 튀어(hop) 떨어진 자리에서 올라탔는지 보고, 아니면 조금 미끄러지며 민다 */
const FH=1.3, ON=.088, TOUCH=.135, GOAL=3, KICKS=36, DMIN=.06, DMAX=1.08, FR=1.5;
/* 상대 세기는 여기 한 곳. an 겨눔이 어긋나는 폭(라디안), pw 세기가 어긋나는 폭(거리 몫) */
const BOSS={an:[.09,.17],pw:[.09,.17]};
const G={e:[],turn:0,st:'aim',w:0,n:0,drag:null,ai:null,fx:[],hop:null,log:''};
let S=1,ox=0,oy=0; const X=v=>ox+v*S, Y=v=>oy+v*S, norm=()=>(Math.random()+Math.random()+Math.random()-1.5)*2;
const put=()=>{ G.e=[{x:.5+(Math.random()-.5)*.3,y:FH-.24,vx:0,vy:0,a:.15,va:0,z:0,off:0},{x:.5+(Math.random()-.5)*.3,y:.24,vx:0,vy:0,a:-.2,va:0,z:0,off:0}]; };
const out=e=>e.x<-.01||e.x>1.01||e.y<-.01||e.y>FH+.01;
function next(s){ G.turn=s; G.st='aim'; G.drag=null; G.ai=null; if(!K.two&&s===1){ const m=G.e[1], o=G.e[0], d=Math.min(1.08,Math.hypot(o.x-m.x,o.y-m.y)); G.ai={a:Math.atan2(o.y-m.y,o.x-m.x)+norm()*G.an,pw:cl((d/.8*(1+norm()*G.pw)-DMIN)/(DMAX-DMIN),.05,1),t:0}; } $('mid').textContent=K.two?(s===0?'아래 차례':'위 차례'):(s===0?'내 차례':'다복 차례'); }
function flick(a,pw){ const m=G.e[G.turn], D=DMIN+pw*(DMAX-DMIN); G.n++; G.st='hop'; G.hop={x:m.x,y:m.y,a,D,t:0,d:.34+pw*.22,h:.1+pw*.16}; m.va=(Math.random()<.5?-1:1)*(4+pw*5); tone(620,.07,.1,'triangle',380); }
function win1(w,t){ K.sc[w]++; score(); G.st='wait'; G.w=1.5; G.nx=1-w; K.cheer=1.6; pop(t,1200); if(w===0||K.two) win(); else tone(240,.35,.08); if(K.sc[w]>=GOAL) G.nx=-1; }
function end(){ const [a,c]=K.sc, t=K.two; finish(a===c?'비겼어요!':a>c?(t?'아래쪽이 이겼어요!':'내가 이겼어요!'):(t?'위쪽이 이겼어요!':'아쉽게 졌어요'),(t?'아래 ':'나 ')+a+'개, '+(t?'위 ':'다복 ')+c+'개. 모두 '+G.n+'번 튕겼어요',a>=c||t); }
function land(){ const w=G.turn, m=G.e[w], o=G.e[1-w], d=Math.hypot(m.x-o.x,m.y-o.y); m.z=0; if(d<ON&&!out(m)){ m.z=.5; m.up=1; m.va=0; m.a=o.a+.35; tone(300,.16,.12,'sine',160); G.fx.push({x:o.x,y:o.y,t:1}); win1(w,w===0||K.two?'올라탔다!':'다복이 땄어요'); return; } tone(200,.06,.08,'triangle',150); const v=Math.sqrt(2*FR*G.hop.D*.2); m.vx=Math.cos(G.hop.a)*v; m.vy=Math.sin(G.hop.a)*v; if(d<TOUCH){ const nx=(o.x-m.x)/(d||1), ny=(o.y-m.y)/(d||1); m.x=o.x-nx*TOUCH; m.y=o.y-ny*TOUCH; } G.st='slide'; }
const GAME={ fit(){ const hd=64, ft=30; S=Math.min(K.W-44,(K.H-hd-ft)/FH); ox=(K.W-S)/2; oy=hd+(K.H-hd-ft-S*FH)/2; },
 start(){ G.n=0; G.fx=[]; G.an=mix(BOSS.an); G.pw=mix(BOSS.pw); put(); next(0); },
 step(dt){ G.fx=G.fx.filter(f=>(f.t-=dt*1.6)>0); G.e.forEach(e=>{ if(e.off) e.off=Math.min(1,e.off+dt*2); }); if(!K.run) return;
  if(G.st==='wait'){ G.w-=dt; if(G.w<=0){ if(G.nx<0||G.n>=KICKS) end(); else { put(); next(G.nx); } } return; }
  if(G.st==='aim'){ if(G.ai){ G.ai.t+=dt; if(G.ai.t>1) flick(G.ai.a,G.ai.pw); } return; }
  const w=G.turn, m=G.e[w], o=G.e[1-w]; if(G.st==='hop'){ const h=G.hop; h.t+=dt; const k=Math.min(1,h.t/h.d); m.x=h.x+Math.cos(h.a)*h.D*.8*k; m.y=h.y+Math.sin(h.a)*h.D*.8*k; m.z=Math.sin(Math.PI*k)*h.h*10; m.a+=m.va*dt; if(k>=1) land(); return; }
  const n=Math.ceil(dt*200), q=dt/n; for(let i=0;i<n;i++){ for(const e of G.e){ const v=Math.hypot(e.vx,e.vy), k=v>0?Math.max(0,v-FR*q)/v:0; e.x+=e.vx*q; e.y+=e.vy*q; e.vx*=k; e.vy*=k; e.a+=e.va*q; e.va*=1-q*5; } const dx=o.x-m.x, dy=o.y-m.y, d=Math.hypot(dx,dy); if(d<TOUCH&&d>0){ const nx=dx/d, ny=dy/d, k=(m.vx-o.vx)*nx+(m.vy-o.vy)*ny; if(k>0){ m.vx-=k*.92*nx; m.vy-=k*.92*ny; o.vx+=k*.92*nx; o.vy+=k*.92*ny; o.va=(Math.random()-.5)*9; tone(360,.07,.09,'triangle',220); } const g=(TOUCH-d)/2; m.x-=nx*g; m.y-=ny*g; o.x+=nx*g; o.y+=ny*g; } }
  if(out(o)){ o.off=.01; win1(w,w===0||K.two?'밀어냈다!':'다복이 밀었어요'); return; } if(out(m)){ m.off=.01; win1(1-w,w===0||K.two?'앗, 떨어졌다':'다복이 떨어졌다!'); return; }
  if(!G.e.some(e=>Math.hypot(e.vx,e.vy)>.004)){ G.e.forEach(e=>{e.vx=e.vy=e.va=0}); if(G.n>=KICKS) end(); else next(1-w); } },
 draw(){ const W=K.W,H=K.H; if(!W) return; /* 교실 바닥 */ x.fillStyle='#E2C79A'; x.fillRect(0,0,W,H); for(let i=0;i<8;i++) RR(-5,i*H/7-3,W+10,4,2,'#D5B784');
  /* 칠판과 친구들 */ RR(-10,-12,W+20,46,10,'#2F6355'); const t=G.e[0]?cl((X(G.e[0].x)-W/2)/W*2,-1,1):0, y0=oy-34; 
  bust(W*.17,y0+6,13,'#3A2A1E','#3D7FE5',0,t); pup(W*.325,y0+13,10.5,'#FFFFFF','#8B7B6B',t); bust(W/2,y0-5,18,'#3B2C22',K.two?'#6A56A8':'#E8692A',0,t); pup(W*.675,y0+13,10.5,'#D9A441','#A0702A',t); bust(W*.83,y0+6,13,'#2A1E14','#F2C23D',1,t);
  /* 책상 */ const p=11; RR(ox-p,oy-p+12,S+p*2,S*FH+p*2,20,'#9A6A3C'); RR(ox-p,oy-p,S+p*2,S*FH+p*2,20,'#D9A566'); for(let i=0;i<6;i++) RR(ox+S*.04,oy+S*FH*(i+.6)/6.3,S*.92,2.5,1.2,'#CF9A59'); 
  /* 책상 위 낙서와 짝꿍 금 */ x.save(); x.setLineDash([2,11]); LN([[X(0)-4,Y(FH/2)],[X(1)+4,Y(FH/2)]],4,'#B98243'); x.restore(); x.fillStyle='#B98243'; x.font='800 15px "Noto Sans KR",sans-serif'; x.textAlign='left'; x.fillText('넘어오지 마!',X(.03),Y(FH/2)-9); x.save(); x.translate(X(.86),Y(FH/2)+22); x.rotate(-.1); C(0,0,9,'#CF9A59'); C(-3,-2,1.4,'#8A5A28'); C(3,-2,1.4,'#8A5A28'); x.restore();
  /* 필통과 연필은 책상 아래 */ const g0=Y(FH)+p+14; if(H-g0>8){ RR(W*.1,g0-2,W*.34,14,7,'#3D7FE5'); RR(W*.5,g0+1,W*.3,8,4,'#FFC845'); RR(W*.79,g0+1,W*.05,8,4,'#F28BB4'); }
  const order=[0,1].sort((a,b)=>(G.e[a]?G.e[a].z:0)-(G.e[b]?G.e[b].z:0)); order.forEach(i=>{ if(G.e[i]) rubber(G.e[i],i); });
  let A=null; if(G.st==='aim'&&K.run){ const m=G.e[G.turn]; if(G.drag&&G.drag.pw>.05) A=G.drag; else if(G.ai) A={a:G.ai.a,pw:G.ai.pw*Math.min(1,G.ai.t/.6)}; if(!G.drag&&!G.ai){ const r=(Math.sin(K.t*4)+1)/2; x.strokeStyle=G.turn?'#6A56A8':'#D9488B'; x.lineWidth=3.5; x.beginPath(); x.arc(X(m.x),Y(m.y),S*.105+r*6,0,7); x.stroke(); const k=(K.t*.7)%1, dy=(G.turn?-1:1)*k*S*.2; if(G.n<2&&!CALM){ x.globalAlpha=.55*(1-k*.6); O(X(m.x),Y(m.y)+dy,12,12,'#fff'); x.globalAlpha=1; } }
   if(A){ const c=G.turn===0?'#D9488B':(K.two?'#6A56A8':'#E8692A'), ca=Math.cos(A.a), sa=Math.sin(A.a), L=.06+A.pw*.26; for(let i=0;i<9;i++) C(X(m.x+ca*(.12+i*.05)),Y(m.y+sa*(.12+i*.05)),5-i*.4,c); LN([[X(m.x-ca*.1),Y(m.y-sa*.1)],[X(m.x-ca*(.1+L)),Y(m.y-sa*(.1+L))]],11,c); } }
  G.fx.forEach(f=>{ if(CALM) return; for(let i=0;i<9;i++){ const a=i*.7, k=(1-f.t)*S*.2+S*.07; C(X(f.x)+Math.cos(a)*k,Y(f.y)+Math.sin(a)*k,5*f.t,i%2?'#FFD257':'#fff'); } }); } };
function rubber(e,i){ const s=S*(1+e.z*.09)*(e.off?1-e.off*.45:1), w=s*.155, h=s*.098, t=s*.03, c=i?(K.two?'#8672C4':'#F0803F'):'#F48DB8', d=i?(K.two?'#59478F':'#B84A12'):'#C4558A', z=e.z*S*.045; if(e.off>=1) return; x.globalAlpha=e.off?1-e.off:1; x.save(); x.translate(X(e.x),Y(e.y)); x.rotate(e.a); RR(-w*.48,-h*.4+t*.9,w*.96,h*.9,h*.3,'#B98243'); x.restore(); x.save(); x.translate(X(e.x),Y(e.y)-z+(e.off?e.off*40:0)); x.rotate(e.a); RR(-w/2,-h/2+t,w,h,h*.28,d); RR(-w/2,-h/2,w,h,h*.28,c); RR(-w*.2,-h/2+t,w*.7,h,h*.2,i?'#C9D0DA':'#C9D0DA'); RR(-w*.2,-h/2,w*.7,h,h*.2,'#fff'); RR(-w*.2,-h/2,w*.7,h*.3,h*.15,i?(K.two?'#6A56A8':'#E8692A'):'#1E4A76'); x.fillStyle='#1D2433'; x.font='900 '+h*.42+'px "Noto Sans KR",sans-serif'; x.textAlign='center'; x.fillText(i?(K.two?'위':'다복'):(K.two?'아래':'나'),w*.15,h*.33); x.restore(); x.globalAlpha=1; }
const bd=$('board'); let pid=null, px=0, py=0;
bd.addEventListener('pointerdown',e=>{ if(!K.run||G.st!=='aim'||G.ai||e.target.closest('.panel')) return; e.preventDefault(); pid=e.pointerId; px=e.clientX; py=e.clientY; try{bd.setPointerCapture(pid)}catch(_){} G.drag={a:0,pw:0}; });
bd.addEventListener('pointermove',e=>{ if(e.pointerId!==pid||!G.drag) return; const dx=px-e.clientX, dy=py-e.clientY; G.drag={a:Math.atan2(dy,dx),pw:cl((Math.hypot(dx,dy)-8)/(S*.5),0,1)}; });
bd.addEventListener('pointerup',e=>{ if(e.pointerId!==pid) return; pid=null; const d=G.drag; G.drag=null; if(d&&d.pw>.05&&G.st==='aim'&&K.run) flick(d.a,d.pw); });
bd.addEventListener('pointercancel',()=>{ pid=null; G.drag=null; });
put(); boot();
