#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-ingat-dun.js   (v16.43)
   Ujian pelayar (telefon): senarai ADUN, peringatan mesyuarat dan pendaftaran, susunan tab Mesyuarat.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-ingat-dun.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Ingat dan DUN dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ umur: 45, jantina: 'L' }); const L = () => S.loadPlayer(), pr = g.MyPolitikPRU.getPRU(L()); pr.tahunPRU = 2032; pr.sejarah = [{ jenis: 'DUN', kerusi: 'Batu Tiga', hasil: 'menang', anda: 55, majoriti: 2100, tahun: 2028, bulan: 1 }];
  pr.status = { jenis: 'ADUN', kerusi: 'Batu Tiga', negeri: 'Selangor', kerajaan: true, sejakTahun: 2028, sejakBulan: 1 };
  P.tetap({ tahun: 2029, bulan: 4, ap: 20, myr: 60000, ip: 900, reputasi: 65, negeri: 'Selangor', pru: pr }); P.tetap({ kerusiNasional: g.NusaPaparan.anggarKerusi(L(), { tahun: 2028, bulan: 1 }, { pop: 60 }) });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.kp-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|kerusi|rundingan|tuntut|peluang|hubungan|jawatan|gagal|undi|parti |'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), klik = async (x) => { await st((q) => { document.querySelector(q).click(); }, x); await pg.waitForTimeout(350); };
  await st(() => NusaUI.gotoTab('tindakan')); await pg.waitForTimeout(400); semak((await pg.$$('#ingat-mes [data-ingat]')).length === 3 && !!(await pg.$('[data-ingat="dewan"]')), 'tiga peringatan: ' + await st(() => document.querySelector('#ingat-mes').textContent)); await L('ingat', '#ingat-mes');
  await klik('[data-ingat="mesyuarat"]'); semak(await st(() => !document.querySelector('#panel-mesyuarat').hidden && !document.querySelector('#ingat-mes [data-ingat="mesyuarat"]')), 'ke tab Mesyuarat');
  semak(await st(() => { const b = document.querySelector('#panel-mesyuarat [data-act="mula"]'), k = [...document.querySelectorAll('#panel-mesyuarat section.card')]; return b && k[0].contains(b); }), 'mesyuarat dibuka berada paling atas');
  await klik('[data-ingat="pemilihan"]'); semak(await st(() => !document.querySelector('#panel-pemilihan').hidden), 'ke tab Pemilihan');
  await st(() => { NusaWakilUI.bukaDUN(); }); await pg.waitForSelector('[data-wkd-jadual] li'); await L('dun', '#modal .modal__box, #modal .wk'); semak((await pg.$$('.wk-dn li')).length === 25, '25 baris'); await klik('[data-wkd="lagi"]'); semak((await pg.$$('.wk-dn li')).length === 50, 'tunjuk lagi');
  await pg.fill('[data-wkd-cari]', 'Batu Tiga'); await pg.waitForTimeout(200); semak((await pg.$$('.wk-dn li.is-anda')).length === 1, 'kerusi pemain'); await pg.fill('[data-wkd-cari]', ''); await pg.selectOption('[data-wkd-blok]', { index: 1 }); await pg.waitForTimeout(200); semak(await st(() => new Set([...document.querySelectorAll('.wk-dn li i')].map((x) => x.style.background)).size === 1), 'tapis parti');
  semak(await st(() => NusaPaparan.htmlKerusi(MyPolitikSave.loadPlayer()).indexOf('data-wkd="buka"') > 0), 'butang di kad Kerusi DUN');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Ingat dan DUN lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
