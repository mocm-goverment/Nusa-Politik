#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-letak-sambung.js   (v16.40)
   Ujian pelayar (telefon): mesyuarat sayap disambung ke mesyuarat utama, letak jawatan Duta, dana parti dalam Gerakan.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-letak-sambung.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Letak dan Sambung dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ umur: 52, jantina: 'L' }); const x = g.MyPolitikPRU.getPRU(S.loadPlayer());
  P.tetap({ tahun: 2029, bulan: 9, ap: 30, myr: 90000, ip: 900, reputasi: 65, sayap: 'pemuda', demografik: Object.assign({}, S.loadPlayer().demografik, { umur: 27 }), jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2028 }, { kod: 'sayap_bahagian_pemuda', jawatan: 'Ketua Pemuda Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: 'pemuda', pangkat: 5, tahun: 2028 }], pru: Object.assign({}, x, { aktif: null, tahunPRU: 2031, bulanPRU: 11 }) });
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
  const st = (f, a) => pg.evaluate(f, a), ms = () => st(() => MyPolitikMeeting.getKeadaanMesyuarat(MyPolitikSave.loadPlayer()).peringkat.map((x) => x.kod + ':' + x.status).join());
  await st(() => NusaUI.gotoTab('mesyuarat')); await pg.waitForTimeout(400); semak(/sayap_pau:boleh_mula/.test(await ms()) && /,pau:terkunci/.test(await ms()), 'mula: ' + await ms());
  await st(() => { document.querySelector('[data-act="mula"][data-lvl="sayap_pau"]').click(); }); await pg.waitForTimeout(400); await st(() => { document.querySelector('[data-act="tutup"][data-lvl="sayap_pau"]').click(); }); await pg.waitForSelector('#modal.is-open'); await pg.click('#modal .btn--gold'); await pg.waitForTimeout(900);
  await L('ringkasan', '#modal'); semak((await pg.$$('#modal .btn--gold')).length === 1, 'satu butang sahaja'); await pg.click('#modal .btn--gold'); await pg.waitForTimeout(600); semak(/,pau:sedang/.test(await ms()), 'PAU bermula: ' + await ms());
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); }); await pg.waitForTimeout(400); semak(await pg.$('[data-gk-parti]:not([disabled])'), 'butang dana parti'); await L('gerakan', '.gk-pilih');
  await st(() => { const p = MyPolitikSave.loadPlayer(), k = MyPolitikDuta.tawaran(p)[0]; p.jawatanList = []; p.jawatan = 'Ahli Biasa'; p.duta = { aktif: { pos: k.kod || k, penggal: 1, mula: 2029 * 12, tamat: 2032 * 12, tahunMula: 2029, hubungan: 60, kepercayaan: 60, kebajikan: 60 }, sejarah: [] }; MyPolitikSave.savePlayer(p); NusaUI.render(); NusaUI.gotoTab('kedutaan'); }); await pg.waitForTimeout(400); await L('letak', '.sl-letak');
  await pg.click('.sl-letak [data-sl="letak"]'); await pg.waitForSelector('#modal.is-open'); await pg.click('#modal .btn--danger'); await pg.waitForTimeout(500); semak(await st(() => !MyPolitikDuta.aktif(MyPolitikSave.loadPlayer())), 'Duta tamat');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Letak dan Sambung lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
