#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-wakil.js   (v16.09)
   Ujian pelayar (Playwright): kerusi menteri (Senarai, Peta, 222 kerusi) dalam kad Jemaah Menteri, tetingkap 222 Ahli Parlimen untuk pemain biasa;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Ahli Parlimen v16.09 dilangkau.'); process.exit(0); }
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
  await pg.click('text=Permainan baharu'); await pg.waitForTimeout(1000);
  await pg.selectOption('#s-parti', 'UMNO').catch(() => {}); await pg.waitForTimeout(3000);
  await pg.selectOption('#s-negeri', { index: 1 }); await pg.waitForTimeout(600);
  await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Ahmad Uji'); await pg.fill('#f-umur', '45'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const BOCOR = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t)) { out.push(t); } } }); return out; }, [BM.source, sel]);
  const bocor = async () => pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll('#modal, #panel-pilihanraya').forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && n.parentElement && n.parentElement.offsetParent !== null) { out.push(t); } } }); return out; }, BM.source);
  const bocorK = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement && n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 120)); } } }); return out; }, [BM.source, sel]);
  const SKIP = '.toast-stack,.toast,[class*=toast]{display:none!important}';
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });
  const keKerajaan = async () => { await pg.evaluate(() => document.querySelector('#tab-tindakan').click()); await pg.waitForTimeout(400); await pg.evaluate(() => { const b = document.querySelector('[data-act="tn-sub"][data-v="kerajaan"]'); if (b) { b.click(); } }); await pg.waitForTimeout(500); };
  const EN = process.env.EN === '1', sk = async (n) => { if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  /* pemain biasa: belum ada PRU -> tiada butang; selepas PRU -> tetingkap 222 */
  await pg.evaluate(() => {
    const S = MyPolitikSave, p = S.loadPlayer(), pr = MyPolitikPRU.getPRU(p); p.tahun = 2031; p.bulan = 5; pr.tahunPRU = 2036; pr.bulanPRU = 4;
    pr.sejarah = [{ jenis: 'PARLIMEN', kerusi: p.bahagian, hasil: 'menang', anda: 51.2, majoriti: 1234, tahun: 2031, bulan: 4 }]; pr.status = { jenis: 'MP', kerusi: p.bahagian, sejakTahun: 2031, sejakBulan: 4, kerajaan: true };
    p.kerusiNasional = NusaPaparan.anggarKerusi(p, { tahun: 2031, bulan: 4 }, { pop: 60 }); S.applyEffects({}, { kiraTindakan: false, patch: { tahun: 2031, bulan: 5, pru: pr, kerusiNasional: p.kerusiNasional } });
  });
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  await pg.evaluate(() => { NusaUI.render(); NusaPaparan.render(MyPolitikSave.loadPlayer()); }); await pg.waitForTimeout(300);
  semak(await pg.$('#pp-kerusi [data-wk="buka"]'), 'butang 222 Ahli Parlimen dalam kad kerusi');
  await pg.evaluate(() => document.querySelector('#pp-kerusi [data-wk="buka"]').click()); await pg.waitForSelector('#modal.is-open .wk-l li');
  semak((await pg.$$('#modal .wk-l li')).length === 25, '25 baris pertama');
  semak(!(await pg.$('#modal [data-wk="tab:s"]')), 'tetingkap umum tiada tab Senarai menteri');
  await sk('-modal'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor tetingkap: ' + b.join(' ; ')); }
  await pg.click('#modal [data-wk="lagi"]'); semak((await pg.$$('#modal .wk-l li')).length === 50, 'Tunjuk lagi: 50 baris');
  await pg.fill('#modal [data-wk-cari]', 'ahmad uji'); semak((await pg.$$('#modal .wk-l li')).length === 1 && await pg.$('#modal .wk-l li.is-anda'), 'carian nama pemain: 1 kerusi');
  await pg.fill('#modal [data-wk-cari]', ''); await pg.selectOption('#modal [data-wk-ng]', '3'); semak((await pg.$$('#modal .wk-l li')).length === 14, 'Kelantan: 14 kerusi');
  await pg.click('#modal .wk-l button'); await pg.waitForSelector('#modal .wk svg path'); semak((await pg.$$('#modal .wk path')).length === 222, 'peta 222 kawasan');
  semak(/P\.019/.test(await pg.textContent('#modal .wk-kt')), 'kerusi yang diketik dipapar pada peta'); await sk('-peta-umum'); await pg.keyboard.press('Escape');
  /* menteri: senarai dengan kerusi */
  await pg.evaluate(() => { const S = MyPolitikSave, k = MyPolitikKabinet.getKabinet(S.loadPlayer()); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kesihatan', portfolioId: 'kkm', sejarah: [{ hasil: 'dilantik', tahun: 2031, bulan: 5 }] }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } }); NusaUI.render(); }); await keKerajaan();
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); }
  const K = '.jm-kad [data-wk-kad="jm"]'; await pg.waitForSelector(K + ' .wk-ke');
  const r = await pg.evaluate((k) => { const w = MyPolitikWakil.wakil(MyPolitikSave.loadPlayer()), c = document.querySelector(k); return { b: c.querySelectorAll('.wk-b').length, ke: c.querySelectorAll('.wk-ke').length, anda: w.kabinet.filter((o) => o.anda).length, kad: (c.querySelector('.wk-b.is-anda') || {}).textContent || '', nama: w.kerusi.find((z) => z.anda).nama, lebar: document.documentElement.scrollWidth }; }, K);
  semak(r.b >= 10 && r.b <= 11 && r.ke >= 18, 'senarai utama dengan kerusi: ' + JSON.stringify(r)); semak(r.anda === 1 && r.kad.includes(r.nama) && /1,234/.test(r.kad), 'baris pemain: kerusi dan majoriti sebenar: ' + r.kad); semak(r.lebar <= 420, 'tiada limpahan: ' + r.lebar);
  await pg.evaluate((k) => document.querySelector(k).scrollIntoView(), K); if (process.env.SKRIN) { await (await pg.$(K)).screenshot({ path: process.env.SKRIN + '-senarai.png' }); } if (EN) { const b = await bocorK(K); semak(!b.length, 'BM bocor senarai: ' + b.join(' ; ')); }
  await pg.click(K + ' [data-wk="semua"]'); semak((await pg.$$(K + ' .wk-b')).length === 32, 'senarai penuh 32 baris');
  if (EN) { const b = await bocorK(K); semak(!b.length, 'BM bocor senarai penuh: ' + b.join(' ; ')); }
  await pg.click(K + ' .wk-b:nth-child(4) .wk-ke'); await pg.waitForSelector(K + ' svg path.is-ini'); semak((await pg.$$(K + ' path.is-mn')).length > 15, 'kerusi menteri diserlahkan'); await pg.waitForTimeout(200); await sk('-peta');
  if (EN) { const b = await bocorK(K); semak(!b.length, 'BM bocor peta: ' + b.join(' ; ')); }
  await pg.click(K + ' [data-wk="tab:a"]'); await pg.selectOption(K + ' [data-wk-blok]', 'MN'); await pg.waitForTimeout(100); const n = parseInt(await pg.textContent(K + ' [data-wk-jadual] .note'), 10); semak(n >= 60 && n <= 62, 'tapisan menteri dan timbalan: ' + n); await sk('-222');
  if (EN) { const b = await bocorK(K); semak(!b.length, 'BM bocor 222: ' + b.join(' ; ')); }
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Ahli Parlimen v16.09.');
})().catch((e) => { console.error(e); process.exit(1); });
