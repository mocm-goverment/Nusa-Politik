#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-mesyuarat2.js   (v14.79)
   Ujian pelayar (Playwright): Mesyuarat diperluas: draf usul, lobi, bahas interaktif, AJK bulanan, resolusi, minit; EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Mesyuarat dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|kerusi|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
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
  await pg.evaluate(() => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { bulan: 3, ap: 20, myr: 50000, ip: 300, kesetiaan: Object.assign({}, MyPolitikSave.loadPlayer().kesetiaan, { ajk: 90 }) } }); NusaUI.render(); });
  await pg.click('[data-tab="mesyuarat"]:visible'); await pg.waitForTimeout(600);
  semak(!!(await pg.$('.m2-kad')), 'kad Gerak kerja mesyuarat');
  await pg.click('.m2-kad [data-m2="gubal:cawangan"]'); await pg.waitForTimeout(500);
  await pg.click('#modal [data-pilih] >> nth=0'); await pg.waitForTimeout(500);
  await pg.click('#modal [data-pilih="tegas"]'); await pg.waitForTimeout(500);
  semak(await pg.evaluate(() => !!MyPolitikMesyuarat2.getM2(MyPolitikSave.loadPlayer()).draf.cawangan), 'draf usul melalui modal');
  await pg.evaluate(() => { MyPolitikMesyuarat2.cariPenyokong('cawangan', { rng: () => 0 }); MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { bulan: 4, jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', sayap: null, pangkat: 3, tahun: 2026 }] } }); MyPolitikMesyuarat2.prosesBulan({ rng: () => 0.99 }); NusaUI.render(); });
  await pg.waitForTimeout(400);
  semak(!!(await pg.$('.m2-kad [data-m2^="ajk:"]')), 'mesyuarat AJK bulanan');
  await pg.click('[data-act="mula"][data-lvl="cawangan"]'); await pg.waitForTimeout(700);
  semak(!!(await pg.$('[data-m2^="lobi:cawangan:"]')) && !!(await pg.$('[data-m2^="bahas:cawangan:"]')), 'kawalan lobi & bahas dalam usul');
  semak(await pg.evaluate(() => document.body.textContent.indexOf('Usul anda') >= 0), 'usul draf dalam agenda');
  if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await (await pg.$('#panel-mesyuarat')).screenshot({ path: process.env.SKRIN }).catch(() => {}); }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900);
  let b = await bocorK('.m2-kad, .m2-usul, .m2-pindaan, #panel-mesyuarat .item__desc .badge'); semak(b.length === 0, 'EN: BM bocor (panel):\n    ' + b.slice(0, 25).join('\n    '));
  await pg.click('[data-m2^="lobi:cawangan:"][data-m2$=":telefon"] >> nth=0'); await pg.waitForTimeout(500);
  await pg.click('[data-m2^="bahas:cawangan:"] >> nth=0'); await pg.waitForTimeout(500);
  b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (bahas 1):\n    ' + b.slice(0, 12).join('\n    '));
  await pg.click('#modal [data-pilih="pembawa:sokong"]'); await pg.waitForTimeout(500);
  b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (hujah):\n    ' + b.slice(0, 12).join('\n    '));
  await pg.click('#modal [data-pilih="fakta"]'); await pg.waitForTimeout(500);
  await pg.click('#modal [data-pilih="sentimen"]'); await pg.waitForTimeout(500);
  if (await pg.$('#modal.is-open [data-pilih="tenang"]')) { b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (celahan):\n    ' + b.slice(0, 12).join('\n    ')); await pg.click('#modal [data-pilih="tenang"]'); await pg.waitForTimeout(500); }
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().mesyuarat.cawangan.agenda.some((a) => a.status === 'selesai' && a.pilihan && a.pilihan.peranan === 'pembawa')), 'bahas interaktif memutuskan usul');
  await pg.evaluate(() => MyPolitikI18n.setLanguage('MS')); await pg.waitForTimeout(400);
  semak(ralat.length === 0, 'ralat JS: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Ujian Mesyuarat v14.79 lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
