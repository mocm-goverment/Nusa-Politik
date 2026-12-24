#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-ceramah3d.js   (v16.04)
   Ujian pelayar: Ceramah Perdana 3D: batal tanpa kos, tiga pilihan ucapan, sambutan -> keputusan sebenar, tutup di tengah dikira, langkau,
   togol, enjin gagal = keputusan biasa; tiga latar kawasan; EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Ceramah 3D dilangkau.'); process.exit(0); }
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
  const kempen = async (jenis) => pg.evaluate((jenis) => {
    const S = MyPolitikSave, PR = MyPolitikPRU, KB = { kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', sayap: null, pangkat: 7, tahun: 2026 };
    let pru = PR.getPRU(S.loadPlayer()); if (pru.aktif) { pru.aktif = null; }
    S.applyEffects({}, { kiraTindakan: false, patch: { pru, ip: 2500, reputasi: 65, myr: 300000, ap: 10, jawatan: 'Ketua Bahagian', jawatanList: [KB] } });
    pru = PR.getPRU(S.loadPlayer()); S.applyEffects({}, { kiraTindakan: false, patch: { tahun: pru.tahunPRU, bulan: pru.bulanPRU } }); PR.isytihar('tamat_penggal', { rng: () => 0.01 });
    const pk = PR.pilihKerusi(jenis, { rng: () => 0.01 }); if (!pk.ok) { return 'pilihKerusi: ' + pk.ralat; }
    let a = PR.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PR.runding('abai'); a = PR.getPRU(S.loadPlayer()).aktif; }
    const r = PR.mulaKempen(PR.JANJI.map((x) => x.id).slice(0, 3), 60000, { rng: () => 0.5 }); if (!r.ok) { return r.ralat; }
    pru = PR.getPRU(S.loadPlayer()); Object.assign(pru.aktif, { kejutanHari: {}, undiAwal: 6, hari: 5, campaignDaysLeft: 9, awalSnap: 50, voterSupport: 40, jentera: 100, campaignFunds: 60000, isThreeCorneredFight: false }); S.applyEffects({}, { kiraTindakan: false, patch: { pru } }); NusaUI.render(); return 'ok';
  }, jenis);
  await pg.evaluate(() => { NusaCeramah3D.uji = true; });
  const k0 = await kempen('PARLIMEN'); semak(k0 === 'ok', 'sedia kempen: ' + k0); if (process.env.EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(500); }
  const bocorC = async (sel) => process.env.EN ? pg.evaluate(([src, q]) => { const re = new RegExp(src, 'i'), out = [], k = document.querySelector(q); if (!k) { return []; } const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !n.parentElement.closest('[data-i18n-skip]')) { out.push(t.slice(0, 100)); } } return out; }, [BM.source + '|Hadirin|Sambutan|Ceramah|Ucapan|Pentas|Padang|Naik|Langkau|Jentera|Hari|Teruskan|Jawab|Ajak|Serang|Ucap|Kembali|hidup|mati|Rakyat', sel]) : [];
  const cek = async (n, sel) => { const x = await bocorC(sel || '.c3'); semak(!x.length, 'EN bocor (' + n + '): ' + x.join(' | ')); };
  const kead = async () => pg.evaluate(() => { const a = MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()).aktif; return { h: a.hari, vs: a.voterSupport, d: a.campaignFunds, j: a.jentera }; });
  const tetap = async (x) => { await pg.evaluate((x) => { const S = MyPolitikSave, pru = MyPolitikPRU.getPRU(S.loadPlayer()); Object.assign(pru.aktif, { kejutanHari: {}, kejutanAktif: null, voterSupport: 40, jentera: 100, campaignFunds: 60000, ulang: null }, x || {}); S.applyEffects({}, { kiraTindakan: false, patch: { pru } }); const t = document.querySelector('[data-tab="pilihanraya"]'); if (t) { t.click(); } NusaUI.render(); }, x); await pg.waitForTimeout(400); };
  const klik = async () => { for (let i = 0; i < 4; i++) { const m = await pg.$('#modal.is-open #modal-tutup'); if (!m) { break; } await m.click(); await pg.waitForTimeout(300); } await pg.evaluate(() => document.querySelector('.pru-kempen [data-pru="tindak"][data-id="ceramah"]').click()); };
  const buka = async () => { await klik(); await pg.waitForSelector('[data-c3="naik"]', { timeout: 25000 }); };
  /* enjin gagal dimuat: ceramah biasa */
  await tetap(); let a0 = await kead(), a1; await pg.route('**/dewan-3d-enjin.js*', (r) => r.abort()); await klik(); await pg.waitForTimeout(1500); a1 = await kead(); semak(a1.h === a0.h + 1 && a1.d === a0.d - 3000 && await pg.evaluate(() => !document.querySelector('.c3') && !document.body.classList.contains('d3-sidang')), 'enjin gagal: ceramah biasa ' + JSON.stringify([a0, a1])); await pg.unroute('**/dewan-3d-enjin.js*');
  await cek('togol', '.c3-togol');
  /* batal sebelum naik */
  await tetap(); a0 = await kead(); await buka(); await pg.waitForTimeout(3500); await skrin('0'); await cek('tiba'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); a1 = await kead(); semak(JSON.stringify(a0) === JSON.stringify(a1) && await pg.evaluate(() => !document.querySelector('.c3')), 'batal: tiada kos');
  /* penuh: pilih yang terbaik */
  await buka(); await pg.click('[data-c3="naik"]'); await pg.waitForTimeout(1600); await skrin('1');
  for (let i = 0; i < 3; i++) {
    await cek('pusingan ' + i); const n = await pg.evaluate((i) => { const L = NusaCeramah3D.semasa.X.pus[i].pil; let b = 0; L.forEach((x, k) => { if (x.v > L[b].v) { b = k; } }); return b; }, i); if (i === 1) { await skrin('2'); }
    await pg.click('[data-c3p="' + n + '"]'); await pg.waitForTimeout(200); if (i === 0) { await cek('buih', '.c3-buih'); await skrin('3'); } await pg.waitForSelector('[data-c3="' + (i < 2 ? 'r' + (i + 1) : 'tamat') + '"]'); if (i === 0) { await pg.waitForTimeout(1500); await skrin('4'); } await cek('reaksi ' + i); await pg.click('[data-c3="' + (i < 2 ? 'r' + (i + 1) : 'tamat') + '"]');
  }
  await pg.waitForTimeout(3000); await skrin('5'); await cek('tamat'); const r1 = await pg.evaluate(() => ({ s: NusaCeramah3D.semasa.sam(), k: NusaCeramah3D.semasa.enjin.keadaan(), g: document.querySelector('.c3-hs b').textContent })); a1 = await kead();
  semak(r1.s >= 90 && r1.k.konfeti && a1.h === a0.h + 1 && a1.d === a0.d - 3000 && a1.j === a0.j - 20 && Math.abs(a1.vs - (a0.vs + parseFloat(r1.g))) < 3, 'sambutan terbaik: ' + JSON.stringify([r1, a0, a1]));
  await pg.click('[data-c3="siap"]'); await pg.waitForTimeout(500); semak((await kead()).h === a1.h, 'dikira sekali sahaja'); await pg.waitForTimeout(400);
  /* tutup di tengah ceramah: tetap dikira; pilihan terburuk = hadirin beredar */
  await tetap({ constituencyType: 'URBAN' }); a0 = await kead(); await buka(); await pg.waitForTimeout(3000); await skrin('6'); await pg.click('[data-c3="naik"]'); const w = await pg.evaluate(() => { const L = NusaCeramah3D.semasa.X.pus[0].pil; let b = 0; L.forEach((x, k) => { if (x.v < L[b].v) { b = k; } }); return b; }); await pg.click('[data-c3p="' + w + '"]'); await pg.waitForTimeout(150); await pg.click('[data-c3="tutup"]'); await pg.waitForTimeout(500); a1 = await kead(); semak(a1.h === a0.h + 1 && a1.d === a0.d - 3000, 'tutup di tengah: dikira');
  /* langkau */
  await tetap({ constituencyType: 'MIXED' }); a0 = await kead(); await buka(); await pg.waitForTimeout(3000); await skrin('7'); await pg.click('[data-c3="langkau"]'); await pg.waitForSelector('[data-c3="siap"]'); await cek('langkau'); await pg.click('[data-c3="siap"]'); a1 = await kead(); semak(a1.h === a0.h + 1, 'langkau');
  /* togol mati: terus */
  await tetap(); await pg.click('[data-c3-togol]'); await pg.waitForTimeout(300); a0 = await kead(); await klik(); await pg.waitForTimeout(400); a1 = await kead(); semak(a1.h === a0.h + 1 && await pg.evaluate(() => !document.querySelector('.c3') && document.querySelector('[data-c3-togol]').getAttribute('aria-pressed') === 'false'), 'togol mati'); await cek('togol mati', '.c3-togol');
  /* semua kombinasi teks: susunan sah untuk setiap kawasan dan hari */
  const sh = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(), out = []; ['RURAL', 'MIXED', 'URBAN'].forEach((t) => { for (let h = 0; h < 14; h++) { const X = NusaCeramah3D.susun(p, { constituencyType: t, hari: h }), v = X.pus[0].pil.map((x) => x.v); if (X.pus.length !== 3 || X.pus.some((q) => q.pil.length !== 3 || q.pil.some((z) => !isFinite(z.v))) || Math.max(...v) !== 30) { out.push(t + h); } } }); return out; }); semak(!sh.length, 'susunan: ' + sh.join());
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); }
  console.log('Ujian Ceramah 3D lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
