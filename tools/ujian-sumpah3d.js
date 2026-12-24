#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-sumpah3d.js   (v16.27)
   Ujian pelayar: istiadat angkat sumpah 3D: ketua / ramai / saksi, sekali setiap pilihan raya, langkau, Esc, enjin gagal, animasi dimatikan;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Sumpah 3D dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|kerusi|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 420, height: 900 }, serviceWorkers: 'block' })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1200);
  await pg.click('text=Permainan baharu'); await pg.waitForTimeout(1000);
  await pg.selectOption('#s-parti', 'UMNO').catch(() => {}); await pg.waitForTimeout(3000);
  await pg.selectOption('#s-negeri', { index: 1 }); await pg.waitForTimeout(600);
  await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Ahmad Uji'); await pg.fill('#f-umur', '45'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const BOCOR = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t)) { out.push(t); } } }); return out; }, [BM.source, sel]);
  const bocor = async () => pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll('#modal, #panel-pilihanraya').forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && n.parentElement && n.parentElement.offsetParent !== null) { out.push(t); } } }); return out; }, BM.source);
  const bocorK = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement && n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 120)); } } }); return out; }, [BM.source, sel]);
  const SKIP = '.toast-stack,.toast,[class*=toast]{display:none!important}';
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });   // kad tutorial boleh menutup butang
  const skrin = async (n) => { if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  if (process.env.EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(500); }
  await pg.evaluate(() => { window.__UJI_SUMPAH__ = 1; NusaSumpah3D.uji = true; });
  const set = (o) => pg.evaluate((o) => { const S = MyPolitikSave, P = MyPolitikPRU, p = S.loadPlayer(), pr = Object.assign({}, P.getPRU(p), { aktif: null, nasional: null, sumpah: null, riwayat: [{ tahun: p.tahun, bulan: p.bulan, jenis: 'PRU' }], status: o.st || null, statusKedua: null });
    S.applyEffects({}, { kiraTindakan: false, patch: { negeri: o.negeri || 'Selangor', pru: pr, kerusiNasional: { tahun: p.tahun, bulan: p.bulan, parti: 80, rakan: 45, pembangkang: 95, bebas: 2, kerajaan: true, gabungan: ['GPS'] }, kabinet: Object.assign({}, MyPolitikKabinet.getKabinet(p), { hasGovernmentRole: !!o.lv, roleLevel: o.lv || 'NONE', portfolioName: o.nm || '', bulanBerjawatan: 0, lobi: o.lobi || null, mbTertunda: false, sejarah: [] }) } }); return NusaSumpah3D.kira(S.loadPlayer()); }, o);
  const semakJ = () => pg.evaluate(() => { window.__h = undefined; NusaSumpah3D.semak().then((v) => { window.__h = v; }); }), habis = () => pg.waitForFunction(() => window.__h !== undefined, null, { timeout: 9000 }).then(() => pg.evaluate(() => window.__h));
  const MP = { jenis: 'MP', kerusi: 'P.1', kerajaan: true }, AD = { jenis: 'ADUN', kerusi: 'N.1', kerajaan: true };
  /* syarat */
  semak((await set({ lv: 'PERDANA_MENTERI', nm: 'Perdana Menteri', st: MP })).cara === 'ketua', 'PM = ketua'); semak((await set({ lv: 'TIMBALAN_MENTERI', nm: 'Timbalan Menteri Kewangan', st: MP })).cara === 'ramai', 'Timbalan Menteri = ramai');
  const sk = await set({ st: MP }); semak(sk.cara === 'saksi' && sk.ketua, 'MP kerajaan = saksi ' + JSON.stringify(sk)); semak((await set({ lv: 'EXCO_NEGERI', nm: 'EXCO Kerja Raya', st: AD })).negeri === 'Selangor', 'EXCO negeri');
  semak(await set({ st: MP, lobi: { sumber: 'PARLIMEN', baki: 3 } }) === null, 'lobi belum selesai: tunggu'); semak(await set({ st: { jenis: 'MP', kerusi: 'P.1', kerajaan: false } }) === null, 'pembangkang: tiada'); semak(await set({}) === null, 'bukan wakil rakyat: tiada');
  /* enjin gagal / dimatikan */
  await pg.route('**/dewan-3d-enjin.js*', (r) => r.abort()); await set({ lv: 'PERDANA_MENTERI', nm: 'Perdana Menteri', st: MP }); await semakJ(); semak(await habis() === false && !(await pg.$('.s3')), 'enjin gagal: tiada paparan'); await pg.unroute('**/dewan-3d-enjin.js*');
  await pg.evaluate(() => localStorage.setItem('nusa-gelaran-3d', '0')); await set({ lv: 'PERDANA_MENTERI', nm: 'Perdana Menteri', st: MP }); await semakJ(); semak(await habis() === false, 'animasi dimatikan'); await pg.evaluate(() => localStorage.removeItem('nusa-gelaran-3d'));
  /* main */
  const cek = async (n) => { if (!process.env.EN) { return; } const x = await pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = [], w = document.createTreeWalker(document.querySelector('.s3'), 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !/Menteri Besar of/.test(t) && !n.parentElement.closest('[data-i18n-skip]')) { out.push(t); } } return out; }, BM.source + '|Istiadat|sumpah|Tahniah|Watikah|Langkau|Teruskan|Menteri|Perarakan|Persekutuan|Kerajaan'); semak(!x.length, 'EN bocor (' + n + '): ' + x.join(' | ')); };
  for (const [n, o, t] of [['pm', { lv: 'PERDANA_MENTERI', nm: 'Perdana Menteri', st: MP }, 4.4], ['mb', { lv: 'MENTERI_BESAR', nm: 'Menteri Besar Selangor', st: AD }, 7.4], ['exco', { lv: 'EXCO_NEGERI', nm: 'EXCO Kerja Raya, Infrastruktur & Kemudahan Awam', st: AD, negeri: 'Pulau Pinang' }, 4.6], ['saksi', { st: MP }, 5.2]]) {
    await set(o); await semakJ(); await pg.waitForFunction(() => NusaSumpah3D.semasa && document.querySelector('.s3') && !document.querySelector('.g3-muat'), null, { timeout: 15000 }); await pg.evaluate((t) => NusaSumpah3D.semasa.ke(t), t); await pg.waitForTimeout(900); await cek(n + ' sari'); await skrin('-' + n + '-1');
    if (n === 'mb') { await pg.keyboard.press('Escape'); } else { await pg.click('[data-s3="langkau"]'); } await pg.waitForSelector('.s3 .g3-kad:not([hidden])', { timeout: 9000 }); await pg.waitForTimeout(1500); await cek(n + ' kad'); await skrin('-' + n + '-2'); await pg.click('[data-s3="terus"]'); semak(await habis() === true && !(await pg.$('.s3')), n + ': ditutup'); await semakJ(); semak(await habis() === false, n + ': sekali sahaja');
  }
  semak(!ralat.length, 'ralat JS: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Sumpah 3D lulus.'); process.exit(gagal.length ? 1 : 0);
})();
