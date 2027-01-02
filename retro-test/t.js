const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch();const h=fs.readFileSync(__dirname+'/index.html','utf8');
const hook=`window.T={G,step,start,MR,PR,H,GW,finish,X,Y};`;
fs.writeFileSync(__dirname+'/t.html',h.replace('/*TEST*/',hook));
// 1) 사람 흉내 봇으로 승률
const p=await b.newPage({viewport:{width:360,height:740}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+__dirname+'/t.html');
const r=await p.evaluate(()=>{const {G,step,start,MR,PR,H,GW}=T;window.requestAnimationFrame=()=>0;window.setTimeout=()=>0;
 const out={};
 for(const [nm,see,sp,aim,N] of [['느린손님',.3,1.0,.3,200],['보통손님',.22,1.5,.2,200],['잘하는손님',.15,2.2,.1,200],['가만히',0,0,0,20]]){let w=0,T0=0,a=0,c=0,long=0;
  for(let n=0;n<N;n++){start(false);const L=[];let atk=0,gx=.5,off=0,t=0;const m=G.m[0];
   while(G.sc[0]<5&&G.sc[1]<5&&t<900){const dt=1/60;t+=dt;L.push({t,x:G.p.x,y:G.p.y,vx:G.p.vx,vy:G.p.vy});while(L.length>1&&L[1].t<=t-see)L.shift();const q=L[0];let tx=.5,ty=H-.22,s=sp;
    if(q.y>H/2-.02&&q.y>m.y+.02){tx=q.x+(q.x<.5?.17:-.17);ty=Math.min(H-MR,q.y+.14);if(Math.abs(m.x-q.x)>.137)tx=m.x;atk=0}
    else if(q.y>H/2-.02&&(Math.abs(q.vy)<.9||q.vy<0)){if(!atk){atk=1;gx=.5+(Math.random()-.5)*GW*.7;if(Math.random()<.3)gx=Math.random()<.5?-gx:2-gx;off=(Math.random()-.5)*2*aim*.16}
      const dx=gx-q.x,dy=-q.y,k=Math.hypot(dx,dy),bx=q.x-dx/k*.18+off,by=q.y-dy/k*.18;if(atk==1&&Math.hypot(m.x-bx,m.y-by)<.05)atk=2;if(atk==2){tx=q.x+off;ty=q.y-.06;s*=1.5}else{tx=bx;ty=by}}
    else{atk=0;tx=.5+(q.x-.5)*.6}
    const dx=tx-m.x,dy=ty-m.y,d=Math.hypot(dx,dy),k=Math.min(d,s*dt);if(d>1e-4&&sp){m.tx=m.x+dx/d*k;m.ty=m.y+dy/d*k}
    step(dt)}
   if(G.sc[0]>G.sc[1])w++;a+=G.sc[0];c+=G.sc[1];T0+=t;if(t>=900)long++}
  out[nm]={승:w+'/'+N,골:(a/N).toFixed(1)+':'+(c/N).toFixed(1),초:Math.round(T0/N),안끝남:long}}
 return out});console.log(JSON.stringify(r,null,1),er);
// 2) 화면: 진짜 손가락 길로
for(const [w,hh] of [[360,740],[390,844],[320,568]]){const c=await b.newContext({viewport:{width:w,height:hh},hasTouch:true,isMobile:true,deviceScaleFactor:2});const g=await c.newPage();g.on('pageerror',e=>er.push(e.message));await g.goto('file://'+__dirname+'/t.html');await g.waitForTimeout(300);await g.screenshot({path:`/tmp/ah_${w}_0.png`});
 console.log(w,'안내판 버튼 아래끝',await g.evaluate("document.getElementById('b2').getBoundingClientRect().bottom"),'넘침',await g.evaluate('document.documentElement.scrollWidth-innerWidth'));
 await g.tap('#b1');await g.waitForTimeout(900);const s=await c.newCDPSession(g);const pt=async(t,x,y)=>s.send('Input.dispatchTouchEvent',{type:t,touchPoints:t=='touchEnd'?[]:[{x,y}]});
 const q=()=>g.evaluate("(()=>{const r=document.getElementById('board').getBoundingClientRect();return [T.X(T.G.p.x)+r.left,T.Y(T.G.p.y)+r.top,T.Y(T.H/2)+r.top,T.G.p.vy,T.G.m[0].x,T.G.m[0].y]})()");
 await pt('touchStart',w/2,hh-90);let shot=0;for(let i=0;i<90;i++){const [a,y,mid]=await q();const ty=y>mid?y+10:hh-110;await pt('touchMove',a+(y>mid?3:0),Math.min(hh-5,ty+34));await g.waitForTimeout(30);const v=await g.evaluate('Math.hypot(T.G.p.vx,T.G.p.vy)');if(!shot&&v>1){await g.screenshot({path:`/tmp/ah_${w}_1.png`});shot=1}}
 console.log(w,'점수',await g.evaluate('T.G.sc.join(":")'),'주고받기',await g.evaluate('T.G.best'),shot);
 await pt('touchEnd');await g.evaluate('T.G.sc=[5,3];T.finish()');await g.waitForTimeout(100);await g.screenshot({path:`/tmp/ah_${w}_2.png`});
 await g.tap('#b4');await g.tap('#b2');await g.waitForTimeout(300);
 await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:w*.3,y:220,id:1},{x:w*.7,y:hh-150,id:2}]});await g.waitForTimeout(300);console.log(w,'둘이',await g.evaluate('T.G.m.map(m=>m.x.toFixed(2)+","+m.y.toFixed(2)).join(" / ")'));
 await g.screenshot({path:`/tmp/ah_${w}_3.png`});await c.close()}
console.log('오류',er);await b.close()})()