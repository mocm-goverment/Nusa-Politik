#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-laluan.js   (v14.84)
   Ujian pelayar (Playwright): Laluan PM & MB — jadual calon MB, Krisis Majoriti (Akuan Berkanun), calon kompromi PM; EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian laluan v14.84 dilangkau.'); process.exit(0); }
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
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });
  const tutup = async () => { for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open [data-pilih], #modal.is-open .modal__close, #modal.is-open button'); if (!b) { break; } await pg.keyboard.press('Escape'); await pg.waitForTimeout(250); if (!(await pg.$('#modal.is-open'))) { break; } } };
  const pilih = async (id) => { await pg.click('#modal.is-open [data-pilih="' + id + '"]'); await pg.waitForTimeout(450); };
  const teksModal = async () => pg.evaluate(() => { const m = document.querySelector('#modal.is-open'); return m ? m.textContent : ''; });
  // ---- 1. MB: jadual calon ----
  const ok1 = await pg.evaluate(() => {
    const S = MyPolitikSave, PR = MyPolitikPRU, KB = MyPolitikKabinet;
    S.applyEffects({}, { kiraTindakan: false, patch: { ap: 10, ip: 200, reputasi: 60, pru: Object.assign({}, PR.getPRU(S.loadPlayer()), { status: { jenis: 'ADUN', kerusi: 'N.01', sejakTahun: 2026, sejakBulan: 3, kerajaan: true } }) } });
    const r = KB.bukaLobi('DUN'); NusaUI.render(); return r.ok ? 'ok' : r.ralat;
  });
  semak(ok1 === 'ok', 'lobi DUN: ' + ok1);
  await pg.evaluate(() => { const t = document.querySelector('[data-tab="pilihanraya"]'); if (t) { t.click(); } }); await pg.waitForTimeout(600);
  const adaMB = await pg.$('[data-pru="mb"]'); semak(!!adaMB, 'butang MB untuk ADUN bukan Pengerusi');
  if (adaMB) {
    await pg.evaluate(() => document.querySelector('[data-pru="mb"]').click()); await pg.waitForTimeout(600);
    let t = await teksModal(); semak(/Calon pilihan Presiden parti/.test(t) && /Peluang dicalonkan/.test(t), 'jadual calon dalam tetingkap MB (' + t.slice(0, 160) + ')');
    semak(!!(await pg.$('#modal.is-open .ll-t tr.is-anda')), 'baris anda');
    if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await (await pg.$('#modal.is-open .modal, #modal.is-open')).screenshot({ path: process.env.SKRIN.replace('.png', '-mb.png') }).catch(() => {}); }
    await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800);
    let b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (MB):\n    ' + b.slice(0, 20).join('\n    '));
    await pg.evaluate(() => MyPolitikI18n.setLanguage('MS')); await pg.waitForTimeout(400);
    await pilih('LOBIP'); await pg.waitForTimeout(400); t = await teksModal(); semak(/Lobi Presiden/.test(t) && /\+6/.test(t), 'lobi Presiden menambah skor');
    await tutup();
  }
  // ---- 2. Krisis Majoriti ----
  const ok2 = await pg.evaluate(() => {
    const S = MyPolitikSave, PR = MyPolitikPRU, LL = MyPolitikLaluan;
    S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: null, ap: 20, myr: 100000, jawatan: 'Naib Presiden', jawatanList: [{ kod: 'naib_presiden', jawatan: 'Naib Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 10, tahun: 2026 }],
      pru: Object.assign({}, PR.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'P.001', sejakTahun: 2026, sejakBulan: 3, kerajaan: true }, statusKedua: null }) } });
    const r = LL.mulakanKrisis({ rng: () => 0 }); if (!r.ok) { return r.ralat; }
    const l = LL.getLaluan(S.loadPlayer()); l.krisis.sd.parti = 112; l.krisis.saingan = 60; S.applyEffects({}, { kiraTindakan: false, patch: { laluan: l } }); NusaUI.render(); return 'ok';
  });
  semak(ok2 === 'ok', 'krisis: ' + ok2);
  await pg.evaluate(() => { const t = document.querySelector('[data-tab="utama"], [data-tab="profil"]'); if (t) { t.click(); } }); await pg.waitForTimeout(500);
  semak(await pg.evaluate(() => !!document.querySelector('[data-laluan="krisis"]')), 'banner krisis majoriti');
  await pg.evaluate(() => document.querySelector('[data-laluan="krisis"]').click()); await pg.waitForTimeout(600);
  let tk = await teksModal(); semak(/Akuan Berkanun/.test(tk) && !!(await pg.$('#modal.is-open .ll-bar')), 'tetingkap krisis (' + tk.slice(0, 120) + ')');
  if (process.env.SKRIN) { await (await pg.$('#modal.is-open .modal, #modal.is-open')).screenshot({ path: process.env.SKRIN.replace('.png', '-krisis.png') }).catch(() => {}); }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800);
  let b2 = await bocorK('#modal'); semak(b2.length === 0, 'EN: BM bocor (krisis):\n    ' + b2.slice(0, 20).join('\n    '));
  await pg.evaluate(() => MyPolitikI18n.setLanguage('MS')); await pg.waitForTimeout(400);
  await pilih('kukuh'); await pilih('pusingan'); await pilih('pusingan'); await pilih('pusingan'); await pg.waitForTimeout(400);
  tk = await teksModal(); semak(/tanpa pilihan raya/.test(tk), 'keputusan menghadap Agong (' + tk.slice(0, 160) + ')');
  await tutup();
  const peranan = await pg.evaluate(() => MyPolitikKabinet.getKabinet(MyPolitikSave.loadPlayer()).roleLevel); semak(peranan === 'PERDANA_MENTERI', 'PM selepas SD cukup: ' + peranan);
  // ---- 3. Calon kompromi ----
  await pg.evaluate(() => {
    const S = MyPolitikSave, KB = MyPolitikKabinet; S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: null, laluan: {} } }); KB.bukaLobi('PARLIMEN');
    MyPolitikPRU.janaNasional = () => ({ status: 'MAJORITI', parti: 120, rakan: 20 }); MyPolitikLaluan.semakKompromi(S.loadPlayer(), { rng: () => 0 });
    window.MyPolitikLaluanUI.kompromi();
  });
  await pg.waitForTimeout(700);
  const tkm = await teksModal(); semak(/Presiden parti bukan Ahli Parlimen/.test(tkm) && /Tawarkan diri/.test(tkm), 'tetingkap kompromi (' + tkm.slice(0, 120) + ')');
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800);
  let b3 = await bocorK('#modal'); semak(b3.length === 0, 'EN: BM bocor (kompromi):\n    ' + b3.slice(0, 20).join('\n    '));
  await pg.evaluate(() => MyPolitikI18n.setLanguage('MS')); await pg.waitForTimeout(400);
  await pilih('terima'); await pg.waitForTimeout(400); await tutup();
  // ---- 4. v14.85: Presiden memilih MB dalam rundingan nasional ----
  await tutup();
  await pg.evaluate(() => {
    const S = MyPolitikSave, PR = MyPolitikPRU;
    S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: null, laluan: {}, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2026 }],
      pru: Object.assign({}, PR.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'P.001', kerajaan: true }, statusKedua: { jenis: 'ADUN', kerusi: 'N.01', kerajaan: true } }) } });
    const p = S.loadPlayer(), pr = PR.getPRU(p), n = Object.assign(PR.janaNasional(p, pr, null, {}, true), { status: 'MAJORITI', bolehPM: true, selesai: false });
    S.applyEffects({}, { kiraTindakan: false, patch: { pru: Object.assign(pr, { nasional: n }) } });
    NusaPRU_UI.nasional();
  });
  await pg.waitForTimeout(700); await pg.click('#modal.is-open .btn--gold').catch(() => {}); await pg.waitForTimeout(600);
  let tn = await teksModal(); semak(/Majoriti Mudah/.test(tn) && /Kekal di negeri/.test(tn), 'pilihan MB bagi Presiden (majoriti sendiri) (' + tn.slice(0, 160) + ')');
  if (process.env.SKRIN) { await (await pg.$('#modal.is-open .modal, #modal.is-open')).screenshot({ path: process.env.SKRIN.replace('.png', '-nasional.png') }).catch(() => {}); }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800);
  let b4 = await bocorK('#modal'); semak(b4.length === 0, 'EN: BM bocor (nasional MB):\n    ' + b4.slice(0, 20).join('\n    '));
  await pg.evaluate(() => MyPolitikI18n.setLanguage('MS')); await pg.waitForTimeout(400);
  if (await pg.$('#modal.is-open [data-pilih="MB"]')) { await pilih('MB'); await pg.waitForTimeout(500); tn = await teksModal(); semak(/kekal di negeri/.test(tn), 'keputusan MB (' + tn.slice(0, 160) + ')'); } else { semak(false, 'butang MB'); }
  await tutup();
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian laluan PM & MB v14.84.');
})().catch((e) => { console.error(e); process.exit(1); });
