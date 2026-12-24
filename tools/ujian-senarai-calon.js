#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-senarai-calon.js   (v14.74)
   Ujian pelayar (Playwright): Senarai pencalonan & Jawatankuasa Pemilihan Calon: Timbalan Ketua Bahagian boleh serah nama Parlimen (−10), lobi, tidak dipilih, bantu kempen; EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Senarai Calon dilangkau.'); process.exit(0); }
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
  // Timbalan Ketua Bahagian: dahulu tidak layak Parlimen
  await pg.evaluate(() => { const S = MyPolitikSave; S.applyEffects({}, { kiraTindakan: false, patch: { ip: 1000, myr: 40000, ap: 10, reputasi: 50, jawatan: 'Timbalan Ketua Bahagian', jawatanList: [{ kod: 'timbalan_ketua_bahagian', jawatan: 'Timbalan Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 6.5, tahun: 2026 }] } });
    MyPolitikPRU.isytihar('tamat_penggal'); NusaUI.render(); });
  await pg.waitForTimeout(500); await pg.click('[data-tab="pilihanraya"]:visible').catch(() => {}); await pg.waitForTimeout(400);
  await pg.click('[data-pru="buka"]').catch(() => {}); await pg.waitForTimeout(700);
  let isi = await pg.textContent('#modal').catch(() => '');
  semak(/Serahkan nama ke senarai pencalonan/.test(isi) && /−10: Timbalan \/ Naib Ketua Bahagian/.test(isi) && /"Top 5" UMNO/.test(isi), 'modal pencalonan: serah nama, tahap −10, Top 5 (' + isi.slice(0, 400) + ')');
  semak(await pg.$('#modal [data-pilih="PARLIMEN"]:not([disabled])') !== null, 'Timbalan Ketua Bahagian boleh serah nama Parlimen');
  await pg.click('#modal [data-pilih="PARLIMEN"]'); await pg.waitForTimeout(700);
  isi = await pg.textContent('#modal').catch(() => '');
  semak(/Senarai Pencalonan/.test(isi) && /Ketua Bahagian/.test(isi) && /Anda/.test(isi), 'senarai pendek dengan pesaing (' + isi.slice(0, 300) + ')');
  await pg.click('#modal button:has-text("Lobi")'); await pg.waitForTimeout(700);
  semak(await pg.evaluate(() => !!MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()).aktif.lobiCalon), 'lobi jawatankuasa');
  semak(/Lobi jawatankuasa: \+8 peluang/.test(await pg.textContent('#modal').catch(() => '')), 'lobi +8 dipaparkan');
  if (process.env.SKRIN) { await pg.addStyleTag({ content: '.toast-stack,.toast,[class*=toast]{display:none!important}' }); await (await pg.$('#modal .modal__kotak, #modal > *')).screenshot({ path: process.env.SKRIN }).catch(() => {}); }
  await pg.evaluate(() => { MyPolitikI18n.setLanguage('EN'); }); await pg.waitForTimeout(500);
  let b = await bocor(); semak(b.length === 0, 'EN: BM bocor (senarai pendek):\n    ' + b.slice(0, 8).join('\n    '));
  await pg.evaluate(() => { MyPolitikI18n.setLanguage('BM'); const C = MyPolitikPRU.CONFIG; window.__tm = [C.TERIMA_MIN, C.TERIMA_MAKS]; C.TERIMA_MIN = 0; C.TERIMA_MAKS = 0; }); await pg.waitForTimeout(300);
  await pg.click('#modal button:has-text("Dengar")').catch(() => pg.click('#modal button:has-text("Hear")')); await pg.waitForTimeout(800);
  isi = await pg.textContent('#modal').catch(() => '');
  semak(/Tidak dipilih/.test(isi) && /"Top 5" UMNO.*memilih/.test(isi), 'keputusan tidak dipilih menamakan calon (' + isi.slice(0, 300) + ')');
  if (process.env.SKRIN) { await (await pg.$('#modal .modal__kotak, #modal > *')).screenshot({ path: process.env.SKRIN.replace(/\.png$/, '-tolak.png') }).catch(() => {}); }
  await pg.evaluate(() => { const C = MyPolitikPRU.CONFIG; C.TERIMA_MIN = window.__tm[0]; C.TERIMA_MAKS = window.__tm[1]; });
  await pg.click('#modal-kaki button').catch(() => {}); await pg.waitForTimeout(700);
  isi = await pg.textContent('#modal').catch(() => '');
  semak(/Bantu kempen calon parti/.test(isi), 'pilihan bantu kempen selepas tidak dipilih');
  const rep0 = await pg.evaluate(() => MyPolitikSave.loadPlayer().reputasi);
  await pg.click('#modal [data-pilih="BANTU"]').catch(() => {}); await pg.waitForTimeout(700);
  semak(await pg.evaluate((r0) => { const p = MyPolitikSave.loadPlayer(); return !MyPolitikPRU.getPRU(p).aktif && p.reputasi >= r0; }, rep0), 'bantu kempen: tidak bertanding, reputasi tidak turun');
  semak(ralat.length === 0, 'ralat JS: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Ujian Senarai Calon lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
