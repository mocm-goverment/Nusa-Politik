#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-gabungan-ketua.js   (v16.14)
   Ujian pelayar (Playwright): gabungan yang diketuai pemain: borang, tuntutan, penentu kerajaan, bubar;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Parti Sendiri v16.14 dilangkau.'); process.exit(0); }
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
  const EN = process.env.EN === '1', sk = async (n, sel) => { if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await (sel ? pg.locator(sel).first() : pg).screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  const tutup = async () => { for (let i = 0; i < 6 && await pg.$('#modal.is-open'); i++) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(350); } };
  const tab = async (t, sub, act) => { await pg.evaluate((x) => { const b = document.querySelector('#tab-' + x); if (b) { b.click(); } }, t); await pg.waitForTimeout(350); if (sub) { await pg.evaluate(([a, s]) => { const b = document.querySelector('[data-act="' + a + '"][data-v="' + s + '"]'); if (b) { b.click(); } }, [act, sub]); await pg.waitForTimeout(350); } };
  const kod = async (di) => { const x = await pg.evaluate(() => { const w = document.createTreeWalker(document.body, 4), o = []; let n; while ((n = w.nextNode())) { if (/PSENDIRI/.test(n.nodeValue) && !/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)) { o.push(n.nodeValue.trim().slice(0, 90)); } } return o; }); semak(!x.length, 'kod dalaman terdedah (' + di + '): ' + x.slice(0, 4).join(' ; ')); };
  await pg.evaluate(() => { const S = MyPolitikSave, M = MyPolitikPartiSendiri, t = (o) => S.applyEffects({}, { kiraTindakan: false, pindahan: true, patch: o }); t({ ip: 900, myr: 200000, ap: 12, reputasi: 62 });
    M.mohon({ nm: 'Parti Suara Desa', sk: 'DESA', b: 2, i: 0, w1: 2, w2: 1, a: 0, pl: { t: 0, c: 0, h: 0 }, pj: [0, 1, 2, 5] }); let x = S.loadPlayer().partiSendiri; x.status = 'lulus'; t({ partiSendiri: x }); M.lancar(); return MyPolitikKerusiParti.muat().then(() => { x = S.loadPlayer().partiSendiri; x.kekuatan = 64; M.belumBuka(S.loadPlayer()).slice(0, 2).flatMap((z) => z.senarai.slice(0, 5)).forEach((b) => x.bahagian.push(b.kod));
      const pr = MyPolitikPRU.getPRU(S.loadPlayer()); pr.sejarah = [{ jenis: 'PARLIMEN', kerusi: S.loadPlayer().bahagian, hasil: 'menang', tahun: 2026, bulan: 1 }]; pr.status = { jenis: 'MP', kerusi: S.loadPlayer().bahagian, kerajaan: false }; t({ partiSendiri: x, pru: pr, ap: 12, myr: 200000 }); }); });
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); } await Promise.all([pg.waitForNavigation(), pg.evaluate(() => location.reload())]); await pg.waitForTimeout(2200); await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' }); await tutup();
  const PT = '#panel-tindakan .gs-ketua', leak = async (s, n) => { await kod(n); if (EN) { const b = await bocorK(s); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' ; ')); } }, MO = '#modal .modal__box, #modal'; await tab('tindakan', 'parti', 'tn-sub'); await pg.waitForSelector('#panel-tindakan .pse-parti'); semak(await pg.isDisabled('#panel-tindakan [data-gs="gsbuka"]'), 'Kekuatan 64: dikunci');
  await pg.evaluate(() => { const S = MyPolitikSave, x = S.loadPlayer().partiSendiri; x.kekuatan = 72; S.applyEffects({}, { kiraTindakan: false, patch: { partiSendiri: x } }); NusaUI.render(); }); await pg.waitForTimeout(300); await tab('tindakan', 'parti', 'tn-sub'); await pg.click('#panel-tindakan [data-gs="gsbuka"]'); await pg.waitForSelector('#modal.is-open [data-gs2-kad]');
  await pg.fill('[data-gs-in="nm"]', 'Gabungan Mekar Rakyat'); await pg.fill('[data-gs-in="sk"]', 'desa'); semak((await pg.textContent('[data-gs-er]')).length > 10, 'singkatan parti sendiri ditolak'); await pg.fill('[data-gs-in="sk"]', 'mekar'); await pg.click('[data-gs="gsr:0"]'); semak(await pg.isDisabled('[data-gs="gsdaftar"]'), 'perlu 2 rakan'); await pg.click('[data-gs="gsr:2"]'); await pg.click('[data-gs="gsr:1"]'); semak(await pg.isDisabled('[data-gs="gsr:3"]'), 'maks 3'); semak(await pg.inputValue('[data-gs-in="nm"]') === 'Gabungan Mekar Rakyat', 'nama kekal'); await leak(MO, 'borang'); await sk('-borang');
  await pg.click('[data-gs="gsdaftar"]'); await pg.waitForTimeout(500); await leak('#panel-tindakan .pse-parti', 'menunggu');
  await pg.evaluate(() => { const S = MyPolitikSave, G = MyPolitikGabunganSendiri, x = S.loadPlayer().partiSendiri; x.gsp.i -= 3; S.applyEffects({}, { kiraTindakan: false, patch: { partiSendiri: x, ap: 12 } }); G.prosesBulan({ rng: () => 0 }); G.prosesBulan({ rng: () => 0 }); NusaUI.render(); }); await pg.waitForTimeout(300); await tab('tindakan', 'parti', 'tn-sub'); await pg.waitForSelector(PT); await leak(PT, 'kad'); await sk('-kad', PT);
  await pg.click(PT + ' [data-gs="gsj:terima"]'); await pg.waitForTimeout(300); semak(!(await pg.$(PT + ' [data-gs="gsj:terima"]')), 'tuntutan selesai');
  await pg.evaluate(() => { const S = MyPolitikSave, G = MyPolitikGabunganSendiri, PR = MyPolitikPRU; let pr = PR.getPRU(S.loadPlayer()); for (let i = 0; i < 60; i++) { S.applyEffects({}, { kiraTindakan: false, patch: { tahun: 2031 + i } }); pr.nasional = PR.janaNasional(S.loadPlayer(), pr, { partiPopulariti: 50 }, null, true); S.applyEffects({}, { kiraTindakan: false, patch: { pru: pr } }); if (G.penentu(S.loadPlayer())) { pr.sejarah.push({ jenis: 'PARLIMEN', kerusi: S.loadPlayer().bahagian, hasil: 'menang', tahun: 2031 + i, bulan: S.loadPlayer().bulan }); S.applyEffects({}, { kiraTindakan: false, patch: { pru: pr } }); break; } } NusaGabunganSendiriUI.penentu(); });
  await pg.waitForSelector('#modal.is-open .gs-b'); await pg.waitForTimeout(300); await leak(MO, 'penentu'); await sk('-penentu'); await pg.click('#modal [data-pilih="ph"]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => { const r = MyPolitikPRU.rundingKerajaan('KABINET'); NusaUI.render(); return r.ok && MyPolitikSave.loadPlayer().kerusiNasional.kerajaan; }), 'kerajaan dibentuk');
  await pg.waitForTimeout(1600); await tutup(); await tab('dewan'); await pg.waitForTimeout(400); await kod('dewan'); semak(/MEKAR/.test(await pg.evaluate(() => (document.querySelector('#pp-kerusi') || {}).textContent || '')), 'label gabungan pada kad kerusi'); await tab('tindakan', 'parti', 'tn-sub'); await leak(PT, 'kad selepas PRU'); await sk('-selepas', PT);
  await pg.click(PT + ' [data-gs="gsbubar"]'); await pg.waitForSelector('#modal.is-open .btn--danger'); await leak(MO, 'bubar'); await pg.click('#modal .btn--danger'); await pg.waitForTimeout(500); semak(await pg.evaluate(() => MyPolitikGabunganSendiri.gs(MyPolitikSave.loadPlayer())) === null, 'bubar'); semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Gabungan Ketua v16.14.');
})().catch((e) => { console.error(e); process.exit(1); });
