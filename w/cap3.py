import sys,re,base64
from playwright.sync_api import sync_playwright
HOOK="""(()=>{delete window.AudioContext;delete window.webkitAudioContext;const P=CanvasRenderingContext2D.prototype,emo=/\\p{Extended_Pictographic}/u;
const ft=P.fillText,rr=P.roundRect,bp=P.beginPath,fi=P.fill,st=P.stroke;P.fillText=function(t,...a){if(emo.test(t)&&!/[가-힣]/.test(t))ft.call(this,t,...a)};P.strokeText=function(){};
P.beginPath=function(){this.__x=0;bp.call(this)};P.roundRect=function(x,y,w,h,...r){if(h>=17&&h<=27&&w>=20||(w>=84&&w<=170&&h>=60&&h<=140&&this.fillStyle.length>7))this.__x=1;rr.call(this,x,y,w,h,...r)};P.fill=function(...a){if(!this.__x)fi.apply(this,a)};P.stroke=function(...a){if(!this.__x)st.apply(this,a)}})()"""
# 이름표 꼬리(둥근 것)도 안 그림
HOOK=HOOK.replace("P.fill=function","const bz=P.bezierCurveTo;P.bezierCurveTo=function(a,b,c,d,e,f){if(Math.abs(Math.abs(c-a)-6)<.01&&Math.abs(b-d)<.01&&b>f+7&&b<f+10)this.__x=1;bz.call(this,a,b,c,d,e,f)};P.fill=function")
with sync_playwright() as p:
    for k in sys.argv[1].split(','):
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        c=b.new_context(viewport={'width':480,'height':760},device_scale_factor=3,is_mobile=True,has_touch=True); c.add_init_script(HOOK)
        def h(r):
            u=r.request.url
            if 'localhost:8811' not in u: return r.abort()
            if '/engine.js' in u:
                t=r.fetch().text(); t=re.sub(r'Math\.min\((2|2\.5|1\.5|3), ?((?:window\.)?devicePixelRatio)',r'Math.min(3,\2',t); return r.fulfill(status=200,content_type='text/javascript',body=t)
            r.continue_()
        c.route('**/*',h); g=c.new_page(); err=[]; g.on('pageerror',lambda e:err.append(str(e)[:80]))
        g.goto(f'http://localhost:8811/nori/play/{k}/'); g.wait_for_timeout(1500); g.evaluate("document.getElementById('btnStart').click()"); g.wait_for_timeout(700); g.evaluate("(document.querySelector('.nb-go')||{click(){}}).click()")
        g.evaluate("""()=>{const ev=(id,t)=>{const e=document.getElementById(id);if(e)e.dispatchEvent(new PointerEvent(t,{bubbles:true,pointerId:1}))};const B=[...document.querySelectorAll('button')].filter(e=>{const r=e.getBoundingClientRect();return r.top>innerHeight*.72&&r.width>60&&e.id}).map(e=>e.id);let n=0;setInterval(()=>{const id=B[n++%B.length];ev(id,'pointerdown');setTimeout(()=>ev(id,'pointerup'),260)},330)}""")
        for i in range(20):
            g.wait_for_timeout(1100); u=g.evaluate("(()=>{const c=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0];return c.toDataURL('image/jpeg',.94)})()"); open(f'/home/claude/w/cap/{k}_{i:02d}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
        print(k,err,flush=True); b.close()
