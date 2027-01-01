const {chromium,L,ctx}=require('./lib');(async()=>{const b=await chromium.launch();for(const mode of ['놀이 열고 닫기','새로 고침','안내 다녀오기']){const [c,p0]=await ctx(b,'/home/claude/loveflow-work',{vp:'small',ua:'kk'});await p0.goto(L+'/404.html');const w=c.waitForEvent('page');await p0.evaluate(u=>{window.open(u,'_blank','noopener')},L+'/nori/play/kite/');const p=await w;const E=[];p.on('pageerror',e=>E.push(e.message));await p.waitForTimeout(1500);
const cl=async s=>{await p.evaluate(s=>{setTimeout(()=>document.querySelector(s).click(),20)},s);await p.waitForTimeout(1500)};
await cl('#btnStart');await cl('.nb-go');await cl('#bk');const S=[new URL(p.url()).pathname];
if(mode==='놀이 열고 닫기'){await cl('a.g[href^="/nori/play/tower/"]');await p.waitForTimeout(800);const f=p.frames().find(x=>x.url()==='about:srcdoc');await f.evaluate(()=>{setTimeout(()=>document.getElementById('bk').click(),20)});await p.waitForTimeout(1000)}
if(mode==='새로 고침'){await p.reload();await p.waitForTimeout(1800)}
if(mode==='안내 다녀오기'){await p.evaluate(()=>{setTimeout(()=>{location.href='/nori/about/'},20)});await p.waitForTimeout(1800);S.push(new URL(p.url()).pathname)}
for(let i=0;i<4&&new URL(p.url()).pathname!=='/';i++){await cl('.lfx-bk');S.push(new URL(p.url()).pathname)}console.log(mode,S.join(' › '),'오류',E.length,E[0]||'');await c.close()}await b.close()})()
