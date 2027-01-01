const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,LFD,URD,OUT]=process.argv;const ST=require('/home/claude/fix/tools/check/2_step.js');
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
(async()=>{const b=await chromium.launch();
for(const W of [360,390]){const c=await b.newContext({viewport:{width:W,height:780},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'Asia/Seoul',locale:'ko-KR'});
await c.route('**/*',r=>{const u=new URL(r.request().url());const d=/loveflow\.ai\.kr$/.test(u.hostname)?LFD:/uriyagi\.kr$/.test(u.hostname)?URD:'';if(r.request().method()!=='GET'||!d)return r.abort();let f=path.join(d,decodeURIComponent(u.pathname));if(f.endsWith('/'))f+='index.html';if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});r.fulfill({status:200,contentType:TY[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f),headers:{'access-control-allow-origin':'*'}})});
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('https://www.loveflow.ai.kr/card/make.html?one=1&art=pn45');await p.waitForTimeout(4000);
const a=p.locator('.oAsk .n');if(await a.count())await a.click();
await ST.go(p,'who');await p.fill('.oS.on input[type=text]:visible','어머니');await ST.go(p,'from');await p.fill('#from','김민수');
await p.locator('.oSb:visible').click();await p.waitForTimeout(700);console.log(W,'서명창:',await p.locator('.oSs .hd span').innerText());await p.screenshot({path:OUT+'_sign_'+W+'.png'});await p.locator('.oSs .hd button').click();await p.waitForTimeout(500);
await ST.go(p,'env');await p.locator('.oS.on .oNx:visible').last().click();await p.waitForTimeout(5000);
console.log(W,'저장실패',await p.evaluate(()=>{const t=document.body.innerText;return{fail:/저장하지 못했어요/.test(t),ready:/준비됐어요/.test(t),over:document.documentElement.scrollWidth-innerWidth}}));
await p.screenshot({path:OUT+'_fail_'+W+'.png'});
const q=await c.newPage();await q.goto('https://www.loveflow.ai.kr/card/env-all.html').catch(()=>{});await q.waitForTimeout(1500);
for(const [i,n] of ['김민수','장파초등학교 총동문회장 안재영','죽암대종중 회장 황규찬','International Friendship Association','가나다라마바사아자차카타파하가나다라'].entries()){
const r=await q.evaluate(async n=>{document.body.innerHTML='<div id="t"></div>';CardEnv.cover({what:'카드',rcv:'고마운 분께',name:n,pack:{}});await new Promise(r=>setTimeout(r,1500));const e=document.querySelector('.cenv .env'),x=e&&e.querySelector('.wnm b');if(!x)return 'none';const A=e.getBoundingClientRect(),B=x.getBoundingClientRect(),T=e.querySelector('.esT').getBoundingClientRect(),w=e.querySelector('.wnm').getBoundingClientRect();return{t:x.textContent,fs:x.style.fontSize,left:Math.round(B.left-A.left),wl:Math.round(w.left-A.left),right:Math.round(A.right-w.right),bottom:Math.round(A.bottom-w.bottom),h:Math.round(B.height),overTo:B.top<T.bottom&&B.left<T.right}},n);
console.log(W,JSON.stringify(r));await q.screenshot({path:OUT+'_env'+i+'_'+W+'.png'});await q.evaluate(()=>document.querySelectorAll('.cenv').forEach(x=>x.remove()))}
await c.close()}await b.close()})();
