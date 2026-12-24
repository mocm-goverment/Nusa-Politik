#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pilihanraya.js   (v14.78)
   Ujian pelayar (Playwright): Pilihan raya diperluas: Hari Penamaan, tindakan khas, hari mengundi, malam keputusan (kiraan langsung, ucapan), penyata; EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Pilihan raya dilangkau.'); process.exit(0); }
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
  const bocorK = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement && n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 120)); } } }); return out; }, [BM.source, sel]);
  const SKIP = '.toast-stack,.toast,[class*=toast]{display:none!important}';
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });   // kad tutorial boleh menutup butang
  const ok0 = await pg.evaluate(() => {
    const S = MyPolitikSave, PR = MyPolitikPRU, KC = { kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', sayap: null, pangkat: 3, tahun: 2026 };
    S.applyEffects({}, { kiraTindakan: false, patch: { ip: 900, reputasi: 60, myr: 200000, ap: 10, jawatan: 'Ketua Cawangan', jawatanList: [KC] } });
    let pru = PR.getPRU(S.loadPlayer()); S.applyEffects({}, { kiraTindakan: false, patch: { tahun: pru.tahunPRU, bulan: pru.bulanPRU } }); PR.isytihar('tamat_penggal', { rng: () => 0.01 });
    if (!PR.pilihKerusi('DUN', { rng: () => 0.01 }).ok) { return 'pilihKerusi'; }
    let a = PR.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PR.runding('abai'); a = PR.getPRU(S.loadPlayer()).aktif; }
    const r = PR.mulaKempen(PR.JANJI.map((x) => x.id).slice(0, 3), 60000, { rng: () => 0.5 }); if (!r.ok) { return r.ralat; }
    pru = PR.getPRU(S.loadPlayer()); pru.aktif.kejutanHari = {}; pru.aktif.undiAwal = 6; S.applyEffects({}, { kiraTindakan: false, patch: { pru } }); NusaUI.render(); return 'ok';
  });
  semak(ok0 === 'ok', 'sedia kempen: ' + ok0);
  await pg.evaluate(() => { const t = document.querySelector('[data-tab="pilihanraya"]'); if (t) { t.click(); } }); await pg.waitForTimeout(700);
  let kad = await pg.textContent('.pru-kempen').catch(() => '');
  semak(/Hari Penamaan Calon/.test(kad) && /Tindakan khas kempen/.test(kad) && /Perbelanjaan kempen/.test(kad) && /Undi awal/.test(kad), 'panel v14.78 (' + kad.slice(0, 200) + ')');
  if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await (await pg.$('.pru-kempen')).screenshot({ path: process.env.SKRIN.replace(/\.png$/, '-kempen.png') }).catch(() => {}); }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800);
  let b = await bocorK('.pru-kempen .v78'); semak(b.length === 0, 'EN: BM bocor (panel kempen):\n    ' + b.slice(0, 20).join('\n    '));
  semak(!!(await pg.$('.pru-kempen [data-act="tokoh"][disabled]')) && !!(await pg.$('.pru-kempen [data-act="debat"][disabled]')), 'tokoh & debat ditutup pada hari 0');
  await pg.waitForTimeout(1500); for (let i = 0; i < 3 && await pg.$('#modal.is-open'); i++) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); }   // peringatan sandaran penggal baharu
  await pg.addStyleTag({ content: '.toast-stack{display:none!important}' });
  await pg.click('.pru-kempen [data-act="penamaan:sederhana"]'); await pg.waitForTimeout(500);
  semak(await pg.evaluate(() => MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()).aktif.penamaan === 'sederhana'), 'penamaan dipilih');
  // terus ke hari ke-14
  await pg.evaluate(() => { const S = MyPolitikSave, PR = MyPolitikPRU, pru = PR.getPRU(S.loadPlayer()); pru.aktif.hari = 14; pru.aktif.campaignDaysLeft = 0; pru.aktif.awalSnap = 50; S.applyEffects({}, { kiraTindakan: false, patch: { pru } }); NusaUI.render(); });
  await pg.waitForTimeout(500);
  b = await bocorK('.pru-kempen .v78'); semak(b.length === 0, 'EN: BM bocor (hari mengundi):\n    ' + b.slice(0, 20).join('\n    '));
  await pg.click('.pru-kempen [data-pru="selesai"]'); await pg.waitForTimeout(600);
  b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (modal hari mengundi):\n    ' + b.slice(0, 20).join('\n    '));
  await pg.click('#modal [data-pilih="paca"]'); await pg.waitForTimeout(900);
  if (await pg.evaluate(() => NusaUndi3D.layak(MyPolitikSave.loadPlayer()))) { b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (tawaran malam undi): ' + b.join(' | ')); await pg.click('#modal-kaki button >> nth=1'); await pg.waitForTimeout(700); }   // v16.02: tawaran 3D -> terus ke keputusan
  semak(!!(await pg.$('#modal .v78-tick')), 'kiraan langsung dalam keputusan');
  b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (keputusan):\n    ' + b.slice(0, 20).join('\n    '));
  await pg.evaluate(() => MyPolitikI18n.setLanguage('MS')); await pg.waitForTimeout(500);
  if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await (await pg.$('#modal .modal__kotak, #modal > *')).screenshot({ path: process.env.SKRIN.replace(/\.png$/, '-keputusan.png') }).catch(() => {}); }
  await pg.click('#modal-kaki button >> nth=0'); await pg.waitForTimeout(800);
  for (let i = 0; i < 4; i++) { const bb = await pg.$('#modal.is-open #modal-kaki button'); if (!bb) { break; } await bb.click(); await pg.waitForTimeout(400); }
  semak(await pg.evaluate(() => { const r = MyPolitikPRU.ringkasan(MyPolitikSave.loadPlayer()); return !!r.penyata && NusaPRU_UI.kad(MyPolitikSave.loadPlayer()).indexOf('data-pru="penyata"') >= 0; }), 'banner penyata');
  await pg.evaluate(() => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { ap: 5 } }); const r = MyPolitikPRU.serahPenyata(); window.__py = r.ok; });
  semak(await pg.evaluate(() => window.__py === true), 'serah penyata');
  semak(ralat.length === 0, 'ralat JS: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Ujian Pilihan raya v14.78 lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
