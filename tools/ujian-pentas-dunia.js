#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pentas-dunia.js   (v16.63)
   Ujian pelayar (telefon): majlis pecah tanah dan perasmian 3D, undian PBB, ucapan PM (baris 196).
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-pentas-dunia.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Pentas Dunia dilangkau.'); process.exit(0); }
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
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|orang|rakyat|negara|rakan|setuju|bantah|usul|majlis|dunia|projek|').replace('nama|', 'nama|kerusi|rundingan|tuntut|peluang|hubungan|jawatan|gagal|undi|parti |'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), klik = async (x) => { await st((q) => { document.querySelector(q).click(); }, x); await pg.waitForTimeout(350); };
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await pg.waitForTimeout(400);
  await st(() => { window.__UJI_DUNIA__ = true; NusaPentasDunia.uji = true; }); await klik('[data-pru="exco-tab"][data-id="pm"]');
  const sedia = async (t) => { await pg.waitForFunction(() => window.NusaPentasDunia.semasa, null, { timeout: 90000 }); await st((x) => { NusaPentasDunia.semasa.ke(x); }, t || 6.7); await pg.waitForSelector('.pd3-kad:not([hidden])', { timeout: 60000 }); await pg.waitForTimeout(900); };
  const Lk = async (n) => { if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } if (EN) { const x = process.env.SKRIN; delete process.env.SKRIN; await L(n, '.pd3-kad'); if (x) { process.env.SKRIN = x; } } };
  /* pecah tanah */
  await klik('[data-ppm="tab"][data-id="projek"]'); await klik('[data-lgp="projek:rel:buka"]'); await sedia(); await Lk('pecah'); semak((await pg.$$('.pd3-o')).length === 3, 'tiga skala'); await klik('[data-pd3="pilih:penduduk"]'); semak(await st(() => !document.querySelector('.pd3') && Object.keys(MyPolitikSave.loadPlayer().dunia.majlis).length === 1), 'majlis disimpan dan ditutup');
  /* perasmian */
  await st(() => { const p = MyPolitikSave.loadPlayer(); p.lpm.projek = []; p.lpm.siap = { rel: p.tahun * 12 + p.bulan }; MyPolitikSave.savePlayer(p); window._sb = NusaPentasDunia.selepasBulan(); }); await sedia(); await Lk('siap'); const rep = await st(() => MyPolitikSave.loadPlayer().reputasi); await klik('[data-pd3="pilih:pekerja"]'); semak(await st((r) => MyPolitikSave.loadPlayer().reputasi === r + 2, rep), 'reputasi +2');
  /* konflik dan undian */
  await klik('[data-ppm="tab"][data-id="dunia"]'); await L('dunia-tiada', '.ppm-isi'); await st(() => { const p = MyPolitikSave.loadPlayer(), d = MyPolitikPentasDunia.getD(p); MyPolitikPentasDunia.mulaKonflik(p, d, () => 0.3); p.dunia = d; MyPolitikSave.savePlayer(p); NusaUI.render(); }); await pg.waitForTimeout(300);
  await L('dunia-usul', '.ppm-isi'); await klik('[data-pd="buat:pujuk"]'); semak(await st(() => document.querySelector('[data-pd="buat:pujuk"]').disabled && MyPolitikSave.loadPlayer().dunia.konflik.buat.pujuk), 'pujuk'); await klik('[data-pd="undi:setuju"]'); await sedia(7); await Lk('undi'); await klik('[data-pd3="tutup"]'); semak(await st(() => MyPolitikSave.loadPlayer().dunia.rekod.length === 1 && !document.querySelector('.pd3')), 'undi disimpan'); await st(() => { document.querySelectorAll('.ppm-isi .pg-det').forEach((d) => { d.open = true; }); }); await L('dunia-selepas', '.ppm-isi');
  /* ucapan */
  await st(() => { const p = MyPolitikSave.loadPlayer(); p.bulan = 9; p.ap = 10; MyPolitikSave.savePlayer(p); NusaUI.render(); }); await klik('[data-lgp="pbb"]'); await sedia(); await Lk('ucap1'); await klik('[data-pd3="ucap:aman"]'); await Lk('ucap2'); await klik('[data-pd3="ucap:kisah"]'); await Lk('ucap3'); await klik('[data-pd3="ucap:bantuan"]'); await Lk('ucap4'); await klik('[data-pd3="tutup"]'); semak(await st(() => MyPolitikSave.loadPlayer().lpm.pbb === MyPolitikSave.loadPlayer().tahun && MyPolitikSave.loadPlayer().ap === 8), 'ucapan disimpan');
  /* tanpa 3D: kad yang sama */
  await st(() => { localStorage.setItem('nusa-gelaran-3d', '0'); const p = MyPolitikSave.loadPlayer(); p.lpm.siap.solar = p.tahun * 12 + p.bulan; MyPolitikSave.savePlayer(p); NusaPentasDunia.selepasBulan(); }); await pg.waitForSelector('.pd3.is-rata .pd3-kad:not([hidden])'); await Lk('rata'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); semak(!(await pg.$('.pd3')), 'Esc menutup');
  if (EN) { const o = await st((src) => { const re = new RegExp(src, 'i'), I = MyPolitikI18n; return ['🌐 Perang meletus antara Velmora dan Astovia. PBB meminta Malaysia mengundi dalam 3 bulan.', '🕊️ Perang antara Velmora dan Astovia sudah tamat. Dagangan +3.', '🗳️ Malaysia tidak mengundi di PBB. Kedudukan diplomatik -2.', '120 rakyat Malaysia dibawa pulang dengan selamat. Populariti +3.', 'Projek dimulakan. Populariti +4. Majlis dikritik membazir: Reputasi -2.', 'Projek dirasmikan. Kesetiaan Kabinet +4.'].map((m) => I.terjemah(m) || m).filter((m) => re.test(m) || /Perang|Projek|rakyat/.test(m)); }, BM); semak(!o.length, 'mesej BM: ' + o.join(' | ')); }
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Pentas Dunia lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
