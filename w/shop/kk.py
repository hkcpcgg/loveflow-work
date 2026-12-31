from walk import *
P=sync_playwright().start(); b=P.chromium.launch(executable_path='/usr/bin/google-chrome'); api('/props',{'NORI_SHEET_ID':'x'}); A=api('/new',{'s':'햇살식당','p0':'차'})
c,st=ctx(b); g=op(c,'?c='+A['c']+'#admin'); g.wait_for_timeout(1200)
g.evaluate("[...document.querySelectorAll('.gs.on button,.gs.on summary')].filter(e=>e.textContent.trim().startsWith('상품별 관리'))[0].click()"); g.wait_for_timeout(500); print('상품별 관리 안에 있음','내 카카오에 잇기' in txt(g))
for w in (320,390):
    c,st=ctx(b,w=w); g=c.new_page(); g.goto('http://localhost:8811/nori/guide/'); g.wait_for_timeout(800); print(w,'글','내 카카오에 잇기' in g.evaluate('document.body.innerText'),'넘침',g.evaluate('document.documentElement.scrollWidth-innerWidth'),'깨진 그림',g.evaluate("[...document.images].filter(i=>i.loading!='lazy'&&i.complete&&!i.naturalWidth).length"))
b.close()
# 카카오를 이은 사장님이 막힌 동안 전달
K=api('/kt',{'c':A['c'],'id':'1234567890'})['kt']; api('/',{'fn':'put','c':A['c'],'dev':'daaaaaaaa1','args':[{'id':'r1767150000001','t':1,'name':'가','gname':'투호','dev':'dabcdef123'}]})
for i in range(40): api('/',{'fn':'list','c':A['c'],'dev':'dbbbbbb%03d'%i,'args':['%06d'%i]})
print('막힘',api('/',{'fn':'give','c':A['c'],'dev':'dccccccc1','args':['r1767150000001',A['staff']]}).get('err'),'· 카카오 전달',api('/',{'fn':'give','c':A['c'],'dev':'dccccccc2','args':['r1767150000001',K]})['res']['ok'],'· 이은 뒤 관리자 번호',api('/',{'fn':'list','c':A['c'],'dev':'dccccccc3','args':[A['admin']]}))
