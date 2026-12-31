from walk import *
import base64
P=sync_playwright().start(); b=P.chromium.launch(executable_path='/usr/bin/google-chrome')
A=json.load(open('a.json')); c,st=ctx(b); g=op(c,'?c=101#admin'); g.wait_for_timeout(1500); f=fg(g); n=[0]
def clk(t):
    r=f.evaluate("t=>{const L=[...document.querySelectorAll('.gs.on button,.gs.on summary,.gs.on a')].filter(e=>e.offsetParent&&e.textContent.trim().startsWith(t));if(!L.length)return 0;L[L.length-1].click();return 1}",t); n[0]+=1; g.wait_for_timeout(900)
    if not r: print('!! 없음:',t)
def shot(k): g.screenshot(path='out/b_%s.png'%k)
clk('선물 안내'); clk('선물 설정'); print('--선물 설정(확인 전)\n',txt(f)); shot('gate')
clk('관리자 번호로 들어가기'); f.fill('#aP',A['admin']); clk('들어가기'); print('--선물 설정\n',txt(f)); shot('gift')
print('창 안 높이',f.evaluate("document.querySelector('.gs.on .sh').scrollHeight"))
clk('저장'); print('저장 글:',f.evaluate("(document.querySelector('[data-c=sv]')||{}).textContent"))
clk('‹'); print('--첫 화면\n',txt(f)); clk('참여 기록'); clk('참여 기록 보기'); print('--참여 기록\n',txt(f)[:1100]); shot('rec')
clk('‹'); clk('상품별 관리'); clk('우리 사업장 QR'); print('--QR\n',txt(f)); shot('qr')
s=f.evaluate("(document.querySelector('#qrP')||{}).src||''")
if s.startswith('data:'): open('out/poster.png','wb').write(base64.b64decode(s.split(',')[1]))
# 포도송이 켠 가게
c,st=ctx(b); g=op(c,'?c=101'); f=fg(g)
print(g.err,'누름',n[0]); b.close()
