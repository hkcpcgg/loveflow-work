from walk import *
P=sync_playwright().start(); b=P.chromium.launch(executable_path='/usr/bin/google-chrome'); api('/props',{'NORI_SHEET_ID':'x'})
A=api('/new',{'s':'포도집','p0':'차','room':'https://uriyagi.kr/?c=C-0999'}); q=A['c']; r=api('/',{'fn':'setSettings','c':q,'args':[A['admin'],{'prizes':{'p1':'차','p0':'차'},'cond':'a','days':7,'grape':{'on':1,'m':[0,1,1],'p':['사탕','차','떡'],'rv':'https://naver.me/abc'}},'','']}); print(r)
c,st=ctx(b); c.grant_permissions(['clipboard-read','clipboard-write']); g=op(c,'?c='+q); f=g
g.evaluate("GIFT.result({game:'th',gname:'투호',opp:'포도집 사장님',win:false,out:'lose',detail:'1:3'});GIFT.claim()"); g.wait_for_timeout(900); print(g.evaluate("document.querySelector('.gp.on').innerText")[:260].replace('\n',' ')); g.screenshot(path='out/p1.png')
g.evaluate("window.open=()=>null"); g.click('.gp-m[data-m="2"]'); g.wait_for_timeout(700); print('--리뷰 창:',g.evaluate("document.querySelector('.gp-sh').innerText").replace('\n',' ')); g.screenshot(path='out/p2.png')
print(g.evaluate("[...document.querySelectorAll('.gp-sh a,.gp-sh button')].map(e=>e.tagName+':'+e.textContent+':'+(e.href||''))"))
g.evaluate("NORI_GRAPE.close()"); print(g.err); 
# 한 송이 연 상태로 선물 받기(할 일을 마친 뒤와 같은 자리)
g.evaluate("()=>{var k='nori-grape-%s'; var o=JSON.parse(localStorage[k]); o.done=[1]; localStorage[k]=JSON.stringify(o)}"%q); g.evaluate("GIFT.claim()"); g.wait_for_timeout(700); g.click('.gp-get'); g.wait_for_timeout(500); g.fill('.gp .gp-i >> nth=0','포도손님'); g.click('.gp-sh .gold'); g.wait_for_timeout(900); t=txt(g); print('--쿠폰',t.replace('\n',' ')[:200]); g.screenshot(path='out/p3.png')
g.fill('#gP',A['staff']); g.click('[data-c=staff]'); g.wait_for_timeout(700); print('전달됨' if '직원 번호' not in txt(g) else '★안 됨'); b.close()
