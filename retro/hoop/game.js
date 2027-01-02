/* 농구 던지기: 옆에서 본 골대 둘(위 다복 · 아래 나). 길이 단위는 어림 미터, y 는 위로 */
const TIME=45, GV=9.8, AN=1.03, V0=4.6, V1=7.9, FILL=1.7, HX=4.05, HY=2.55, RW=.37, BR=.17, BX=HX+RW+.1, LY=1.72, SPOT=[2.35,1.5,.62];
/* 상대 세기는 여기 한 곳. sd 힘이 어긋나는 폭(0 ~ 1), gap 다음 공까지 쉬는 때(초) */
const BOSS={sd:[.02,.13],gap:[.15,.72]};
const G={t:0,cnt:0,at:0,px:SPOT[0],p:[],fx:[]};
const mk=()=>({on:0,pw:0,dir:1,cd:0,b:[],arm:0,row:0,n:0,hit:0,net:0,want:0,wait:.4});
const need=px=>{ const d=HX-px, c=Math.cos(AN); return (Math.sqrt(GV*d*d/(2*c*c*(d*Math.tan(AN)-(HY-LY))))-V0)/(V1-V0); };
const norm=()=>(Math.random()+Math.random()+Math.random()-1.5)*2;
function down(w){ const p=G.p[w]; if(!K.run||G.cnt>0||G.t<=0||p.on||p.cd>0) return; p.on=1; p.pw=0; p.dir=1; }
function up(w){ const p=G.p[w]; if(!p||!p.on) return; p.on=0; p.arm=1; p.n++; p.cd=.38; const v=V0+p.pw*(V1-V0); p.b.push({x:G.px+.22,y:LY,vx:Math.cos(AN)*v,vy:Math.sin(AN)*v,s:0,t:0,a:0,far:G.at===2}); if(p.b.length>7) p.b.shift(); tone(w?190:260,.14,w?.02:.07,'sine',w?300:430); }
function goal(w,b){ const p=G.p[w], n=b.far?3:2; b.s=1; p.hit++; p.row++; p.net=1; K.sc[w]+=n; score(); G.fx.push({w,t:1,s:p.row>2?p.row+'번 연속 +'+n:(b.rim?'아슬아슬 +':'골인 +')+n}); if(w===0){ tone(660,.14,.08,'triangle',880); setTimeout(()=>tone(880,.2,.07,'triangle',1180),90); K.cheer=Math.max(K.cheer,.9); } else tone(420,.1,.025,'triangle',560); }
function say(w,b){ if(b.s||b.told) return; b.told=1; const p=G.p[w]; p.row=0; if(w===0) G.fx.push({w,t:1,m:1,s:b.rim?'아깝다!':b.sh?'조금 약했어요':'조금 셌어요'}); }
function fly(w,b,h){ b.t+=h; b.a+=b.vx*h*3; const oy=b.y; b.vy-=GV*h; b.x+=b.vx*h; b.y+=b.vy*h;
  if(!b.s){ for(const rx of [HX-RW,HX+RW]){ const dx=b.x-rx, dy=b.y-HY, d=Math.hypot(dx,dy); if(d<BR&&d>0){ const nx=dx/d, ny=dy/d, k=b.vx*nx+b.vy*ny; b.x=rx+nx*BR; b.y=HY+ny*BR; if(k<0){ b.vx-=1.5*k*nx; b.vy-=1.5*k*ny; if(!b.rim&&w===0) tone(900,.09,.05,'triangle',700); b.rim=1; } } }
    if(b.x+BR>BX&&b.x<BX+.1&&b.y>HY-.12&&b.y<HY+.95&&b.vx>0){ b.x=BX-BR; b.vx*=-.55; if(w===0) tone(210,.08,.07,'sine',150); b.bd=1; }
    if(oy>=HY&&b.y<HY&&b.vy<0){ if(Math.abs(b.x-HX)<RW){ goal(w,b); } else { b.sh=b.x<HX; } } if(b.y<HY-.45&&b.vy<0) say(w,b); }
  else if(b.y>HY-.6){ b.vx+=(HX-b.x)*h*30; b.vx*=1-h*9; b.vy=Math.max(b.vy,-2.6); }
  if(b.y<BR){ b.y=BR; if(b.vy<0) b.vy*=-.5; b.vx=b.vx*.8-h*2; if(Math.abs(b.vy)<.5) b.vy=0; } }
const GAME={ fit(){ const H=K.H, a=H*.43; G.r=[{top:a,h:H-a,u:Math.min((H-a-26)/4.15,(K.W-52)/4.75)},{top:0,h:a,u:Math.min((a-18)/4.15,(K.W-52)/4.75)}]; },
 start(){ G.t=TIME; G.cnt=.9; G.at=0; G.px=SPOT[0]; G.p=[mk(),mk()]; G.fx=[]; G.sd=mix(BOSS.sd); G.gap=mix(BOSS.gap); },
 step(dt){ G.fx=G.fx.filter(f=>(f.t-=dt*1.1)>0); if(!G.p[0]) return; G.px+=(SPOT[G.at]-G.px)*Math.min(1,dt*6);
  G.p.forEach((p,w)=>{ p.arm=Math.max(0,p.arm-dt*2.6); p.net=Math.max(0,p.net-dt*3); p.cd-=dt; const n=Math.ceil(dt*240); p.b.forEach(b=>{ for(let i=0;i<n;i++) fly(w,b,dt/n); }); p.b=p.b.filter(b=>b.t<3.4); if(p.on){ p.pw+=p.dir*dt/FILL; if(p.pw>1){ p.pw=1; p.dir=-1; } if(p.pw<0){ p.pw=0; p.dir=1; } } });
  if(!K.run) return; if(G.cnt>0){ G.cnt-=dt; return; } G.t-=dt; $('mid').textContent=Math.max(0,Math.ceil(G.t))+'초';
  const at=Math.min(2,Math.floor((TIME-G.t)/15)); if(at!==G.at){ G.at=at; G.p.forEach(p=>{p.on=0}); pop(at===2?'맨 뒤는 3점!':'한 걸음 뒤로!',1200); tone(520,.2,.06,'triangle',780); }
  if(G.t<=0) G.p.forEach(p=>p.on=0); const q=G.p[1]; if(G.t<=0); else if(q.on){ if(q.dir<0||q.pw>=q.want) up(1); } else if(q.cd<=0){ q.wait-=dt; if(q.wait<=0){ q.want=cl(need(SPOT[G.at])+norm()*G.sd,.03,.99); q.wait=G.gap*(.7+Math.random()*.6); down(1); } }
  if(G.t<=0&&!G.p.some(p=>p.b.some(b=>!b.s&&!b.told))){ const [a,c]=K.sc; finish(a>c?'내가 이겼어요!':a===c?'비겼어요!':'아쉽게 졌어요','나 '+a+'점, 다복 '+c+'점. '+G.p[0].n+'번 던져 '+G.p[0].hit+'번 넣었어요',a>=c); } },
 draw(){ const W=K.W,H=K.H; if(!W) return; [1,0].forEach(w=>lane(w,G.r[w],G.p[w]||mk())); 
  G.fx.forEach(f=>{ const r=G.r[f.w], X=v=>52+v*r.u-(f.w?0:0), y=r.top+r.h-14-(HY+1.02)*r.u; x.globalAlpha=Math.min(1,f.t*2); TX(f.s,f.m?W*.5:Math.min(W-78,X(HX)),f.m?r.top+r.h-14-1.1*r.u:Math.max(r.top+24,y)-(1-f.t)*12,f.w?17:22,f.m?'#1E4A76':f.w?'#B84A12':'#B82F70'); x.globalAlpha=1; }); } };
function lane(w,r,p){ const W=K.W, u=r.u, gy=r.top+r.h-14, X=v=>52+v*u, Y=v=>gy-v*u, c=w?'#E8692A':'#D9488B', d=w?'#B84A12':'#A92E6A';
  /* 오락실 벽과 전구 */ x.save(); x.beginPath(); x.rect(0,r.top,W,r.h); x.clip(); x.fillStyle=w?'#4B4687':'#57519B'; x.fillRect(0,r.top,W,r.h); for(let i=0;i<Math.ceil(W/46)+1;i++){ x.fillStyle=w?'#534E93':'#605AA8'; x.beginPath(); x.roundRect(i*46,r.top-10,23,r.h+20,11); x.fill(); } for(let i=0;i<Math.ceil(W/30)+1;i++){ const on=((i+Math.floor(K.t*(CALM?0:3)))%3===0); C(i*30+8,r.top+9,4.5,on?'#FFF3B0':['#FFC845','#F28BB4','#7FD3E8'][i%3]); }
  /* 구경꾼 */ const s=u/62, by=gy-u*1.28; [[1.35,0],[2.05,1],[2.75,2],[3.35,3]].forEach(([a,i])=>{ const k=(i+w*2)%4; if(k%2) pup(X(a),by+u*.5,11*s,k===1?'#FFFFFF':'#D9A441',k===1?'#8B7B6B':'#A0702A',.6); else bust(X(a),by+u*.38,13*s,'#3A2A1E',k?'#F2C23D':'#3D7FE5',k===2,.6); });
  /* 울타리와 바닥 */ RR(-10,gy-u*.66,W+20,u*.8,8,w?'#37336B':'#3F3A78'); for(let i=0;i<W/22+1;i++) LN([[i*22,gy-u*.6],[i*22+11,gy-u*.05]],2,w?'#4A4585':'#544E94'); x.fillStyle=w?'#D98E4A':'#E9A35C'; x.fillRect(0,gy-3,W,30); x.fillStyle=w?'#C97F3D':'#DA924A'; for(let i=0;i<W/60+1;i++) x.fillRect(i*60,gy-3,3,30);
  SPOT.forEach((q,i)=>RR(X(q)-u*.2,gy-1,u*.4,5,2.5,i===G.at?'#FFF3B0':'#B87434'));
  /* 골대 */ RR(X(BX)+u*.12,Y(HY+.7),u*.13,u*(HY+.7),u*.06,'#8B95A3'); RR(X(BX),Y(HY+.98),u*.12,u*1.14,u*.05,'#fff'); RR(X(BX)-u*.03,Y(HY+.6),u*.05,u*.42,u*.02,c); LN([[X(BX),Y(HY)],[X(HX+RW),Y(HY)]],u*.06,'#F4632E');
  const nt=p.net, sw=Math.sin(nt*9)*nt*u*.06; for(let i=0;i<=4;i++){ const k=i/4, a=HX-RW+RW*2*k, b=HX-RW*.55+RW*1.1*k; LN([[X(a),Y(HY)],[X(b)+sw,Y(HY-.5-nt*.08)]],1.8,'#F3F4F6'); if(i<4){ const a2=HX-RW+RW*2*(k+.25), b2=HX-RW*.55+RW*1.1*(k+.25); LN([[X((a+b)/2)+sw/2,Y(HY-.25)],[X((a2+b2)/2)+sw/2,Y(HY-.25)]],1.8,'#F3F4F6'); } }
  /* 공 */ const ball=(a,b,an)=>{ const R=BR*u; C(a,b,R,'#F08A3C'); x.save(); x.beginPath(); x.arc(a,b,R,0,7); x.clip(); x.translate(a,b); x.rotate(an); x.strokeStyle='#9C4A17'; x.lineWidth=Math.max(1.3,R*.13); x.beginPath(); x.moveTo(-R,0); x.lineTo(R,0); x.moveTo(0,-R); x.lineTo(0,R); x.arc(-R*1.25,0,R*.9,-1,1); x.moveTo(R*.75,-R*.75); x.arc(R*1.25,0,R*.9,Math.PI-1,Math.PI+1); x.stroke(); x.restore(); C(a-R*.35,b-R*.4,R*.2,'#FFC08A'); };
  p.b.forEach(b=>{ x.globalAlpha=Math.min(1,(3.4-b.t)*2); ball(X(b.x),Y(b.y),b.a); x.globalAlpha=1; }); LN([[X(HX-RW),Y(HY)],[X(HX+RW),Y(HY)]],u*.065,'#FF7A45');
  /* 던지는 사람 */ shooter(X(G.px),gy,s,w,p,c,d); if(!p.b.some(b=>b.t<.12)&&p.cd<.16) { const q=p.on?p.pw:0; ball(X(G.px)+(9-q*5)*s,gy-(97+q*4-(p.on?q*8:0))*s+(p.on?0:16*s),0); }
  /* 힘 기둥 */ const hh=Math.min(r.h-44,u*3), hy=gy-8-hh; RR(13,hy,22,hh,11,'#2B2857'); const f=(hh-8)*(p.on?p.pw:0); if(f>1) RR(17,hy+hh-4-f,14,f,Math.min(7,f/2),c); for(let i=1;i<4;i++) RR(17,hy+hh*i/4,14,1.6,.8,'#6E69B3'); x.restore(); if(w) RR(-9,r.top+r.h-5,W+18,10,5,'#2B2857'); }
function shooter(a,gy,s,w,p,c,d){ const q=p.on?p.pw:0, b=q*9, j=p.arm*13, T=(dx,dy)=>[a+dx*s,gy-(dy-b*(dy>20?1:dy/20)+j)*s]; O(a,gy+2,19*s,4*s,'#B87434'); LN([T(-5,40),T(-9-b*.3,21),T(-7,4)],9*s,'#3F5E8C'); LN([T(5,40),T(9+b*.5,21),T(6,4)],9*s,'#3F5E8C'); O(...T(-4,3),8*s,4*s,'#fff'); O(...T(9,3),8*s,4*s,'#fff'); const t=T(-13,76); RR(t[0],t[1],26*s,40*s,11*s,c); const up=p.arm, hx=p.arm?16+up*4:11-q*3, hy=p.arm?102+up*10:87+q*2; LN([T(6,68),T(15,76),T(hx,hy)],7*s,d); C(...T(hx,hy),4.6*s,'#F6CDA8'); LN([T(-7,68),T(-1,74),T(hx-9,hy-3)],7*s,d); C(...T(hx-9,hy-3),4.6*s,'#F6CDA8'); const e=T(-3,92); head(e[0],e[1],15*s,w?'#3B2C22':'#2A1E14',!w,.9); RR(e[0]-15.5*s,e[1]-9*s,31*s,5*s,2.5*s,w?'#FFD257':'#fff'); }
{ const b=$('k0'); b.classList.replace('a','b'); b.addEventListener('pointerdown',e=>{ e.preventDefault(); try{b.setPointerCapture(e.pointerId)}catch(_){} b.classList.add('on'); down(0); }); ['pointerup','pointercancel'].forEach(t=>b.addEventListener(t,()=>{ b.classList.remove('on'); up(0); })); b.addEventListener('contextmenu',e=>e.preventDefault()); }
addEventListener('keydown',e=>{ if(e.code==='Space'&&K.run){ e.preventDefault(); if(!e.repeat) down(0); } }); addEventListener('keyup',e=>{ if(e.code==='Space'){ up(0); } });
boot();
