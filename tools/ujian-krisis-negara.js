#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-krisis-negara.js   (v16.33)
   Ujian pelayar (telefon): Krisis Negara: kad PM (amaran, mesyuarat, kejutan, pemulihan), sub-tab Pejabat PM dan peranan lain.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-krisis-negara.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Krisis Negara dilangkau.'); process.exit(0); }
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
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.kn-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const K = async (a) => { await pg.click('.kn [data-kn="' + a + '"]'); await pg.waitForTimeout(250); }, st = (f, a) => pg.evaluate(f, a), ubah = async (o) => { await pg.evaluate((x) => { const q = MyPolitikSave.loadPlayer(); if (x.kabinet !== undefined) { q.kabinet = x.kabinet; } if (x.status) { q.pru = q.pru || {}; q.pru.status = x.status; } if (x.aktif) { Object.assign(q.krisisNegara.aktif, x.aktif); } if (x.pulih) { q.krisisNegara.aktif = null; q.krisisNegara.pulih = x.pulih; } q.ap = 30; MyPolitikSave.savePlayer(q); NusaUI.render(); }, o); await pg.waitForTimeout(300); };
  await st(() => { NusaUI.gotoTab('tindakan'); }); await pg.waitForTimeout(400);
  await L('amaran'); await K('arah:laporan'); await K('arah:sedia'); semak(await st(() => MyPolitikSave.loadPlayer().krisisNegara.aktif.tahap) === 58, 'bersedia -15'); await L('amaran2');
  await ubah({ aktif: { fasa: 'kabinet', sej: [58] } }); await L('kabinet0'); semak(await pg.$('[data-kn="mesy"][disabled]'), 'butang dikunci'); await K('langkah:selamat'); await K('langkah:tunai'); await L('kabinet1'); await K('mesy'); semak(await st(() => MyPolitikKrisisNegara.keadaan(MyPolitikSave.loadPlayer()).aktif.jangka) === 40, 'jangka 40'); await L('tindakan1');
  await ubah({ aktif: { tahap: 40, sej: [58, 40], bulanLangkah: 0, potong: 0, mula: 2028 * 12 + 10, kejutan: { i: 0 } } }); await L('tindakan2'); await K('kejut:baiki');
  await st(() => { NusaUI.subTindakan('kerajaan', true); }); await pg.waitForTimeout(300); await pg.click('[data-pru="exco-tab"][data-id="pm"]'); await pg.waitForTimeout(300); await pg.click('[data-ppm="tab"][data-id="krisis"]'); await pg.waitForTimeout(300); await L('pejabat', '.ppm-isi');
  await ubah({ pulih: { id: 'banjir', negeri: 'Kelantan', gred: 'B+', belanja: 1.3, puncak: 58, tempoh: 3, pop: 4, rep: 2 } }); await L('pulih'); await pg.click('.kn-kad [data-kn="pulih:baiki"]'); await pg.waitForTimeout(300); semak(!(await pg.$('.kn-kad')), 'kad ditutup selepas pemulihan');
  for (const [n, kb, s, id, a] of [['menteri', { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kesihatan' }, null, 'wabak', 'cadang'], ['pembangkang', { hasGovernmentRole: false }, { jenis: 'MP', kerusi: 'Pekan', kerajaan: false }, 'meleset', 'kritik'], ['wakil', { hasGovernmentRole: false }, { jenis: 'MP', kerusi: 'Pekan', kerajaan: true }, 'siber', 'padang']]) {
    await st((x) => { const q = MyPolitikSave.loadPlayer(); q.krisisNegara.aktif = { id: x, negeri: '', fasa: 'tindakan', tahap: 62, puncak: 62, mula: 2028 * 12 + 10, sej: [62], guna: {}, kejutSudah: [] }; MyPolitikSave.savePlayer(q); }, id); await ubah({ kabinet: kb, status: s }); await L(n); await K('buat:' + a); await L(n + '2');
  }
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Krisis Negara lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
