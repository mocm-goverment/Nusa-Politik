#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-tukar-gabungan.js   (v16.47)
   Ujian pelayar (Playwright): Presiden MUDA: kad gabungan, undian Majlis Tertinggi, tawaran, permohonan, perpindahan, Dewan;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Tukar gabungan v16.47 dilangkau.'); process.exit(0); }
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
  await pg.click('[data-gab=LAIN]'); await pg.waitForTimeout(300); await pg.click('[data-parti=MUDA]'); await pg.waitForTimeout(3500);
  semak(await pg.evaluate(() => document.querySelector('#sayap-grid').closest('fieldset').hidden), 'pilihan sayap disembunyikan'); semak(/JKEP/.test(await pg.textContent('#h-parti')), 'petunjuk parti'); await pg.selectOption('#s-negeri', { label: 'Selangor' }); await pg.waitForTimeout(600);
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
  const set = async (l, mu) => { await pg.evaluate(([l, m]) => { const S = MyPolitikSave, p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ ap: 12, ip: 700, myr: 50000, muda: Object.assign(MyPolitikMuda.keadaan(p), m || {}) }, l || {}) }); NusaUI.render(); }, [l, mu]); await pg.waitForTimeout(350); };
  const jaw = async (k) => { await pg.evaluate((k) => { const S = MyPolitikSave, J = MyPolitikJawatan; S.applyEffects({}, { kiraTindakan: false, patch: J.terapkan(S.loadPlayer(), J.cariDef(k), true) }); NusaUI.render(); }, k); await pg.waitForTimeout(300); };
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  const a = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return { pt: p.parti, sy: p.sayap }; }); semak(a.pt === 'MUDA' && a.sy === 'utama', 'profil: ' + JSON.stringify(a));
  await set({ tahun: 2030, bulan: 2 }); await tab('tindakan', 'parti', 'tn-sub'); semak(/Hanya Presiden/i.test(await pg.textContent('[data-tkg-kad-utama]')) || EN, 'bukan Presiden: dikunci');
  await jaw('presiden'); await set({ reputasi: 80, jawatan: 'Presiden' }); const pr = await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), q = MyPolitikPRU.getPRU(p); q.tahunPRU = 2033; q.bulanPRU = 5; q.sejarah = [{ jenis: 'PARLIMEN', kerusi: p.bahagian, hasil: 'menang', tahun: 2028, bulan: 1 }]; q.status = { jenis: 'MP', kerusi: p.bahagian, kerajaan: false, sejakTahun: 2028, sejakBulan: 1 }; S.applyEffects({}, { kiraTindakan: false, patch: { pru: q, jawatan: 'Presiden' } }); NusaPaparan.kemaskiniKerusi(S.loadPlayer()); NusaUI.render(); return MyPolitikTukarGabungan.semakUmum(S.loadPlayer()); }); semak(pr === '', 'syarat: ' + pr); await pg.waitForTimeout(400);
  await tab('tindakan', 'parti', 'tn-sub'); await pg.waitForTimeout(3500); await tutup(); await bersih('[data-tkg-kad-utama]', 'kad'); await sk('0', '[data-tkg-kad-utama]'); semak(!(await pg.$('[data-tkg="kekal"]')), 'Blok Progresif: tiada pilihan kekal');
  await pg.click('[data-tkg="buka:GAB"]'); await pg.waitForSelector('[data-tkg-kad]'); await pg.click('[data-tkg="hj:kerusi"]'); await bersih('#modal', 'undian'); await sk('1', '[data-tkg-kad]');
  await pg.click('[data-tkg="undi"]'); await pg.waitForTimeout(1000); if (!(await pg.$('#modal [data-tkg="mohon"]'))) { await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), t = JSON.parse(JSON.stringify(p.tg)); t.tunggu = 0; t.undi = { haluan: 'GAB', i: p.tahun * 12 + p.bulan, n: 55 }; S.applyEffects({}, { kiraTindakan: false, patch: { tg: t } }); NusaUI.render(); }); await tutup(); await pg.click('[data-tkg="buka:GAB"]'); await pg.waitForTimeout(400); }
  await pg.click('[data-tkg="g:PH"]'); await pg.click('[data-tkg="q:minta"]'); await bersih('#modal', 'tawaran'); await sk('2', '[data-tkg-kad]'); await pg.click('[data-tkg="mohon"]'); await pg.waitForTimeout(500);
  semak(!!(await pg.$('[data-tkg="batal"]')), 'permohonan dinilai'); await bersih('[data-tkg-kad-utama]', 'dinilai'); await sk('3', '[data-tkg-kad-utama]');
  const ms = await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), t = JSON.parse(JSON.stringify(p.tg)); t.mohon.i -= 3; S.applyEffects({}, { kiraTindakan: false, patch: { tg: t } }); const e = MyPolitikTukarGabungan.prosesBulan({ rng: () => 0.35 }).peristiwa; NusaUI.render(); return e[0] && e[0].mesej; }); semak(/menerima/.test(ms || ''), 'diterima: ' + ms); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikTukarGabungan.kini(MyPolitikSave.loadPlayer())) === 'PH', 'dalam PH'); await bersih('[data-tkg-kad-utama]', 'dalam PH'); await sk('4', '[data-tkg-kad-utama]'); await pg.click('[data-tkg="kekal"]'); await pg.waitForTimeout(300); semak(await pg.isDisabled('[data-tkg="kekal"]'), 'kekal sekali sebulan');
  await tab('dewan'); await bersih('#panel-dewan', 'dewan'); await sk('5'); semak(/PH|Pakatan/.test(await pg.textContent('#panel-dewan')), 'dewan: label PH');
  semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  for (const t of ['peta', 'dewan', 'pilihanraya', 'tindakan']) { await tab(t); }
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Tukar gabungan v16.47.');
})().catch((e) => { console.error(e); process.exit(1); });
