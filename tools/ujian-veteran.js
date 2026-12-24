#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-veteran.js   (v15.03)
   Ujian pelayar (Playwright): 🎖️ Veteran UMNO — kad Tindakan › Parti (syarat, sertai, aktiviti), kad Pemilihan
   (daftar, kempen, peluang enjin undi), keputusan bulan 6, lencana header + pin avatar, Struktur, pencapaian, EN tanpa BM bocor.
   Guna: node tools/ujian-veteran.js  (BM=1 untuk Bahasa Melayu, SHOT=/tmp/x.png untuk tangkap skrin)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Veteran UMNO v15.03 dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..'); const P = require('./persekitaran');
const g = P.muat(); P.benih(7); P.daftar({ nama: 'Uji Veteran', umur: 58, tahunAhli: 30 });
P.tetap({ tahun: 2029, bulan: 2, ap: 20, ip: 300, myr: 60000 });
const BEKAL = {}; g.localStorage._peta.forEach((v, k) => { BEKAL[k] = v; }); BEKAL.nusaLang = process.env.BM ? 'BM' : 'EN';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.csv': 'text/csv', '.woff': 'font/woff', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, m) => { if (!ok) { gagal.push(m); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|ahli|tiada|perlu|pilih|sahaja|sokongan|pengaruh|kempen|calon|undi|jawatan|pemilihan|Pengerusi|Setiausaha|Timbalan|Bahagian|Cawangan|kebajikan|Nasihat|Kenyataan|Tekan|Sokong|Sertai|Restu|Daftar|Runding|Tarik|kerusi|perwakilan|menang|kalah|dibuka|ditutup|Kekuatan|peluang)\b/;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 420, height: 900 }, deviceScaleFactor: process.env.SHOT ? 2 : 1 })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.addInitScript((d) => { if (sessionStorage.getItem('__b')) { return; } sessionStorage.setItem('__b', '1'); Object.keys(d).forEach((k) => localStorage.setItem(k, d[k])); }, BEKAL);
  await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}' });
  for (let i = 0; i < 5; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const bocor = async (sel) => { if (process.env.BM) { return []; } return pg.evaluate(([src, s]) => { const re = new RegExp(src), o = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(), pe = n.parentElement; if (t && re.test(t) && pe && pe.offsetParent !== null && !pe.closest('[data-i18n-skip]')) { o.push(t.slice(0, 120)); } } }); return o; }, [BM.source, sel]); };
  const keTindakan = async () => { await pg.evaluate(() => { NusaUI.gotoTab('tindakan'); }); await pg.waitForTimeout(300); await pg.click('.tn-seg__b[data-v="parti"]'); await pg.waitForTimeout(400); };
  await keTindakan();
  semak(!!(await pg.$('.vt-kad [data-veteran="sertai"]')), 'kad Veteran UMNO dengan butang Sertai');
  let b0 = await bocor('.vt-kad'); semak(!b0.length, 'BM bocor (kad belum ahli): ' + b0.join(' | '));
  await pg.click('.vt-kad [data-veteran="sertai"]'); await pg.waitForTimeout(500);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().veteran.ahli === true), 'sertai: ahli veteran');
  semak(await pg.$$eval('.vt-tangga li', (x) => x.length) === 7, 'tangga 7 jawatan');
  await pg.click('.vt-kad [data-veteran="a:kebajikan"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().veteran.kebajikan === 1), 'aktiviti kebajikan dikira');
  semak(await pg.evaluate(() => !!document.querySelector('#p-jawatan-lain .badge-veteran')), 'lencana header Veteran UMNO');
  semak(await pg.evaluate(() => /translate\(29\.5 73\)/.test(document.getElementById('p-avatar').innerHTML)), 'pin pingat pada avatar');
  b0 = await bocor('.vt-kad'); semak(!b0.length, 'BM bocor (kad ahli): ' + b0.join(' | '));
  if (process.env.SHOT) { await (await pg.$('.vt-kad')).screenshot({ path: process.env.SHOT.replace('.png', '-kad.png') }); await pg.evaluate(() => document.getElementById('p-avatar').scrollIntoView()); const hd = await pg.evaluateHandle(() => document.getElementById('p-avatar').closest('section, .card, header, .hero') || document.getElementById('p-avatar').parentElement); await hd.asElement().screenshot({ path: process.env.SHOT.replace('.png', '-header.png') }).catch(() => {}); }
  // pemilihan
  await pg.evaluate(() => { NusaUI.gotoTab('pemilihan'); }); await pg.waitForTimeout(500);
  semak(!!(await pg.$('#panel-pemilihan .vt-kad [data-veteran="daftar:pengerusi"]')), 'kad Pemilihan Veteran: daftar Pengerusi');
  await pg.click('#panel-pemilihan [data-veteran="daftar:pengerusi"]'); await pg.waitForTimeout(500);
  await pg.click('#panel-pemilihan [data-veteran="kempen"]'); await pg.waitForTimeout(400);
  const pl = await pg.evaluate(() => { const r = MyPolitikVeteran.ringkasan(MyPolitikSave.loadPlayer()); return { kempen: r.calon && r.calon.kempen, peluang: r.peluang }; });
  semak(pl.kempen === 8 && pl.peluang && pl.peluang.peratus >= 0 && pl.peluang.peratus <= 100, 'kempen + peluang enjin undi: ' + JSON.stringify(pl));
  b0 = await bocor('#panel-pemilihan .vt-kad'); semak(!b0.length, 'BM bocor (pemilihan): ' + b0.join(' | '));
  if (process.env.SHOT) { await (await pg.$('#panel-pemilihan .vt-kad')).screenshot({ path: process.env.SHOT.replace('.png', '-pemilihan.png') }); }
  // keputusan bulan 6
  await pg.evaluate(() => { for (let i = 0; i < 4; i++) { MyPolitikSave.applyEffects({ ap: 20 }, { kiraTindakan: false }); MyPolitikCalendar.majuBulan(); } NusaUI.render(); }); await pg.waitForTimeout(500);
  const kp = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return { bulan: p.bulan, kep: p.veteran.keputusan }; });
  semak(kp.bulan === 6 && kp.kep && kp.kep.kod === 'pengerusi' && kp.kep.jadual.length >= 2, 'keputusan Pengerusi Veteran Bahagian bulan 6: ' + JSON.stringify(kp).slice(0, 200));
  b0 = await bocor('#panel-pemilihan .vt-kad'); semak(!b0.length, 'BM bocor (keputusan): ' + b0.join(' | '));
  // Struktur
  const sk = await pg.evaluate(() => MyPolitikVeteran.htmlStruktur(MyPolitikSave.loadPlayer()));
  semak(/Ahli MKT Dilantik/.test(sk) && /Pengerusi Veteran Bahagian/.test(sk), 'Struktur Veteran UMNO');
  const pc = await pg.evaluate(() => { MyPolitikPencapaian.proses(); return Object.keys(MyPolitikPencapaian.muat().dibuka); });
  semak(pc.indexOf('veteran_berjasa') >= 0, 'pencapaian Veteran Berjasa: ' + pc.join(','));
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); } else { console.log('Ujian Veteran UMNO lulus.'); }
})();
