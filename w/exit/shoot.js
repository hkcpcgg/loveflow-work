/* 소개 그림 둘을 실제 놀이 화면에서 찍음: k_scene.jpg(널뛰기 장면) · k_play2.jpg(다복 놀이판 첫 화면 · 공유 그림)
   그림에만 바꾼 것: 널뛰기 말풍선과 이름표를 뺌 · 놀이판 「푸짐한 선물 받아가세요」 줄을 「놀이를 마치면 푸짐한 선물」로 적음(화면 글은 그대로) */
const {chromium,L,ctx}=require('../name/lib.js');const fs=require('fs');const root=process.argv[2],out=process.argv[3];
(async()=>{const b0=await chromium.launch();const mk=k=>({newContext:o=>b0.newContext({...o,deviceScaleFactor:k})});
if(process.argv[4]!=='scene'){const [c,p]=await ctx(mk(1120/360),root,{vp:'small'});let ok=false,t;
for(let i=0;i<700&&!ok;i++){await p.goto(L+'/nori/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(120);t=await p.evaluate(()=>[...document.querySelectorAll('.nl-home img')].filter(e=>{const r=e.getBoundingClientRect();return r.top>300&&r.left>=0&&r.right<=362&&/look\//.test(e.src)}).map(e=>e.src.replace(/.*\/|\..*/g,'')).join());ok=['neol','swing','kite'].every(k=>t.includes(k))&&!0;/**/}
console.log('놀이',t);await p.waitForTimeout(2200);
console.log(await p.evaluate(()=>{const e=[...document.querySelectorAll('.nl-home *')].find(x=>!x.children.length&&/푸짐한 선물/.test(x.textContent));const o=e.textContent;e.textContent='놀이를 마치면 푸짐한 선물';e.style.fontWeight='700';const st=document.createElement('style');st.textContent='#lfxMenu,.lfx-menu,#lfMenu{display:none!important}';document.head.appendChild(st);return o}));
await p.screenshot({path:out+'/share.png',clip:{x:0,y:142,width:360,height:380}});await c.close()}
{const [c,p]=await ctx(mk(2),root,{vp:'small',ls:{lf_home_x:'1','nori-bet':'none'}});await p.setViewportSize({width:700,height:450});
let s=fs.readFileSync(root+'/nori/play/neol/engine.js','utf8');const cut=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw Error(n+' '+a);s=s.replace(a,b)};
cut("const m=fm(f,i);if(!m)return;const ph","return;const m='',ph");cut("cx.fillText('뛰기',lx+10,ly-70)","");cut("cx.fillStyle='#E08A1E';cx.beginPath()","cx.globalAlpha=0;cx.beginPath()");cut("cx.fillStyle=R.who==='me'?'#D9488B':'#E8692A';cx.beginPath();cx.roundRect(-tw/2,ny-17","cx.globalAlpha=0;cx.beginPath();cx.roundRect(-tw/2,ny-17");
s=s.replace(/function bird\(([^)]*)\)\{/,'function bird($1){return;');
await c.route('**/neol/engine.js*',r=>r.fulfill({contentType:'application/javascript; charset=utf-8',body:s}));
await p.goto(L+'/nori/play/neol/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(1000);
await p.evaluate(()=>document.getElementById('btnStart').click());await p.waitForTimeout(400);await p.evaluate(()=>document.querySelector('.nb-go').click());await p.waitForTimeout(300);
await p.evaluate(()=>{const s=document.createElement('style');s.textContent='#board{position:fixed!important;inset:0!important;width:700px!important;height:450px!important;z-index:9999;border-radius:0!important}#board>*:not(canvas){visibility:hidden!important}';document.head.appendChild(s);dispatchEvent(new Event('resize'))});
for(let i=0;i<24;i++){await p.evaluate(()=>{const e=document.getElementById('go'),V=t=>e.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:1}));V('pointerdown');setTimeout(()=>V('pointerup'),90)});await p.waitForTimeout(330);await p.screenshot({path:out+'/n'+i+'.png'})}
console.log('오류',p.errs);await c.close()}
await b0.close()})()
