#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-siaran3d.js   (v16.48)
   Ujian pelayar (telefon): Debat calon di TV dan Sidang Kemuncak ASEAN 3D.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-siaran3d.js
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
  /* debat calon di TV */
  await pg.evaluate(() => { NusaMini3D.debatTV('URBAN', 'uji').then((v) => { window.__v = v; }); }); await pg.waitForSelector('.mg'); await enjin(); await pg.keyboard.press('Escape'); await pg.waitForTimeout(200); semak(await p(() => window.__v === undefined && !document.querySelector('.mg')), 'batal sebelum mula');
  await pg.evaluate(() => { NusaMini3D.semasa = null; NusaMini3D.debatTV('URBAN', 'uji').then((v) => { window.__v = v; }); }); await enjin(); await L('tv0'); await K('mula');
  for (let i = 0; i < 3; i++) { await L('tv1' + i); const k = await pg.evaluate((n) => MyPolitikMini.topikTV(MyPolitikSave.loadPlayer(), 'URBAN', 'uji')[n].k, i); await K('j:' + k); if (!i) { await L('tv2'); } await K('henti'); if (!i) { await L('tv3'); } await K(i < 2 ? 'lagi' : 'tutupTV'); }
  await siap('tv4'); semak(await p(() => window.__v && window.__v.nilai === 1 && !!window.__v.k), 'debat: nilai penuh ' + JSON.stringify(await p(() => window.__v)));
  /* sidang ASEAN */
  const ag = { id: 'jerebu', ikon: '🌫️', nama: 'Kawalan jerebu', peluang: 60 };
  await pg.evaluate((a) => { NusaMini3D.semasa = null; NusaMini3D.sidang(a).then((v) => { window.__s = v; }); }, ag); await enjin(); await L('as0'); await K('mula'); await L('as1');
  for (let n = 0; n < 6; n++) { const e = await pg.$('.mg-cip [data-mg^="n:"]'); if (!e) { break; } const idx = Number((await e.getAttribute('data-mg')).slice(2)); await e.click(); if (!n) { await L('as2'); } const k = await pg.evaluate((i) => { const M = MyPolitikMini, x = M.sidangMula(MyPolitikSave.loadPlayer(), 'jerebu', 0.6).g[i]; return M.ASEAN.BIMBANG[x.b].k; }, idx); await K('tw:' + k); if (!n) { await L('as3'); await K('rehat'); } await pg.waitForTimeout(150); }
  await siap('as4'); semak(await p(() => window.__s === 2), 'sidang: penuh ' + await p(() => window.__s)); await pg.evaluate((a) => { NusaMini3D.sidang(a).then((v) => { window.__s = v; }); }, ag); await K('langkau'); await pg.waitForTimeout(200); semak(await p(() => window.__s === null), 'langkau');
  /* tanpa enjin 3D */
  await pg.evaluate((a) => { NusaDewan3D.muat = () => Promise.reject(new Error('x')); NusaMini3D.sidang(a).then((v) => { window.__s = v; }); }, ag); await K('mula'); await K('longgar'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(200); semak(await p(() => typeof window.__s === 'number'), 'tanpa enjin');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Siaran 3D lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
