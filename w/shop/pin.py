import json,urllib.request,random
def api(p,o): return json.loads(urllib.request.urlopen(urllib.request.Request('http://localhost:8822'+p,data=json.dumps(o).encode())).read())
T=[]
def ok(n,c,x=''): T.append(bool(c)); print('통과' if c else '★',n,x)
dv=lambda: 'd'+''.join(random.choice('abcdef0123456789') for _ in range(10))
def many(r): return r.get('err')=='many'
api('/props',{'NORI_SHEET_ID':'x'}); A=api('/new',{'s':'가','p0':'차'}); B=api('/new',{'s':'나','p0':'떡'}); D=api('/new',{'s':'다','p0':'떡'})
print('확인 함수',api('/test',{}))
KA=api('/kt',{'c':A['c'],'id':'1234567890'})['kt']; KB=api('/kt',{'c':B['c'],'id':'1234567891'})['kt']
api('/',{'fn':'put','c':A['c'],'dev':dv(),'args':[{'id':'r1767150000001','t':1,'name':'가','gname':'투호','dev':'dabcdef123'}]})
def tries(n,c,fn,mk): return sum(not many(api('/',{'fn':fn,'c':c,'dev':dv(),'args':mk(i)})) for i in range(n))
for nm,fn,mk in (('직원 번호 · 다른 가게 열쇠를 첫 자리에','give',lambda i:[KB,'%04d'%i]),('관리자 번호 · 다른 가게 열쇠를 둘째 자리에','list',lambda i:['%06d'%i,KB]),('관리자 번호 · 이 가게 열쇠를 둘째 자리에','setSettings',lambda i:['%06d'%i,KA])):
    n=tries(300,A['c'],fn,mk); ok(nm+': 300번 가운데 견준 것',n<=30,n); api('/days',{'d':0})
ok('다른 가게 열쇠를 번호 자리에: 자료 안 보임',not api('/',{'fn':'list','c':A['c'],'dev':dv(),'args':[KB]}).get('res',{}).get('ok'))
tries(40,A['c'],'list',lambda i:['%06d'%i]); ok('막힌 동안에도 이 가게 사장님(카카오)은 됨',api('/',{'fn':'list','c':A['c'],'dev':dv(),'args':[KA]})['res'].get('ok') is not False)
ok('막힌 동안 사장님이 선물 전달',api('/',{'fn':'give','c':A['c'],'dev':dv(),'args':['r1767150000001',KA]})['res']['ok'])
ok('다른 가게는 안 막힘',api('/',{'fn':'list','c':D['c'],'dev':dv(),'args':[D['admin']]}).get('ok'))
api('/days',{'d':0}); one=dv(); n=sum(not many(api('/',{'fn':'list','c':D['c'],'dev':one,'args':['%06d'%i]})) for i in range(20)); ok('한 휴대폰은 10번',n==10,n); ok('같은 가게 다른 휴대폰은 됨',not many(api('/',{'fn':'list','c':D['c'],'dev':dv(),'args':[D['admin']]})))
n=sum(not many(api('/',{'fn':'shopsDl','c':'%03d'%(500+i%400),'dev':dv(),'args':['%08d'%i]})) for i in range(300)); r=api('/',{'fn':'shopsDl','c':'555','dev':dv(),'args':['99887766']}); ok('없는 가게 번호로는 대표 번호가 맞아도 안 열림',r.get('res',{}).get('ok') is False,(n,str(r)[:60]))
print(sum(T),'/',len(T))
