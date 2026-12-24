#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-dewan3d.js   (v16.00)
   Ujian pelayar: 2D lalai (enjin tidak dimuat); togol 3D memuat enjin, 222 kerusi dan blok sama dengan 2D; ketik kerusi; kekal selepas render;
   belah bahagi RUU ikut keputusan sebenar dan boleh dilangkau; DUN; sandaran 2D jika enjin gagal; EN (EN=1) tanpa BM bocor.
   Dilangkau jika Playwright / Chromium tiada. SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Dewan 3D dilangkau.'); process.exit(0); }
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
  const P = require('./persekitaran'), g = P.muat(); P.daftar({ nama: 'MP Uji' });
  const S = g.MyPolitikSave, p0 = S.loadPlayer(), PRU = g.MyPolitikPRU, pr = PRU.getPRU(p0);
  S.applyEffects({}, { kiraTindakan: false, patch: { ap: 10,
    pru: Object.assign({}, pr, { status: { jenis: 'MP', kerusi: 'Pekan', kerajaan: true, sejakTahun: p0.tahun, sejakBulan: p0.bulan },
      sejarah: [{ jenis: 'PARLIMEN', kerusi: 'Pekan', hasil: 'menang', majoriti: 8412, tahun: p0.tahun, bulan: p0.bulan }] }),
    kerusiNasional: { tahun: p0.tahun, bulan: p0.bulan, parti: 58, rakan: 62, pembangkang: 99, bebas: 3, kerajaan: true } } });
  const kod = g.MyPolitikSlot.kod(g.MyPolitikSlot.eksport());
  await pg.click('[data-menu="slot"]'); await pg.waitForTimeout(400); await pg.click('#slp-imp summary'); await pg.fill('#slp-teks', kod); await pg.waitForTimeout(200); await pg.click('#slp-btn-import'); await pg.waitForTimeout(3000);
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  await pg.evaluate(() => { const t = document.querySelector('#tab-dewan'); if (t) { t.hidden = false; } }); await pg.evaluate(() => document.querySelector('#tab-dewan').click()).catch(() => {}); await pg.waitForTimeout(600);
  const minta = []; pg.on('request', (q) => { if (/dewan-3d-enjin/.test(q.url())) { minta.push(q.url()); } });
  const skrin = async (n) => { if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  await pg.evaluate(() => { NusaDewan3D.uji = true; });
  semak(!minta.length && await pg.evaluate(() => document.querySelectorAll('#panel-dewan .dw-hemi circle').length === 222), 'lalai: 2D, enjin 3D tidak dimuat');
  const leg2 = await pg.evaluate(() => document.querySelector('#panel-dewan .dw-hemi-leg').innerText);
  await pg.route('**/dewan-3d-enjin.js*', (r) => r.abort()); await pg.click('[data-d3t="3"]'); await pg.waitForTimeout(900);
  semak(await pg.evaluate(() => !NusaDewan3D.aktif() && document.querySelectorAll('#panel-dewan .dw-hemi circle').length === 222), 'enjin gagal dimuat: kembali ke 2D');
  await pg.unroute('**/dewan-3d-enjin.js*');
  await pg.click('[data-d3t="3"]'); await pg.waitForSelector('#panel-dewan .d3 canvas', { timeout: 20000 }); await pg.waitForTimeout(1200);
  const a = await pg.evaluate(() => { const x = NusaDewan3D.enjin().ahli(), b = {}; x.forEach((q) => { b[q.blok] = (b[q.blok] || 0) + 1; }); return { n: x.length, b, kj: x.filter((q) => q.kj).length, anda: x.filter((q) => q.me).map((q) => q.nama), bertindih: new Set(x.map((q) => q.x.toFixed(2) + ',' + q.z.toFixed(2))).size, teks: document.querySelector('#panel-dewan .dw-hemi').innerText, svg: document.querySelectorAll('#panel-dewan .dw-hemi circle').length }; });
  semak(a.n === 222 && a.bertindih === 222 && !a.svg, '222 kerusi 3D, tiada bertindih');
  semak(a.kj === 120 && a.anda.join() === 'Pekan', 'kerajaan 120, kerusi anda Pekan: ' + JSON.stringify([a.kj, a.anda]));
  semak(Object.keys(a.b).every((k) => leg2.indexOf(k) >= 0) && a.b.UMNO === 58, 'blok sama dengan 2D: ' + JSON.stringify(a.b));
  await pg.evaluate(() => document.querySelector('.d3-pentas').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(500); await skrin('1');
  await pg.evaluate(() => { const E = NusaDewan3D.enjin(), i = E.ahli().findIndex((q) => q.me), s = E.skrin(i), c = document.querySelector('.d3-pentas canvas'), r = c.getBoundingClientRect(), o = { clientX: r.left + s[0], clientY: r.top + s[1], bubbles: true, pointerId: 1 }; c.setPointerCapture = c.releasePointerCapture = () => {}; c.dispatchEvent(new PointerEvent('pointerdown', o)); c.dispatchEvent(new PointerEvent('pointerup', o)); });
  semak(/Pekan/.test(await pg.innerText('.d3-info')), 'ketik kerusi anda: ' + await pg.innerText('.d3-info'));
  await pg.click('[data-d3v="anda"]'); await pg.waitForTimeout(2500); await skrin('2'); await pg.click('[data-d3v="dewan"]'); await pg.waitForTimeout(2000);
  await pg.evaluate(() => { NusaUI.render(); NusaUI.render(); }); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => document.querySelectorAll('canvas').length >= 1 && document.querySelectorAll('#panel-dewan .d3 canvas').length === 1), 'pentas kekal selepas render berulang');
  /* belah bahagi */
  if (process.env.EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(500); }
  const sedia = async () => pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: { bulan: 3, dewan: null, kabinet: Object.assign({}, MyPolitikKabinet.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri', governanceRating: 60 }) } }); const r = MyPolitikDewan.mulaBentang('ruu_jalan'); NusaUI.render(); return r.ok ? 'ok' : r.ralat; });
  semak(await sedia() === 'ok', 'bentang RUU');
  const undi = async () => { await pg.evaluate(() => document.querySelector('[data-dewan="undi"]').click()); await pg.waitForTimeout(300); await pg.evaluate(() => { const k = document.querySelectorAll('#modal-kaki button'); k[k.length - 1].click(); }); await pg.waitForSelector('#d3-undi canvas', { timeout: 10000 }); };
  await undi(); semak(await pg.evaluate(() => getComputedStyle(document.getElementById('toasts')).visibility === 'hidden'), 'notis keputusan disorok semasa undian'); await pg.waitForTimeout(2500); await skrin('3');
  await pg.waitForFunction(() => { const x = NusaDewan3D.enjin().ahli(); return x.filter((q) => q.naik === 1).length + x.filter((q) => q.padam).length === 222; }, null, { timeout: 60000 });
  const u = await pg.evaluate(() => { const S = MyPolitikSave.loadPlayer().dewan.sejarah.slice(-1)[0]; return { rekod: S.sokong, ya: +document.getElementById('d3-ya').textContent, tak: +document.getElementById('d3-tak').textContent, diri: NusaDewan3D.enjin().ahli().filter((q) => q.naik === 1).length, saya: NusaDewan3D.enjin().ahli().find((q) => q.me).naik, modal: document.getElementById('modal').innerText }; });
  semak(u.ya === u.rekod && u.diri === u.rekod && u.ya + u.tak === 222 && u.saya === 1, 'belah bahagi = keputusan permainan: ' + JSON.stringify([u.rekod, u.ya, u.tak, u.diri, u.saya]));
  await pg.waitForTimeout(400); await skrin('4');
  const bocor = async (sel) => process.env.EN ? pg.evaluate(([src, q]) => { const re = new RegExp(src, 'i'), out = [], k = document.querySelector(q); if (!k) { return []; } const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 100)); } } return out; }, [BM.source + '|Seluruh|Ketik|Belah|Sokong|Bantah|Penyokong|Lihat|Majoriti|Kerajaan', sel]) : [];
  const b1 = await bocor('#modal'); semak(!b1.length, 'EN bocor (undian): ' + b1.join(' | '));
  await pg.click('#modal-kaki button'); await pg.waitForTimeout(500);
  semak(await pg.evaluate(() => /Lulus|Gagal|Passed|Failed|Defeated/i.test(document.getElementById('modal-tajuk').textContent)), 'modal keputusan: ' + await pg.innerText('#modal-tajuk'));
  await pg.click('#modal-kaki button'); await pg.waitForTimeout(800);
  semak(await pg.evaluate(() => !!document.querySelector('#panel-dewan .d3 canvas') && NusaDewan3D.enjin().ahli().every((q) => !q.naik && !q.padam)), 'pentas kembali ke tab, semua duduk'); semak(await pg.evaluate(() => getComputedStyle(document.getElementById('toasts')).visibility === 'visible'), 'notis dipulihkan');
  const b2 = await bocor('#panel-dewan .dw-hemi'); semak(!b2.length, 'EN bocor (carta): ' + b2.join(' | '));
  await sedia(); await undi(); await pg.click('#modal-kaki button'); await pg.waitForTimeout(500);
  semak(await pg.evaluate(() => document.getElementById('modal').classList.contains('is-open') && !document.querySelector('#d3-undi')), 'Langkau terus ke keputusan'); await pg.click('#modal-kaki button'); await pg.waitForTimeout(400);
  /* DUN */
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), pr = MyPolitikPRU.getPRU(p); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: null, pru: Object.assign({}, pr, { status: { jenis: 'ADUN', kerusi: 'Peramu Jaya', kerajaan: true, sejakTahun: p.tahun, sejakBulan: p.bulan } }), kerusiNasional: Object.assign({}, p.kerusiNasional, { dun: { jumlah: 42, kerajaan: 24, bebas: 1, pembangkang: 17, negeri: '06' } }) } }); NusaUI.render(); });
  await pg.waitForTimeout(1500); const dn = await pg.evaluate(() => { const x = NusaDewan3D.enjin().ahli(); return [x.length, x.filter((q) => q.kj).length, x.filter((q) => q.me).length]; }); semak(dn.join() === '42,24,1', 'DUN 42 kerusi: ' + dn);
  await pg.evaluate(() => document.querySelector('.d3-pentas').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(500); await skrin('5');
  const sus = await pg.evaluate(() => [1, 2, 13, 15, 25, 31, 36, 42, 45, 56, 59, 73, 82, 222].filter((n) => { const L = NusaDewan3DEnjin.susun(n); let dkt = 9; L.pos.forEach((a, i) => L.pos.forEach((b, j) => { if (j > i) { dkt = Math.min(dkt, Math.hypot(a.x - b.x, a.z - b.z)); } })); return L.pos.length !== n || dkt < .7; })); semak(!sus.length, 'susunan kerusi bertindih / salah kiraan bagi: ' + sus);
  await pg.click('[data-d3t="2"]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => !document.querySelector('#panel-dewan canvas') && document.querySelectorAll('#panel-dewan .dw-hemi circle').length === 42), 'togol kembali ke 2D');
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); }
  console.log('Ujian Dewan 3D lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
