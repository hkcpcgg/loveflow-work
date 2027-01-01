#!/usr/bin/env python3
# tools/gate/walk_tell.py 시험 · 가짜 gh 로만 돔(실제 알림 없음) · 270101 · 0번 총괄창      python3 tools/gate/test_walk_tell.py
import json, os, shutil, subprocess, sys, tempfile
T = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'walk_tell.py'); D = tempfile.mkdtemp(); good = bad = 0
os.makedirs(D + '/bin'); DB = D + '/db.json'; json.dump([], open(DB, 'w'))
open(D + '/bin/gh', 'w').write('''#!%s -I
import json,sys
p=%r;L=json.load(open(p));a=sys.argv[1:]
bot={'login':'github-actions[bot]','type':'Bot'}
if a[0]=='api':
    assert a[1]=='--paginate' and '--jq' in a; u=a[2].split('?')[0].split('/'); S=[x for x in L if x['open']] if u[-1]=='issues' else L[int(u[-2])-1]['comments']
    for x in S: print(json.dumps({'number':x.get('number'),'title':x.get('title'),'body':x['body'],'pr':False,'who':x['user']['login'],'kind':x['user']['type']}))
elif a[1]=='create': L.append({'number':len(L)+1,'title':a[a.index('-t')+1],'body':sys.stdin.read(),'comments':[],'open':True,'user':bot})
elif a[1]=='comment': L[int(a[2])-1]['comments'].append({'body':sys.stdin.read(),'user':bot})
elif a[1]=='close': L[int(a[2])-1]['open']=False
json.dump(L,open(p,'w'))
''' % (sys.executable, DB)); os.chmod(D + '/bin/gh', 0o755)
def go(*runs):
    o = D + '/o'; shutil.rmtree(o, ignore_errors=True)
    for n, r in enumerate(runs, 1):
        if r is None: continue
        os.makedirs('%s/%d' % (o, n)); json.dump({'R': [{'name': '길%d' % k, 'ok': k not in r, 'why': r[k] if isinstance(r, dict) and k in r else ''} for k in range(12)]}, open('%s/%d/result.json' % (o, n), 'w'))
    r = subprocess.run([sys.executable, '-I', T, o], capture_output=True, text=True, env={**os.environ, 'PATH': D + '/bin:' + os.environ['PATH'], 'RUN': 'https://x/1', 'GH_REPO': 'o/r'}); assert r.returncode == 0, r.stderr
    L = json.load(open(DB)); return L, sum((x['body'] + ''.join(c['body'] for c in x['comments'])).count('@hkcpcgg') for x in L), sum(x['open'] for x in L)
def t(n, y):
    global good, bad
    good += bool(y); bad += not y; print('된다' if y else '안 된다', '|', n)
L, c, o = go([]); t('다 되면 조용함', c == 0 and not L)
L, c, o = go([3], []); t('한 번만 틀리면 안 부름', c == 0 and not L)
L, c, o = go([3], [5]); t('두 번이 서로 다른 길이면 안 부름', c == 0 and not L)
L, c, o = go([3, 4], {3: 'a @someone <b> \n# x'}); t('두 번 다 틀리면 한 번 부름', c == 1 and o == 1 and '길3' in L[0]['body'] and '길4' not in L[0]['body']); t('결과 속 꾸밈과 부름은 지움', '@someone' not in L[0]['body'] and '<b>' not in L[0]['body'])
L, c, o = go([3], [3]); t('같은 흠은 또 안 부름', c == 1)
L, c, o = go([3, 7], [3, 7]); t('흠이 늘면 다시 부름', c == 2 and o == 1)
L, c, o = go([]); t('나으면 닫음', c == 2 and o == 0 and '다시 됨' in L[0]['comments'][-1]['body'])
L, c, o = go([3], [3]); t('닫힌 뒤 또 틀리면 새로 부름', c == 3 and o == 1); go([])
L, c, o = go(); t('한 번 못 걸으면 안 부름', c == 3 and o == 1)
L, c, o = go(); t('두 번 이어 못 걸으면 부름', c == 4); L, c, o = go(); t('계속 못 걸어도 한 번만', c == 4)
L, c, o = go([]); t('다시 걸으면 닫음', o == 0)
L, c, o = go([3]); t('첫 걷기만 틀리고 둘째 결과가 없으면 못 걸음', c == 4)
# 남이 끼어들어도 부름 (그때-0101-18 ①)
L, c, o = go([])
def put(f): L = json.load(open(DB)); f(L); json.dump(L, open(DB, 'w'))
for who in ({'login': 'someone', 'type': 'User'}, {'login': 'github-actions', 'type': 'User'}, {'login': 'other[bot]', 'type': 'Bot'}):
    put(lambda L: L.append({'number': len(L) + 1, 'title': '손님 길이 막힘', 'body': '<!-- walk:%s -->' % sig3, 'comments': [], 'open': True, 'user': who})) if (sig3 := __import__('hashlib').sha256('길3'.encode()).hexdigest()[:12]) else 0
    n = json.load(open(DB)); a = c; L, c, o = go([3], [3]); t('남이 같은 제목의 글을 먼저 열어도 부름 · ' + who['login'], c == a + 1 and len(L) == len(n) + 1)
    k = len(L); put(lambda L: L[k - 1]['comments'].append({'body': '<!-- walk:%s -->' % __import__('hashlib').sha256('길3\n길7'.encode()).hexdigest()[:12], 'user': who}))
    a = c; L, c, o = go([3, 7], [3, 7]); t('남이 댓글에 표시를 적어도 부름 · ' + who['login'], c == a + 1)
    L, c, o = go([]); t('우리 글만 닫고 남의 글은 안 건드림 · ' + who['login'], not L[k - 1]['open'] and not L[k - 2]['comments'] and L[k - 2]['open'])
shutil.rmtree(D); print('된다', good, '· 안 된다', bad); sys.exit(bool(bad))
