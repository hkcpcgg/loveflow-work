from walk import *
import sys
P=sync_playwright().start(); b=P.chromium.launch(executable_path='/usr/bin/google-chrome'); T=[]
def ok(n,c,x=''): T.append(bool(c)); print('통과' if c else '★실패',n,x if not c else '')
api('/props',{'NORI_SHEET_ID':'x'})
A=api('/new',{'s':'햇살식당','p1':'식혜 한 잔','p0':'뻥튀기 한 봉','cond':'a'}); B2=api('/new',{'s':'두번째집','p1':'떡','p0':'','cond':'a'}); N=api('/new',{})
def res(i,win='true'): return "{game:'throw',gname:'투호',opp:'햇살식당 사장님',lv:'mid',win:%s,out:'%s',sc:[3,1],detail:'3:1',k:%d}"%(win,'win' if win=='true' else 'lose',i)
def claim(f,g,nm='김민수',win='true'):
    g.wait_for_timeout(5); f.evaluate("GIFT.result("+res(1,win)+");GIFT.claim()"); g.wait_for_timeout(500)
    if f.locator('#gN').count(): f.fill('#gN',nm); f.click('[data-c=ok]'); g.wait_for_timeout(700)
    return txt(f)
def staff(f,g,p): f.fill('#gP',p); f.click('[data-c=staff]'); g.wait_for_timeout(700); return txt(f)
c,st=ctx(b); g=op(c,'?c=101'); f=fg(g); t=claim(f,g); ok('이겨도 마치면 선물 하나(뻥튀기)','뻥튀기' in t and '식혜' not in t and '이긴' not in t,t); ok('기한 보임','까지 쓰세요' in t,t); g.screenshot(path='out/n1.png')
t=staff(f,g,'0000'); ok('틀린 번호 글', f.evaluate("document.querySelector('#gP').placeholder")=='번호가 달라요'); t=staff(f,g,A['staff']); ok('전달','전달 완료' in t and '직원 번호' not in t,t)
t=claim(f,g); ok('두 번째: 손님 말','오늘 선물은 받으셨어요' in t and '상담' not in t and '신청' not in t,t); g.screenshot(path='out/n2.png')
g2=op(c,'?c=102'); f2=fg(g2); t=claim(f2,g2,'김민수','false'); ok('같은 날 다른 가게에서 받음 · 옛 이긴 선물만 있던 가게','두번째집' in t and '떡' in t,t)
c,st=ctx(b); g=op(c,'?c=103'); f=fg(g); ok('선물 안 정함: 선물 글 숨김',f.evaluate("NORI_NOGIFT===true&&getComputedStyle(document.querySelector('.nl-gift')).display==='none'")); f.evaluate("GIFT.result("+res(1)+");GIFT.claim()"); g.wait_for_timeout(300); ok('쿠폰 안 나감','선물 2' not in txt(f) and not txt(f).strip(),txt(f)); g.screenshot(path='out/n3.png')
c,st=ctx(b); g=op(c,'?c=101'); f=fg(g); st['down']=True; t=claim(f,g,'박철수'); ok('끊기면 쿠폰 대신 다시','다시 눌러 주세요' in t and '전달 완료' not in t,t); g.screenshot(path='out/n4.png'); st['down']=False; f.click('[data-c=ok]'); g.wait_for_timeout(700); t=txt(f); ok('이어진 뒤 다시 누르면 나감','받을 수 있어요' in t,t); t=staff(f,g,A['staff']); ok('맞는 번호 먹음','직원 번호' not in t,t)
# 앞서 끊긴 채 나간 옛 쿠폰
c,st=ctx(b); c.add_init_script("if(!localStorage.getItem('nori-recs')){localStorage.setItem('nori-recs',JSON.stringify([{id:'r1767150001111',t:Date.now(),name:'옛손님',seat:'',game:'throw',gname:'투호',win:true,detail:'3:1',tier:'p1',prize:'식혜 한 잔',code:'ABCD',status:'ready',dev:'dolddev1'}]));localStorage.setItem('nori-mine','[\"r1767150001111\"]')}")
g=op(c,'?c=101'); f=fg(g); f.evaluate("GIFT.myBox()"); f.click('.mi button'); g.wait_for_timeout(300); t=staff(f,g,A['staff']); ok('옛 끊긴 쿠폰도 전달됨','직원 번호' not in t,t)
# 장난 10번 · 다른 손님
c,st=ctx(b); g=op(c,'?c=101'); f=fg(g); claim(f,g,'장난')
for i in range(11): staff(f,g,'000%d'%(i%9))
t=txt(f); ok('장난한 휴대폰은 막힘 · 까닭 보임','여러 번 틀렸어요' in t,t)
c,st=ctx(b); g=op(c,'?c=101'); f=fg(g); claim(f,g,'다음손님'); t=staff(f,g,A['staff']); ok('다른 손님은 그대로 전달','직원 번호' not in t,t)
# 기한
c,st=ctx(b); g=op(c,'?c=101'); f=fg(g); claim(f,g,'묵은손님'); rid=f.evaluate("JSON.parse(localStorage['nori-recs'])[0].id"); api('/days',{'d':31}); r=api('/',{'fn':'give','c':'101','dev':'dstaff001','args':[rid,A['staff']]}); ok('31일 뒤 직원 번호로는 안 됨',r['res'].get('msg')=='old',r); r=api('/',{'fn':'give','c':'101','dev':'dstaff001','args':[rid,A['admin']]}); ok('사장님은 전달됨',r['res']['ok'],r); api('/days',{'d':0})
c,st=ctx(b); c.add_init_script("localStorage.setItem('nori-recs',JSON.stringify([{id:'r1767150002222',t:Date.now()-9e9,name:'가',gname:'투호',tier:'p0',prize:'차',code:'ABCD',status:'ready',until:'2026-12-01',ok:1}]));localStorage.setItem('nori-mine','[\"r1767150002222\"]')"); g=op(c,'?c=101'); f=fg(g); f.evaluate("GIFT.myBox()"); f.click('.mi button'); g.wait_for_timeout(300); t=txt(f); ok('지난 쿠폰 화면','기한이 지' in t and '직원 번호' not in t,t); g.screenshot(path='out/n5.png')
# 없는 번호
c,st=ctx(b); g=op(c,'?c=777'); f=fg(g); t=f.evaluate("document.body.innerText"); ok('없는 번호: 다복 안 나옴 · 까닭 보임','다복' not in t and '쓰지 않는 번호' in t,t[:300]); g.screenshot(path='out/n6.png')
# 처음부터 끊긴 채
c,st=ctx(b); st['down']=True; g=op(c,'?c=101'); f=fg(g); f.evaluate("GIFT.result("+res(1)+");GIFT.claim()"); g.wait_for_timeout(500); ok('처음부터 끊김: 다시 하기','다시 하기' in txt(f),txt(f)); st['down']=False; f.click('[data-c=re]'); g.wait_for_timeout(900); ok('이어지면 이름 칸',f.locator('#gN').count()==1,txt(f))
# 사장님
c,st=ctx(b); g=op(c,'?c=103#admin=gift'); g.wait_for_timeout(1200); f=fg(g)
f.evaluate("document.querySelector('.gs.on details').open=true"); f.fill('#aP',N['admin']); f.click('[data-c=in]'); g.wait_for_timeout(900); t=txt(f); ok('선물 설정: 한 칸 · 기한 · 이야기방','놀이를 마치면 받는 선물' in t and '참가 선물' not in t and '쿠폰 쓰는 기한' in t and '이야기방 주소' in t,t); g.screenshot(path='out/n7.png'); f.evaluate("document.querySelector('#sD').scrollIntoView()"); g.screenshot(path='out/n8.png')
f.select_option('#s1','식혜 한 잔'); f.select_option('#sD','7'); f.fill('#sR','https://evil.com/'); f.click('[data-c=sv]'); g.wait_for_timeout(400); ok('다른 주소 막음','uriyagi.kr/ 로 시작' in txt(f)); f.fill('#sR','https://uriyagi.kr/?c=C-0999'); f.click('[data-c=sv]'); g.wait_for_timeout(900); i=api('/',{'fn':'info','c':'103'})['res']; ok('저장됨',i['prize']=='식혜 한 잔' and i['days']==7 and i['room'].endswith('C-0999'),i); ok('바로 선물 켜짐',f.evaluate("NORI_NOGIFT")==False)
f.evaluate("document.querySelector('.gs.on [data-c=bk]').click()"); g.wait_for_timeout(700)
f.evaluate("[...document.querySelectorAll('.gs.on button')].filter(e=>e.textContent.trim().startsWith('상품별'))[0].click()"); g.wait_for_timeout(300); f.evaluate("[...document.querySelectorAll('.gs.on button')].filter(e=>e.textContent.trim()=='우리 사업장 QR')[0].click()"); g.wait_for_timeout(800)
import base64; s=f.evaluate("document.querySelector('#qrP').src"); open('out/n9.png','wb').write(base64.b64decode(s.split(',')[1]))
r=api('/',{'fn':'shopsDl','args':['99887766']})['res']; ok('명단 머리','놀이를 마치면 선물' in r['head'] and not any('이기면' in h for h in r['head']) and r['rows'][0][r['head'].index('놀이를 마치면 선물')]=='뻥튀기 한 봉',r)
r=api('/',{'fn':'shopFile','args':['99887766',[['상호','이기면 선물','참가 선물'],['새집','가','나'],['햇살식당','가','뻥튀기 한 봉']],False,False,'req12345']})['res']; i=api('/',{'fn':'info','c':'104'})['res']; ok('옛 꼴 파일도 받음',i.get('prize')=='나' and r['diff']==0,(r,i))
# 다복 견본
c,st=ctx(b); g=op(c,''); f=fg(g); ok('다복 견본 그대로',f.evaluate("NORI_NOGIFT===false&&document.body.innerText.includes('다복 이야기방')"))
print(sum(T),'/',len(T)); b.close()
