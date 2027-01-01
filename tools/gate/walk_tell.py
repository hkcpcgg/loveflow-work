#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/gate/walk_tell.py · v0.2 · 270101 · 0번 총괄창 · 자동 작업(github-actions[bot])이 쓴 글과 댓글만 읽음. 공개 저장소라 누구나 같은 제목의 글을 열 수 있음(3번 놀이창이 찾음 · 그때-0101-18) · walk.yml 이 부름 · 걷기 결과를 읽어 틀리면 알림 글을 열고 대표를 부름 · 같은 흠은 한 번만 · 나으면 「다시 됨」을 적고 닫음 · 검수 전
#   두 번 걸어 두 번 다 틀린 길만 흠으로 봄. 결과가 없으면 「못 걸음」. 못 걸음은 두 번 이어질 때만 부름(GitHub 이 잠깐 느린 것과 가림)
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
import hashlib, json, os, re, subprocess, sys
TITLE, OWNER, REPO = '손님 길이 막힘', '@hkcpcgg', os.environ.get('GH_REPO', '')


def clean(t, n=90):   # 걷기 결과는 글로만 다룸: 꾸밈 · 부름 · 줄바꿈을 뺌
    return re.sub(r'\s+', ' ', re.sub(r'[^0-9A-Za-z가-힣 ·.,:()「」›‹+/_?=-]', ' ', str(t))).strip()[:n]


def read(d):   # 걸은 판마다 {길: 본 것}(틀린 것만) · 없으면 None
    out = []
    for n in ('1', '2'):
        try:
            R = json.load(open(os.path.join(d, n, 'result.json'), encoding='utf-8'))['R']
            assert isinstance(R, list) and len(R) >= 10
            out.append({clean(x['name']): clean(x.get('why') or x.get('saw') or x.get('got') or '') for x in R if x.get('ok') is not True})
        except (OSError, ValueError, KeyError, TypeError, AssertionError, AttributeError):
            pass
    return out


def judge(runs):   # 'ok' · 'bad' · 'none'
    if not runs: return 'none', {}
    if any(not r for r in runs): return 'ok', {}
    if len(runs) < 2: return 'none', {}
    both = {k: v for k, v in runs[1].items() if k in runs[0]}
    return ('bad', both) if both else ('ok', {})


def gh(*a, inp=None):
    r = subprocess.run(['gh', *a], input=inp, capture_output=True, text=True)
    if r.returncode: print('알림을 못 보냄:', r.stderr[-200:]); sys.exit(1)
    return r.stdout


def mine(path):   # 우리 자동 작업이 쓴 것만. 사람 이름에는 [ ] 를 못 써서 흉내 낼 수 없음
    out = [json.loads(x) for x in gh('api', '--paginate', path, '--jq', '.[] | {number, title, body, pr: (.pull_request != null), who: .user.login, kind: .user.type} | tojson').splitlines() if x.strip()]
    return [x for x in out if x['who'] == 'github-actions[bot]' and x['kind'] == 'Bot' and not x['pr']]


def main():
    state, bad = judge(read(sys.argv[1])); run = os.environ.get('RUN', '')
    sig = hashlib.sha256('\n'.join(sorted(bad)).encode()).hexdigest()[:12] if bad else state
    it = next((x for x in mine('repos/%s/issues?state=open&per_page=100' % REPO) if x['title'] == TITLE), None)
    if it: it['comments'] = mine('repos/%s/issues/%d/comments?per_page=100' % (REPO, it['number']))
    last = re.findall(r'<!-- walk:([0-9a-z]+) -->', '\n'.join([it['body'] or ''] + [c.get('body') or '' for c in it['comments']])) if it else []
    last = last[-1] if last else ''
    tag = '\n\n실행 기록: %s\n<!-- walk:%s -->' % (run, sig)
    if state == 'ok':
        print('손님 길 모두 됨')
        if it:
            if last != 'none1': gh('issue', 'comment', str(it['number']), '-F', '-', inp='다시 됨. 손님 길을 모두 걸어 보니 틀린 것 없음.' + tag)
            gh('issue', 'close', str(it['number']))
        return
    if state == 'bad':
        t = '%s 실제 사이트에서 손님 길이 막힘 %d곳. 3분 사이에 두 번 걸어 두 번 다 틀림.\n\n%s\n\n만든 창이 먼저 보고, 급하면 「되돌리기」로 앞 판으로 돌아갈 수 있음.' % (OWNER, len(bad), '\n'.join('- %s%s' % (k, ' · ' + v if v else '') for k, v in sorted(bad.items())[:20]))
    elif last in ('none1', 'none2'):
        sig = 'none2'; tag = re.sub(r'walk:\w+', 'walk:none2', tag); t = '%s 손님 길을 두 번 이어 못 걸어 봄. 사이트가 안 열리거나 GitHub 이 막힌 것일 수 있음.' % OWNER
    else:
        sig = 'none1'; tag = re.sub(r'walk:\w+', 'walk:none1', tag); t = '이번 회차는 손님 길을 못 걸어 봄. 다음에도 못 걸으면 대표께 알림.'
    print(t)
    if sig == last: print('같은 흠이라 다시 안 부름'); return
    if it: gh('issue', 'comment', str(it['number']), '-F', '-', inp=t + tag)
    else: gh('issue', 'create', '-t', TITLE, '-F', '-', inp=t + tag)


if __name__ == '__main__': main()
