#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-telefon.js   (v16.19)
   Ujian pelayar (Playwright): paparan telefon ringkas dan kerja lebih masa;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian telefon v16.19 dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 420, height: 900 } })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1200);
  await pg.click('[data-gab=PN]'); await pg.waitForTimeout(300); await pg.click('[data-parti=PEJUANG]'); await pg.waitForTimeout(3500);
  semak(/Jerlun/.test(await pg.textContent('#h-parti')), 'petunjuk parti'); await pg.selectOption('#s-negeri', { label: 'Kedah' }); await pg.waitForTimeout(600);
  await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Ahmad Uji'); await pg.fill('#f-umur', '30'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const bocorK = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement && n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 120)); } } }); return out; }, [BM.source, sel]);
  const EN = process.env.EN === '1', sk = async (n) => { if (process.env.SKRIN) { await pg.waitForTimeout(350); await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  const bersih = async (sel, n) => { if (EN) { await pg.waitForTimeout(400); const b = await bocorK(sel); semak(!b.length, 'BM bocor ' + n + ': ' + [...new Set(b)].join(' ; ')); } };
  const set = async (x) => { await pg.evaluate((x) => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: x }); NusaUI.render(); }, x); await pg.waitForTimeout(300); };
  const nampak = (s) => pg.evaluate((s) => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0; }, s);
  const P = () => pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return { ap: p.ap, stress: p.stress, bulan: p.bulan, n: p.jumlahTindakan }; });
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  await pg.setViewportSize({ width: 390, height: 844 }); await pg.waitForTimeout(400);
  await set({ ap: 5, ip: 420, myr: 12345678, stress: 35, nama: 'Muhammad Ammar Hakimi bin Abdul Rahman' });

  // 1. Setiap tab bermula dalam skrin pertama, tiada limpahan mendatar
  for (const t of ['peta', 'profil', 'pemilihan', 'mesyuarat', 'tindakan']) {
    await pg.click('#bottom-nav [data-tab=' + t + ']'); await pg.waitForTimeout(400);
    const u = await pg.evaluate((t) => ({ y: document.getElementById('panel-' + t).getBoundingClientRect().top, l: document.documentElement.scrollWidth }), t);
    semak(u.y > 100 && u.y < 190, 'mula tab ' + t + ' ' + u.y); semak(u.l <= 390, 'limpah ' + t + ' ' + u.l);
  }
  // 2. Bar atas: tiga butang di dalam skrin; butang terapung tiada
  const ba = await pg.evaluate(() => ['#mpa-bar .mpa-btn', '#pp-loceng', '#btn-menu'].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.width > 30 && r.right <= 390 && r.bottom < 56; }));
  semak(ba.every(Boolean), 'bar atas ' + ba); semak(!(await nampak('.tut-fab')) && !(await nampak('main > .tabs')), 'butang ? dan tab atas disorok');
  await pg.click('#pp-loceng'); await pg.waitForTimeout(250); semak(await pg.evaluate(() => { const r = document.getElementById('pp-pop').getBoundingClientRect(); return r.top > 50 && r.top < 80 && r.right <= 390; }), 'pop notifikasi'); await bersih('#pp-pop', 'pop'); await pg.click('#pp-loceng');
  // 3. Kad: ketik = penerangan; butang AP = lakukan
  await bersih('#panel-tindakan .tn-pane[data-sub=utama]', 'tindakan'); await bersih('.dash-profile', 'profil'); await sk('tindakan');
  let a = await P(); const kad = '.tn-kad:not(.is-syor):has(.tn-apc:not([disabled]))';
  await pg.locator(kad + ' .choice__title').first().click(); await pg.waitForTimeout(250);
  semak((await P()).ap === a.ap && await nampak('.choice.is-buka .choice__desc--t'), 'ketik kad menunjukkan penerangan sahaja');
  await pg.locator(kad + ' .tn-apc').first().click(); await pg.waitForTimeout(500); semak((await P()).ap < a.ap, 'butang AP melakukan tindakan');
  for (let i = 0; i < 3 && await pg.$('#modal.is-open'); i++) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); }
  // 4. Kerja lebih masa
  await set({ ap: 3, stress: 35 }); a = await P();
  await pg.click('[data-act=lebih-masa]'); await pg.waitForTimeout(400); await bersih('#modal', 'lebih'); await sk('lebih');
  await pg.click('#modal-kaki .btn--gold'); await pg.waitForTimeout(400); let b = await P(); semak(b.ap === 4 && b.stress === 40, 'lebih masa ' + JSON.stringify(b));
  await pg.click('[data-act=lebih-masa]'); await pg.waitForTimeout(300); await pg.click('#modal-kaki .btn--ghost'); await pg.waitForTimeout(300); semak((await P()).ap === 4, 'batal tidak mengubah');
  await set({ stress: 77 }); semak(await nampak('[data-lebih=letih]') && !(await nampak('[data-act=lebih-masa]')), 'ditutup ketika letih'); await bersih('.lm', 'letih');
  semak(await pg.evaluate(() => { const k = [...document.querySelectorAll('.tn-kad')].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0]; return /Rehat|Rest/i.test(k.textContent); }), 'Rehat di tempat pertama'); await sk('letih'); await set({ stress: 20 });
  // 5. Jalur profil
  semak(!(await nampak('#p-umur')) && !(await nampak('.takwim')), 'butiran tertutup'); await pg.click('#tf-tog'); await pg.waitForTimeout(250);
  semak(await nampak('#p-umur') && await nampak('.takwim') && await nampak('#m-kes') && await nampak('#t-info'), 'butiran dibuka'); await sk('butiran'); await pg.click('#tf-tog');
  await pg.evaluate(() => scrollTo(0, 900)); await pg.waitForTimeout(900); const jm = await pg.evaluate(() => { const r = document.querySelector('.dash-profile').getBoundingClientRect(); return [r.top, r.bottom, scrollY, getComputedStyle(document.querySelector('.dash-profile')).position, document.querySelector('.dash-profile').className]; }); semak(jm[0] < 60 && jm[0] >= 0 && jm[1] > 100, 'jalur melekat ' + jm); await pg.evaluate(() => scrollTo(0, 0));
  // 6. Menu: bahasa, bantuan, muzik
  await pg.click('#btn-menu'); await pg.waitForTimeout(300); await bersih('.menu-tel', 'menu'); await sk('menu'); await pg.click('#tel-bantuan'); await pg.waitForTimeout(400); semak(await nampak('.tut-kodeks.is-open'), 'bantuan dibuka'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(300);
  await pg.click('#btn-menu'); await pg.waitForTimeout(300); await pg.click('#tel-reset'); await pg.waitForTimeout(400); semak(await nampak('#modal.is-open'), 'Reset meminta pengesahan'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); semak(!!(await P()).bulan, 'batal Reset: simpanan kekal');
  // 6b. v16.20: paling banyak 2 notifikasi; mesej yang dibuang masuk loceng, ralat kekal
  await pg.evaluate(() => { document.getElementById('toasts').innerHTML = ''; const N = NusaPaparan; N.toast('AP sudah penuh.', 'ralat'); N.toast('Tiada tindakan untuk dibatalkan.', 'ok'); N.toastImpak('Ziarah Kasih', [{ teks: 'IP +1', kelas: 'g' }]); N.toast('Had undo tahun ini telah habis.', 'ok'); N.toastImpak('Ziarah Kasih', [{ teks: 'IP +2', kelas: 'g' }]); }); await pg.waitForTimeout(400); await sk('notifikasi');
  const nt = await pg.evaluate(() => { const c = [...document.getElementById('toasts').children]; return { n: c.length, ralat: c.some((x) => x.classList.contains('toast--danger')), baharu: /IP \+2/.test(c[c.length - 1].textContent), em: Number(document.querySelector('#pp-loceng em').textContent) }; });
  semak(nt.n === 2 && nt.ralat && nt.baharu && nt.em >= 2, 'had notifikasi ' + JSON.stringify(nt));
  await pg.evaluate(() => { document.getElementById('toasts').innerHTML = ''; }); await pg.click('#pp-loceng'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => document.querySelectorAll('#pp-pop .pp-pop__mesej').length) >= 2, 'mesej dalam loceng'); await bersih('#pp-pop', 'loceng'); await sk('loceng'); semak(await pg.evaluate(() => document.querySelector('#pp-loceng em').hidden), 'angka kosong selepas dibuka'); await pg.click('#pp-loceng');
  // 7. Tutorial pada telefon: setiap langkah bersasar menyorot elemen dalam skrin
  await pg.evaluate(() => { document.querySelectorAll('style').forEach((s) => { if (/tut-kad,\.tut-blok/.test(s.textContent)) { s.remove(); } }); MyPolitikTutorial.mula({ paksa: true }); }); await pg.waitForTimeout(400);
  let langkah = 0;
  for (; langkah < 20 && await pg.$('.tut-kad'); langkah++) {
    const s = await pg.evaluate(() => { const l = document.querySelector('.tut-lubang'), r = l.getBoundingClientRect(); return { ada: l.style.display !== 'none', ok: r.top >= -8 && r.top < 844 && r.height > 10, t: document.querySelector('.tut-kad').textContent.slice(0, 40) }; });
    semak((s.ada && s.ok) || langkah === 0 || /Matlamat|Goal|etika|Ethic|Selamat|Welcome/i.test(s.t), 'tutorial ' + langkah + ' ' + JSON.stringify(s));
    if (process.env.SKRIN && (langkah === 1 || langkah === 4)) { await sk('tut' + langkah); }
    await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(250);
  }
  semak(langkah > 8 && langkah < 20, 'tutorial selesai ' + langkah);
  // 8. Bulan seterusnya dari bar bawah
  await pg.evaluate(() => scrollTo(0, 700)); a = await P(); await pg.click('#btn-tahun'); await pg.waitForTimeout(700);
  for (let i = 0; i < 5 && (await P()).bulan === a.bulan; i++) { const g = await pg.$('#modal.is-open .btn--gold, #modal.is-open .btn--primary'); if (g) { await g.click(); } await pg.waitForTimeout(700); }
  semak((await P()).bulan !== a.bulan, 'bulan maju');
  // 9. Tablet (601 hingga 899px): susun atur lama kekal
  await pg.setViewportSize({ width: 800, height: 900 }); await pg.waitForTimeout(500);
  semak(await nampak('main > .tabs') && await nampak('.takwim') && !(await nampak('.tn-apc')) && !(await nampak('#tf-tog')) && await nampak('#btn-lang'), 'skrin lebar'); semak(await pg.evaluate(() => document.getElementById('pp-loceng').parentNode === document.body && document.getElementById('mpa-bar').parentNode === document.body), 'butang terapung kembali'); await sk('lebar');
  semak(!ralat.length, 'ralat JS: ' + ralat.join(' | ')); await br.close(); srv.close();
  if (gagal.length) { console.error('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); } console.log('Ujian telefon lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
