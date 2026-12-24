#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-kewangan-parti.js   (v16.37)
   Ujian pelayar (telefon): kad Kewangan Parti (lima tab), audit Disember, paparan Naib Presiden.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-kewangan-parti.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Kewangan Parti dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ umur: 52, jantina: 'L' }); const x = g.MyPolitikPRU.getPRU(S.loadPlayer());
  P.tetap({ tahun: 2029, bulan: 6, ap: 30, myr: 90000, ip: 900, reputasi: 65, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2028 }], pru: Object.assign({}, x, { aktif: null, tahunPRU: 2029, bulanPRU: 11 }) });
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
  const st = (f, a) => pg.evaluate(f, a), K = async (a) => { await pg.click('[data-kp="' + a + '"]'); await pg.waitForTimeout(300); }, X = () => st(() => MyPolitikKewanganParti.keadaan(MyPolitikSave.loadPlayer()));
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); }); await pg.waitForTimeout(500);
  await L('penyata'); await K('tab:sumber'); await L('sumber'); await K('yuran:hidup'); semak((await X()).yuranId === 'hidup', 'yuran'); await K('derma:gelap'); semak((await X()).dana === 3900000, 'derma'); await L('sumber2');
  await K('tab:barang'); await L('barang'); await K('barang:baju'); semak((await X()).stok, 'stok'); await L('barang2'); await K('tab:belanja'); await L('belanja'); await K('program:besar'); await K('calon'); semak((await X()).dana === 3900000 - 40000 - 1800000, 'belanja ' + (await X()).dana); await L('belanja2'); await K('tab:bend'); await L('bend');
  await st(() => { const q = MyPolitikSave.loadPlayer(); q.bulan = 12; MyPolitikSave.savePlayer(q); MyPolitikKewanganParti.prosesBulan({ rng: () => 0.99 }); NusaUI.subTindakan('utama', true); NusaUI.render(); }); await pg.waitForTimeout(400); await L('audit', '.kp-audit'); await K('audit:dedah'); semak(!(await pg.$('.kp-audit')), 'audit dijawab');
  await st(() => { const q = MyPolitikSave.loadPlayer(); q.jawatan = 'Naib Presiden'; q.jawatanList = [{ kod: 'naib_presiden', jawatan: 'Naib Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 10, tahun: 2028 }]; MyPolitikSave.savePlayer(q); NusaUI.subTindakan('parti', true); NusaUI.render(); }); await pg.waitForTimeout(400); semak(!(await pg.$('[data-kp="tab:sumber"]')), 'Naib Presiden melihat sahaja'); await L('naib');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Kewangan Parti lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
