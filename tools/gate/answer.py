#!/usr/bin/env python3
# 답 거르개 v2 · 270101 · 0번 총괄창 · 대표께 드리는 글을 보내기 앞에 돌림 · 12/29 것(총괄창_매일읽는원칙 1-1)을 이어 키움
#   쓰는 법: python3 answer.py 초안.md --win 0 [--open 남은일수] [--next 예약번호 또는 「없음: 까닭」]      걸리면 끝 값 1
#   못 잡는 것: 뜻이 어긋난 답 · 거짓으로 적은 것. 돌리지 않고 보내는 것도 못 막음
import argparse, re, sys
OTHER = {'羊 카드': '2', '양 카드': '2', '羊 영상': '2', '놀이판': '3', '명함': '1', '이야기방': '1', '통합 솔루션': '4', '선물 이용권': '4', '홍보 영상': '6'}
R = [   # (지적, 무엇, 걸리는 글)
 (73, '줄 머리에 빼기', r'(?m)^\s*[-−–] '),
 (224, '「급하지 않음」을 창이 정함', r'급하지 않(음|습니다|아|은)|급한 것은 아니'),
 (122, '기한을 걺', r'(내일|모레|[0-9]+시|[0-9]+일)까지 (회신|답|보내) ?(주|바)'),
 (134, '휴대폰으로 하시라는 안내', r'휴대폰(으로|에서) (눌러|누르|열어|여시|들어가|승인)'),
 (239, '창을 멈추거나 상품을 줄이자는 말', r'(창|상품|작업)[을를]? ?(멈추|줄이|그만두)(자|시죠|기를 권|는 것이 좋)'),
 (8, '잘못만 길게 말함', r'(죄송|제 잘못|잘못했)[\s\S]*(죄송|제 잘못|잘못했)[\s\S]*(죄송|제 잘못|잘못했)'),
 (208, '받는 창을 「이 창」으로', r'(수신|받는 창|붙이실 곳)[^\n]{0,8}이 창'),
 (105, '선물권 한도 이야기를 먼저 꺼냄', r'선물권[^.\n]{0,12}(한도|[0-9]+장까지)'),
 (68, '사람 이름이나 회사 옛 이름', r'농부넷|홍길동'),
]
EN = re.compile(r'(?<![A-Za-z0-9/._-])(branch|commit|merge|push|pull request|PR|deploy|rollback|bug|fix|test|review|issue|main|submit|routes|hash|SHA)(?![A-Za-z0-9/._-])', re.I)


def check(t, win, left, nxt):
    bad = []; box = re.findall(r'```[\s\S]*?```', t); b = re.sub(r'```[\s\S]*?```|https?://\S+|`[^`\n]*`', ' ', t); L = [x for x in b.split('\n') if x.strip()]
    for no, w, r in R:
        m = re.search(r, b)
        if m: bad.append((no, w, m[0][:40].replace('\n', ' ')))
    for m in dict.fromkeys(x[0] for x in EN.finditer(b) if x[0] not in ('Run', )): bad.append((78, '개발 말을 그대로 씀', m))
    for m in re.finditer(r'(?<![0-9A-Za-z])(?=[0-9a-f]*[a-f])(?=[0-9a-f]*[0-9])[0-9a-f]{7,40}(?![0-9A-Za-z])|(총괄|우리|상품|그때|AI|운영|마케)-[0-9]{4}-[0-9]+', b): bad.append((98, '세부 번호는 대장에만', m[0])); break
    if len(L) > 30: bad.append((99, '너무 긺(30줄 넘음)', '%d줄' % len(L)))
    S = [re.sub(r'[^가-힣0-9]', '', x) for x in re.split(r'(?<=[.?!])\s|\n', b)]; S = [x for x in S if len(x) > 14]
    for x in {x for x in S if S.count(x) > 1}: bad.append((98, '같은 말을 두 번', x[:30]))
    if win != '0':
        q = re.sub(r'「[^」\n]*」', ' ', b)   # 버튼 이름과 대표 말씀을 옮긴 것은 다른 창 일이 아님(그때-0101-18 ⑤)
        for k, o in OTHER.items():
            if o != win and k in q: bad.append((250, '다른 창 일을 꺼냄', k)); break
    for s in re.split(r'(?<=[.?!])\s|\n', b):
        if re.search(r'(이상 없|문제 없|모두 정상|다 됐|완료했)', s) and not re.search(r'(걸|열어|돌려|봤|보니|확인|통과|시험)', b): bad.append((59, '「이상 없음」에 무엇을 봤는지가 없음', s.strip()[:40])); break
        if re.search(r'(안 됩니다|못 합니다|[가-힣]*[을할칠릴킬] 수 없습니다|막혀 있습니다)', s) and not re.search(r'(대신|그래서|하면 됩|풀|길은|방법|드리겠|해 주시면|하시면)', b): bad.append((183, '안 된다면서 푸는 길이 없음', s.strip()[:40])); break
    if re.search(r'(이어서|곧|바로|지금부터|나중에|내일)[^.\n]{0,60}(하|짓|고치|드리|맡기|넘기|보|올리|묶|시작하)겠습니다', b) and not nxt: bad.append((53, '하겠다고 적고 이어 할 예약이 없음', '--next'))
    if left and not nxt: bad.append((246, '남은 일이 있는데 이어 할 예약이 없음', '%d건' % left))
    if re.search(r'(여쭙|정하실|될까요|할까요)', b) and len(re.findall(r'(될까요|할까요|까요)\?', b)) > 2: bad.append((212, '여쭘이 흩어져 있음. 하나로 모을 것', ''))
    if re.search(r'붙여 ?(주|넣)', b) and not box: bad.append((114, '붙이실 글이 상자에 없음', ''))
    for x in box:
        if '발신' in x and not ('수신' in x and re.search(r'수신: ?[^\]\n]*[0-9]번', x)): bad.append((66, '상자에 받는 창 번호가 없음', ''))
    return bad


if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('f'); a.add_argument('--win', default='0'); a.add_argument('--open', type=int, default=0); a.add_argument('--next', default=''); a = a.parse_args()
    B = check(open(a.f, encoding='utf-8').read(), a.win, a.open, a.next)
    for no, w, s in B: print('✗ 지적 %d | %s | %s' % (no, w, s))
    print('답 거르개 · 걸린 것 %d' % len(B)); sys.exit(bool(B))
