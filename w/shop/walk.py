from playwright.sync_api import sync_playwright
import json,urllib.request,time
def api(path,o): return json.loads(urllib.request.urlopen(urllib.request.Request('http://localhost:8822'+path,data=json.dumps(o).encode())).read())
def ctx(b,net=None,w=360,h=720,s=1):
    c=b.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,device_scale_factor=s); st={'down':False}
    def h_(r):
        u=r.request.url
        if 'localhost:8811' in u: return r.continue_()
        if 'www.loveflow.ai.kr/' in u: return r.continue_(url=u.replace('https://www.loveflow.ai.kr/','http://localhost:8811/')) if False else r.fulfill(response=c.request.get(u.replace('https://www.loveflow.ai.kr/','http://localhost:8811/')))
        if 'script.google' in u:
            if st['down']: return r.abort()
            d=urllib.request.urlopen(urllib.request.Request('http://localhost:8822/',data=r.request.post_data.encode())).read()
            return r.fulfill(status=200,headers={'access-control-allow-origin':'*','content-type':'application/json'},body=d)
        return r.abort()
    c.route('**/*',h_); return c,st
def op(c,q):
    g=c.new_page(); g.err=[]; g.on('pageerror',lambda e:g.err.append(str(e)[:150])); g.goto('http://localhost:8811/nori/'+q); g.wait_for_timeout(1800); return g
def fg(g):
    for f in g.frames:
        try:
            if f.evaluate('!!window.GIFT'): return f
        except Exception: pass
def txt(f): return f.evaluate("(document.querySelector('.gs.on')||{}).innerText||''")
