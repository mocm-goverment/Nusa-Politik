#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pkr.js   (v13.34)
   Ujian pelayar (Playwright): panel PH di menu utama, daftar PKR (Selangor), istilah PKR (Ranting, Cabang, MPP, Kongres), kad PKR, Jelajah Cabang, kad kerusi PH, hemisikal, EN.
   (Kawasan, Yang Dipertua Kawasan, Muslimat, Muktamar), kad PAS, Jelajah Kawasan, kad kerusi PN dan carta hemisikal, dan EN tanpa teks BM bocor.
   Dilangkau (kod keluar 0) jika Playwright atau Chromium tiada. Guna: node tools/ujian-pkr.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian PKR dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|kerusi|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 420, height: 900 } })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1200);
  await pg.click('[data-gab="PH"]'); await pg.waitForTimeout(300);
  const ph = await pg.evaluate(() => { const p = document.querySelector('#gab-ph'); return p && !p.hidden ? p.textContent : ''; });
  semak(/PKR/.test(ph) && /DAP/.test(ph) && /Amanah/.test(ph) && !/UPKO/.test(ph), 'panel PH di menu utama (tanpa UPKO): ' + ph.slice(0, 120));
  semak(await pg.$$eval('#gab-ph img', (l) => l.length === 3 && l.every((i) => i.complete && i.naturalWidth > 0)), 'logo PKR, DAP, Amanah dimuat');
  semak(await pg.$$eval('[data-gab="PH"] img', (l) => l.every((i) => i.complete && i.naturalWidth > 0)), 'logo PH dimuat');
  await pg.click('#gab-ph .poster__chip[data-parti="PKR"]'); await pg.waitForTimeout(2500);
  semak(await pg.$eval('#s-parti', (x) => x.value) === 'PKR', 'cip PKR terus ke pendaftaran PKR');
  semak(/Pakatan Harapan/.test(await pg.textContent('#h-parti')), 'nota PKR pada skrin pendaftaran');
  const negeri = await pg.$$eval('#s-negeri option', (o) => o.map((x) => x.textContent));
  semak(negeri.some((n) => /Selangor/.test(n)) && negeri.some((n) => /Sabah/.test(n)) && negeri.some((n) => /Sarawak/.test(n)), 'negeri seluruh Malaysia (' + negeri.length + ')');
  semak(/Ranting/.test(await pg.textContent('body')) && /Cabang/.test(await pg.textContent('body')), 'istilah Ranting dan Cabang pada borang');
  await pg.selectOption('#s-negeri', { label: 'Selangor' }); await pg.waitForTimeout(400);
  const ops = await pg.$$eval('#s-bahagian option', (o) => o.map((x) => x.textContent));
  const iLP = ops.findIndex((x) => /Selayang/.test(x)); await pg.selectOption('#s-bahagian', { index: iLP > 0 ? iLP : 2 }); await pg.waitForTimeout(300);
  semak(/kuota kerusi Parlimen PKR/.test(await pg.textContent('#h-parti')), 'notis kuota PH selepas pilih Cabang');
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Aiman Hakim'); await pg.fill('#f-umur', '38'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300);
  const sy = await pg.$$eval('#sayap-grid .sy', (l) => l.map((x) => x.dataset.kod + ':' + (getComputedStyle(x).display === 'none' ? 'x' : 'o')).join());
  semak(/puteri:x/.test(sy), 'PKR tiada Puteri (' + sy + ')');
  const am = await pg.evaluate(() => { const b = document.querySelector('#sayap-grid .sy[data-kod="pemuda"]'); return b ? b.textContent + '|' + (b.disabled || b.getAttribute('aria-disabled') || b.className) : ''; });
  semak(/Angkatan Muda/.test(am) && /35/.test(am), 'Angkatan Muda (AMK) 35 tahun: ' + am.slice(0, 160));
  await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  await pg.evaluate(() => { try { NusaUI.subProfil('parti', true); } catch (e) { /* v14.20: sub-tab Profil */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  await pg.getByText('Terus main').click().catch(() => {}); await pg.waitForTimeout(300);
  semak((await pg.getAttribute('.brand__img', 'src')).indexOf('logo-pkr') >= 0, 'logo PKR pada dashboard');
  semak(await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return p.parti === 'PKR' && p.sayap === 'utama'; }), 'profil PKR, umur 38: laluan Utama (bukan AMK)');
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { ap: 10, myr: 20000, jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: p.tahun }],
    pru: Object.assign({}, MyPolitikPRU.getPRU(p), { status: { jenis: 'MP', kerusi: 'Selayang', kerajaan: true, sejakTahun: p.tahun, sejakBulan: p.bulan }, sejarah: [{ jenis: 'PARLIMEN', kerusi: 'Selayang', hasil: 'menang', majoriti: 15120, tahun: p.tahun, bulan: p.bulan }] }),
    kerusiNasional: { tahun: p.tahun, bulan: p.bulan, parti: 81, rakan: 32, pembangkang: 105, bebas: 4, kerajaan: true, gabungan: ['BN'], ubah: { PH: -30, PN: 0 }, pecahTetap: false, dun: { jumlah: 56, kerajaan: 36, bebas: 1, pembangkang: 19, negeri: 'Selangor' } } } }); NusaUI.render(); });
  await pg.click('[data-tab="profil"]:visible'); await pg.waitForTimeout(500);
  const pf = await pg.textContent('#panel-profil');
  semak(/PKR: Parti/.test(pf) && /kuota PKR/.test(pf) && /perwakilan Cabang/.test(pf) && /DAP/.test(pf) && /Kongres Nasional/.test(pf), 'kad PKR (PH, kuota, Kongres)');
  semak(/Ketua Cabang/.test(pf) && !/Ketua Bahagian/.test(pf), 'istilah Ketua Cabang');
  const teks = await pg.evaluate(() => document.body.innerText);
  semak(!/\bUMNO\b/.test(teks), 'tiada perkataan UMNO dalam dashboard PKR');
  semak(!/Majlis Kerja Tertinggi|\bMKT\b|Perhimpunan Agung/.test(teks), 'tiada MKT / Perhimpunan Agung');
  const kodJ = await pg.$eval('[data-pkr-cb]', (x) => x.value);
  const sebelum = await pg.evaluate((k) => MyPolitikPKR.sokonganBahagian(MyPolitikSave.loadPlayer())[k], kodJ);
  await pg.click('[data-pkr="jelajah"]'); await pg.waitForTimeout(500);
  semak(await pg.evaluate((k) => MyPolitikPKR.sokonganBahagian(MyPolitikSave.loadPlayer())[k], kodJ) > sebelum, 'Jelajah Cabang menaikkan sokongan perwakilan');
  // v13.36: Fasa 2 (tahun pemilihan 2028, bulan 2)
  await pg.evaluate(() => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { tahun: 2028, bulan: 2, ap: 30, myr: 40000 } }); NusaUI.render(); });
  await pg.click('[data-tab="profil"]:visible'); await pg.waitForTimeout(400);
  const f2 = await pg.textContent('.pkr-kad');
  semak(/Semangat Reformasi/.test(f2) && /Pasukan Perwakilan/.test(f2) && /Kem Dalaman/.test(f2) && /Fasal 21\.11/.test(f2) && /Fasal 17\.2B/.test(f2), 'kad PKR Fasa 2 (Reformasi, Pasukan, Kem, Presiden)');
  await pg.fill('[data-pkr-isi="calon"]', '30'); await pg.dispatchEvent('[data-pkr-isi="calon"]', 'change'); await pg.waitForTimeout(300);
  semak(/kuota 9/.test(await pg.textContent('.pkr-kad')), 'kuota wanita 30% dikira semula (9 daripada 30)');
  await pg.click('[data-pkr="pasukan"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => { const x = MyPolitikSave.loadPlayer().pkr.pasukan; return !!x && x.calon === 30 && x.patuh; }), 'Pasukan Perwakilan didaftarkan (30 calon, kuota dipenuhi)');
  const r0 = await pg.evaluate(() => MyPolitikPKR.reformasi(MyPolitikSave.loadPlayer()));
  await pg.click('[data-pkr="forum"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate((a) => MyPolitikPKR.reformasi(MyPolitikSave.loadPlayer()) > a, r0), 'Forum Reformasi menaikkan meter');
  await pg.click('[data-pkr="kem"][data-kem="A"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().pkr.kem === 'A'), 'menyertai Kem A');
  semak(await pg.$eval('[data-pkr="tangguh"]', (b) => b.disabled), 'butang tangguh dikunci (bukan Presiden)');
  const fs0 = await pg.evaluate(() => [MyPolitikParti.ke('Memberi wang bagi mendapatkan undi (Fasal 20.13)'), MyPolitikParti.ke('Hak keahlian anda digantung (Fasal 20.10b).'), MyPolitikParti.dari('Memberi wang bagi mendapatkan undi (Perlembagaan PKR, Fasal 43.2)')]);
  semak(/Perlembagaan PKR, Fasal 43\.2/.test(fs0[0]) && /Perlembagaan PKR, Fasal 41\.7/.test(fs0[1]) && /Fasal 20\.13/.test(fs0[2]), 'rujukan disiplin dipetakan ke Perlembagaan PKR: ' + fs0.join(' | '));
  const kr = await pg.evaluate(() => { const h = window.NusaPaparan.htmlKerusi(MyPolitikSave.loadPlayer()); const d = document.createElement('div'); d.innerHTML = h; return d.textContent; });
  semak(/Pakatan Harapan \(★ parti anda\)/.test(kr) && /Barisan Nasional/.test(kr) && /Perikatan Nasional/.test(kr), 'kad kerusi PH: ' + kr.slice(0, 200));
  await pg.evaluate(() => document.querySelector('#tab-dewan').click()).catch(() => {}); await pg.waitForTimeout(600);
  const hm = await pg.evaluate(() => { const h = document.querySelector('#panel-dewan .dw-hemi'); return h ? { leg: h.querySelector('.dw-hemi-leg').textContent, n: h.querySelectorAll('circle').length } : null; });
  semak(hm && /PKR/.test(hm.leg) && /BN/.test(hm.leg) && /PN/.test(hm.leg) && hm.n === 222, 'carta hemisikal Dewan Rakyat dengan PKR, BN dan PN: ' + JSON.stringify(hm));
  if (process.env.SKRIN) { await pg.addStyleTag({ content: '.toast-stack,.toast,#mpa-bar,.tut-fab{display:none!important}' }); await pg.click('[data-tab="profil"]:visible'); await pg.waitForTimeout(400); const k = await pg.$('.pkr-kad'); if (k) { await k.screenshot({ path: process.env.SKRIN }).catch(() => {}); } }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(700);
  await pg.click('[data-tab="profil"]:visible').catch(() => {}); await pg.waitForTimeout(500);
  const bocor = await pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = []; const k = document.querySelector('.pkr-kad'); if (!k) { return ['(tiada kad)']; } const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t)) { out.push(t.slice(0, 140)); } } return out; }, BM.source);
  semak(bocor.length === 0, 'EN: tiada BM bocor dalam kad PKR:\n    ' + bocor.slice(0, 15).join('\n    '));
  const bocorSemua = [];
  for (const tab of ['profil', 'tindakan', 'pemilihan', 'mesyuarat', 'dewan']) {
    await pg.click('[data-tab="' + tab + '"]:visible').catch(() => {}); await pg.waitForTimeout(500);
    const b = await pg.evaluate(([src, tb]) => { const re = new RegExp(src, 'i'), out = []; const k = document.querySelector('#panel-' + tb); if (!k) { return ['(tiada panel ' + tb + ')']; } const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); const pe = n.parentElement; if (t && re.test(t) && pe && pe.offsetParent !== null && !pe.closest('select')) { out.push(t.slice(0, 120)); } } return out; }, [BM.source, tab]);
    b.forEach((x) => bocorSemua.push(tab + ': ' + x));
  }
  if (process.env.SENARAI) { console.log(bocorSemua.join('\n')); }
  semak(bocorSemua.length === 0, 'EN: tiada BM bocor dalam tab dashboard PKR (' + bocorSemua.length + '):\n    ' + bocorSemua.slice(0, 25).join('\n    '));
  semak(ralat.length === 0, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | '));
  await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian PKR lulus.'); process.exit(gagal.length ? 1 : 0);
})();
