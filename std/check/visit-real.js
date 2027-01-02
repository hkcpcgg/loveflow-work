/* ★ 현재 버전 ▶ std/check/visit-real.js · v1 · 270102 · 0번 총괄창 · [대표 1/2 12:27 「방문 통계에서 우리 시험 빼기」]
   방문 숫자에 우리 시험이 안 섞이는지 봄: 손님은 세고, 시험 프로그램 · 내 기기 표시 · 내 컴퓨터는 안 셈
   쓰는 법  node std/check/visit-real.js          이 폴더의 것
            LF_ROOT=<폴더> node std/check/visit-real.js   다른 폴더의 것
   바깥으로 아무것도 안 보냄(보내려던 것만 가로채어 셈). 못 보는 것: 대표님 크롬을 클로드가 움직여 연 것(표시가 없으면 손님과 똑같이 보임)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const ROOT=process.env.LF_ROOT||path.resolve(__dirname,'../..'),L='https://www.loveflow.ai.kr';
const UA='Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webmanifest':'application/json'};
const file=u=>{let p=decodeURIComponent(new URL(u,L).pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);return f.startsWith(path.resolve(ROOT))&&fs.existsSync(f)&&fs.statSync(f).isFile()?f:''};
(async()=>{const srv=http.createServer((q,r)=>{const f=file(q.url);if(!f){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TY[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});await new Promise(k=>srv.listen(0,'127.0.0.1',k));const PORT=srv.address().port;
const b=await chromium.launch();let bad=0;
/* who: guest 손님 · robot 시험 프로그램 · mine 내 기기 표시 · local 내 컴퓨터(시험 표시는 지운 채) */
const one=async(who,u)=>{const c=await b.newContext({userAgent:UA,viewport:{width:390,height:780},serviceWorkers:'block',locale:'ko-KR',timezoneId:'Asia/Seoul'});
 if(who!=='robot')await c.addInitScript(()=>Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false}));
 if(who==='mine')await c.addInitScript(()=>{try{localStorage.setItem('lf_me','1')}catch(e){}});
 const sent=[],errs=[];
 await c.route('**/*',r=>{const q=r.request(),x=new URL(q.url());
  if(q.method()==='POST'){const t=q.postData()||'';if(/recVisit/.test(t))sent.push(t);return r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":"ok"}'})}
  if(x.hostname==='127.0.0.1')return r.continue();
  if(/^(www\.)?loveflow\.ai\.kr$/.test(x.hostname)){const f=file(x.href);return f?r.fulfill({contentType:TY[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)}):r.fulfill({status:404,body:''})}
  return r.abort()});
 const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.goto((who==='local'?'http://127.0.0.1:'+PORT:L)+u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(4500);await c.close();return{n:sent.length,errs}};
const J=[];for(const u of ['/','/travel/','/item/map/','/pay.html'])for(const w of ['guest','robot','mine','local'])J.push([w,u]);
const N={guest:'손님 › 셈',robot:'시험 프로그램 › 안 셈',mine:'내 기기 표시 › 안 셈',local:'내 컴퓨터 › 안 셈'},R=[];
const Q=J.map((x,i)=>[i,...x]);await Promise.all([0,1,2,3].map(async()=>{while(Q.length){const [i,w,u]=Q.shift();const v=await one(w,u);R[i]={w,u,...v,ok:w==='guest'?v.n>0:v.n===0}}}));
R.forEach(x=>{if(!x.ok)bad++;console.log((x.ok?'통과':'✗ 틀림')+' | '+x.u+' | '+N[x.w]+' | 보낸 방문 기록 '+x.n+(x.errs.length?' | 화면 오류 '+x.errs[0].slice(0,120):''))});
await b.close();srv.close();console.log('방문 숫자 시험 틀림 '+bad);process.exit(bad?1:0)})();
