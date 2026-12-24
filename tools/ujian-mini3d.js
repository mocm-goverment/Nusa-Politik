#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-mini3d.js   (v16.31)
   Ujian pelayar (telefon): enam mini game 3D tab Pemilihan dan Mesyuarat, termasuk tanpa enjin 3D.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-mini3d.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian mini game dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 45, sayap: 'utama', tahunAhli: 10 });
  P.tetap({ parti: 'UMNO', tahun: 2026, bulan: 3, ap: 20, ip: 200, myr: 60000, reputasi: 60, jawatan: 'Ketua Cawangan', jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 4, tahun: 2025 }] });
  const E = g.MyPolitikElection, c = E.senaraiPertandingan(S.loadPlayer()).filter((e) => e.terbuka && e.jenis === 'jawatan')[0]; if (c) { E.daftarBertanding(c.kod); }
  const o = {}; g.localStorage._peta.forEach((v, k) => { o[k] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n) => {
    if (!(await pg.$('.mg'))) { semak(false, 'tiada paparan: ' + n); return; } if (process.env.SKRIN) { await pg.waitForTimeout(700); await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate((src) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector('.mg'), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, BM.replace('nama|', 'nama|lawan|pilih|dewan|usul|blok|undi|sorakan|suara|')); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate(() => { const b = document.querySelector('.mg-bawah'), a = document.querySelector('.mg-atas'), r = b.getBoundingClientRect(), t = a.getBoundingClientRect(); return b.scrollWidth <= b.clientWidth + 1 && r.bottom <= innerHeight && r.top > t.bottom; }), 'susun atur: ' + n);
  };
  const K = async (a) => { await pg.waitForSelector('.mg [data-mg="' + a + '"]:not([disabled])', { timeout: 15000 }); await pg.click('.mg [data-mg="' + a + '"]'); }, siap = async (n) => { await pg.waitForSelector('.mg [data-mg="siap"]', { timeout: 20000 }); await L(n); await K('siap'); await pg.waitForTimeout(300); semak(!(await pg.$('.mg')), 'tutup: ' + n); }, p = (f) => pg.evaluate(f);
  const enjin = () => pg.waitForFunction(() => NusaMini3D.semasa, null, { timeout: 25000 });
  await pg.evaluate(() => { window.__UJI_MINI__ = 1; NusaMini3D.uji = true; NusaMini3D.x = 1; NusaUI.gotoTab('pemilihan'); }); await pg.waitForTimeout(400); await pg.evaluate(() => { document.querySelectorAll('#panel-pemilihan details').forEach((d) => { d.open = true; }); });
  /* pidato: batal sebelum mula tiada kos; kemudian main */
  const ap0 = await p(() => MyPolitikSave.loadPlayer().ap), m0 = await p(() => MyPolitikSave.loadPlayer().pemilihan.kempen.mata); await pg.click('[data-id="pidato_calon"]'); await pg.waitForSelector('.mg'); await enjin(); await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); semak(await p(() => MyPolitikSave.loadPlayer().ap) === ap0, 'batal: tiada kos');
  await pg.evaluate(() => { document.querySelectorAll('#panel-pemilihan details').forEach((d) => { d.open = true; }); }); await pg.click('[data-id="pidato_calon"]'); await L('pidato0'); await K('mula'); await pg.waitForTimeout(300); await L('pidato1'); for (let i = 0; i < 3; i++) { await K('sebut'); await pg.waitForTimeout(400); } await siap('pidato2'); semak(await p(() => MyPolitikSave.loadPlayer().pemilihan.kempen.mata) - m0 === 16, 'mata kempen +16'); semak(await p(() => MyPolitikSave.loadPlayer().ap) === ap0 - 2, 'AP pidato');
  await pg.evaluate(() => { document.querySelectorAll('#panel-pemilihan details').forEach((d) => { d.open = true; }); }); await pg.click('[data-id="santuni_perwakilan"]'); await K('mula'); await L('baris1'); for (let i = 0; i < 5; i++) { const j = await pg.evaluate(() => { const t = document.querySelector('.mg-buih').textContent, s = MyPolitikMini.soalan(MyPolitikSave.loadPlayer(), 0); window.__n = (window.__n || 0); return s[window.__n++].betul; }); await K('j:' + j); if (!i) { await L('baris2'); } await pg.waitForTimeout(350); } await siap('baris3');
  /* mesyuarat: pengerusi */
  await pg.evaluate(() => { const q = MyPolitikSave.loadPlayer(); q.bulan = 4; q.ap = 20; MyPolitikSave.savePlayer(q); const h = MyPolitikMeeting.mulaMesyuarat('cawangan'); window.__h = h.ok ? '' : h.ralat; NusaUI.gotoTab('mesyuarat'); NusaUI.render(); }); await pg.waitForTimeout(400); const bp = await pg.$('[data-mini="pengerusi:cawangan"]'); semak(bp, 'butang pengerusi ' + await p(() => window.__h)); if (bp) { await bp.click(); await K('mula'); await L('cawangan1'); for (let i = 0; i < 4 && !(await pg.$('.mg [data-mg="siap"]')); i++) { await K('o:1'); await pg.waitForTimeout(400); } await siap('cawangan2'); semak(!(await pg.$('[data-mini="pengerusi:cawangan"]')), 'pengerusi sekali sahaja'); }
  /* debat dan PAU terus daripada API */
  await pg.evaluate(() => { NusaMini3D.debat('uji').then((v) => { window.__v = v; }); }); await L('debat0'); await K('mula'); await L('debat1'); for (let i = 0; i < 3; i++) { await K('g:' + i); if (!i) { await L('debat2'); } await pg.waitForTimeout(350); } await siap('debat3'); semak(typeof await p(() => window.__v) === 'number', 'skor debat');
  await pg.evaluate(() => { NusaMini3D.pau('uji', 55).then((v) => { window.__w = v; }); }); await L('pau1'); for (let i = 0; i < 3; i++) { const b = await pg.$('.mg [data-mg^="b:"]:not([disabled])'); if (b) { await b.click(); } } await L('pau2'); await K('undi'); await siap('pau3'); semak(await p(() => window.__w >= 0 && window.__w <= 6), 'blok PAU');
  /* malam kira undi */
  const kj = { kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', tarikh: 't', menang: true, kedudukan: 1, jadual: [{ nama: 'Haziq bin Bakri', undi: 655, pemain: true }, { nama: 'Idris bin Osman', undi: 528 }, { nama: 'Mariam binti Ali', undi: 412 }] };
  await pg.evaluate((k) => { NusaMini3D.kira(k); }, kj); await L('kira0'); await K('mula'); await siap('kira1');
  /* enjin gagal: masih boleh dimainkan */
  await pg.evaluate(() => { NusaDewan3D.muat = () => Promise.reject(new Error('x')); NusaMini3D.pau('uji2', 60).then((v) => { window.__z = v; }); }); await K('undi'); await siap('tanpa3d'); semak(await p(() => window.__z !== undefined), 'tanpa enjin');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Mini 3D lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
