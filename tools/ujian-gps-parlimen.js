#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-gps-parlimen.js   (v16.34)
   Ujian pelayar (telefon): parti GPS di Parlimen: kuota, blok, jawatan, undi Majlis Tertinggi.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-gps-parlimen.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian GPS Parlimen dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
const PT = ['SUPP', 'PDP'].indexOf(process.env.PARTI) >= 0 ? process.env.PARTI : 'PRS';
function data() {
  const D = g.MyPolitikData, G = g.MyPolitikGPSParlimen, duns = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'pbb-dun.json'), 'utf8')), h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(ROOT, 'data', PT.toLowerCase() + '-sarawak.csv'), 'utf8')));
  const b = h.bahagian.find((x) => { const i = duns[parseInt(x.kod, 10)]; return i && G.pemilik(i.pl ? i.pl.kod : i.kodParlimen) !== PT; });
  S.savePlayer(S.buildPlayerProfile({ parti: PT, nama: 'Jelani anak Empaling', demografik: D.tentukanDemografi('Lelaki', 48), cawangan: b.dun ? b.dun[0].cawangan[0] : b.cawangan[0], sayap: 'utama', avatar: 'biasa', dunInfo: duns[parseInt(b.kod, 10)] }));
  const x = g.MyPolitikPRU.getPRU(S.loadPlayer()); P.tetap({ tahun: 2028, bulan: 2, ap: 30, myr: 60000, ip: 900, reputasi: 65, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2027 }], pru: Object.assign({}, x, { jenisPBB: 'PRU', jadualPBB: true, tahunPRU: 2028, bulanPRU: 11, aktif: null }) });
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
  const K = async (a) => { await pg.click('[data-gp="' + a + '"]'); await pg.waitForTimeout(300); }, st = (f, a) => pg.evaluate(f, a);
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await pg.waitForTimeout(500);
  await L('kuota'); semak(/PBB 14/.test(await pg.textContent('.gp-l')), 'legenda PBB kekal: ' + await pg.textContent('.gp-l')); await st(() => { MyPolitikSave.rngBerbenih = () => () => 0; }); await K('runding:tuntut'); semak(await st(() => MyPolitikGPSParlimen.dalamKuota(MyPolitikSave.loadPlayer())), 'kerusi diperoleh'); await L('kuota2');
  await K('tab:blok'); await L('blok0'); await st(() => { const q = MyPolitikSave.loadPlayer(); q.pru.status = { jenis: 'MP', kerusi: 'X', kerajaan: true }; q.gpsPL.undi = { idx: 99999, pujuk: {} }; MyPolitikSave.savePlayer(q); NusaUI.render(); }); await pg.waitForTimeout(300); await L('blok1'); await K('desak:jalan'); semak(await st(() => MyPolitikSave.loadPlayer().gpsPL.tuntut.jalan) === 1, 'tuntutan maju'); await L('blok2');
  await L('undi', '.gp-undi'); await K('pujuk:PBB'); await K('undi:syarat'); semak(!(await pg.$('.gp-undi')), 'undi selesai');
  await K('tab:jawatan'); await L('jawatan'); await K('urus:lobi'); await K('urus:mohon'); semak(await st(() => MyPolitikKabinet.getKabinet(MyPolitikSave.loadPlayer()).hasGovernmentRole), 'dilantik'); await L('jawatan2');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian GPS Parlimen lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
