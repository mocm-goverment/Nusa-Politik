#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-muda.js   (v16.16)
   Ujian pelayar (Playwright): MUDA: pendaftaran, tindakan khas, undian JKEP, janji, tab Pemilihan / Mesyuarat / Struktur;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian MUDA v16.16 dilangkau.'); process.exit(0); }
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
  await set({ tahun: 2027, bulan: 2 }); await tab('tindakan', 'parti', 'tn-sub'); semak(await pg.locator('#panel-tindakan .mud .bsm-tg').count() === 3, 'tiga tindakan khas'); await bersih('#panel-tindakan .mud', 'kad mula');
  for (const x of ['sekolah', 'blok', 'kosong']) { await pg.click('[data-mud="' + x + '"]'); await pg.waitForTimeout(400); }
  semak(await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return p.ap === 6 && p.muda.kekuatan === 7 && !!p.muda.blok && p.jawatan === 'AJK Bahagian'; }), 'sekolah, blok, kekosongan'); await bersih('#panel-tindakan .mud', 'selepas tindakan'); await sk('-tindakan', '#panel-tindakan .bsm-kump');
  await tab('profil', 'parti', 'pf-sub'); await bersih('#panel-profil .mud', 'kad profil'); await sk('-profil', '#panel-profil .mud');
  await set({ tahun: 2029, bulan: 5 }); await tab('pemilihan'); await bersih('#panel-pemilihan', 'pemilihan 2029'); await sk('-pemilihan'); await tab('mesyuarat'); await bersih('#panel-mesyuarat', 'mesyuarat'); await sk('-mesyuarat');
  await jaw('ahli_mkt'); await set({ bulan: 7 }); await tab('tindakan', 'parti', 'tn-sub'); semak(await pg.locator('.mud-undi i').count() === 25, '25 bulatan'); const n0 = await pg.locator('.mud-undi .is-isi').count();
  await pg.click('[data-mud="janji:wilayah"]'); await pg.click('[data-mud="janji:selatan"]'); await pg.waitForTimeout(300); semak(await pg.locator('.mud-undi .is-isi').count() === n0 + 11, 'janji menambah 11 undi'); semak(await pg.isDisabled('[data-mud="janji:utara"]'), 'had dua janji'); await bersih('#panel-tindakan .mud', 'undian JKEP'); await sk('-jkep', '#panel-tindakan .bsm-kump');
  await pg.click('[data-mud="undi"]'); await pg.waitForTimeout(500); await tutup(); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().jawatan) === 'Presiden', 'dipilih Presiden'); await bersih('#panel-tindakan .mud', 'selepas undian'); await sk('-janji', '#panel-tindakan .bsm-kump');
  await pg.click('[data-mud="tunai:wilayah"]'); await pg.waitForTimeout(300); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().muda.hutang.length) === 1, 'janji ditunaikan');
  const um = await pg.evaluate(() => { const w = document.createTreeWalker(document.body, 4); let n; while ((n = w.nextNode())) { const e = n.parentElement; if (/\bUMNO\b|undefined|NaN/.test(n.nodeValue) && !/^(SCRIPT|STYLE)$/.test(e.tagName) && !e.closest('[data-jenama-skip]')) { return n.nodeValue.trim().slice(0, 80); } } return ''; }); semak(um === '', 'teks UMNO / undefined: ' + um);
  await pg.evaluate(() => document.getElementById('btn-struktur').click()); await pg.waitForSelector('#modal.is-open .org-peringkat'); semak(await pg.locator('#modal .org-peringkat').count() >= 2 && !(await pg.$('#modal .org-tab')), 'struktur: Bahagian dan JKEP, tiada tab sayap'); await bersih('#modal .modal__box, #modal', 'struktur'); await sk('-struktur'); await tutup();
  semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  for (const t of ['peta', 'dewan', 'pilihanraya', 'tindakan']) { await tab(t); }
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian MUDA v16.16.');
})().catch((e) => { console.error(e); process.exit(1); });
