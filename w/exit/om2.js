const {chromium,L,ctx}=require('./lib');const ROOT=process.argv[2];
(async()=>{const b=await chromium.launch();const [c,p]=await ctx(b,ROOT,{vp:'small'});await p.goto(L+'/nori/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(1800);await p.evaluate(()=>document.querySelector('.g[data-go="om"]').click());await p.waitForTimeout(3000);
let f;for(const x of p.frames())if(await x.evaluate(()=>!!document.getElementById('oM')).catch(()=>0))f=x;
const st=async n=>console.log(n,await f.evaluate(()=>[document.getElementById('oM').value,[...document.querySelectorAll('.say')].filter(e=>e.offsetWidth).map(e=>e.innerText+' '+(e.querySelector('b')?getComputedStyle(e.querySelector('b')).color:'')).join('|'),[...document.querySelectorAll('button')].filter(e=>e.offsetWidth).map(e=>e.innerText.replace(/\s+/g,' ').slice(0,14)).join(',')]));
await st('처음');await p.screenshot({path:'o0.png'});
for(const q of ['button:has-text("친구와")']){const l=f.locator(q);for(let i=0;i<await l.count();i++)if(await l.nth(i).isVisible()){await l.nth(i).click();break}}
await p.waitForTimeout(400);await f.locator('button:has-text("시작!")').last().click();await p.waitForTimeout(900);await st('시작함');
for(let i=0;i<4;i++){const s=f.locator('#pO svg').last();let bb;for(const h of await f.locator('#pO svg').all()){const r=await h.boundingBox();if(r&&r.width>200)bb=r}await p.mouse.click(bb.x+bb.width*(.3+.1*i),bb.y+bb.height*(.35+.1*(i%2)));await p.waitForTimeout(900);await st('둠'+(i+1))}
await p.screenshot({path:'o1.png'});await b.close()})()
