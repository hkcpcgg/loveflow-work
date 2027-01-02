/* 두더지 잡기: 아홉 구멍. 다복도 같은 판에서 주황 뿅망치로 함께 침 */
const TIME=45;
/* 상대 세기는 여기 한 곳. see 올라온 것을 알아보는 시간(초), rest 한 번 치고 쉬는 시간, slip 강아지를 잘못 누를 몫 */
const BOSS={see:[.49,.67],rest:[.72,.97],slip:.06};
const G={h:[],left:TIME,sp:0,fx:[],ham:[null,null],b:null,n:[0,0],bad:0};
let L={x:0,y:0,w:0,c:0,r:0};
const cen=i=>[L.x+L.c*(i%3+.5),L.y+L.r*(Math.floor(i/3)+.5)];
const PT={m:10,g:30,s:30,d:-10};
function spawn(){ const f=[]; for(let i=0;i<9;i++) if(!G.h[i]) f.push(i); if(f.length<4) return; const i=f[Math.random()*f.length|0], p=1-G.left/TIME, r=Math.random(), k=r<.66?'m':r<.77?'g':r<.88?'s':'d'; G.h[i]={k,t:0,life:(k==='g'?1.5:2.15)-p*.55,hp:k==='s'?2:1,out:0,u:0}; }
function whack(who,i){ const h=G.h[i], [cx,cy]=cen(i); G.ham[who]={x:cx,y:cy,t:0,i}; if(!h||h.out){ if(who===0) tone(150,.05,.05); return; } h.sq=1; h.hp--; tone(760,.09,.1,'square',1150); tone(1150,.08,.05,'square',700);
  if(h.hp>0){ G.fx.push({x:cx,y:cy-L.r*.5,t:1,s:'한 번 더!',c:'#1E4A76'}); h.life+=.5; h.by=who; return; } h.out=1; h.t=0; h.by=who; const p=PT[h.k]; K.sc[who]=Math.max(0,K.sc[who]+p); score(); if(h.k==='d'){ tone(330,.25,.08,'triangle',220); if(who===0) G.bad++; } else { G.n[who]++; if(h.k!=='m') win(); } G.fx.push({x:cx,y:cy-L.r*.5,t:1,s:h.k==='d'?'앗, 친구예요':(p>0?'+':'')+p,c:who===0?'#B82F70':'#B84A12',st:h.k!=='d'}); }
function boss(dt){ const b=G.b; b.cd-=dt; if(b.cd>0) return; let best=-1,bv=-1; for(let i=0;i<9;i++){ const h=G.h[i]; if(!h||h.out||h.t<b.see) continue; if(h.k==='d'&&!h.sl){ h.sl=Math.random()<BOSS.slip?2:1; } if(h.k==='d'&&h.sl===1) continue; const v=Math.random()+(h.k==='g'?.5:0)+(h.by===1&&h.k==='s'?1:0); if(v>bv){ bv=v; best=i; } } if(best>=0){ whack(1,best); b.cd=mix(BOSS.rest); } }
const GAME={ fit(){ const W=K.W,H=K.H, top=86, bw=Math.min(W-28,(H-top-34)/1.02); L.w=bw; L.x=(W-bw)/2; L.c=bw/3; L.r=Math.min((H-top-40)/3,bw/3*1.42); L.y=top+14+(H-top-40-L.r*3)/2; },
 start(){ G.h=Array(9).fill(null); G.left=TIME; G.sp=.9; G.fx=[]; G.ham=[null,null]; G.b={cd:1,see:mix(BOSS.see)}; G.n=[0,0]; G.bad=0; },
 step(dt){ G.fx=G.fx.filter(f=>(f.t-=dt*1.1)>0); G.ham.forEach((h,i)=>{ if(h&&(h.t+=dt)>.34) G.ham[i]=null; });
  for(let i=0;i<9;i++){ const h=G.h[i]; if(!h) continue; h.t+=dt; h.sq=Math.max(0,(h.sq||0)-dt*5); if(h.out){ h.u=Math.max(0,1-Math.max(0,h.t-.28)/.2); if(h.t>.5) G.h[i]=null; } else { h.u=Math.min(1,h.t/.16); if(h.t>h.life) { h.out=1; h.t=.28; h.by=-1; } } }
  if(!K.run) return; const o=G.left; G.left-=dt; $('mid').textContent=Math.max(0,Math.ceil(G.left))+'초'; if(G.left<=5&&Math.ceil(o)!==Math.ceil(G.left)) tone(660,.08,.06,'triangle');
  if(G.left<=0){ const [a,c]=K.sc; finish(a===c?'비겼어요!':a>c?'내가 이겼어요!':'아쉽게 졌어요','나 '+a+'점, 다복 '+c+'점. 내가 잡은 두더지 '+G.n[0]+'마리'+(G.bad?', 강아지 '+G.bad+'번':''),a>=c); return; }
  G.sp-=dt; if(G.sp<=0){ spawn(); const p=1-G.left/TIME; if(Math.random()<.25+p*.3) spawn(); G.sp=.85-p*.25+Math.random()*.25; } boss(dt); },
 draw(){ const W=K.W,H=K.H; if(!W) return; /* 오락실 벽과 기계 */ x.fillStyle='#35688A'; x.fillRect(0,0,W,H); for(let i=0;i<7;i++) for(let j=0;j<12;j++) C(W*(i+.5+(j%2)/2)/7,H*(j+.5)/12,3,'#427898');
  const y0=L.y-16, hm=G.ham[1], lx=hm?cl((hm.x-W/2)/W*2,-1,1):Math.sin(K.t)*.5; RR(L.x-12,L.y-70,L.w+24,H,18,'#8E2F2A'); RR(L.x-12,L.y-72,L.w+24,60,18,'#C8443B');
  bust(W*.17,y0-36,13,'#3A2A1E','#3D7FE5',0,lx); pup(W*.3,y0-26,10,'#D9A441','#A0702A',lx); bust(W/2,y0-46,19,'#3B2C22','#E8692A',0,lx); bust(W*.83,y0-36,13,'#2A1E14','#F2C23D',1,lx); RR(L.x-12,y0-14,L.w+24,14,7,'#FFD257');
  RR(L.x-4,L.y-8,L.w+8,L.r*3+14,18,'#4F9A56'); for(let r=0;r<3;r++) RR(L.x-4,L.y-8+r*L.r+(r?8:0),L.w+8,L.r*.5,18,'#5AA862');
  for(let i=0;i<9;i++){ const [cx,cy]=cen(i), rx=L.c*.4, ry=L.r*.15, by=cy+L.r*.28; O(cx,by+5,rx*1.1,ry*1.25,'#3E7F46'); O(cx,by,rx*1.08,ry*1.2,'#A8713D'); O(cx,by,rx*.94,ry*.95,'#3A2415'); const h=G.h[i];
   if(h&&h.u>0){ x.save(); x.beginPath(); x.rect(cx-L.c*.5,cy-L.r*.6,L.c,by-(cy-L.r*.6)); x.ellipse(cx,by,rx*.92,ry*.92,0,0,Math.PI); x.clip(); const R=Math.min(L.c*.3,L.r*.3), sq=1-(h.sq||0)*.16, yy=by+R*1.5-(R*2.05)*h.u*sq, hit=h.out&&h.by>=0;
    if(h.k==='d'){ RR(cx-R*.8,yy,R*1.6,R*3,R*.7,'#fff'); pup(cx,yy,R*.92,'#FFFFFF','#8B7B6B',0,1); RR(cx-R*.5,yy+R*.86,R,R*.2,R*.1,'#D9403A'); }
    else { const g=h.k==='g', b1=g?'#F2B92E':'#8A5A3A', b2=g?'#FFE08A':'#D9AE86'; RR(cx-R,yy-R,R*2,R*4,R,b1); O(cx,yy+R*.95,R*.62,R*.7,b2); C(cx-R*.86,yy-R*.45,R*.2,b1); C(cx+R*.86,yy-R*.45,R*.2,b1); O(cx,yy+R*.18,R*.44,R*.32,b2); O(cx,yy+R*.02,R*.2,R*.15,'#E4717A'); if(hit){ x.strokeStyle='#2E3A46'; x.lineWidth=R*.11; x.lineCap='round'; [-1,1].forEach(s=>{ x.beginPath(); x.arc(cx+s*R*.42,yy-R*.18,R*.16,Math.PI*1.1,Math.PI*1.9); x.stroke(); }); } else { C(cx-R*.42,yy-R*.24,R*.14,'#2E3A46'); C(cx+R*.42,yy-R*.24,R*.14,'#2E3A46'); C(cx-R*.38,yy-R*.29,R*.05,'#fff'); C(cx+R*.46,yy-R*.29,R*.05,'#fff'); } x.strokeStyle='#7A3A2A'; x.lineWidth=R*.09; x.beginPath(); x.arc(cx,yy+R*.2,R*.24,.2*Math.PI,.8*Math.PI); x.stroke(); RR(cx-R*.95,yy+R*.75,R*.5,R*.32,R*.16,b2); RR(cx+R*.45,yy+R*.75,R*.5,R*.32,R*.16,b2);
     if(h.k==='s'&&h.hp>1){ x.fillStyle='#F7D038'; x.beginPath(); x.arc(cx,yy-R*.5,R*.86,Math.PI,0); x.fill(); RR(cx-R*1.05,yy-R*.58,R*2.1,R*.2,R*.1,'#E0B020'); RR(cx-R*.13,yy-R*1.34,R*.26,R*.8,R*.13,'#fff'); } } x.restore();
    if(hit&&h.k!=='d'){ for(let s=0;s<3;s++){ const a=K.t*5+s*2.1; C(cx+Math.cos(a)*R*.95,yy-R*1.05+Math.sin(a)*R*.22,R*.12,'#FFE08A'); } } } O(cx,by+ry*.9,rx*1.0,ry*.34,'#B98148'); }
  G.ham.forEach((h,w)=>{ if(!h) return; const a=h.t<.09?-1.0+h.t/.09*1.0:-(h.t-.09)*3.2, R=L.c*.24; x.save(); x.translate(h.x+(w?-1:1)*R*1.9,h.y+R*.7); if(w) x.scale(-1,1); x.rotate(-a*.9); RR(-R*1.9,-R*.13-R*.9,R*2.1,R*.26,R*.13,'#FFE9A8'); const c=w?'#F0803F':'#EE6BA6', d=w?'#B84A12':'#A92E6A'; RR(-R*2.5,-R*1.75,R*.95,R*1.6,R*.2,c); RR(-R*2.62,-R*1.9,R*1.2,R*.36,R*.18,d); RR(-R*2.62,-R*.4,R*1.2,R*.36,R*.18,d); x.restore(); });
  G.fx.forEach(f=>{ x.globalAlpha=Math.min(1,f.t*2); TX(f.s,cl(f.x,60,W-60),f.y-(1-f.t)*26,f.s.length>4?19:27,f.c); x.globalAlpha=1; }); } };
$('board').addEventListener('pointerdown',e=>{ if(!K.run||e.target.closest('.panel')) return; e.preventDefault(); const r=$('board').getBoundingClientRect(), a=e.clientX-r.left-L.x, b=e.clientY-r.top-L.y; const c=cl(Math.floor(a/L.c),0,2), d=Math.floor(b/L.r); if(d<0||d>2||a<-20||a>L.w+20) return; whack(0,d*3+c); });
boot();
