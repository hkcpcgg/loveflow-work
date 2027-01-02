/* ★ 현재 버전 ▶ std/check/again.js · v1 · 270102 · 0번 총괄창 · [대표 1/2 20:48 · 22:53 「남은 거 오늘 다 완료」] 지난 사고가 다시 나면 올리기를 멈추는 시험
   ① 놀이: 작은 휴대폰에서 첫 안내판의 시작 버튼이 화면 밖으로 나가거나 다른 것에 가려 못 누르는지(1/2 사고 · 놀이 모두)
   ② 카드 만들기: 네 칸을 차례로 열어 옆으로 넘치는 것이 있는지 · 화면 밖으로 잘려 나간 글과 버튼이 있는지
   ③ 편지: 여권번호로 들어간 안쪽의 본문 폭 › tools/check/2_letter.js 를 부름(1/1 사고)
   ④ 결제: 값 서버가 답하지 않을 때 카드가 결제 없이 완성되는지 › std/check/pay-hold.js 를 부름(1/2 사고)
   쓰는 법: node std/check/again.js          모두
            node std/check/again.js nori make  적은 것만(nori · make · letter · pay)
   실제로 담거나 저장하거나 결제하지 않음. 못 보는 것: 실제 휴대폰 · 실제 카카오톡
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = process.env.LF_ROOT || path.resolve(__dirname, '../..'), L = 'https://www.loveflow.ai.kr', ST2 = require('../../tools/check/2_step.js');
const pick = process.argv.slice(2), want = k => !pick.length || pick.includes(k);
const TY = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
let bad = 0, n = 0; const ok = (v, t) => { n++; if (!v) { bad++; console.log('✗ 틀림 | ' + t); } else if (process.env.ALL) { console.log('통과 | ' + t); } };
const serve = c => c.route('**/*', r => {
  const u = new URL(r.request().url()); if (u.hostname !== 'www.loveflow.ai.kr') { return r.abort(); }
  let f = decodeURIComponent(u.pathname); if (f.endsWith('/')) { f += 'index.html'; } const x = path.join(ROOT, f);
  if (!fs.existsSync(x) || fs.statSync(x).isDirectory()) { return r.fulfill({ status: 404, body: '' }); }
  return r.fulfill({ body: fs.readFileSync(x), contentType: TY[path.extname(x)] || 'application/octet-stream' });
});
const child = f => new Promise(z => { const t0 = Date.now(), p = cp.spawn(process.execPath, [path.join(ROOT, f)], { env: { ...process.env, LF_ROOT: ROOT }, cwd: ROOT }); let s = ''; p.stdout.on('data', d => s += d); p.stderr.on('data', d => s += d); p.on('error', e => z([1, f + ' 을 못 돌림 ' + e.message])); p.on('close', k => z([k, s.trim() + '\n(' + f + ' · ' + Math.round((Date.now() - t0) / 1000) + '초)'])); });
(async () => {
  const b = await chromium.launch(), ctx = async (w, h) => { const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul' }); await serve(c); return c; };
  const kids = []; if (want('letter')) { kids.push(child('tools/check/2_letter.js')); } if (want('pay')) { kids.push(child('std/check/pay-hold.js')); }
  /* ① 놀이 시작 버튼 */
  if (want('nori')) {
    const Q = []; for (const k of fs.readdirSync(path.join(ROOT, 'nori/play')).filter(k => fs.existsSync(path.join(ROOT, 'nori/play', k, 'index.html')))) { for (const s of [[320, 520], [360, 560], [360, 640]]) { Q.push([k, ...s]); } }
    await Promise.all([1, 2, 3].map(async () => { while (Q.length) { const [k, w, h] = Q.shift(), c = await ctx(w, h), p = await c.newPage();
      try { await p.goto(L + '/nori/play/' + k + '/', { waitUntil: 'domcontentloaded' });
        let v = null; for (let i = 0; i < 20; i++) { await p.waitForTimeout(200); v = await p.evaluate(() => { const g = document.getElementById('btnStart'), q = document.getElementById('pIntro'); if (!g || !q || q.classList.contains('hidden')) { return { no: 1 }; } const r = g.getBoundingClientRect(), x = r.left + r.width / 2, hit = y => { const e = document.elementFromPoint(x, y); return !!e && (e === g || g.contains(e)); }; return { top: Math.round(r.top), low: Math.round(r.bottom), h: innerHeight, ok: r.width > 40 && r.top >= 0 && r.bottom <= innerHeight + 1 && hit(r.top + 6) && hit(r.bottom - 6) }; }); if (i > 4 && v.ok) { break; } }
        ok(!v.no && v.ok, '놀이 시작 버튼 | ' + k + ' | 폭 ' + w + ' 높이 ' + h + ' | ' + (v.no ? '시작 버튼이 없음' : '버튼 아래끝 ' + v.low + ' · 화면 ' + v.h));
      } catch (e) { ok(false, '놀이 시작 버튼 | ' + k + ' | 못 엶 ' + e.message.split('\n')[0].slice(0, 80)); } await c.close(); } }));
  }
  /* ② 카드 만들기 옆 넘침 */
  const WIDE = () => { const W = document.documentElement.clientWidth, o = []; if (document.documentElement.scrollWidth > W + 1) { o.push('화면이 옆으로 밀림 ' + document.documentElement.scrollWidth + 'px'); }
    for (const e of document.querySelectorAll('button,a,input,textarea,p,h1,h2,h3,b,span,label,img,canvas')) { const r = e.getBoundingClientRect(), c = getComputedStyle(e); if (r.width < 2 || r.height < 2 || c.visibility === 'hidden' || +c.opacity < .05 || !(r.right > W + 2 || r.left < -2)) { continue; }
      let z = e.parentElement, roll = c.position === 'fixed'; while (z && z !== document.body && !roll) { const s = getComputedStyle(z); if (/auto|scroll/.test(s.overflowX) || s.transform !== 'none' || z.getAttribute('aria-hidden') === 'true') { roll = true; } z = z.parentElement; } if (!roll) { o.push((e.innerText || e.placeholder || e.className || e.tagName).toString().trim().replace(/\s+/g, ' ').slice(0, 24) + ' ' + Math.round(r.left) + '~' + Math.round(r.right)); } }
    return o.slice(0, 3).join(' / '); };
  if (want('make')) {
    await Promise.all([320, 360, 390].map(async w => { for (const q of ['one=1&art=pn45', 'one=1&art=pn45&ev=gift26']) { const c = await ctx(w, 700), p = await c.newPage(), T = '카드 만들기 | 폭 ' + w + (/gift/.test(q) ? ' · 선물권' : '') + ' | ';
      if (/gift/.test(q)) { await p.addInitScript(() => { const D = Date, d = D.parse('2026-12-29T10:00:00+09:00') - D.now(); window.Date = class extends D { constructor(...a) { if (a.length) { super(...a); } else { super(D.now() + d); } } static now() { return D.now() + d; } }; }); }
      try { await p.goto(L + '/card/make.html?' + q, { waitUntil: 'domcontentloaded' }); await p.locator('.oS.on').first().waitFor({ timeout: 15000 }); await p.waitForTimeout(1800);
        const see = async k => { const at = await ST2.at(p), v = await p.evaluate(WIDE); ok(at === k, T + k + ' 칸까지 감(지금 ' + at + ')'); ok(!v, T + k + ' 칸 | 옆으로 넘침 ' + v); };
        await see('who'); await p.locator('.oS.on button:visible', { hasText: '가족' }).first().click(); await p.waitForTimeout(600); await p.locator('.oS.on input[type=text]:visible').first().fill('이정희'); await see('who');
        await ST2.go(p, 'sig'); await see('sig'); await p.fill('#from', '김민수'); await p.waitForTimeout(300);
        await ST2.go(p, 'env'); await see('env'); await ST2.go(p, 'send'); await p.waitForTimeout(600); await see('send');
      } catch (e) { ok(false, T + '중간에 멈춤 ' + e.message.split('\n')[0].slice(0, 90)); } await c.close(); } }));
  }
  await b.close();
  for (const [k, s] of await Promise.all(kids)) { ok(!k, '이어 부른 시험이 틀림'); console.log(s.split('\n').filter(x => k || /\(|틀림|통과 [0-9]/.test(x)).slice(k ? -40 : -3).join('\n')); }
  console.log('지난 사고 시험 | 본 것 ' + n + ' | 틀림 ' + bad); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('✗ 틀림 | ' + e.message.split('\n')[0]); process.exit(1); });
