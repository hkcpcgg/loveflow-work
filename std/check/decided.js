/* ★ 현재 버전 ▶ std/check/decided.js · v1 · 270101 · 0번 총괄창 · [이사회 139차 · 대표 1/1 18:40] 정한 것 시험: 대표가 정하신 것(std/decided.json)과 지금 화면이 같은가
   쓰는 법  node std/check/decided.js                  사랑흐름 줄을 모두 봄(routes.js 가 함께 부름 › 하나라도 틀리면 올리기가 잠김)
            node std/check/decided.js uriyagi <폴더>   우리 이야기 줄만 그 폴더에서 봄
   줄마다 시험이 있어야 함. 시험이 없거나 모르는 시험이면 틀림. 찾을 것이 하나도 없어도 틀림(빈 통과 막기)
   wait 가 적힌 줄은 틀려도 「기다림」으로 보이기만 함. 다른 창이 먼저 올려야 할 때만 쓰고, 맞게 되면 wait 를 지우라고 알림
   저장과 결제는 보내지 않음 · 못 보는 것: 실제 휴대폰 · 실제 카카오톡
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const fs=require('fs'),path=require('path');
const U=process.argv[2]==='uriyagi',ROOT=U?path.resolve(process.argv[3]||'.'):(process.env.LF_ROOT||path.resolve(__dirname,'../..')),REPO=U?'uriyagi':'loveflow',L='https://www.loveflow.ai.kr';
const T=JSON.parse(fs.readFileSync(path.join(U?path.resolve(__dirname,'../..'):ROOT,'std/decided.json'),'utf8')).rows;
/* 머리의 버전 기록과 주석은 손님이 안 봄 */
const code=f=>fs.readFileSync(path.join(ROOT,f),'utf8').replace(/<!--[\s\S]*?-->/g,'').replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[\s;{}])\/\/[^\n]*/g,'$1');
const say=(k,r,t)=>console.log(k+' | '+r.no+' | '+r.say+' | '+t);
const KIND={
 same(r){const q=r.test,bad=[];let n=0;for(const f of q.files){const g=code(f).match(new RegExp(q.find,'g'))||[];n+=g.length;for(const x of new Set(g))if(x!==q.want)bad.push(f+' 「'+x+'」')}for(const f in q.must||{})if(!code(f).includes(q.must[f]))bad.push(f+' 에 「'+q.must[f]+'」가 없음');if(!n&&q.must)return{ok:!bad.length,saw:bad.length?bad.join(' / '):'숫자를 적은 곳 0 · 서버 값을 씀'};return n?{ok:!bad.length,saw:bad.length?bad.join(' / '):n+'곳 모두 '+q.want}:{ok:false,saw:'찾은 것이 하나도 없음'}},
 order(r){const s=code(r.test.file);let at=-1,prev='';for(const m of r.test.marks){const i=s.indexOf(m);if(i<0)return{ok:false,saw:'「'+m+'」가 없음'};if(i<at)return{ok:false,saw:'「'+m+'」가 「'+prev+'」보다 앞에 있음'};at=i;prev=m}return{ok:true,saw:'차례 그대로'}}
};
(async()=>{const mine=T.filter(r=>r.repo===REPO);let bad=0,b=null;
if(!mine.length||new Set(T.map(r=>r.no)).size!==T.length){console.log('✗ 틀림 | 정한 것 표가 비었거나 번호가 겹침');process.exit(1)}
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.svg':'image/svg+xml','.mp4':'video/mp4'};
const open=async()=>{if(!b)b=require('playwright').chromium.launch();const c0=await b;const c=await c0.newContext({viewport:{width:360,height:740},isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'Asia/Seoul',locale:'ko-KR'});
 await c.route('**/*',x=>{const u=new URL(x.request().url());if(x.request().method()!=='GET'||/script\.google|google-analytics|googletagmanager|clarity/.test(u.hostname))return x.abort();if(u.hostname==='www.loveflow.ai.kr'){let f=decodeURIComponent(u.pathname);if(f.endsWith('/'))f+='index.html';const y=path.join(ROOT,f);return fs.existsSync(y)&&fs.statSync(y).isFile()?x.fulfill({body:fs.readFileSync(y),contentType:TY[path.extname(y)]||'application/octet-stream'}):x.fulfill({status:404,body:''})}
  if(process.env.LF_ENV&&/uriyagi\.kr$/.test(u.hostname)&&u.pathname==='/card/env.js')return x.fulfill({body:fs.readFileSync(process.env.LF_ENV),contentType:TY['.js']});return x.continue()});
 const p=await c.newPage();await p.goto(L+'/card/make.html?one=1&art=pn45',{waitUntil:'domcontentloaded'});await p.waitForTimeout(3500);return p};
const ST2=U?null:require(path.join(ROOT,'tools/check/2_step.js'));
const RUN={
 async steps(r){const p=await open(),g=await p.evaluate(()=>[...document.querySelectorAll('#oR .oH')].map(x=>x.innerText.replace(/\s+/g,' ').trim()).filter(x=>/^\d\./.test(x)));await p.context().close();const u=[...new Map(g.map(x=>[x[0],x])).values()];return{ok:u.length===r.test.want.length&&r.test.want.every((w,i)=>u[i].startsWith((i+1)+'. '+w)),saw:u.join(' › ').slice(0,120)}},
 async blank(){const p=await open();await ST2.go(p,'who');const a=await p.evaluate(()=>[...document.querySelectorAll('.oS.on input[type=text]')].map(x=>x.value).filter(Boolean));await p.fill('.oS.on input[type=text]:visible','어머니');await ST2.go(p,'from');const f=await p.inputValue('#from');await p.context().close();return{ok:!a.length&&!f,saw:!a.length&&!f?'두 칸 모두 빈칸':'적혀 있음: '+[...a,f].join(', ')}},
 async names(r){const bad=[];const one=async(n,sig)=>{const p=await open();await ST2.go(p,'who');await p.fill('.oS.on input[type=text]:visible','어머니');await ST2.go(p,'from');await p.fill('#from',n);
   if(sig){await p.locator('.oS.on button:visible',{hasText:'서명하기'}).first().click();await p.waitForTimeout(900);const q=p.locator('canvas:visible').last(),z=await q.boundingBox();await p.mouse.move(z.x+30,z.y+40);await p.mouse.down();await p.mouse.move(z.x+z.width-40,z.y+z.height-40,{steps:8});await p.mouse.move(z.x+60,z.y+z.height-30,{steps:8});await p.mouse.up();await p.waitForTimeout(400);await p.locator('button:visible',{hasText:/^(다 썼어요|완료|서명 넣기|넣기|저장|이 서명|확인)/}).last().click();await p.waitForTimeout(700)}
   await ST2.go(p,'env');await p.waitForTimeout(2200);
   const v=await p.evaluate(()=>{const e=[...document.querySelectorAll('.env')].find(x=>x.getBoundingClientRect().width>100);if(!e)return'봉투가 없음';const R=e.getBoundingClientRect(),t=[...e.querySelectorAll('.whom *, .esT')].filter(x=>x.getBoundingClientRect().width>1);if(!t.length)return'이름이 없음';const o=t.filter(x=>{const q=x.getBoundingClientRect();return q.left<R.left-1||q.right>R.right+1||q.top<R.top-1||q.bottom>R.bottom+1});return o.length?'봉투 밖으로 '+Math.round(Math.max(...o.map(x=>{const q=x.getBoundingClientRect();return Math.max(R.left-q.left,q.right-R.right)})))+'px':''});
   if(v)bad.push('「'+n.slice(0,14)+'」'+(sig?' 서명 있음':' 서명 없음')+': '+v);await p.context().close()};const Q=r.test.want.flatMap(n=>[[n,0],[n,1]]);await Promise.all([1,2,3,4].map(async()=>{while(Q.length)await one(...Q.shift())}));bad.sort();return{ok:!bad.length,saw:bad.length?bad.join(' / '):r.test.want.length+'가지 이름 모두 안에 있음'}}
};
for(const r of mine){let v;try{const q=r.test||{};v=q.kind==='screen'&&RUN[q.run]?await RUN[q.run](r):KIND[q.kind]?KIND[q.kind](r):{ok:false,saw:'시험이 없음'}}catch(e){v={ok:false,saw:'중간에 멈춤: '+e.message.split('\n')[0].slice(0,90)}}
 if(v.ok)say(r.wait?'통과 · 이제 wait 를 지울 것':'통과',r,v.saw);else if(r.wait)say('기다림('+r.wait+')',r,v.saw);else{bad++;say('✗ 틀림',r,v.saw)}}
if(b)await (await b).close();console.log('정한 것 '+mine.length+'줄 · 틀림 '+bad);process.exit(bad?1:0)})().catch(e=>{console.log('✗ Error '+e.message.split('\n')[0]);process.exit(1)});
