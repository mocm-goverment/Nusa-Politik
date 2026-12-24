#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-bubar-sejarah.js   (v16.36)
   Ujian pelayar (telefon): PM membubarkan Parlimen, sejarah pemimpin, laluan anak, permohonan TPM bagi PBB.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-bubar-sejarah.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian bubar Parlimen dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ umur: 52, jantina: 'L' }); const x = g.MyPolitikPRU.getPRU(S.loadPlayer()), k = JSON.parse(JSON.stringify(g.MyPolitikKeluarga.getK(S.loadPlayer())));
  k.pasangan = k.pasangan || { nama: 'Siti binti Ahmad', j: 'P', lahir: 1980 }; k.anak = [{ id: 'a1', nama: 'Danial bin Harun', j: 'L', lahir: 2014, minat: 24, sayap: null, aras: 0, bimbing: 0, sifat: k.anak && k.anak[0] ? k.anak[0].sifat : 'memberontak', didik: 10, laluan: { perniagaan: 3, masyarakat: 2 } }];
  P.tetap({ tahun: 2029, bulan: 6, ap: 30, myr: 90000, ip: 900, reputasi: 65, keluarga: k, kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }, pru: Object.assign({}, x, { status: { jenis: 'MP', kerusi: 'X', kerajaan: true }, aktif: null, tahunPRU: 2032, bulanPRU: 2, riwayat: [{ tahun: 2027, bulan: 2, jenis: 'PRU' }] }) });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.gp-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|kerusi|rundingan|tuntut|peluang|hubungan|jawatan|gagal|undi|parti |'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a);
  await st(() => { NusaUI.gotoTab('profil'); NusaUI.subProfil('keluarga', true); }); await pg.waitForTimeout(500);
  semak(await st((en) => new RegExp(en ? 'Business path 3' : 'Laluan Peniaga 3').test(document.body.textContent) && new RegExp(en ? 'Activist path 2' : 'Laluan Aktivis 2').test(document.body.textContent), EN), 'laluan anak dipaparkan');
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await pg.waitForTimeout(500);
  await st(() => { document.querySelector('[data-pg="sj"]').open = true; }); await L('sejarah', '[data-pg="sj"]'); semak(await st(() => document.querySelectorAll('[data-pg="sj"] li').length) >= 8, 'senarai pemimpin');
  await st(() => { const b = document.querySelector('[data-pru="exco-tab"][data-id="pm"]'); if (b) { b.click(); } }); await pg.waitForTimeout(300);
  await st(() => { const b = document.querySelector('[data-ppm="tab"][data-id="kuasa"]'); if (b) { b.click(); } }); await pg.waitForTimeout(300);
  semak(await pg.$('[data-pm="bubar"]:not([disabled])'), 'butang bubar'); await st(() => { document.querySelector('[data-pm="bubar"]').closest('.kdn-ag').id = 'uj-b'; }); await L('bubar', '#uj-b');
  await st(() => { MyPolitikPejabatPM.perkenanDarurat = () => true; document.querySelector('[data-pm="bubar"]').click(); }); await pg.waitForSelector('#modal.is-open'); await pg.waitForTimeout(300); await L('sah', '#modal');
  await pg.click('#modal .btn--danger'); await pg.waitForTimeout(800); semak(await st(() => { const a = MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()).aktif; return !!a && a.sebab === 'pm'; }), 'PRU bermula'); semak(await pg.$('#modal.is-open'), 'aliran PRU dibuka'); await L('pru', '#modal');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian bubar Parlimen lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
