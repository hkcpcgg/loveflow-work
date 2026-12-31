exec(open('pin.py').read().split("print('확인 함수'")[0])
n=sum(not many(api('/',{'fn':'shopsDl','c':'%03d'%(500+i%400),'args':['%08d'%i]})) for i in range(1000)); print('없는 가게 번호를 바꿔 가며 1000번 가운데 견준 것',n); print('같은 번호 하나로만', sum(not many(api('/',{'fn':'shopsDl','c':'','args':['%08d'%i]})) for i in range(100)))
