#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-badan.js   (v15.04)
   Ujian pelayar (Playwright): 🏛️ Badan UMNO — kelayakan, UMNOSiswa & Majlis Ulama (sertai, aktiviti), tab, tawaran lantikan
   Presiden (terima), barisan jika Presiden, Struktur, lencana header, EN tanpa BM bocor.
   Guna: node tools/ujian-badan.js  (BM=1 untuk Bahasa Melayu, SHOT=/tmp/x.png untuk tangkap skrin)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Badan UMNO v15.04 dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..'); const P = require('./persekitaran');
const g = P.muat(); P.benih(7); P.daftar({ nama: 'Uji Badan', umur: 21, tahunAhli: 1 });
P.tetap({ tahun: 2028, bulan: 2, ap: 20, ip: 120, myr: 20000, pendidikan: { tahap: 'spm', belajar: { ke: 'ijazah', bulan: 2, jumlah: 36, bidang: 'islam', inst: 'uitm' } } });
const BEKAL = {}; g.localStorage._peta.forEach((v, k) => { BEKAL[k] = v; }); BEKAL.nusaLang = process.env.BM ? 'BM' : 'EN';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.csv': 'text/csv', '.woff': 'font/woff', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, m) => { if (!ok) { gagal.push(m); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|ahli|tiada|perlu|pilih|sahaja|sokongan|pengaruh|kempen|calon|undi|jawatan|pemilihan|Pengerusi|Setiausaha|Timbalan|Bahagian|Cawangan|kebajikan|Nasihat|Kenyataan|Tekan|Sokong|Sertai|Restu|Daftar|Runding|Tarik|kerusi|perwakilan|menang|kalah|dibuka|ditutup|Kekuatan|peluang|Kelayakan|Penilaian|Majlis|Sekretariat|Jabatan|Lembaga|Tawaran|Terima|Tolak|Letak|cekap|setia|kampus|pengajian|lantikan)\b/;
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
  await pg.evaluate(() => { NusaUI.gotoTab('tindakan'); }); await pg.waitForTimeout(300); await pg.click('.tn-seg__b[data-v="parti"]'); await pg.waitForTimeout(400);
  semak(!!(await pg.$('.bd-kad [data-badan="sertai:siswa"]')), 'kad Badan UMNO: Sertai UMNOSiswa');
  let b0 = await bocor('.bd-kad'); semak(!b0.length, 'BM bocor (siswa belum ahli): ' + b0.join(' | '));
  await pg.click('.bd-kad [data-badan="sertai:siswa"]'); await pg.waitForTimeout(400);
  await pg.click('.bd-kad [data-badan="a:siswa:program"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().badan.siswa.nilai === 3), 'program kampus: penilaian Pemuda +3');
  b0 = await bocor('.bd-kad'); semak(!b0.length, 'BM bocor (siswa ahli): ' + b0.join(' | '));
  if (process.env.SHOT) { await (await pg.$('.bd-kad')).screenshot({ path: process.env.SHOT.replace('.png', '-siswa.png') }); }
  await pg.click('.bd-kad [data-badan="tab:ulama"]'); await pg.waitForTimeout(300); await pg.click('.bd-kad [data-badan="sertai:ulama"]'); await pg.waitForTimeout(400);
  await pg.click('.bd-kad [data-badan="a:ulama:halaqah"]'); await pg.waitForTimeout(300);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().badan.ulama.halaqah === 1), 'halaqah dikira');
  b0 = await bocor('.bd-kad'); semak(!b0.length, 'BM bocor (ulama): ' + b0.join(' | '));
  await pg.click('.bd-kad [data-badan="tab:kuln"]'); await pg.waitForTimeout(300); b0 = await bocor('.bd-kad'); semak(!b0.length, 'BM bocor (kuln): ' + b0.join(' | '));
  semak(await pg.evaluate(() => /badge-badan/.test(document.getElementById('p-jawatan-lain').innerHTML)), 'lencana header badan');
  // tawaran lantikan
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(), x = MyPolitikBadan.getB(p); x.tawaran = { senarai: ['pilihanraya', 'raja'], tahun: p.tahun };
    MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { badan: x, jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: p.tahun }] } }); NusaUI.render(); });
  await pg.waitForTimeout(300); await pg.click('.bd-kad [data-badan="tab:lantikan"]'); await pg.waitForTimeout(300);
  semak(await pg.$$eval('.bd-kad [data-badan^="terima:"]', (x) => x.length) === 2, '2 tawaran lantikan');
  b0 = await bocor('.bd-kad'); semak(!b0.length, 'BM bocor (tawaran): ' + b0.join(' | '));
  if (process.env.SHOT) { await (await pg.$('.bd-kad')).screenshot({ path: process.env.SHOT.replace('.png', '-tawaran.png') }); }
  await pg.click('.bd-kad [data-badan="terima:pilihanraya"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().badan.lantikan.kod === 'pilihanraya' && MyPolitikBadan.bonusKempen(MyPolitikSave.loadPlayer()) >= 2), 'terima Jabatan Pilihanraya + bonus kempen');
  b0 = await bocor('.bd-kad'); semak(!b0.length, 'BM bocor (lantikan): ' + b0.join(' | '));
  const sk = await pg.evaluate(() => MyPolitikBadan.htmlStruktur(MyPolitikSave.loadPlayer())); semak(/Ketua Jabatan Pilihanraya/.test(sk) && /\(anda\)/.test(sk), 'Struktur: anda Ketua Jabatan Pilihanraya');
  // v15.06: kes disiplin + syarat badan bebas
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(), x = MyPolitikBadan.getB(p); x.lantikan = { kod: 'disiplin', sejak: 1, tahun: p.tahun }; x.kesDisiplin = { nama: 'Dato\' Ujian bin Contoh', idx: 1 }; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { badan: x } }); NusaUI.render(); });
  await pg.waitForTimeout(300);
  semak(!!(await pg.$('.bd-kad .bd-kes [data-badan="kes:teruskan"]')), 'v15.06: kad kes disiplin');
  b0 = await bocor('.bd-kad'); semak(!b0.length, 'BM bocor (kes disiplin): ' + b0.join(' | '));
  if (process.env.SHOT) { await (await pg.$('.bd-kad')).screenshot({ path: process.env.SHOT.replace('.png', '-kes.png') }); }
  await pg.click('.bd-kad [data-badan="kes:teruskan"]'); await pg.waitForTimeout(300);
  semak(await pg.evaluate(() => !MyPolitikSave.loadPlayer().badan.kesDisiplin), 'v15.06: kes dijawab');
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(), x = MyPolitikBadan.getB(p); x.lantikan = null; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { badan: x, kabinet: Object.assign({}, p.kabinet || {}, { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Menteri Besar Kelantan' }) } }); NusaUI.render(); });
  await pg.waitForTimeout(300);
  semak(/Menteri Besar Kelantan|Chief Minister|Menteri Besar/.test(await pg.$eval('.bd-kad', (k) => k.textContent)), 'v15.06: ✗ Lembaga Disiplin kerana MB');
  b0 = await bocor('.bd-kad'); semak(!b0.length, 'BM bocor (badan bebas): ' + b0.join(' | '));
  if (process.env.SHOT) { await (await pg.$('.bd-kad')).screenshot({ path: process.env.SHOT.replace('.png', '-bebas.png') }); }
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { kabinet: Object.assign({}, p.kabinet, { hasGovernmentRole: false, roleLevel: 'NONE' }) } }); });
  // Presiden: barisan
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(), x = MyPolitikBadan.getB(p); x.lantikan = null; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { badan: x, jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: p.tahun }] } }); NusaUI.render(); });
  await pg.waitForTimeout(300);
  semak(await pg.$$eval('.bd-kad [data-badan^="npc:"]', (x) => x.length) >= 18, 'barisan Presiden: calon cekap / setia');
  await pg.click('.bd-kad [data-badan="npc:pilihanraya:setia"]'); await pg.waitForTimeout(300);
  semak(await pg.evaluate(() => MyPolitikBadan.bonusUndi(MyPolitikSave.loadPlayer(), { kod: 'presiden' }) === 1), 'barisan setia: kekuatan Presiden +1');
  b0 = await bocor('.bd-kad'); semak(!b0.length, 'BM bocor (Presiden): ' + b0.join(' | '));
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); } else { console.log('Ujian Badan UMNO lulus.'); }
})();
