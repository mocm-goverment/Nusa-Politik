#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-legasi-pm.js   (v16.44)
   Ujian pelayar (telefon): Pejabat PM bahagian Dunia, Projek, Legasi; rekod MB; Rumusan Kerjaya.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-legasi-pm.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Legasi PM dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ umur: 50, jantina: 'L' }); const L = () => S.loadPlayer(), KB = g.MyPolitikKabinet, M = g.MyPolitikLegasiPM, pr = g.MyPolitikPRU.getPRU(L()); pr.tahunPRU = 2034; pr.status = { jenis: 'MP', kerusi: L().bahagian, kerajaan: true, sejakTahun: 2029, sejakBulan: 1 };
  P.tetap({ tahun: 2030, bulan: 4, ap: 30, myr: 90000, ip: 900, reputasi: 70, pru: pr, kerusiNasional: { tahun: 2029, bulan: 1, parti: 90, rakan: 45, pembangkang: 85, bebas: 2, kerajaan: true }, harta: { kerajaanDilihat: true } });
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(L()), { hasGovernmentRole: true, roleLevel: process.env.MB ? 'MENTERI_BESAR' : 'PERDANA_MENTERI', portfolioName: process.env.MB ? 'Menteri Besar' : 'Perdana Menteri', portfolioId: process.env.MB ? 'mb' : 'pm' }) });
  { P.tetap({ jemaah: { kunci: '2030', umum: true, tahunRombak: 0, kesetiaan: 60, kecekapan: 65, senarai: null } }); }
  M.prosesBulan({ rng: () => 0.1 }); const x = L().lpm; x.rekod = [Object.assign(M.semasa(L()), { bil: 1, tahunMula: 2025, tahun: 2029, siap: 2, fdi: 18, janjian: 2, k0: 4, k1: 2, skor: 78, gred: 'B+', ayat: 'Penggal yang membawa kemajuan.' })]; P.tetap({ lpm: x, bulan: 5 });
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
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await pg.waitForTimeout(400);
  if (process.env.MB) { await klik('[data-pn-tab="g"]'); await L('mb', '.pn-kad'); semak(await pg.$('.pn-kad .lgp-gr'), 'gred MB'); }
  else {
    await klik('[data-pru="exco-tab"][data-id="pm"]'); await klik('[data-ppm="tab"][data-id="dunia"]'); await L('dunia', '.ppm-isi'); semak((await pg.$$('[data-lgp^="sidang:"]')).length === 3 && (await pg.$$('[data-lgp^="runding:"]')).length === 3, 'tiga agenda dan tiga pelabur');
    await klik('[data-lgp="lawat:asean"]'); semak(await st(() => MyPolitikSave.loadPlayer().lpm.lawat > 0), 'lawat'); await klik('[data-lgp^="syarat:"][data-lgp$=":cukai"]'); semak((await pg.$$('[data-lgp$=":cukai"][aria-pressed="true"]')).length === 1, 'syarat dipilih'); await klik('[data-lgp^="runding:"]'); semak(await st(() => MyPolitikSave.loadPlayer().lpm.runding > 0), 'runding'); await klik('[data-lgp^="sidang:"]'); semak(await st(() => MyPolitikSave.loadPlayer().lpm.sidang > 0), 'sidang');
    await klik('[data-ppm="tab"][data-id="projek"]'); await klik('[data-lgp="projek:hospital:buka"]'); semak(await st(() => MyPolitikSave.loadPlayer().lpm.projek.length === 1), 'projek dilancarkan'); await L('projek', '.ppm-isi');
    await klik('[data-ppm="tab"][data-id="legasi"]'); await klik('.lgp-d summary'); await st(() => { document.querySelector('.lgp-d').open = true; }); await L('legasi', '.ppm-isi'); semak((await pg.$$('.lgp-jd tr')).length === 11 && (await pg.$$('.lgp-jd .is-anda')).length === 1, '11 negara');
    semak(await st(() => /lgp-gr/.test(NusaLegasiPM_UI.rumusan(MyPolitikSave.loadPlayer()))), 'Rumusan Kerjaya'); const ok = await st(() => MyPolitikCalendar.majuBulan().ok); semak(ok, 'maju bulan');
  }
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Legasi PM lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
