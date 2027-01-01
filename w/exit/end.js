/* 놀이를 끝까지 한 뒤 나가기 · 3번 놀이창 · 270101
   node end.js <저장소> <길: A,B,C,D,E> [놀이 이름들] [초]
   A 메인 › 놀이 › 끝 › 「놀이판으로」(없으면 「‹ 놀이판」) › 「‹」    B 바로 열기 › 끝 › 「다시 하기」 › 「‹ 놀이판」 › 「‹」
   C 가게 번호 ?c=101 › 끝 › 나가기    D 놀이판 안에서 › 끝 판이 뜨자마자 「놀이판으로」(없으면 「‹ 놀이판」)    E 놀이판 안에서 › 끝 › 결과 카드까지 뜬 뒤 나가기 */
const path=require('path'),fs=require('fs');const {chromium,L,ctx}=require('./lib.js');
const ROOT=process.argv[2],MODES=(process.argv[3]||'A').split(','),ONLY=(process.argv[4]||'').split(',').filter(Boolean),SEC=+(process.argv[5]||200);
const Q0=fs.readdirSync(ROOT+'/nori/play').filter(k=>fs.existsSync(ROOT+'/nori/play/'+k+'/index.html')&&(!ONLY.length||ONLY.includes(k)));
const PLAY=()=>{window.__end=()=>{const e=document.getElementById('pEnd');return !!e&&!e.classList.contains('hidden')&&e.offsetHeight>0};
window.__go=()=>{if(__end())return;const B=[...document.querySelectorAll('button')].filter(e=>e.offsetHeight&&!e.disabled);
const top=e=>{const r=e.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!t&&(t===e||e.contains(t))};const ng=document.querySelector('.nb-go'),pi=document.getElementById('pIntro');
if(pi&&!pi.classList.contains('hidden')){if(ng&&ng.offsetHeight&&top(ng))return ng.click();const bs=document.getElementById('btnStart');bs.scrollIntoView({block:'center'});return bs.click()}
const s=B.filter(e=>/^(시작|놀이 시작|알겠어요|확인)/.test(e.innerText.trim())&&!e.classList.contains('nb-go')&&e.id!=='btnAgain'&&top(e)).pop();if(s)return s.click();
const V=(e,t,x,y)=>e.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:1,isPrimary:true,clientX:x,clientY:y,button:0,buttons:1}));
const P=B.filter(e=>{const r=e.getBoundingClientRect();return r.top>innerHeight*.4&&r.top<innerHeight+120&&e.id!=='btnAgain'&&!/놀이판|홈|방법|다시 하기|그만|소리|찍기|앨범|저장|공유/.test(e.innerText+(e.getAttribute('aria-label')||''))});
const e=P[Math.floor(Math.random()*P.length)];if(e){const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;V(e,'pointerdown',x,y);setTimeout(()=>{V(e,'pointerup',x,y);if(!__end())e.click()},120+Math.random()*700)}
const cv=[...document.querySelectorAll('canvas')].filter(e=>e.offsetHeight>120)[0];if(cv){const r=cv.getBoundingClientRect(),x=r.left+r.width*(.3+Math.random()*.4),y=r.top+r.height*.72;V(cv,'pointerdown',x,y);let i=0;const iv=setInterval(()=>{V(cv,'pointermove',x-i*2,y+i*9);if(++i>9){clearInterval(iv);V(cv,'pointerup',x-20,y+90);V(cv,'click',x,y)}},35)}}};
/* 손님이 실제로 누를 수 있는가: 그 자리 맨 위에 그 버튼이 있는지 본 뒤 진짜로 누름 */
const SEE=q=>{const e=typeof q==='string'?document.querySelector(q):null;if(!e)return 'none';e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();if(!r.width)return 'hidden';const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return t&&(e===t||e.contains(t))?'ok':'덮임:'+(t?t.tagName+'#'+t.id+'.'+String(t.className).slice(0,30):'밖')};
const at=p=>{const u=new URL(p.url());return u.pathname+u.search};
const moved=async(p,u0)=>{for(let i=0;i<80&&p.url()===u0;i++)await p.waitForTimeout(100);await p.waitForLoadState('domcontentloaded').catch(()=>{});await p.waitForTimeout(1300)};
const ENDL='#pEnd a[data-nb]';/* 글이 「놀이판으로」인 것만 */const MARK=()=>{[...document.querySelectorAll('#pEnd a')].forEach(a=>{if(/놀이판으로/.test(a.textContent))a.setAttribute('data-nb','1')})};
(async()=>{const b=await chromium.launch(),J=[];for(const m of MODES)for(const k of Q0)J.push([m,k]);const R=[];
await Promise.all([1,2,3,4,5,6].map(async()=>{while(J.length){const [m,k]=J.shift(),G='/nori/play/'+k+'/',o={m,k,bad:[]};R.push(o);let c,p;try{
[c,p]=await ctx(b,ROOT,{vp:'small',ua:m==='B'?'kk':'m'});await c.addInitScript(PLAY);
if(m==='A'){await p.goto(L+'/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(800);await p.evaluate(u=>{setTimeout(()=>{location.href=u},20)},G);await moved(p,L+'/')}
if(m==='B'){await p.goto(L+'/404.html');const w=c.waitForEvent('page');await p.evaluate(u=>{window.open(u,'_blank','noopener')},L+G);const e=p.errs;p=await w;p.errs=e;p.on('pageerror',x=>e.push(x.message));await p.setViewportSize({width:360,height:740});await p.waitForTimeout(1500)}
if(m==='C')await p.goto(L+G+'?c=101',{waitUntil:'domcontentloaded'});
if(m==='D'||m==='E'){await p.goto(L+'/nori/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(2000);await p.evaluate(g=>document.querySelector('a.g[href^="'+g+'"]').click(),G);await p.waitForTimeout(2000)}
const fr=()=>(m==='D'||m==='E')?p.frames().find(x=>x.parentFrame()&&x.url()==='about:srcdoc'):p.mainFrame();
const play=async()=>{const z=Date.now();while(Date.now()-z<SEC*1000){const f=fr();if(!f)return false;if(await f.evaluate(()=>window.__end&&__end()).catch(()=>false))return Math.round((Date.now()-z)/1000);await f.evaluate(()=>window.__go&&__go()).catch(()=>{});await p.waitForTimeout(800)}return false};
o.sec=await play();if(o.sec===false){o.bad.push('끝까지 못 감');await p.screenshot({path:`no_${m}_${k}.png`}).catch(()=>{});continue}
if(m!=='D')await p.waitForTimeout(m==='E'?6000:3200);
await p.screenshot({path:`end_${m}_${k}.png`});const f=fr();await f.evaluate(MARK);o.t=await f.evaluate(()=>((document.getElementById('endTitle')||{}).textContent||'').slice(0,30)).catch(()=>'');
if(m==='D'||m==='E'){
 const inner=await f.evaluate(()=>[...document.querySelectorAll('button,a')].filter(e=>e.offsetHeight&&/놀이판|나가|닫기|홈|다른 놀이|✕|×/.test(e.innerText+(e.getAttribute('aria-label')||''))).map(e=>(e.id||e.className)+':'+e.innerText.trim().slice(0,14)));o.inner=inner.join(' | ');
 if(m==='E'){/* 결과 카드의 집 버튼 */
  const v=await f.evaluate(()=>{const e=[...document.querySelectorAll('.nbar button,.nbar a')].filter(x=>x.offsetHeight)[1];if(!e)return '집 버튼 없음';e.setAttribute('data-h','1');const r=e.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return (t===e||e.contains(t))?'ok':'집 버튼 덮임'});o.press='집 버튼';if(v!=='ok')o.bad.push(v);else{await f.evaluate(()=>{setTimeout(()=>document.querySelector('[data-h]').click(),30)});await p.waitForTimeout(2500);const on=await p.evaluate(()=>document.getElementById('ov').classList.contains('on'));o.path='놀이 창 '+(on?'열린 채':'닫힘')+' '+at(p);
   if(on||at(p)!=='/nori/'){o.bad.push('집 버튼으로 안 닫힘');await p.screenshot({path:`bad_${m}_${k}.png`})}else{let u=p.url();await p.evaluate(()=>{setTimeout(()=>document.querySelector('.lfx-bk').click(),30)});await moved(p,u);o.path+=' › '+at(p);if(at(p)!=='/')o.bad.push('메인까지 못 나감')}}
 }else{
 let q=await f.evaluate(s=>!!document.querySelector(s),ENDL)?ENDL:'#bk';let v=await f.evaluate(SEE,q);o.press=q==='#bk'?'‹ 놀이판':'놀이판으로';
 if(v!=='ok'){o.note=o.press+' '+v;if(m==='D')o.bad.push(o.note)}
 if(v==='ok'){await f.evaluate(s=>{setTimeout(()=>document.querySelector(s).click(),30)},q);await p.waitForTimeout(2500);
  const on=await p.evaluate(()=>document.getElementById('ov').classList.contains('on'));const nest=p.frames().filter(x=>x.parentFrame()&&/\/nori\/(\?|$)/.test(x.url())).length;o.path='놀이 창 '+(on?'열린 채':'닫힘')+(nest?' · 놀이판 속에 놀이판':'')+' '+at(p);if(on||nest||at(p)!=='/nori/'){o.bad.push(o.press+' › '+o.path);await p.screenshot({path:`bad_${m}_${k}.png`})}}
 }
}else{
 if(m==='B'){const v=await p.evaluate(SEE,'#btnAgain');if(v!=='ok')o.bad.push('다시 하기 '+v);await p.evaluate(()=>{document.getElementById('btnAgain').click()});await p.waitForTimeout(2500);if(await p.evaluate(()=>__end()))o.bad.push('「다시 하기」 뒤에도 끝 판')}
 const has=await p.evaluate(MARK),hz=await p.evaluate(s=>!!document.querySelector(s),ENDL);const q=m!=='B'&&hz?ENDL:'#bk';o.press=q==='#bk'?'‹ 놀이판':'놀이판으로';
 for(const s of new Set([q,'#bk'])){const v=await p.evaluate(SEE,s);if(v!=='ok')o.bad.push((s==='#bk'?'‹ 놀이판':'놀이판으로')+' '+v)}
 const S=[];let u=p.url();await p.evaluate(s=>{setTimeout(()=>document.querySelector(s).click(),30)},q);await moved(p,u);S.push(at(p));
 if(m==='C'){if(S[0]!=='/nori/?c=101')o.bad.push('가게 놀이판이 아님')}else{for(let i=0;i<4&&at(p)!=='/';i++){u=p.url();if(!await p.evaluate(()=>{const e=document.querySelector('.lfx-bk');if(e)setTimeout(()=>e.click(),30);return !!e})){S.push('‹ 없음');break}await moved(p,u);S.push(at(p))}if(S[0]!=='/nori/'||S.at(-1)!=='/'||S.includes(G))o.bad.push('메인까지 못 나감')}
 o.path=S.join(' › ')}
if(p.errs.length)o.bad.push('오류 '+p.errs[0]);
}catch(e){o.bad.push('멈춤 '+e.message.slice(0,120))}finally{console.log((o.bad.length?'✗':'○'),o.m,o.k,o.sec+'초',o.t||'',o.press||'',o.path||'',o.note||'',o.inner?'['+o.inner+']':'',o.bad.join(' / '));if(c)await c.close().catch(()=>{})}}}));
await b.close();const x=R.filter(r=>r.bad.length);console.log('걸은 것',R.length,'· 끝까지 간 것',R.filter(r=>r.sec!==false&&r.sec!==undefined).length,'· 걸린 것',x.length)})();
