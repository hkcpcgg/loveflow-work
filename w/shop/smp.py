from walk import *
P=sync_playwright().start(); b=P.chromium.launch(executable_path='/usr/bin/google-chrome'); api('/props',{'NORI_SHEET_ID':'x'})
c,st=ctx(b); g=op(c,''); print('GRAPE info',str(api('/',{'fn':'info','c':'','args':[]}))[-260:])
R="GIFT.result({game:'th',gname:'투호',opp:'사장님',win:false,out:'lose',detail:'1:3'});"
g.evaluate(R+"GIFT.claim()"); g.wait_for_timeout(900); print('1',g.evaluate("(document.querySelector('.gp.on')||document.body).innerText")[:300].replace('\n',' ')); g.screenshot(path='out/s1.png')
print('남은 「선물 1~3」:',g.evaluate("(document.body.innerText.match(/선물 [123](?!\\d)/g)||[]).length"),'견본 이름:',g.evaluate("[...new Set(document.body.innerText.match(/[가-힣 ]+\\(견본\\)/g)||[])]")); 
g.evaluate("()=>{var k=Object.keys(localStorage).find(k=>/^nori-grape/.test(k)); var o=JSON.parse(localStorage[k]); o.done=[1]; localStorage[k]=JSON.stringify(o)}"); g.evaluate("NORI_GRAPE.close();GIFT.claim()"); g.wait_for_timeout(700)
g.click('.gp-get'); g.wait_for_timeout(500); g.fill('.gp .gp-i >> nth=0','견본손님'); g.click('.gp-sh .gold'); g.wait_for_timeout(1000); print('쿠폰:',txt(g).replace('\n',' ')[:220]); g.screenshot(path='out/s2.png')
c2,s2=ctx(b); h=op(c2,''); h.evaluate("NORI_GRAPE=null"); 
for i in range(4): print('포도송이 끔:',h.evaluate(R+"GIFT.claim();var m=document.body.innerText.match(/받을 선물: *(.+)/);m&&m[1]")); h.wait_for_timeout(101)
print('오류',g.err,h.err); b.close()
