from walk import *
P=sync_playwright().start(); b=P.chromium.launch(executable_path='/usr/bin/google-chrome'); api('/props',{'NORI_SHEET_ID':'x'})
A=api('/new',{'s':'포도집','p0':'차','room':'https://uriyagi.kr/?c=C-0999'}); q=A['c']; api('/',{'fn':'setSettings','c':q,'args':[A['admin'],{'prizes':{'p1':'차','p0':'차'},'cond':'a','days':7,'grape':{'on':1,'m':[0,1,1],'p':['사탕','차','떡'],'rv':'https://naver.me/abc'}},'','']})
for n,u in (('견본',''),('가게','?c='+q)):
    c,st=ctx(b); g=op(c,u); g.evaluate("()=>{window.__o=[];HTMLAnchorElement.prototype.click=function(){__o.push(this.href)}}")
    g.evaluate("GIFT.result({game:'th',gname:'투호',opp:'사장님',win:false,out:'lose',detail:'1:3'});GIFT.claim()"); g.wait_for_timeout(900); g.click('.gp-m[data-m="2"]'); g.wait_for_timeout(300); t=g.evaluate("(e=>e&&!e.hidden?e.textContent:'')(document.querySelector('.gp-to'))"); g.wait_for_timeout(3500)
    print(n,'| 연 주소:',g.evaluate("__o"),'| 알림:',t,'| 열린 송이:',g.evaluate("document.querySelectorAll('.gp-b.ok').length"),'| 오류',g.err)
b.close()
