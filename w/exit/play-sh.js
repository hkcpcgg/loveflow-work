const {chromium,L,ctx}=require('../name/lib.js');const root='/home/claude/loveflow-work';
(async()=>{const b0=await chromium.launch();const b={newContext:o=>b0.newContext({...o,deviceScaleFactor:2})};
const [g,wide,n,gap]=[process.argv[2],process.argv[3]==='1',+process.argv[4],+process.argv[5]];
const [c,p]=await ctx(b,root,{vp:'small',ls:{lf_home_x:'1','nori-bet':'none'}});
if(wide)await p.setViewportSize({width:560,height:360});
await p.goto(L+'/nori/play/'+g+'/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(1000);
await p.evaluate(()=>document.getElementById('btnStart').click());await p.waitForTimeout(400);await p.evaluate(()=>document.querySelector('.nb-go').click());await p.waitForTimeout(400);
if(wide)await p.evaluate(()=>{const s=document.createElement('style');s.textContent='#board{position:fixed!important;inset:0!important;width:560px!important;height:360px!important;z-index:9999;border-radius:0!important}#board>*:not(canvas){visibility:hidden!important}';document.head.appendChild(s);dispatchEvent(new Event('resize'))});
const press=(id,ms)=>p.evaluate(([id,ms])=>{const e=document.getElementById(id);if(!e)return;const V=t=>e.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:1,isPrimary:true}));V('pointerdown');setTimeout(()=>V('pointerup'),ms)},[id,ms]);
for(let i=0;i<n;i++){for(const id of ['go','push'])press(id,g==='viking'?gap*.6:90);await p.waitForTimeout(gap);await p.screenshot({path:`/home/claude/out/r_${g}_${i}.png`})}
console.log(g,'오류',p.errs);await b0.close()})()
