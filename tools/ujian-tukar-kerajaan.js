#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-tukar-kerajaan.js   (v16.38)
   Ujian pelayar (telefon): tukar kerajaan di tengah penggal: kad, rundingan, Istana, berjaya dan gagal.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-tukar-kerajaan.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Tukar Kerajaan dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ umur: 52, jantina: 'L' }); P.tetap({ tahun: 2030, bulan: 3, ap: 30, myr: 90000, ip: 900, reputasi: 55, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2028 }], kabinet: { hasGovernmentRole: true, roleLevel: 'TIMBALAN_PM', portfolioName: 'Timbalan Perdana Menteri' } });
  const ka = { tahun: 2028, bulan: 9, parti: 56, rakan: 30, bebas: 5, pembangkang: 131 }, n = g.MyPolitikRundingan.calonDari(S.loadPlayer(), ka, 50).find((y) => y.kod === 'PH').n, u = { PH: -n, PN: 0 }, r = 30 + n;
  P.tetap({ pru: Object.assign({}, g.MyPolitikPRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'X', kerajaan: true }, statusKedua: null, aktif: null, tahunPRU: 2033, bulanPRU: 9, hubunganGabungan: 60, nasional: { tahun: 2028, bulan: 9, jumlah: 222, majoriti: 112, parti: 56, rakan: r, status: 'GABUNGAN', gabungan: ['PH'], ubah: u, ambilBebas: 0, rakanPM: true, selesai: true, hasil: 'TPM' } }), kerusiNasional: { tahun: 2028, bulan: 9, parti: 56, rakan: r, bebas: 5, pembangkang: 222 - 56 - r - 5, kerajaan: true, gabungan: ['PH'], ubah: u } });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; o['nusa-gelaran-3d'] = '0'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.tk-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|kerusi|rundingan|tuntut|peluang|hubungan|jawatan|gagal|undi|parti |'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), K = async (a) => { await pg.click('[data-tk="' + a + '"]'); await pg.waitForTimeout(350); }, R = (l) => st((x) => { let i = 0; MyPolitikTukarKerajaan.setRng(() => x[Math.min(i++, x.length - 1)]); }, l), jw = () => st(() => MyPolitikKabinet.getKabinet(MyPolitikSave.loadPlayer()).roleLevel);
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await pg.waitForTimeout(500); await L('mula'); await K('mula'); await L('runding', '.tk-run'); await R([0, 0.99]); await K('pilih:PN'); await K('hantar'); await R([0, 0.99]); await K('pilih:GPS'); await K('hantar'); await L('runding2', '.tk-run');
  const simpanan = await st(() => JSON.stringify(MyPolitikSave.loadPlayer())); await R([0]); await K('menghadap'); await L('sah', '#modal'); await pg.click('#modal .btn--primary'); await pg.waitForTimeout(500); await L('jaya', '#modal'); semak((await jw()) === 'PERDANA_MENTERI', 'jadi PM'); await pg.click('#modal .btn--primary'); await pg.waitForTimeout(600);
  await st(() => NusaUI.subTindakan('kerajaan', true)); await pg.waitForTimeout(400); await L('baharu'); await K('terang'); semak(!(await pg.$('[data-tk="terang"]')), 'terang sekali');
  await st((x) => { MyPolitikSave.savePlayer(JSON.parse(x)); NusaUI.subTindakan('utama', true); NusaUI.render(); }, simpanan); await pg.waitForTimeout(400); await R([0.999, 0, 0, 0.1]); await K('menghadap'); await pg.click('#modal .btn--primary'); await pg.waitForTimeout(500); await L('gagal', '#modal'); semak((await jw()) === 'NONE', 'hilang jawatan'); await pg.click('#modal .btn--primary'); await pg.waitForTimeout(300); semak(!(await pg.$('.tk-run')), 'rundingan tamat');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Tukar Kerajaan lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
