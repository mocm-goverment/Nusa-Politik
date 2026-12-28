#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-projek-kawasan.js   (v16.42)
   Ujian pelayar (telefon): kad Projek Kawasan (mula, salur, lawat), penyata gaji kadar sebenar dan potongan.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-projek-kawasan.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Projek Kawasan dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ umur: 45, jantina: 'L' }); const L = () => S.loadPlayer(), pr = g.MyPolitikPRU.getPRU(L()), KB = g.MyPolitikKabinet;
  P.tetap({ tahun: 2029, bulan: 4, ap: 20, myr: 60000, ip: 300, reputasi: 65, negeri: 'Selangor', pru: Object.assign({}, pr, { tahunPRU: 2032, status: { jenis: 'MP', kerusi: 'Shah Alam', negeri: 'Selangor', kerajaan: true, sejakTahun: 2028, sejakBulan: 1 }, statusKedua: { jenis: 'ADUN', kerusi: 'Batu Tiga', negeri: 'Selangor', kerajaan: true, sejakTahun: 2028, sejakBulan: 1 } }) });
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(L()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kerja Raya' }), kawasan: Object.assign({}, g.MyPolitikKawasan.getKawasan(L()), { baki: 9500, tahun: 2029, akhir: '2029-4' }), harta: { kerajaanDilihat: true } });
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
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kawasan', true); }); await pg.waitForTimeout(400); await L('mula', '.pk-kad');
  await klik('[data-act="kawasan-projek:kerusi"][data-id="ADUN"]'); semak(/Batu Tiga/.test(await st(() => document.querySelector('.pk-kad').textContent)), 'tukar kerusi'); await klik('[data-act="kawasan-projek:kerusi"][data-id="MP"]');
  await klik('[data-act="kawasan-projek:mula"][data-id="jalan|MP"]'); semak(await st(() => MyPolitikSave.loadPlayer().projekKawasan.aktif.bayar === 9500), 'projek dimulakan'); await L('aktif', '.pk-kad');
  await klik('[data-act="kawasan-projek:lawat"]'); semak(await st(() => MyPolitikSave.loadPlayer().projekKawasan.aktif.lawat > 0), 'lawat'); await st(() => { MyPolitikCalendar.majuBulan(); NusaUI.gotoTab('tindakan'); }); await pg.waitForTimeout(500);
  semak(await st(() => MyPolitikSave.loadPlayer().projekKawasan.aktif.siap === 1), 'maju sebulan'); await klik('[data-act="kawasan-projek:salur"]'); semak(await st(() => MyPolitikSave.loadPlayer().projekKawasan.aktif.bayar === 18000), 'salur penuh'); await L('salur', '.pk-kad');
  await klik('#btn-tahun'); await pg.waitForSelector('#modal.is-open'); const mt = await st(() => document.querySelector('#modal').textContent); if (process.env.D) { console.log(mt.slice(0, 600)); } semak(/16,000/.test(mt), 'gaji Ahli Parlimen dalam pratonton'); await L('penyata', '#modal .pn-modal');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Projek Kawasan lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
