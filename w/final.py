# 놀이 62: 360x640 · 긴 상호 · 오류 · 넘침 · 다복 · 시작 버튼이 눌리는지 + 고친 놀이 그림 속도
exec(open('/home/claude/w/who.py').read())
VIS="(()=>{const o=[];const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){if(/다복/.test(n.data)&&!/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName))o.push(n.data.trim().slice(0,30))}return o})()"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); bad=0; N=0
    c,g=go(b,S('행복한 우리마을카페'),.1,None,'?c=205',360,640); g.wait_for_timeout(1300)
    P=g.evaluate("[...document.querySelectorAll('a.g[href^=\"/nori/play/\"]')].map(a=>a.getAttribute('href').split('/')[3])"); G=g.evaluate("[...document.querySelectorAll('.g[data-go]:not(.soon)')].map(b=>b.dataset.go)")
    for t,k in [('p',x) for x in P]+[('g',x) for x in G]:
        g.evaluate("a=>document.querySelector(a[0]=='p'?'a.g[href^=\"/nori/play/'+a[1]+'/\"]':'.g[data-go=\"'+a[1]+'\"]').click()",[t,k]); g.wait_for_timeout(1300); f=fr(g); N+=1
        v=f.evaluate(VIS); ov=f.evaluate("document.documentElement.scrollWidth-innerWidth"); hit=True
        if t=='p':
            hit=f.evaluate("(()=>{const s=document.getElementById('btnStart'),q=s.getBoundingClientRect(),t=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!t&&(t===s||s.contains(t))})()")
            f.evaluate("document.getElementById('btnStart').click()"); g.wait_for_timeout(400); f.evaluate("(document.querySelector('.nb-go')||{click(){}}).click()"); g.wait_for_timeout(900); v+=f.evaluate(VIS)
        if v or ov>0 or not hit or g.err: bad+=1; print('XX',k,v,ov,hit,g.err); g.err.clear()
        try: f.evaluate("window.__noriPlaying=0")
        except Exception: pass
        g.evaluate("document.getElementById('ovBack').click()"); g.wait_for_timeout(120)
    print('놀이',N,'나쁨',bad); c.close(); b.close()
