const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const er=[];
for(const g of ['soccer','mole','sky','hockey']){const p=await b.newPage({viewport:{width:400,height:g==='sky'?640:g==='soccer'?720:700},deviceScaleFactor:1.5});p.on('pageerror',e=>er.push(g+e.message));await p.goto('file:///home/claude/retro/'+g+'/index.html');await p.waitForTimeout(200);
 if(g==='soccer')await p.evaluate("begin(false);$('pop').style.display='none';G.b.x=.44;G.b.y=.52;G.drag={a:-1.25,pw:.8};G.tr=[[.5,.71],[.44,.52]]");
 if(g==='mole')await p.evaluate("begin(false);$('pop').style.display='none';window.requestAnimationFrame=()=>0;G.h=[{k:'m'},null,{k:'s'},null,{k:'g'},{k:'d'},{k:'m'},null,null].map(h=>h&&{...h,t:.5,life:9,hp:h.k==='s'?2:1,out:0,u:1,sq:0});whack(0,4);G.h[4].u=1;G.h[4].t=.1;G.ham[0].t=.1;G.ham[1]={x:cen(6)[0],y:cen(6)[1],t:.03};setTimeout(()=>GAME.draw(),60)");
 if(g==='sky')await p.evaluate("begin(false);$('pop').style.display='none';window.requestAnimationFrame=()=>0;G.cnt=0;G.cam=8;Object.assign(G.p[0],{c:7,f:7,to:9,t:.33,d:.66,hi:1.4});Object.assign(G.p[1],{c:9,f:9,to:10,t:.4,d:.8,hi:.8});G.wet[8]=1;G.wet[9]=0;G.wet[10]=1;G.wet[11]=0;G.wet[12]=0;setTimeout(()=>GAME.draw(),60)");
 if(g==='hockey'){await p.click('#b1');await p.waitForTimeout(1100)}
 await p.waitForTimeout(150);const y=g==='sky'?150:g==='mole'?130:g==='hockey'?100:120;await p.screenshot({path:`/home/claude/retro/${g}/thumb.jpg`,type:'jpeg',quality:84,clip:{x:0,y,width:400,height:400}});await p.close()}
console.log(er);await b.close()})()
