#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-bersama.js   (v16.15)
   Ujian pelayar (Playwright): BERSAMA: menu Lain-lain, pendaftaran tanpa sayap, tugasan Kancil, pasukan, temu duga calon, tab Pemilihan / Mesyuarat / Struktur;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian BERSAMA v16.15 dilangkau.'); process.exit(0); }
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
  await pg.click('[data-gab=LAIN]'); await pg.waitForTimeout(300); await pg.click('[data-parti=BERSAMA]'); await pg.waitForTimeout(3500);
  semak(await pg.evaluate(() => document.querySelector('#sayap-grid').closest('fieldset').hidden), 'pilihan sayap disembunyikan'); semak(/Kancil/.test(await pg.textContent('#h-parti')), 'petunjuk parti'); await pg.selectOption('#s-negeri', { label: 'Selangor' }); await pg.waitForTimeout(600);
  await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Ahmad Uji'); await pg.fill('#f-umur', '30'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const BOCOR = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t)) { out.push(t); } } }); return out; }, [BM.source, sel]);
  const bocor = async () => pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll('#modal, #panel-pilihanraya').forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && n.parentElement && n.parentElement.offsetParent !== null) { out.push(t); } } }); return out; }, BM.source);
  const bocorK = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement && n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 120)); } } }); return out; }, [BM.source, sel]);
  const SKIP = '.toast-stack,.toast,[class*=toast]{display:none!important}';
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });
  const EN = process.env.EN === '1', sk = async (n, sel) => { if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await (sel ? pg.locator(sel).first() : pg).screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  const tutup = async () => { for (let i = 0; i < 6 && await pg.$('#modal.is-open'); i++) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(350); } };
  const tab = async (t, sub, act) => { await pg.evaluate((x) => { const b = document.querySelector('#tab-' + x); if (b) { b.click(); } }, t); await pg.waitForTimeout(350); if (sub) { await pg.evaluate(([a, s]) => { const b = document.querySelector('[data-act="' + a + '"][data-v="' + s + '"]'); if (b) { b.click(); } }, [act, sub]); await pg.waitForTimeout(350); } };
  const bersih = async (sel, n) => { if (EN) { await pg.waitForTimeout(350); const b = await bocorK(sel); semak(!b.length, 'BM bocor ' + n + ': ' + [...new Set(b)].join(' ; ')); } };
  const mata = async (n, lain) => { await pg.evaluate(([m, l]) => { const S = MyPolitikSave, p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ ap: 12, ip: 700, myr: 50000, bersama: Object.assign(MyPolitikBersama.keadaan(p), { mata: m, buat: {} }) }, l || {}) }); MyPolitikBersama.prosesBulan(); NusaUI.render(); }, [n, lain]); await pg.waitForTimeout(350); };
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  const a = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return { pt: p.parti, sy: p.sayap, logo: (document.querySelector('img.brand__img') || {}).src || '' }; }); semak(a.pt === 'BERSAMA' && a.sy === 'utama', 'profil: ' + JSON.stringify(a));
  await mata(0); await tab('tindakan', 'parti', 'tn-sub'); semak(await pg.locator('#panel-tindakan .bsm-tg').count() === 3, 'tiga tugasan'); await pg.click('[data-bsm="tugas:jelajah"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return p.bersama.mata === 55 && p.bersama.kekuatan === 13 && p.ap === 10; }), 'jelajah: +55 mata, Kekuatan +1, 2 AP'); semak(await pg.isDisabled('[data-bsm="tugas:jelajah"]'), 'sekali sebulan'); await bersih('#panel-tindakan .bsm', 'kad ahli');
  await mata(640); await pg.click('[data-bsm="pasukan:kempen"]'); await pg.waitForTimeout(300); semak(await pg.getAttribute('[data-bsm="pasukan:kempen"]', 'aria-pressed') === 'true', 'pasukan dipilih');
  await pg.click('[data-bsm="temuduga"]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().bersama.temuduga.markah >= 8), 'temu duga'); await bersih('#panel-tindakan .bsm', 'kad calon'); await sk('-tindakan', '#panel-tindakan .bsm-kump');
  await tab('profil', 'parti', 'pf-sub'); await pg.waitForSelector('#panel-profil .bsm'); await bersih('#panel-profil .bsm', 'kad profil'); await sk('-profil', '#panel-profil .bsm'); await tab('profil', 'jawatan', 'pf-sub'); await bersih('#panel-profil .pf-jawatan', 'jawatan'); semak(!(await pg.$('#panel-profil .pf-jawatan .letak-h')), 'tiada mandat perwakilan / letak jawatan');
  await tab('pemilihan'); await bersih('#panel-pemilihan .banner', 'banner pemilihan'); semak(!/Badan Perhubungan/.test(await pg.textContent('#panel-pemilihan')), 'tiada Badan Perhubungan');
  await mata(1200, { tahun: 2029, bulan: 7 }); await tab('pemilihan'); const n = await pg.locator('#panel-pemilihan [data-act="daftar"], #panel-pemilihan [data-act="daftar-tanding"]').count(); await bersih('#panel-pemilihan', 'pemilihan 2029'); await sk('-pemilihan'); semak(/Majlis Pimpinan|Leadership Council/.test(await pg.textContent('#panel-pemilihan')), 'Majlis Pimpinan dipertandingkan ' + n);
  await tab('mesyuarat'); semak(await pg.evaluate(() => MyPolitikMeeting.getKeadaanMesyuarat().peringkat.length) === 1, 'Konvensyen sahaja'); await bersih('#panel-mesyuarat', 'mesyuarat'); await sk('-mesyuarat');
  const um = await pg.evaluate(() => { const w = document.createTreeWalker(document.body, 4); let n; while ((n = w.nextNode())) { const e = n.parentElement; if (/\bUMNO\b|undefined|NaN/.test(n.nodeValue) && !/^(SCRIPT|STYLE)$/.test(e.tagName) && !e.closest('[data-jenama-skip]')) { return n.nodeValue.trim().slice(0, 80); } } return ''; }); semak(um === '', 'teks UMNO / undefined: ' + um);
  await pg.evaluate(() => document.getElementById('btn-struktur').click()); await pg.waitForSelector('#modal.is-open .org-peringkat'); semak(await pg.locator('#modal .org-peringkat').count() === 1 && !(await pg.$('#modal .org-tab')), 'struktur: Pusat sahaja, tiada tab sayap'); await bersih('#modal .modal__box, #modal', 'struktur'); await sk('-struktur'); await tutup();
  semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  for (const t of ['peta', 'dewan', 'pilihanraya', 'tindakan']) { await tab(t); }
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian BERSAMA v16.15.');
})().catch((e) => { console.error(e); process.exit(1); });
