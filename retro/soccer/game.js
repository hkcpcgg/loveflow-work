/* 종이 축구: 판 가로 1, 세로 FH. 나(아래)는 위로, 상대는 아래로 */
const FH=1.42, BR=.03, PR=.05, GW=.44, KR=.05, GOAL=3, VM=2.25, KICKS=40;
/* 상대 세기는 여기 한 곳. err 겨눔이 어긋나는 폭(라디안), look 살펴보는 길의 수 */
const BOSS={err:[.09,.145],look:24};
const MEN=[[.25,1.1],[.75,1.1],[.5,.97],[.22,.63],[.78,.63]];
const P=MEN.map(m=>({x:m[0],y:m[1],s:0})).concat(MEN.map(m=>({x:m[0],y:FH-m[1],s:1})));
const G={b:{x:.5,y:FH/2,vx:0,vy:0},turn:0,st:'aim',w:0,n:0,drag:null,ai:null,tr:[],dust:[],ks:0,best:0};
let S=1,ox=0,oy=0; const X=v=>ox+v*S, Y=v=>oy+v*S;
const keep=(s,t)=>({x:.5+Math.sin(t*1.25+(s?1.7:0))*.125,y:s?.045:FH-.045});
function move(b,h,t,ev){ b.x+=b.vx*h; b.y+=b.vy*h; const v=Math.hypot(b.vx,b.vy), n=Math.max(0,v-(1.0*v+.22)*h); if(v>0){ b.vx*=n/v; b.vy*=n/v; }
  if(b.x<BR){ b.x=BR; if(b.vx<0){ b.vx*=-.78; ev&&ev('w',v); } } else if(b.x>1-BR){ b.x=1-BR; if(b.vx>0){ b.vx*=-.78; ev&&ev('w',v); } }
  const g=Math.abs(b.x-.5)<GW/2-BR*.4; if(b.y<BR&&!g){ b.y=BR; if(b.vy<0){ b.vy*=-.78; ev&&ev('w',v); } } else if(b.y>FH-BR&&!g){ b.y=FH-BR; if(b.vy>0){ b.vy*=-.78; ev&&ev('w',v); } }
  const hit=(q,r)=>{ const dx=b.x-q.x, dy=b.y-q.y, d=Math.hypot(dx,dy)||.001; if(d<r+BR){ const nx=dx/d, ny=dy/d, k=b.vx*nx+b.vy*ny; b.x=q.x+nx*(r+BR); b.y=q.y+ny*(r+BR); if(k<0){ b.vx-=1.72*k*nx; b.vy-=1.72*k*ny; ev&&ev('p',v,q); } } };
  for(const q of P) hit(q,PR); hit(keep(0,t),KR); hit(keep(1,t),KR);
  return b.y<-BR?1:b.y>FH+BR?2:0; }
function sim(b0,a,pw,t){ const b={x:b0.x,y:b0.y,vx:Math.cos(a)*pw*VM,vy:Math.sin(a)*pw*VM}; let T=0; while(T<5){ T+=1/90; const r=move(b,1/90,t+T); if(r) return {g:r,b,T}; if(b.vx*b.vx+b.vy*b.vy<.0001) break; } return {g:0,b,T}; }
function think(side,t,N,err){ let best=null; const up=side===0?-1:1; for(let i=0;i<N;i++){ const a=(Math.random()-.5)*2.7+up*Math.PI/2, pw=.45+Math.random()*.55, r=sim(G.b,a,pw,t+.9); let v=r.g?(r.g===(side===0?1:2)?10:-10):(side===0?-(r.b.y):r.b.y-FH)*1+(-Math.abs(r.b.x-.5))*.3; if(!best||v>best.v) best={v,a,pw}; } const g=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.15; best.a+=g()*err; best.pw=cl(best.pw+g()*err*.6,.25,1); return best; }
function next(s){ G.turn=s; G.st='aim'; G.w=0; G.drag=null; G.ai=null; if(!K.two&&s===1) G.ai=Object.assign(think(1,K.t,BOSS.look,G.err),{t:0}); $('mid').textContent=K.two?(s===0?'아래 차례':'위 차례'):(s===0?'내 차례':'다복 차례'); }
function kick(a,pw){ G.b.vx=Math.cos(a)*pw*VM; G.b.vy=Math.sin(a)*pw*VM; G.st='roll'; G.n++; G.tr=[]; G.T=0; tone(520,.06,.1,'triangle'); tone(180,.08,.08); }
function center(s){ G.b.x=.5; G.b.y=FH/2+(s===0?.0:0); G.b.vx=G.b.vy=0; G.tr=[]; next(s); }
function goal(w){ K.sc[w]++; score(); K.cheer=1.8; G.st='wait'; G.w=1.3; G.nx=1-w; pop(K.two?(w===0?'아래쪽 골!':'위쪽 골!'):(w===0?'골인!':'다복 골!'),1100); if(w===0||K.two) win(); else tone(240,.35,.08); if(K.sc[w]>=GOAL) G.nx=-1; }
function done(){ const [a,c]=K.sc, t=K.two; finish(a===c?'비겼어요!':a>c?(t?'아래쪽이 이겼어요!':'내가 이겼어요!'):(t?'위쪽이 이겼어요!':'아쉽게 졌어요'),(t?'아래 ':'나 ')+a+'골, '+(t?'위 ':'다복 ')+c+'골. 모두 '+G.n+'번 찼어요',a>=c||t); }
const GAME={ fit(){ const hd=70, ft=26; S=Math.min(K.W-30,(K.H-hd-ft)/FH); ox=(K.W-S)/2; oy=hd+(K.H-hd-ft-S*FH)/2; },
 start(){ G.n=0; G.err=mix(BOSS.err); center(0); },
 step(dt){ G.dust=G.dust.filter(d=>(d.t-=dt*1.8)>0); if(!K.run) return;
  if(G.st==='wait'){ G.w-=dt; if(G.w<=0){ if(G.nx<0||G.n>=KICKS) done(); else center(G.nx); } return; }
  if(G.st==='aim'){ if(G.ai){ G.ai.t+=dt; if(G.ai.t>.9) kick(G.ai.a,G.ai.pw); } return; }
  const ev=(k,v,q)=>{ if(v>.12){ tone(k==='w'?300:430,.06,.02+Math.min(.07,v*.04),'triangle'); if(q){ q.h=1; } for(let i=0;i<4&&!CALM;i++) G.dust.push({x:G.b.x,y:G.b.y,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,t:1}); } };
  const n=Math.ceil(dt*180), h=dt/n; G.T+=dt; for(let i=0;i<n;i++){ const r=move(G.b,h,K.t-dt+h*(i+1),ev); if(r){ goal(r===1?0:1); return; } }
  P.forEach(q=>{ if(q.h) q.h=Math.max(0,q.h-dt*4); }); G.tr.push([G.b.x,G.b.y]); if(G.tr.length>26) G.tr.shift();
  if(Math.hypot(G.b.vx,G.b.vy)<.012||G.T>7){ G.b.vx=G.b.vy=0; if(G.n>=KICKS) done(); else next(1-G.turn); } },
 draw(){ const W=K.W,H=K.H; if(!W) return; /* 책상 */ x.fillStyle='#C98F55'; x.fillRect(0,0,W,H); for(let i=0;i<9;i++) RR(0,i*H/8-6,W,3,2,'#B97E46');
  /* 교실 뒤: 다복과 친구들 */ x.fillStyle='#3F7D6B'; x.fillRect(0,0,W,oy-14); RR(W*.05,8,W*.9,oy-38,6,'#2F6355'); const lx=cl((X(G.b.x)-W/2)/W*2,-1,1), y0=oy-36; bust(W*.2,y0+6,13,'#3A2A1E','#3D7FE5',0,lx); pup(W*.325,y0+14,10,'#FFFFFF','#8B7B6B',lx); bust(W/2,y0-4,19,'#3B2C22',K.two?'#6A56A8':'#E8692A',0,lx); pup(W*.675,y0+14,10,'#D9A441','#A0702A',lx); bust(W*.8,y0+6,13,'#2A1E14','#F2C23D',1,lx);
  /* 공책 */ RR(ox-13,oy-13,S+26,S*FH+26,10,'#E9E2D2'); RR(ox-13,oy-15,S+26,S*FH+26,10,'#FFFDF5'); x.strokeStyle='#CFE3EF'; x.lineWidth=1; x.beginPath(); const gs=S/16; for(let v=-13;v<=S+13;v+=gs){ x.moveTo(ox+v,oy-15); x.lineTo(ox+v,oy+S*FH+11); } for(let v=-13;v<=S*FH+11;v+=gs){ x.moveTo(ox-13,oy+v); x.lineTo(ox+S+13,oy+v); } x.stroke();
  /* 색연필 잔디와 볼펜 줄 */ x.fillStyle='rgba(120,190,110,.20)'; for(let i=0;i<8;i+=2) x.fillRect(X(0),Y(i*FH/8),S,S*FH/8); x.strokeStyle='#2C4F8F'; x.lineWidth=2.5; x.lineJoin='round'; x.strokeRect(X(0),Y(0),S,S*FH); x.beginPath(); x.moveTo(X(0),Y(FH/2)); x.lineTo(X(1),Y(FH/2)); x.stroke(); x.beginPath(); x.arc(X(.5),Y(FH/2),S*.13,0,7); x.stroke(); [[0,.17],[FH-.17,.17]].forEach(q=>x.strokeRect(X(.22),Y(q[0]),S*.56,S*q[1]));
  [[0,'#E8692A',-1],[FH,'#D9488B',1]].forEach(([y,c,d])=>{ x.fillStyle='#fff'; const a=X(.5-GW/2), w=GW*S, h=17; x.fillRect(a,d<0?Y(y)-h:Y(y),w,h); x.strokeStyle=c; x.lineWidth=1.2; x.beginPath(); for(let i=1;i<9;i++){ x.moveTo(a+w*i/9,d<0?Y(y)-h:Y(y)); x.lineTo(a+w*i/9,d<0?Y(y):Y(y)+h); } x.moveTo(a,Y(y)+d*h/2); x.lineTo(a+w,Y(y)+d*h/2); x.stroke(); LN([[a,Y(y)],[a,Y(y)+d*h],[a+w,Y(y)+d*h],[a+w,Y(y)]],4,c); });
  const man=(q,r,c,d,nb)=>{ const a=X(q.x), b=Y(q.y), R=r*S*(1+(q.h||0)*.12); C(a,b+R*.14,R,d); C(a,b,R,c); head(a,b+R*.06,R*.58,'#3A2A1E',0,lx*.6); if(nb) RR(a-R*.5,b+R*.58,R,R*.34,R*.15,'#fff'); };
  P.forEach(q=>man(q,PR,q.s?(K.two?'#8672C4':'#F0803F'):'#EE6BA6',q.s?(K.two?'#59478F':'#B84A12'):'#A92E6A')); man(keep(1,K.t),KR,K.two?'#59478F':'#B84A12',K.two?'#3E3168':'#8E3A10',1); man(keep(0,K.t),KR,'#A92E6A','#7A1E4B',1);
  if(G.tr.length>1) LN(G.tr.map(p=>[X(p[0]),Y(p[1])]),3,'rgba(44,79,143,.35)'); G.dust.forEach(d=>C(X(d.x+d.vx*(1-d.t)*.25),Y(d.y+d.vy*(1-d.t)*.25),2.5*d.t,'#2C4F8F'));
  /* 겨눔 */ let A=null; if(G.st==='aim'&&K.run){ if(G.drag&&G.drag.pw>.08) A=G.drag; else if(G.ai) A={a:G.ai.a,pw:G.ai.pw*Math.min(1,G.ai.t/.5)}; if(!G.drag&&!G.ai){ const r=(Math.sin(K.t*4)+1)/2; x.strokeStyle='#D9488B'; x.lineWidth=3; x.beginPath(); x.arc(X(G.b.x),Y(G.b.y),BR*S+6+r*6,0,7); x.stroke(); } }
  if(A){ const c=G.turn===0?'#D9488B':(K.two?'#6A56A8':'#E8692A'), b={x:G.b.x,y:G.b.y,vx:Math.cos(A.a)*A.pw*VM,vy:Math.sin(A.a)*A.pw*VM}; for(let i=0;i<34;i++){ for(let k=0;k<3;k++) move(b,1/120,K.t+i/40); if(i%2) C(X(b.x),Y(b.y),4.5-i*.08,c); } const L=.08+A.pw*.2; LN([[X(G.b.x)-Math.cos(A.a)*BR*S*1.5,Y(G.b.y)-Math.sin(A.a)*BR*S*1.5],[X(G.b.x-Math.cos(A.a)*L),Y(G.b.y-Math.sin(A.a)*L)]],9,c); }
  const bx=X(G.b.x), by=Y(G.b.y), R=BR*S; C(bx,by+2.5,R,'#6B7280'); C(bx,by,R,'#fff'); x.strokeStyle='#1D2433'; x.lineWidth=2; x.beginPath(); x.arc(bx,by,R,0,7); x.stroke(); C(bx,by,R*.36,'#1D2433'); for(let i=0;i<5;i++){ const a=i*1.257+(G.b.x+G.b.y)*9; C(bx+Math.cos(a)*R*.74,by+Math.sin(a)*R*.74,R*.17,'#1D2433'); }
  /* 지우개와 볼펜 */ const g0=Y(FH)+30, sp=H-g0; if(sp>18){ const b=g0+sp/2+4; RR(W*.08,b-9,W*.5,13,6.5,'#2C4F8F'); RR(W*.08,b-9,W*.07,13,6.5,'#1D2F57'); RR(W*.57,b-6,W*.05,7,3.5,'#C9D2DC'); RR(W*.72,b-13,W*.17,21,5,'#F6F1E6'); RR(W*.79,b-13,W*.1,21,5,'#4F86B8'); } } };
const bd=$('board'); let pid=null, px=0, py=0;
bd.addEventListener('pointerdown',e=>{ if(!K.run||G.st!=='aim'||G.ai||e.target.closest('.panel')) return; e.preventDefault(); pid=e.pointerId; px=e.clientX; py=e.clientY; try{bd.setPointerCapture(pid)}catch(_){} G.drag={a:0,pw:0}; });
bd.addEventListener('pointermove',e=>{ if(e.pointerId!==pid||!G.drag) return; const dx=px-e.clientX, dy=py-e.clientY; G.drag={a:Math.atan2(dy,dx),pw:cl(Math.hypot(dx,dy)/(S*.42),0,1)}; });
bd.addEventListener('pointerup',e=>{ if(e.pointerId!==pid) return; pid=null; const d=G.drag; G.drag=null; if(d&&d.pw>.08&&G.st==='aim'&&K.run) kick(d.a,d.pw); });
bd.addEventListener('pointercancel',()=>{ pid=null; G.drag=null; });
boot();
