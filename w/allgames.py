# 놀이 안쪽 장면을 모두 찍음
import sys
exec(open('/home/claude/w/who.py').read().split("if __name__")[0])
out=sys.argv[1]; only=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None
import os; os.makedirs(out,exist_ok=True)
TAP="""()=>{const ev=(e,t)=>e.dispatchEvent(new PointerEvent(t,{bubbles:true,pointerId:1}));const B=[...document.querySelectorAll('button')].filter(e=>{const r=e.getBoundingClientRect();return r.top>innerHeight*.7&&r.width>60&&e.id});let n=0;if(B.length)setInterval(()=>{const e=B[n++%B.length];ev(e,'pointerdown');setTimeout(()=>ev(e,'pointerup'),260)},330)}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    c,g=go(b,S('햇살 공방'),.1,None,'?c=205',390,760); g.wait_for_timeout(1200)
    ks=[('p',k) for k in g.evaluate("[...document.querySelectorAll('a.g[href^=\"/nori/play/\"]')].map(a=>a.getAttribute('href').split('/')[3])")]+[('g',k) for k in g.evaluate("[...document.querySelectorAll('.g[data-go]:not(.soon)')].map(b=>b.dataset.go)")]
    for t,k in ks:
        if only and k not in only: continue
        g.evaluate("a=>document.querySelector(a[0]=='p'?'a.g[href^=\"/nori/play/'+a[1]+'/\"]':'.g[data-go=\"'+a[1]+'\"]').click()",[t,k]); g.wait_for_timeout(1000); f=fr(g)
        try:
            if t=='p': f.evaluate("document.getElementById('btnStart').click()"); g.wait_for_timeout(500); f.evaluate("(document.querySelector('.nb-go')||{click(){}}).click()")
            
            if t=='g':
                f.evaluate("(()=>{const b=[...document.querySelectorAll('button')].filter(e=>e.offsetHeight&&/^시작/.test(e.innerText.trim())).pop();b&&b.click()})()"); g.wait_for_timeout(900)
                f.evaluate("(()=>{const b=[...document.querySelectorAll('button')].filter(e=>e.offsetHeight&&/^(알겠어요|확인|시작)/.test(e.innerText.trim())).pop();b&&b.click()})()")
            g.wait_for_timeout(500); f.evaluate(TAP)
            for i,w in enumerate((900,3500,5000) if t=='p' else (900,2500)): g.wait_for_timeout(w); g.screenshot(path=f'{out}/{t}-{k}-{i}.jpg',type='jpeg',quality=80)
        except Exception as e: print('XX',k,str(e)[:100])
        g.evaluate("window.__noriPlaying=0"); 
        try: f.evaluate("window.__noriPlaying=0")
        except Exception: pass
        g.evaluate("document.getElementById('ovBack').click()"); g.wait_for_timeout(200)
    print(len(ks),[k for t,k in ks],g.err); b.close()
