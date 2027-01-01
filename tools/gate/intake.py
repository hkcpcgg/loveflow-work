#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/gate/intake.py · v0.8 시험판 · 270101 · 0번 총괄창 · [대표 1/1 00:19 「시스템으로 막아버릴 수 있는 방안」 · 22:52] 다섯 칸(대표 말씀 · 근거 · 있는 것에서 찾음 · 대 본 지적 · 못 본 것)이 비면 못 냄 · [대표 1/1 21:58 「2번이 검수를 해. 3번이 포괄적 확인을 해서 1번으로 다시 돌려주면」 · 20:31 「다른 노는 창에서 바로 받아」] 창 셋이 서로 달라야 함: 만든 창 › 검수 창 › 포괄 확인 창 › 만든 창이 올림 · 둘은 손이 빈 창 아무나 · 결제와 개인정보도 셋이 보고 승인 요청에 표시 · 부품 판 번호(?v=)만 바뀐 줄은 결제로 안 침 · 검수 번호가 늘어도 길 표를 다시 안 올림
#   (이전) tools/gate/intake.py · v0.5 시험판 · 261230 · [5번 운영창 운영-1229-16 ② ③] 정한 검수 창과 넓게 볼 창만 받음(owners.json 의 duty) · 결제와 개인정보는 검수 번호 둘 · 넓게 볼 창이 다른 것은 한 묶음에 못 넣음 · (이전) v0.4 · [대표 12/29 16:35 「검수 끝난 거를 포괄적 개념에서 한 번 더 확인하고 승인을 내는 장치」] 만든 창 · 검수한 창 · 넓게 본 창이 모두 달라야 하고, 고친 것이 닿는 길(wide.py)마다 답이 있어야 묶음 · (이전) v0.3 · [대표 12/29 10:54 「담당이 정해지면 시스템화」] 만든 창(by)과 파일 담당(owners.json)이 다르면 멈춤 · 담당 창의 대장 번호(ok)가 있으면 그 창 몫까지 받음 · (이전) v0.2 · 261228 · 0번 총괄창 · 막는 시험 3 · 5단계 · 목록 지문 더함(본판이 바뀌어도 닫은 것 · 합친 것을 알아보게)
# 하는 일: 작업용 저장소에 올라온 것 가운데 「낼 것 목록」에 적힌 가지만 가져와, 지금 main 위에 하나로 묶어 변경안 가지를 만듦.
# 안 하는 일: main 에 올리지 않음 · 가져온 파일을 실행하지 않음 · 허락 안 된 자리는 하나라도 있으면 통째로 멈춤.
# 쓰는 법: intake.py <저장소 폴더> <작업용 저장소 주소> <내용 글을 적을 파일>     끝낸 뒤 가지 이름을 한 줄로 찍음
#          intake.py id <저장소 폴더> <작업용 저장소 주소>     목록 지문만 찍음(비었으면 NOTHING)
#          intake.py ways <저장소 폴더> <작업용 저장소 주소>   넓은 검토 창이 답을 적을 빈 표를 찍음 › 다 적어 submit 가지에 wide.json 으로 둠
import sys, subprocess, json, re, os, hashlib, importlib.util
ONLY_ID, ONLY_WAYS = sys.argv[1] == 'id', sys.argv[1] == 'ways'
REPO, SRC, BODY = (sys.argv[2:4] + [None]) if ONLY_ID or ONLY_WAYS else sys.argv[1:4]
sys.dont_write_bytecode = True   # 부품을 부를 때 저장소 폴더에 딴 파일을 안 남김
_s = importlib.util.spec_from_file_location('wide', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'wide.py')); wide = importlib.util.module_from_spec(_s); _s.loader.exec_module(wide)
OWN = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'owners.json'), encoding='utf-8'))
MAXF, MAXB, MAXQ = 2000, 25 * 1024 * 1024, 12
LOCK = ('.github/', 'tools/gate/', 'CNAME', '.gitmodules', '.gitattributes')   # 대표만 손으로 바꾸는 자리
PAY = re.compile(r'LFPayOne|TossPayments|tosspayments|requestPayment|paymentKey|[?&]cpay=|clientKey|주민등록|계좌번호')
ENV = {**os.environ, 'GIT_CONFIG_NOSYSTEM': '1', 'GIT_TERMINAL_PROMPT': '0', 'LC_ALL': 'C.UTF-8'}


class Stop(Exception):
    pass


def git(*a, inp=None, ok=(0,), raw=False):
    r = subprocess.run(['git', '-C', REPO, '-c', 'core.hooksPath=/dev/null', '-c', 'core.quotePath=false', *a], input=inp, capture_output=True, env=ENV)
    if r.returncode not in ok:
        raise Stop('git %s 안 됨: %s' % (a[0], r.stderr.decode('utf-8', 'replace')[-300:].strip()))
    return r.stdout if raw else r.stdout.decode('utf-8', 'replace').strip()


def clean(t, n):   # 변경안 글에 넣을 말: 꾸밈 · 부름 · 줄바꿈을 못 넣게
    return re.sub(r'\s+', ' ', re.sub(r'[^0-9A-Za-z가-힣 ·.,()「」+/_-]', ' ', str(t))).strip()[:n]


def queue():
    git('fetch', '-q', '--no-tags', '--no-recurse-submodules', SRC, 'refs/heads/submit')
    q = git('rev-parse', 'FETCH_HEAD')
    if int(git('cat-file', '-s', q + ':queue.json')) > 20000:
        raise Stop('낼 것 목록이 너무 큼')
    try:
        L = json.loads(git('show', q + ':queue.json'))['items']
        assert isinstance(L, list) and all(isinstance(i, dict) for i in L)
    except (ValueError, KeyError, TypeError, AssertionError):
        raise Stop('낼 것 목록을 못 읽음')
    if not L:
        return [], q
    if len(L) > MAXQ:
        raise Stop('한 번에 %d건까지' % MAXQ)
    seen = set()
    for i in L:
        b, s, r, t = (i.get(k) for k in ('branch', 'sha', 'review', 'title'))
        if not all(isinstance(v, str) for v in (b, s, r, t)):
            raise Stop('목록 한 줄에 빠진 칸이 있음')
        if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._-]*(/[A-Za-z0-9][A-Za-z0-9._-]*)*', b) or '..' in b or b.endswith('.lock') or len(b) > 80:
            raise Stop('가지 이름이 이상함')
        if not re.fullmatch(r'[0-9a-f]{40}', s):
            raise Stop('%s: 번호가 마흔 글자가 아님' % b)
        if not re.fullmatch(r'[0-9]?[가-힣A-Za-z]{2,6}-[0-9]{4}-[0-9]{2,3}', r):
            raise Stop('%s: 검수 번호가 없음' % b)
        if not isinstance(i.get('by'), str) or i['by'] not in OWN['names']:
            raise Stop('%s: 만든 창 번호(by)가 없음' % b)
        if who(r) is None:
            raise Stop('%s: 검수 번호가 어느 창 것인지 모름' % b)
        if who(r) == i['by']:
            raise Stop('%s: 만든 창(%s번)이 스스로 검수함' % (b, i['by']))
        r2 = i.get('review2')
        if r2 is not None and (not isinstance(r2, str) or not re.fullmatch(r'[0-9]?[가-힣A-Za-z]{2,6}-[0-9]{4}-[0-9]{2,3}', r2) or who(r2) in (None, i['by'], who(r))):   # 더 보고 싶을 때만 적는 칸
            raise Stop('%s: 두 번째 검수(review2)는 만든 창도 첫 검수 창도 아닌 창의 번호여야 함' % b)
        note5(i)
        o = i.get('ok', [])
        if not isinstance(o, list) or len(o) > 6 or not all(isinstance(x, str) and re.fullmatch(r'(%s)-[0-9]{4}-[0-9]{2,3}' % '|'.join(OWN['names'].values()), x) for x in o):
            raise Stop('%s: 담당 창의 대장 번호(ok)가 이상함' % b)
        if set(filter(None, (who(r), who(r2 or '')))) & helped(i):
            raise Stop('%s: 확인 번호(ok)를 준 창은 함께 만든 창이라 이 건을 검수하지 못함' % b)
        if b in seen:
            raise Stop('%s: 두 번 적힘' % b)
        seen.add(b)
    return L, q


FIVE = (('say', '대표 말씀'), ('base', '근거'), ('reuse', '있는 것에서 찾음'), ('past', '대 본 지적'), ('unseen', '못 본 것'))


def note5(i):   # 빈칸이면 못 내는 표 · 지적 모음의 「시험으로 못 막는 것」 가운데 짓기 앞에 찾아볼 것들 · 대표 1/1 00:19 「시스템으로 막아버릴 수 있는 방안」
    b, n = i['branch'], i.get('note')
    if not isinstance(n, dict):
        raise Stop('%s: 다섯 칸(note)이 없음 · %s' % (b, ' · '.join(k for _, k in FIVE)))
    for k, nm in FIVE[:3] + FIVE[4:]:
        v = n.get(k)
        t = re.sub(r'[^0-9A-Za-z가-힣]', '', v) if isinstance(v, str) else ''
        if len(t) < 8 or len(set(t)) < 5 or len(v) > 400:
            raise Stop('%s: 「%s」 칸이 비었거나 너무 짧음' % (b, nm))
    if not re.search(r'(?<![0-9])(1[0-2]|[1-9])(월 ?|/)(3[01]|[12][0-9]|[1-9])일? ?(2[0-3]|[01]?[0-9])(:|시 ?)[0-5]?[0-9](?![0-9])', n['say']):
        raise Stop('%s: 「대표 말씀」에 날짜와 시각이 없음 · 보기: 1/1 21:58 「…」' % b)
    if not re.search(r'[가-힣A-Za-z]{2,6}-[0-9]{4}-[0-9]{2,3}|[A-Za-z0-9_./가-힣-]+\.(md|js|json|html|py)|D-[0-9]+|지적 ?[0-9]+', n['base']):
        raise Stop('%s: 「근거」에 찾아볼 수 있는 자리가 없음 · 대장 번호 · 문서 이름 · 결정 번호 가운데 하나' % b)
    p = n.get('past')
    if not isinstance(p, list) or not 2 <= len(p) <= 30 or not all(type(x) is int and 0 < x < 2000 for x in p) or len(set(p)) != len(p):
        raise Stop('%s: 「대 본 지적」은 서로 다른 지적 번호 둘 이상' % b)


def who(no):   # 대장 번호 › 창 번호
    n = re.sub(r'^[0-9]', '', no.split('-')[0])
    return next((w for w, x in OWN['names'].items() if x == n), None)


VER = re.compile(r'(\.(?:js|css))\?v=[0-9][0-9.]*(?=["\'])')   # 부품 판 번호


def helped(i):   # 자기 몫을 고치게 하거나 넘겨준 창 = 함께 만든 창
    return {who(x) for x in i.get('ok', [])}


def money(i, base, sha, ch):   # 결제 · 개인정보를 건드리나: 자리로 한 번, 바뀐 줄로 한 번
    if any(p == a or (a[-1] == '/' and p.startswith(a)) for _, p in ch for a in OWN['two']):
        return True
    for p in [p for _, p in ch if p.lower().endswith(('.html', '.htm', '.js', '.mjs'))]:
        d = git('diff', '--text', '--no-ext-diff', '--no-textconv', '--no-color', '-U3', base, sha, '--', ':(literal)' + p, raw=True).decode('utf-8', 'replace')
        for h in re.split(r'^@@ .*$', d, flags=re.M)[1:]:   # 바뀐 덩이마다: 위아래 세 줄 안에 결제 줄이 있으면 판 번호 말고 한 글자도 안 달라야 뺌(줄을 옮기거나 둘레의 조건을 바꾼 것도 걸림)
            L = h.split('\n'); old, new = ([VER.sub(r'\1?v=', x[1:]) for x in L if x[:1] in (c, ' ')] for c in '-+')
            if old != new and any(PAY.search(x) for x in old + new):
                return True
    return False


def broad(q, L, W, seal):   # 포괄 확인: 만든 창도 검수한 창도 아닌 셋째 창이 닿는 길을 모두 봤는지
    try:
        if int(git('cat-file', '-s', q + ':wide.json')) > 200000:
            raise Stop('넓은 검토 글이 너무 큼')
        A = json.loads(git('show', q + ':wide.json')); assert isinstance(A, dict)
    except (ValueError, AssertionError):
        raise Stop('넓은 검토 글을 못 읽음')
    except Stop as e:
        raise e if '너무 큼' in str(e) else Stop('넓은 검토가 없음 · 다른 창이 묶음 전체를 한 번 더 봐야 함')
    by, no = A.get('by'), str(A.get('no', ''))
    if not isinstance(by, str) or by not in OWN['names'] or not re.fullmatch(r'[0-9]?[가-힣A-Za-z]{2,6}-[0-9]{4}-[0-9]{2,3}', no) or who(no) != by:
        raise Stop('넓게 본 창과 그 창의 대장 번호가 맞지 않음')
    for i in L:
        if by == i['by']:
            raise Stop('%s: 만든 창(%s번)이 넓은 검토까지 함' % (i['branch'], by))
        if by in (who(i['review']), who(i.get('review2') or '')):
            raise Stop('%s: 검수한 창(%s번)이 포괄 확인까지 함 · 셋째 창이 볼 것' % (i['branch'], by))
        if by in helped(i):
            raise Stop('%s: 확인 번호(ok)를 준 창(%s번)이 넓은 검토까지 함' % (i['branch'], by))
    if A.get('list') != wide_id(L):
        raise Stop('넓은 검토 뒤에 낼 것이 바뀜 · 다시 볼 것')
    if A.get('seal') != seal:
        raise Stop('넓은 검토 뒤에 main 에서 같은 화면의 파일이 바뀜 · 다시 볼 것')
    m = wide.missing(W, A.get('ways'))
    if m:
        raise Stop('넓은 검토에서 안 본 길 %d개 · %s' % (len(m), ', '.join(clean(x, 80) for x in m[:6])))
    return by, no, A['ways']


def list_id(L):   # 가지 · 판 · 검수 번호로만 정함. 본판이 바뀌거나 제목만 고쳐도 그대로임
    return hashlib.sha256(json.dumps(sorted([i['branch'], i['sha'], i['review']] + ([i['review2']] if i.get('review2') else []) for i in L)).encode()).hexdigest()[:16]


def wide_id(L):   # 길 표가 본 것: 가지와 판만. 검수 번호가 나중에 늘어도 본 내용은 같으므로 표를 다시 안 올림
    return hashlib.sha256(json.dumps(sorted([i['branch'], i['sha']] for i in L)).encode()).hexdigest()[:16]


def look(base, sha, name):   # 바뀐 파일만 봄
    out = git('diff-tree', '-r', '-z', '--no-renames', base, sha, raw=True).split(b'\0')
    ch = []
    for k in range(0, len(out) - 1, 2):
        om, nm, _, blob, st = out[k].decode()[1:].split(' ')
        try:
            p = out[k + 1].decode('utf-8')
        except UnicodeDecodeError:
            raise Stop('%s: 파일 이름을 못 읽음' % name)
        low = p.lower()
        if any(low == x.lower() or low.startswith(x.lower()) for x in LOCK):
            raise Stop('%s: 대표만 바꾸는 자리 · %s' % (name, clean(p, 120)))
        if re.search(r'[\x00-\x1f\x7f\\:*?"<>|\u200b-\u200f\u202a-\u202e\u2066-\u2069]', p) or any(q in ('', '.', '..') or q.lower() == '.git' or q != q.strip() for q in p.split('/')):
            raise Stop('%s: 파일 이름이 이상함' % name)
        if st != 'D':
            if nm not in ('100644', '100755'):
                raise Stop('%s: 보통 파일이 아님 · %s' % (name, clean(p, 120)))
            if int(git('cat-file', '-s', blob)) > MAXB:
                raise Stop('%s: 파일이 너무 큼 · %s' % (name, clean(p, 120)))
        ch.append((st, p))
    if not ch:
        raise Stop('%s: 바뀐 것이 없음' % name)
    if len(ch) > MAXF:
        raise Stop('%s: 한 번에 바뀐 파일이 %d개를 넘음' % (name, MAXF))
    return ch


def owned(i, ch):   # 담당이 아닌 창이 고친 파일이 있으면 멈춤 · 넘겨받은 것(ok 번호)과 안 적힌 자리는 요청 글에 보임
    say, none, may = {}, [], {x.split('-')[0]: x for x in i.get('ok', [])}
    for _, p in ch:
        w = next((w for a, w in OWN['files'] if p == a or (p.startswith(a) and a[-1] in '/_')), None)
        if w is None:
            none.append(p)
        elif w != i['by']:
            nm = OWN['names'][w]
            if nm not in may:
                raise Stop('%s: %s번 창이 %s번 창 몫을 고침 · %s' % (i['branch'], i['by'], w, clean(p, 120)))
            say.setdefault(may[nm], []).append(p)
    return say, none


def check(tree, ch):   # 묶은 뒤의 글을 봄 · 실행하지 않음
    for p in ch:
        e = p.rsplit('.', 1)[-1].lower()
        if e not in ('html', 'js', 'css', 'json', 'xml', 'md', 'txt', 'py', 'gs', 'svg'):
            continue
        t = git('show', '%s:%s' % (tree, p), raw=True).decode('utf-8', 'replace')
        if re.search(r'^(<{7} |>{7} |\|{7} )', t, re.M):
            raise Stop('부딪친 자국이 남음 · ' + clean(p, 120))
        if e == 'json':
            try:
                json.loads(t)
            except ValueError:
                raise Stop('json 이 깨짐 · ' + clean(p, 120))
        if e == 'html' and re.search(r'<html[\s>]', t, re.I) and not re.search(r'</html>\s*(<!--.*?-->\s*)*$', t, re.I | re.S):
            raise Stop('화면 끝이 잘림 · ' + clean(p, 120))


def main():
    main_sha = git('rev-parse', 'refs/remotes/origin/main')
    L, q = queue()
    if not L:
        print('NOTHING'); return
    if ONLY_ID:
        print(list_id(L)); return
    head, rows, allp, note, cash = main_sha, [], {}, [], []
    for i in L:
        b, s = i['branch'], i['sha']
        git('fetch', '-q', '--no-tags', '--no-recurse-submodules', SRC, 'refs/heads/' + b)
        tip = git('rev-parse', 'FETCH_HEAD')
        if tip != s:
            raise Stop('%s: 검수한 판(%s)과 지금 판(%s)이 다름' % (b, s[:8], tip[:8]))
        bases = git('merge-base', '--all', main_sha, s, ok=(0, 1)).split()
        if len(bases) != 1:
            raise Stop('%s: main 에서 나온 가지가 아님' % b)
        if bases[0] == s:
            raise Stop('%s: 이미 main 에 있음' % b)
        ch = look(bases[0], s, b)
        say, none = owned(i, ch)
        two = money(i, bases[0], s, ch)
        if two:
            cash.append(clean(b, 80))
        note += ['%s · 다른 창 몫 %d개 · 담당 창 확인 %s' % (clean(b, 80), len(v), k) for k, v in say.items()] + (['%s · 담당 안 적힌 파일 %d개: %s' % (clean(b, 80), len(none), ', '.join(clean(p, 80) for p in none[:8]))] if none else [])
        r = subprocess.run(['git', '-C', REPO, 'merge-tree', '--write-tree', '--name-only', '--no-messages', '--merge-base', bases[0], head, s], capture_output=True, env=ENV)
        if r.returncode == 1:
            raise Stop('%s: 다른 것과 부딪침 · %s' % (b, ', '.join(clean(x, 80) for x in r.stdout.decode('utf-8', 'replace').split('\n')[1:6] if x)))
        if r.returncode:
            raise Stop('%s: 합치기 안 됨' % b)
        tree = r.stdout.decode().split('\n')[0]
        if tree == git('rev-parse', head + '^{tree}'):
            raise Stop('%s: 합쳐도 바뀌는 것이 없음' % b)
        msg = '%s · %s · %s · %s' % (clean(i['title'], 80), clean(b, 80), s[:8], clean(i['review'], 24))
        head = git('commit-tree', tree, '-p', head, '-F', '-', inp=msg.encode())
        allp.update({p: st for st, p in ch})
        rows.append((i, len(ch), sum(1 for st, _ in ch if st == 'D')))
    live = set(git('ls-tree', '-r', '-z', '--name-only', head, raw=True).decode('utf-8', 'replace').split('\0'))
    check(head, [p for p in allp if p in live])
    n = len(git('ls-tree', '-r', '--name-only', main_sha).split('\n'))
    if n - len(live) + 1 > max(50, n // 20):
        raise Stop('지워지는 파일이 너무 많음')
    W, seal = wide.ways(REPO, main_sha, head)
    if ONLY_WAYS:
        print(json.dumps({**wide.form(W, seal, wide_id(L)), 'by': ''}, ensure_ascii=False, indent=1)); return
    wb, wn, wa = broad(q, L, W, seal)
    # 이름은 내용으로 정함: 같은 것을 다시 돌려도 새로 안 만듦
    br = 'bot/release-%s' % git('rev-parse', head + '^{tree}')[:12]
    with open(BODY, 'w', encoding='utf-8') as f:
        if cash:   # 맨 위 첫 줄 · 누르시기 앞에 먼저 보이게(3번 놀이창 그때-0101-14 ②)
            f.write('**결제나 개인정보에 닿음** · 금액과 결제 길을 한 번 더 볼 것 · %s\n\n' % ', '.join(cash))
        f.write('| 무엇 | 만든 창 | 가지 | 판 | 검수 | 바뀐 파일 |\n|---|---|---|---|---|---|\n')
        for i, c, d in rows:
            f.write('| %s | %s번 | %s | %s | %s | %d%s |\n' % (clean(i['title'], 80), i['by'], clean(i['branch'], 80), i['sha'][:8], clean(i['review'] + (' + ' + i['review2'] if i.get('review2') else ''), 50), c, ' (지움 %d)' % d if d else ''))
        for i, _, _ in rows:
            f.write('\n**%s**\n' % clean(i['title'], 80) + ''.join('+ %s: %s\n' % (nm, clean(', '.join(map(str, i['note'][k])) if k == 'past' else re.sub(r'([0-9]):([0-9])', r'\1시 \2', i['note'][k]), 300)) for k, nm in FIVE))
        f.write('\n넓은 검토: %s번 창 · %s · 닿는 길 %d개를 모두 봄\n\n| 닿는 길 | 넓게 본 창이 적은 것 |\n|---|---|\n' % (wb, clean(wn, 24), len(W)))
        f.write(''.join('| %s | %s |\n' % (clean(x, 100), clean(('상관없음 · ' if wa[x]['result'] == 'none' else '') + wa[x]['saw'], 120)) for x in sorted(W)[:80]))
        f.write('\n시작한 main: %s\n묶은 내용 지문: %s\n목록 지문: %s\n' % (main_sha[:12], git('rev-parse', head + '^{tree}')[:12], list_id(L)))
        if note:
            f.write('\n' + ''.join('+ %s\n' % x for x in note))
        gone = [p for p, st in sorted(allp.items()) if st == 'D']
        if gone:
            f.write('\n지워지는 파일: %s\n' % ', '.join(clean(p, 100) for p in gone[:30]))
    git('update-ref', 'refs/heads/' + br, head)
    print(br)


try:
    main()
except Stop as e:
    print('REFUSED: %s' % e, file=sys.stderr); sys.exit(1)
