#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-susun.js   (v16.35)
   Ujian pelayar (telefon): susun atur baharu: menu kumpulan telefon, baris kad, lajur watak komputer, skema gelap.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-susun.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian susun atur dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 50, sayap: 'utama', tahunAhli: 20 });
  P.tetap({ parti: 'UMNO', tahun: 2028, bulan: 11, ap: 30, ip: 900, myr: 60000, reputasi: 60, jawatan: 'Presiden', kerusiNasional: { parti: 70, rakan: 52, pembangkang: 95, bebas: 5, kerajaan: true, tahun: 2026, bulan: 11 } });
  const k = g.MyPolitikKabinet.getKabinet(S.loadPlayer()); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri', lobi: null, acara: null });
  P.tetap({ kabinet: k, krisisNegara: { dana: 3, danaTahun: 2028, tebat: {}, akhir: 0, rekod: [{ id: 'siber', tahun: 2027, bulan: 3, gred: 'B', tempoh: 4, belanja: 1.4, puncak: 60, pm: true }], aktif: { id: 'banjir', negeri: 'Kelantan', fasa: 'amaran', tahap: 73, puncak: 73, mula: 2028 * 12 + 11, belanja: 0, sej: [], guna: {}, kejutSudah: [] } } });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript(() => { window.__UJI_SUSUN__ = 1; }); await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const st = (f, a) => pg.evaluate(f, a), S1 = async (n) => { await pg.waitForTimeout(400); if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } semak(await st(() => document.documentElement.scrollWidth <= innerWidth + 1), 'melimpah: ' + n);
    if (EN) { const b = await st((src) => { const re = new RegExp(src, 'i'), o = []; document.querySelectorAll('.ss-h, .ss-b > summary, .tn-balik, .tn-seg--sub, #ss-datang, .tf-tog').forEach((e) => { const t = e.textContent.trim(); if (t && re.test(t)) { o.push(t.slice(0, 80)); } }); return o; }, BM.replace('nama|', 'nama|perlu perhatian|semua tindakan|akan datang|butiran|pemilihan|pilihan raya|buka\\b|')); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); } };
  await st(() => { NusaUI.gotoTab('tindakan'); scrollTo(0, 0); }); await S1('menu');
  semak(await pg.$('.tn-seg.is-menu') && !(await pg.$('.tn-pane')), 'telefon bermula dengan menu'); semak((await pg.$$('.tn-segera .ss-b')).length >= 2 && !(await pg.$('.tn-segera .ss-b[open]')), 'baris perlu perhatian tertutup'); semak(await st(() => document.querySelector('.tn-seg.is-menu').getBoundingClientRect().bottom < innerHeight - 100), 'menu muat satu skrin');
  await pg.click('.tn-segera .ss-b > summary'); await pg.waitForTimeout(200); await pg.click('[data-kn="arah:pantau"]'); await pg.waitForTimeout(300); semak(await pg.$('.tn-segera .ss-b[open]'), 'baris kekal terbuka selepas tindakan');
  await pg.click('.tn-seg.is-menu [data-v="kerajaan"]'); await S1('kerajaan'); semak(await pg.isVisible('.tn-balik') && !(await pg.isVisible('.tn-seg--sub')), 'butang kembali'); const n0 = (await pg.$$('.tn-pane:not([hidden]) .ss-b')).length; semak(n0 >= 4, 'baris kad: ' + n0);
  await pg.click('.tn-pane:not([hidden]) .ss-b > summary'); await pg.waitForTimeout(200); await st(() => NusaUI.render()); semak(await pg.$('.tn-pane:not([hidden]) .ss-b[open]'), 'keadaan diingati');
  await pg.click('.tn-balik'); await pg.waitForTimeout(300); semak(await pg.$('.tn-seg.is-menu'), 'kembali ke menu'); await pg.click('.tn-seg.is-menu [data-v="utama"]'); await S1('utama'); semak(await pg.isVisible('.tn-utama .tn-apc'), 'tindakan utama'); await pg.click('#bottom-nav [data-tab="tindakan"]'); await pg.waitForTimeout(300); semak(await pg.$('.tn-seg.is-menu'), 'ketik tab sekali lagi = menu');
  for (const [w, h] of [[1366, 800], [1000, 800], [1920, 1000]]) {
    await pg.setViewportSize({ width: w, height: h }); for (const t of ['tindakan', 'profil', 'pemilihan', 'mesyuarat', 'peta']) { await st((x) => { NusaUI.gotoTab(x); scrollTo(0, 0); }, t); await S1(w + '-' + t); semak(await st(() => [...document.querySelectorAll('.tn-pane')].filter((x) => x.offsetParent !== null && x.offsetHeight > 0).length <= 1), 'satu sub-tab sahaja: ' + w + ' ' + t); }
    const r = await st(() => { const a = document.querySelector('.dash-profile').getBoundingClientRect(), b = document.querySelector('.dashboard-layout').getBoundingClientRect(), c = document.getElementById('btn-tahun').getBoundingClientRect(); return [a.right <= b.left, b.top < 200, c.bottom <= innerHeight]; }); semak(r.every(Boolean), 'lajur komputer ' + w + ': ' + r);
  }
  await st(() => { NusaUI.gotoTab('tindakan'); }); semak(!(await pg.$('.tn-seg.is-menu')) && await pg.isVisible('.tn-seg--sub'), 'komputer: sub-tab biasa'); await pg.click('#tf-tog'); await S1('butiran'); semak(await pg.isVisible('.dash-loc'), 'Butiran dibuka'); await pg.click('#tf-tog');
  semak(await st(() => !!document.querySelector('.app-header #pp-loceng') && !!document.querySelector('.app-header #mpa-bar')), 'loceng dan muzik di bar atas'); await st(() => document.documentElement.setAttribute('data-skema', 'gelap')); await S1('gelap'); await pg.setViewportSize({ width: 390, height: 844 }); await st(() => { NusaUI.subTindakan('menu'); scrollTo(0, 0); }); await S1('gelap-tel');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Susun Atur lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
