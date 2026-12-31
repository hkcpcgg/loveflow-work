from playwright.sync_api import sync_playwright
import json
O='/home/claude/w/look/'
def go(b,res,delay=0,stored=None,q='?c=205',w=360,h=720,keep=None):
    c=keep or b.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
    if not keep:
        c.route('**/*',lambda r: r.continue_() if 'localhost:8811' in r.request.url else r.abort())
        c.add_init_script("(()=>{const of=window.fetch;window.fetch=function(u,o){if(String(u).indexOf('script.google')<0)return of.apply(this,arguments);const i=/\"fn\":\"info\"/.test((o&&o.body)||'');const R=%s;if(R===null)return Promise.reject(new Error('x'));const j=i?{ok:true,res:R}:{ok:true,res:{ok:true}};return new Promise(s=>setTimeout(()=>s(new Response(JSON.stringify(j))),i?%d:0))}})();"%(json.dumps(res),int(delay*1000)))
        if stored: c.add_init_script("if(!localStorage.getItem('nori-shop'))localStorage.setItem('nori-shop',JSON.stringify({s:%s}))"%json.dumps(stored))
    g=c.new_page(); g.err=[]; g.on('pageerror',lambda e:g.err.append(str(e)[:120])); g.goto('http://localhost:8811/nori/'+q); return c,g
S=lambda n:{'ok':True,'plan':'paid','set':{'shop':{'s':n}}} if n else {'ok':True,'plan':'free','set':None}
fr=lambda g: next((x for x in g.frames if x.url=='about:srcdoc'),None)
