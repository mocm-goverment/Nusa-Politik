#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-gabungan-sendiri.js   (v16.13)
   Ujian pelayar (Playwright): parti sendiri menyertai gabungan: borang, kad ahli, tuntut kerusi, keluar;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Parti Sendiri v16.13 dilangkau.'); process.exit(0); }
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
    M.mohon({ nm: 'Parti Suara Desa', sk: 'DESA', b: 2, i: 0, w1: 2, w2: 1, a: 0, pl: { t: 0, c: 0, h: 0 }, pj: [0, 1, 2, 5] }); let x = S.loadPlayer().partiSendiri; x.status = 'lulus'; t({ partiSendiri: x }); M.lancar(); return MyPolitikKerusiParti.muat().then(() => { x = S.loadPlayer().partiSendiri; x.kekuatan = 39; M.belumBuka(S.loadPlayer()).slice(0, 2).flatMap((z) => z.senarai.slice(0, 5)).forEach((b) => x.bahagian.push(b.kod));
      const pr = MyPolitikPRU.getPRU(S.loadPlayer()); pr.sejarah = [{ jenis: 'PARLIMEN', kerusi: S.loadPlayer().bahagian, hasil: 'menang', tahun: 2026, bulan: 1 }]; pr.status = { jenis: 'MP', kerusi: S.loadPlayer().bahagian, kerajaan: false }; t({ partiSendiri: x, pru: pr, ap: 12, myr: 200000 }); }); });
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); } await Promise.all([pg.waitForNavigation(), pg.evaluate(() => location.reload())]); await pg.waitForTimeout(2200); await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' }); await tutup();
  const PT = '#panel-tindakan .gs-ahli'; await tab('tindakan', 'parti', 'tn-sub'); await pg.waitForSelector('#panel-tindakan .pse-parti'); semak(await pg.isDisabled('#panel-tindakan [data-gs="buka"]'), 'Kekuatan 39: dikunci');
  await pg.evaluate(() => { const S = MyPolitikSave, x = S.loadPlayer().partiSendiri; x.kekuatan = 46; S.applyEffects({}, { kiraTindakan: false, patch: { partiSendiri: x } }); NusaUI.render(); }); await pg.waitForTimeout(300); await tab('tindakan', 'parti', 'tn-sub');
  await pg.click('#panel-tindakan [data-gs="buka"]'); await pg.waitForSelector('#modal.is-open [data-gs-kad]'); semak(await pg.isDisabled('[data-gs="mohon"]'), 'perlu jawab kuota'); await pg.click('[data-gs="g:PH"]'); await pg.click('[data-gs="q:terima"]'); await pg.waitForTimeout(300); await sk('-mohon'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor mohon: ' + b.join(' ; ')); }
  await pg.click('[data-gs="mohon"]'); await pg.waitForTimeout(500); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().partiSendiri.gp.kod) === 'PH', 'permohonan disimpan'); if (EN) { const b = await bocorK('#panel-tindakan .pse-parti'); semak(!b.length, 'BM bocor menunggu: ' + b.join(' ; ')); }
  const mesej = await pg.evaluate(() => { const S = MyPolitikSave, x = S.loadPlayer().partiSendiri; x.gp.i -= 3; S.applyEffects({}, { kiraTindakan: false, patch: { partiSendiri: x } }); const e = MyPolitikGabunganSendiri.prosesBulan({ rng: () => 0 }); NusaUI.render(); return e[0].mesej; }); semak(/menerima/.test(mesej), mesej);
  await pg.waitForTimeout(400); await tab('tindakan', 'parti', 'tn-sub'); await pg.waitForSelector(PT); await sk('-ahli', PT); await kod('ahli'); if (EN) { const b = await bocorK(PT); semak(!b.length, 'BM bocor ahli: ' + b.join(' ; ')); }
  semak(!(await pg.$('#panel-tindakan [data-pse^="pakat"]')), 'pakatan kerusi disembunyikan'); await pg.click(PT + ' [data-gs="mt"]'); await pg.waitForTimeout(300); semak(await pg.evaluate(() => MyPolitikGabunganSendiri.hubungan(MyPolitikSave.loadPlayer())) === 66, 'Majlis Tertinggi +6');
  await pg.click(PT + ' [data-gs="tuntut"]'); await pg.waitForSelector('#modal.is-open .rd-npc'); await sk('-tuntut'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor tuntut: ' + b.join(' ; ')); }
  for (let i = 0; i < 3 && await pg.$('#modal.is-open [data-pilih="data"]'); i++) { await pg.click('#modal [data-pilih="data"]'); await pg.waitForTimeout(700); } await kod('hasil rundingan'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor hasil: ' + b.join(' ; ')); } await tutup();
  await tab('dewan'); await pg.waitForTimeout(500); await sk('-dewan'); await kod('dewan'); const teks = await pg.evaluate(() => (document.querySelector('#pp-kerusi') || {}).textContent || ''); semak(/Pakatan Harapan/.test(teks), 'kad kerusi: ' + teks.slice(0, 120)); await pg.evaluate(() => { const e = document.querySelector('#pp-kerusi'); if (e) { e.scrollIntoView({ block: 'center' }); } }); await sk('-kerusi');
  await tab('tindakan', 'parti', 'tn-sub'); await pg.click(PT + ' [data-gs="keluar"]'); await pg.waitForSelector('#modal.is-open'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor keluar: ' + b.join(' ; ')); } await pg.click('#modal .btn--danger'); await pg.waitForTimeout(500); semak(await pg.evaluate(() => MyPolitikGabunganSendiri.gab(MyPolitikSave.loadPlayer())) === null, 'keluar');
  semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Gabungan Sendiri v16.13.');
})().catch((e) => { console.error(e); process.exit(1); });
