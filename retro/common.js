'use strict';
/* 시안 놀이가 함께 쓰는 부품: 화면 틀 · 소리 · 사람과 강아지 그림 · 되풀이 */
const $=i=>document.getElementById(i), cl=(v,a,b)=>v<a?a:v>b?b:v, mix=a=>a[0]+Math.random()*(a[1]-a[0]);
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const K={W:0,H:0,t:0,cheer:0,two:false,run:false,sc:[0,0]};
document.body.insertAdjacentHTML('afterbegin','<div id="app"><div class="top"><a href="../index.html">‹ 목록</a>'+CFG.name+'<button id="snd" type="button">소리 켬</button></div>'+
  '<div class="sc"><div id="sMe"><span id="meN">나</span><b id="a">0</b></div><i id="mid">'+CFG.mid+'</i><div id="sDb"><span id="opN">다복</span><b id="c">0</b></div></div>'+
  '<div id="board"><canvas id="cv"></canvas><div id="pop" aria-live="polite"></div><div class="panel" id="pIntro"><h2>'+CFG.name+'</h2>'+CFG.how.map(h=>'<p>'+h+'</p>').join('')+'<p class="then">'+CFG.then+'</p>'+
  '<button class="go2" id="b1" type="button">다복과 겨루기</button>'+(CFG.two?'<button class="go2 sub" id="b2" type="button">친구와 둘이 하기</button>':'')+'</div>'+
  '<div class="panel hidden" id="pEnd"><h2 id="endTitle"></h2><p id="endSub"></p><button class="go2" id="b3" type="button">다시 하기</button><button class="go2 sub" id="b4" type="button">처음으로</button></div></div>'+
  (CFG.btn?'<div id="ctl" class="hidden">'+CFG.btn.map((b,i)=>'<button type="button" id="k'+i+'" class="'+'ab'[i]+'">'+b[0]+'<small>'+b[1]+'</small></button>').join('')+'</div>':'')+'</div>');
const cv=$('cv'), x=cv.getContext('2d'); let ac=null, muted=false, popT=0;
function tone(f,d,v,type,to){ if(muted||!ac) return; const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(); o.type=type||'sine'; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(to||f*.6,t+d); g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0008,t+d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t+d); }
const win=()=>[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.32,.09,'triangle'),i*110));
function pop(t,ms){ const e=$('pop'); e.textContent=t; e.classList.add('on'); clearTimeout(popT); popT=setTimeout(()=>e.classList.remove('on'),ms||900); }
function score(){ $('a').textContent=K.sc[0]; $('c').textContent=K.sc[1]; }
function begin(two){ K.two=two; K.sc=[0,0]; K.run=true; K.cheer=0; $('meN').textContent=two?'아래':'나'; $('opN').textContent=two?'위':'다복'; $('pIntro').classList.add('hidden'); $('pEnd').classList.add('hidden'); if($('ctl')) $('ctl').classList.remove('hidden'); try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); ac.resume(); }catch(e){} GAME.start(two); score(); pop('시작!'); }
function finish(title,sub,happy){ K.run=false; $('endTitle').textContent=title; $('endSub').textContent=sub; $('pEnd').classList.remove('hidden'); if(happy) win(); else tone(260,.4,.07); K.cheer=happy?3:0; }
/* 그리기 부품 */
const C=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,Math.max(0,r),0,7);x.fill()};
const O=(a,b,r,s,c,rot)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,Math.max(0,r),Math.max(0,s),rot||0,0,7);x.fill()};
const RR=(a,b,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const LN=(p,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()};
const TX=(t,a,b,s,c,al)=>{x.font='900 '+s+'px "Noto Sans KR","Apple SD Gothic Neo",sans-serif';x.textAlign=al||'center';x.lineJoin='round';x.lineWidth=s*.24;x.strokeStyle='#fff';x.strokeText(t,a,b);x.fillStyle=c;x.fillText(t,a,b)};
/* 얼굴: lx 는 보는 쪽(-1 왼쪽 ~ 1 오른쪽) */
function head(cx,cy,r,hair,girl,lx){ lx=(lx||0)*r*.24; C(cx-r*.95,cy+r*.05,r*.2,'#F0BE94'); C(cx+r*.95,cy+r*.05,r*.2,'#F0BE94'); C(cx,cy,r,'#F6CDA8'); x.fillStyle=hair; x.beginPath(); x.arc(cx,cy,r*1.03,Math.PI*1.03,Math.PI*1.97); x.quadraticCurveTo(cx,cy-r*.55,cx-r*1.02,cy-r*.1); x.fill(); if(girl){ C(cx-r*1.05,cy-r*.35,r*.34,hair); C(cx+r*1.05,cy-r*.35,r*.34,hair); }
  C(cx-r*.34+lx,cy+r*.12,r*.12,'#2E3A46'); C(cx+r*.34+lx,cy+r*.12,r*.12,'#2E3A46'); C(cx-r*.6,cy+r*.42,r*.16,'#F0A48C'); C(cx+r*.6,cy+r*.42,r*.16,'#F0A48C'); x.strokeStyle='#A8452F'; x.lineWidth=Math.max(1.5,r*.1); x.lineCap='round'; x.beginPath(); x.arc(cx+lx*.5,cy+r*.34,r*.28,.15*Math.PI,.85*Math.PI); x.stroke(); }
const hop=(cx,s)=>K.cheer>0&&!CALM?Math.abs(Math.sin(K.t*s+cx))*6:0;
function bust(cx,cy,r,hair,shirt,girl,lx){ cy-=hop(cx,9); RR(cx-r*.95,cy+r*.75,r*1.9,r*2.4,r*.7,shirt); head(cx,cy,r,hair,girl,lx); }
function pup(cx,cy,r,body,ear,lx,noBody){ cy-=hop(cx,11); lx=(lx||0)*r*.2; if(!noBody) RR(cx-r*.8,cy+r*.5,r*1.6,r*2.6,r*.7,body); C(cx,cy,r,body); O(cx-r*.85,cy-r*.05,r*.3,r*.62,ear,.3); O(cx+r*.85,cy-r*.05,r*.3,r*.62,ear,-.3); C(cx-r*.33+lx,cy-r*.05,r*.12,'#2E3A46'); C(cx+r*.33+lx,cy-r*.05,r*.12,'#2E3A46'); O(cx+lx,cy+r*.32,r*.2,r*.14,'#2E3A46'); }
/* 되풀이 */
function fit(){ const r=$('board').getBoundingClientRect(), d=Math.min(devicePixelRatio||1,2.5); K.W=r.width; K.H=r.height; cv.width=r.width*d; cv.height=r.height*d; cv.style.width=r.width+'px'; cv.style.height=r.height+'px'; x.setTransform(d,0,0,d,0,0); GAME.fit&&GAME.fit(); GAME.draw(); }
function boot(){ $('b1').onclick=()=>begin(false); if($('b2')) $('b2').onclick=()=>begin(true); $('b3').onclick=()=>begin(K.two); $('b4').onclick=()=>{ $('pEnd').classList.add('hidden'); $('pIntro').classList.remove('hidden'); };
  $('snd').onclick=()=>{ muted=!muted; $('snd').textContent=muted?'소리 끔':'소리 켬'; }; const ro=new ResizeObserver(fit); ro.observe($('board')); fit();
  let t0=0; const loop=t=>{ const dt=Math.min(.034,(t-(t0||t))/1000); t0=t; if(dt>0){ tick(dt); } GAME.draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
function tick(dt){ K.t+=dt; K.cheer=Math.max(0,K.cheer-dt); GAME.step(dt); }
