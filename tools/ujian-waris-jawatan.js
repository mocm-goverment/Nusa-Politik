#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-waris-jawatan.js   (v16.39)
   Ujian pelayar (telefon): waris mengekalkan jawatan MB dan ADUN pada skrin Legasi dan selepas meneruskan.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-waris-jawatan.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Waris Jawatan dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ umur: 52, jantina: 'L' }); const p = S.loadPlayer(), k = g.MyPolitikKeluarga.getK(p);
  k.anak = [{ id: 'a1', nama: 'Hakim bin Ali', j: 'L', lahir: 2006, minat: 90, sayap: 'pemuda', aras: 1, didik: 60, wakil: { jenis: 'ADUN', kerusi: 'Uji Jaya', tahun: 2036 }, lantik: { kod: 'mb', nama: 'Menteri Besar', tahun: 2037, kunci: '2036-2' } }];
  P.tetap({ tahun: 2037, bulan: 5, myr: 90000, reputasi: 60, keluarga: k, kerusiNasional: { tahun: 2036, bulan: 2, parti: 118, rakan: 10, bebas: 4, pembangkang: 90, kerajaan: true, dun: { jumlah: 56, kerajaan: 40, bebas: 0, pembangkang: 16, negeri: p.negeri } }, pru: Object.assign({}, g.MyPolitikPRU.getPRU(p), { tahunPRU: 2041, bulanPRU: 2, mulaIdx: 2036 * 12 + 2, aktif: null }) });
  g.MyPolitikHayat.tamatkan('bersara_sukarela'); const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('.kl-legasi', { state: 'attached' }); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.kl-waris'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|kerusi|rundingan|tuntut|peluang|hubungan|jawatan|gagal|undi|parti |'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  await pg.waitForTimeout(400); semak(/Uji Jaya/.test(await pg.textContent('.kl-waris')), 'ADUN dipaparkan'); await L('waris');
  await Promise.all([pg.waitForNavigation(), pg.click('[data-kl="teruskan"]')]); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.waitForTimeout(600);
  const x = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return { nama: p.nama, lv: MyPolitikKabinet.getKabinet(p).roleLevel, k: (MyPolitikPRU.getPRU(p).status || {}).kerusi }; }); semak(/Hakim/.test(x.nama) && x.lv === 'MENTERI_BESAR' && x.k === 'Uji Jaya', JSON.stringify(x));
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Waris Jawatan lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
