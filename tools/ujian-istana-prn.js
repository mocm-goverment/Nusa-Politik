#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-istana-prn.js   (v16.53)
   Ujian pelayar (Playwright): urusan Istana bulanan, usul tidak percaya ADUN dan PRN satu negeri, panel sisi komputer;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Istana dan PRN v16.53 dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 420, height: 900 } })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1200);
  await pg.click('[data-gab=PN]'); await pg.waitForTimeout(300); await pg.click('[data-parti=PAS]'); await pg.waitForTimeout(3500);
   await pg.selectOption('#s-negeri', { label: 'Selangor' }); await pg.waitForTimeout(600);
  await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Ahmad Uji'); await pg.fill('#f-umur', '30'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const BOCOR = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t)) { out.push(t); } } }); return out; }, [BM.source, sel]);
  const bocor = async () => pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll('#modal, #panel-pilihanraya').forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && n.parentElement && n.parentElement.offsetParent !== null) { out.push(t); } } }); return out; }, BM.source);
  const bocorK = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement && n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 120)); } } }); return out; }, [BM.source, sel]);
  const SKIP = '.toast-stack,.toast,[class*=toast]{display:none!important}';
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });
  const EN = process.env.EN === '1', sk = async (n, sel) => { if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await (sel ? pg.locator(sel).first() : pg).screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  const tutup = async () => { for (let i = 0; i < 6 && await pg.$('#modal.is-open'); i++) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(350); } };
  const tab = async (t, sub, act) => { await pg.evaluate((x) => { const b = document.querySelector('#tab-' + x); if (b) { b.click(); } }, t); await pg.waitForTimeout(350); if (sub) { await pg.evaluate(([a, s]) => { const b = document.querySelector('[data-act="' + a + '"][data-v="' + s + '"]'); if (b) { b.click(); } }, [act, sub]); await pg.waitForTimeout(350); } };
  const bersih = async (sel, n) => { if (EN) { await pg.waitForTimeout(350); const b = await bocorK(sel); semak(!b.length, 'BM bocor ' + n + ': ' + [...new Set(b)].join(' ; ')); } };
  const set = async (l, mu) => { await pg.evaluate(([l, m]) => { const S = MyPolitikSave, p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ ap: 12, ip: 700, myr: 50000, muda: Object.assign(MyPolitikMuda.keadaan(p), m || {}) }, l || {}) }); NusaUI.render(); }, [l, mu]); await pg.waitForTimeout(350); };
  const jaw = async (k) => { await pg.evaluate((k) => { const S = MyPolitikSave, J = MyPolitikJawatan; S.applyEffects({}, { kiraTindakan: false, patch: J.terapkan(S.loadPlayer(), J.cariDef(k), true) }); NusaUI.render(); }, k); await pg.waitForTimeout(300); };
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  /* v16.55 (baris 187, 195): sidang DUN bagi ADUN pembangkang; lencana kerusi sama dengan senarai */
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), q = MyPolitikPRU.getPRU(p); p.tahun = 2029; p.bulan = 4; q.tahunPRU = 2032; q.bulanPRU = 2; q.sejarah = [{ jenis: 'DUN', hasil: 'menang', tahun: 2027, bulan: 2, kerusi: p.dun }]; q.status = { jenis: 'ADUN', kerusi: p.dun, sejakTahun: 2027, sejakBulan: 2, kerajaan: false }; p.pru = q; p.ap = 12; const u = (t, b, dr, ke, n) => ({ tahun: t, bulan: b, dun: true, dari: dr, ke: ke, kerusi: n, sebab: 'prk_luar' }); p.kerusiNasional = { tahun: 2027, bulan: 2, parti: 40, rakan: 30, pembangkang: 150, bebas: 2, kerajaan: false, dun: { jumlah: 56, kerajaan: 25, bebas: 2, pembangkang: 29, negeri: p.negeri }, perubahan: [u(2027, 9, 'PH', 'PARTI', 'N.10'), u(2028, 3, 'PH', 'PARTI', 'N.11'), u(2029, 4, 'PH', 'PARTI', 'N.12')] }; S.savePlayer(p); NusaUI.render(); });
  await pg.waitForTimeout(3000); await tutup(); await tab('dewan'); semak(/\+3/.test(await pg.textContent('#panel-dewan .dw-hemi')), 'lencana +3 sepanjang penggal'); semak(!!(await pg.$('[data-dun-sidang] [data-id="soal"]')), 'sidang DUN pembangkang'); await bersih('#panel-dewan', 'sidang DUN'); await sk('sidang', '#panel-dewan');
  await pg.click('[data-dewan="hujah"][data-id="bangkang"]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => document.querySelector('[data-dewan="hujah"][data-id="sokong"]').disabled && MyPolitikSave.loadPlayer().ap === 11), 'berhujah sekali sahaja'); await bersih('#panel-dewan', 'selepas berhujah');
  /* baris 167 */
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), q = MyPolitikPRU.getPRU(p); p.tahun = 2029; p.bulan = 6; q.tahunPRU = 2032; q.bulanPRU = 2; q.sejarah = [{ jenis: 'DUN', hasil: 'menang', tahun: 2027, bulan: 2, kerusi: p.dun }]; q.status = { jenis: 'ADUN', kerusi: p.dun, sejakTahun: 2027, sejakBulan: 2, kerajaan: false }; p.pru = q; p.ap = 12; p.ip = 900; p.myr = 90000; p.reputasi = 75; p.kerusiNasional = { tahun: 2027, bulan: 2, parti: 40, rakan: 30, pembangkang: 150, bebas: 2, kerajaan: false, dun: { jumlah: 56, kerajaan: 25, bebas: 2, pembangkang: 29, negeri: p.negeri } }; S.savePlayer(p); NusaUI.render(); });
  await pg.waitForTimeout(3000); await tutup(); await tab('dewan'); semak(!!(await pg.$('[data-dewan="usul"]')), 'kad usul'); await bersih('#panel-dewan', 'dewan'); await sk('usul', '#panel-dewan'); await pg.evaluate(() => { MyPolitikDUN.setRng(() => 0); MyPolitikPRU.setRng && MyPolitikPRU.setRng(() => 0.5); }); await pg.click('[data-dewan="usul"]'); await pg.waitForTimeout(400); await bersih('#modal', 'sah usul'); await pg.click('#modal.is-open .btn--primary'); await pg.waitForTimeout(900); await bersih('#modal', 'tumbang'); await sk('tumbang'); const b1 = await pg.$('#modal.is-open button.btn'); if (b1) { await b1.click(); await pg.waitForTimeout(900); }
  semak(await pg.evaluate(() => { const q = MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()); return !!(q.prnSatu && q.aktif); }), 'PRN satu negeri'); await tab('pilihanraya'); await pg.waitForTimeout(500); await bersih('#modal, #panel-pilihanraya', 'PRN'); await sk('prn'); await tutup();
  await pg.evaluate(() => { MyPolitikPRU.tidakBertanding({}); NusaUI.render(); }); semak(await pg.evaluate(() => { const q = MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()); return q.tahunPRU === 2032 && !q.prnSatu; }), 'jadual asal');
  /* baris 168: setiap urusan Istana */
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.tyt = { bekas: {}, tolak: {}, sejarah: [], aktif: { negeri: 'melaka', penggal: 1, mula: 1, tamat: 999999, tahunMula: 2029, kewibawaan: 60, hubungan: 60, ketua: 'Datuk Uji', hadap: 0, majlis: 0, rajaTahun: 0, kurniaTahun: 0, calon: null, bubar: null, lanjut: false, urusan: { id: 'banjir', idx: 1 } } }; p.ap = 8; S.savePlayer(p); NusaUI.render(); }); await pg.waitForTimeout(3000); await tutup(); await tab('istana'); semak(!!(await pg.$('[data-tyt="urusan:0"]')), 'urusan Istana'); await sk('istana', '#panel-istana');
  if (EN) { for (const id of await pg.evaluate(() => MyPolitikTYT.URUSAN.map((u) => u.id))) { await pg.evaluate((id) => { const S = MyPolitikSave, p = S.loadPlayer(); p.tyt.aktif.urusan = { id: id, idx: 1 }; S.savePlayer(p); NusaUI.render(); }, id); await bersih('#panel-istana .tyt-ev', 'urusan ' + id); } } else { await pg.click('[data-tyt="urusan:0"]'); await pg.waitForTimeout(300); semak(!(await pg.$('[data-tyt="urusan:0"]')), 'urusan dijawab'); }
  if (EN) { for (const id of await pg.evaluate(() => MyPolitikKampus.PERISTIWA.map((u) => u.id))) { const o = await pg.evaluate(async ([id, src]) => { const e = MyPolitikKampus.PERISTIWA.filter((x) => x.id === id)[0], d = document.createElement('div'); d.id = 'uji-kp'; d.innerHTML = [e.tajuk, e.isi].concat(e.pilih.map((z) => z[0])).map((x) => '<p>' + x + '</p>').join(''); const lama = document.getElementById('uji-kp'); if (lama) { lama.remove(); } document.querySelector('main').appendChild(d); await new Promise((r) => setTimeout(r, 200)); return [...d.children].map((x) => x.textContent).filter((x) => new RegExp(src, 'i').test(x)); }, [id, BM.source]); semak(!o.length, 'BM bocor peristiwa ' + id + ': ' + o.join(' ; ')); } await pg.evaluate(() => document.getElementById('uji-kp').remove()); }
  semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  /* baris 174 */
  await pg.addInitScript(() => { window.__UJI_SUSUN__ = true; }); await pg.setViewportSize({ width: 1366, height: 768 }); await pg.reload(); await pg.waitForTimeout(5000); await tutup(); semak(await pg.evaluate(() => { const d = document.querySelector('.ss-lain'); return d && !d.open && document.getElementById('btn-reset').offsetParent === null; }), 'panel sisi dilipat, Reset dalam Menu'); await pg.click('.ss-lain > summary'); semak(await pg.evaluate(() => document.querySelector('.ss-lain').open && !!document.getElementById('s-kesetiaan').offsetParent), 'panel sisi dibuka'); await pg.click('#btn-menu'); await pg.waitForTimeout(400); semak(await pg.isVisible('#tel-reset'), 'Reset dalam Menu');
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Istana dan PRN v16.53.');
})().catch((e) => { console.error(String(e).slice(0, 300)); process.exit(1); });
