from walk import *
import sys
old=sys.argv[1]=='old'; P=sync_playwright().start(); b=P.chromium.launch(executable_path='/usr/bin/google-chrome'); T=[]
def ok(n,c,x=''): T.append(bool(c)); print('통과' if c else '★실패',n,x if not c else '')
api('/props',{'NORI_SHEET_ID':'x'}); A=api('/new',{'s':'햇살식당','p1':'파전 한 접시','p0':'사탕 한 봉지','cond':'a'}); B=api('/new',{'s':'포도집','p0':'차','cond':'a'}); D=api('/new',{'s':'이긴것만','p1':'떡','cond':'a'})
def claim(q,win):
    c,st=ctx(b); g=op(c,'?c='+q); g.evaluate("GIFT.result({game:'th',gname:'투호',opp:'사장님',win:%s,out:'%s',detail:'3:1'});GIFT.claim()"%(('true','win') if win else ('false','lose'))); g.wait_for_timeout(600)
    pre=txt(g)
    if g.locator('#gN').count(): g.fill('#gN','김민수'); g.click('[data-c=ok]'); g.wait_for_timeout(800)
    return g,pre,g.evaluate("(document.querySelector('.gs.on .pz')||{}).textContent")
def book(): return api('/sheets',{})['손님기록'][-1][10]
for q,w in ((A['c'],1),(A['c'],0),(D['c'],1),(D['c'],0),(B['c'],1),(B['c'],0)):
    g,pre,p=claim(q,w); ok('쿠폰 = 장부 = 받기 앞 안내 (%s %s) %s'%(q,'이김' if w else '짐',p),p==book() and p in pre,(p,book(),pre))
if not old: g,pre,p=claim(A['c'],1); ok('v15: 이겨도 같은 선물',p=='사탕 한 봉지',p)
def setg(names): return api('/',{'fn':'setSettings','c':B['c'],'args':[B['admin'],{'prizes':{'p1':'차','p0':'차'},'cond':'a','grape':{'on':1,'m':[0,1,1],'p':names,'rv':'https://naver.me/abc'}},'','']})
setg(['','','']); g,pre,p=claim(B['c'],1); ok('포도 이름 안 정함: 포도 안 열리고 보통 선물',p=='차' and g.locator('.gp.on').count()==0 and '선물 3' not in g.evaluate('document.body.innerText'),(p,pre))
c,st=ctx(b); g=op(c,'?c='+B['c']+'#admin=gift'); g.wait_for_timeout(1000); g.evaluate("document.querySelector('.gs.on details').open=true"); g.fill('#aP',B['admin']); g.click('[data-c=in]'); g.wait_for_timeout(800)
v=g.evaluate("[...document.querySelectorAll('[data-gp]')].map(e=>e.value)"); ok('이름 칸이 비어 보임',v and not any(v),v); g.click('[data-c=sv]'); g.wait_for_timeout(500); ok('이름 없이는 저장 안 됨','모두 적어 주세요' in txt(g),txt(g)[-80:]); g.screenshot(path='out/g1.png')
E_=g.locator('[data-gp]'); n=E_.count()
for i in range(n): E_.nth(i).fill(['사탕','떡볶이'][i])
g.click('[data-c=sv]'); g.wait_for_timeout(900); ok('적으면 저장','저장했어요' in txt(g),txt(g)[-80:])
c,st=ctx(b); g=op(c,'?c='+B['c']); g.evaluate("GIFT.result({game:'th',gname:'투호',opp:'사장님',win:true,out:'win',detail:'3:1'});GIFT.claim()"); g.wait_for_timeout(900); t=g.evaluate("(document.querySelector('.gp.on')||{}).innerText||''"); ok('손님 화면에 포도와 이름','사탕' in t and '떡볶이' in t and '선물 1' not in t,t)
c,st=ctx(b); g=op(c,''); g.evaluate("GIFT.result({game:'th',gname:'투호',opp:'다복',win:true,out:'win',detail:'3:1'});GIFT.claim()"); g.wait_for_timeout(900); ok('다복 견본 포도 그대로',g.locator('.gp.on').count()==1)
print(sum(T),'/',len(T),g.err); b.close()
