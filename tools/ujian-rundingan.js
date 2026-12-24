#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-rundingan.js   (v13.33)
   Ujian pelayar (Playwright): Rundingan Gabungan selepas Parlimen tergantung (Presiden UMNO: meja 5 hari, tawaran, perjanjian; wakil runding; janji gabungan; EN tanpa BM bocor). v16.26: js/meja.js.
   Dilangkau (kod keluar 0) jika Playwright atau Chromium tiada. Guna: node tools/ujian-rundingan.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian rundingan dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|kerusi|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1200);
  const P = require('./persekitaran'), g = P.muat(); P.daftar({ nama: 'Presiden Uji' });
  const S = g.MyPolitikSave, p0 = S.loadPlayer(), PRU = g.MyPolitikPRU;
  S.applyEffects({}, { kiraTindakan: false, patch: { jawatan: 'Presiden',
    pru: Object.assign({}, PRU.getPRU(p0), { status: { jenis: 'MP', kerusi: 'X', kerajaan: false }, hubunganGabungan: 50,
      nasional: { status: 'PEMBANGKANG', tahun: p0.tahun, bulan: p0.bulan, parti: 72, rakan: 26, pembangkang: 124, jumlah: 222, majoriti: 112, bolehPM: true, peluangPM: 0, hubungan: 50 } }) } });
  const kod = g.MyPolitikSlot.kod(g.MyPolitikSlot.eksport());
  await pg.click('[data-menu="slot"]'); await pg.waitForTimeout(400); await pg.click('#slp-imp summary'); await pg.fill('#slp-teks', kod); await pg.waitForTimeout(200); await pg.click('#slp-btn-import'); await pg.waitForTimeout(3000);
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(500);
  if (process.env.NYAH) { console.log(await pg.evaluate(() => JSON.stringify({ url: location.href, n: MyPolitikSave.loadPlayer().pru.nasional, j: MyPolitikSave.loadPlayer().jawatan, rg: document.querySelectorAll('.rg-latar').length, m: (document.querySelector('#modal.is-open') || {}).textContent }))); }
  await pg.evaluate(() => { if (!document.querySelector('[data-pru="nasional"]')) { const b = document.createElement('button'); b.setAttribute('data-pru', 'nasional'); b.id = 'uji-nasional'; document.body.appendChild(b); } });   // banner hanya di tab PRU
  const bt = await pg.$('[data-pru="nasional"]'); semak(!!bt, 'butang Keputusan Nasional');
  if (bt) {
    await bt.click(); await pg.waitForTimeout(700);
    const m = await pg.textContent('#modal.is-open').catch(() => '');
    const bocor0 = await pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = [], w = document.createTreeWalker(document.querySelector('#modal.is-open'), 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t)) { out.push(t.slice(0, 120)); } } return out; }, BM.source);
    semak(bocor0.length === 0, 'EN Keputusan Nasional: tiada BM bocor:\n    ' + bocor0.join('\n    '));
    semak(/Hung Parliament|hung Parliament/i.test(m), 'EN: notis Parlimen tergantung: ' + m.replace(/\s+/g, ' ').slice(0, 220));
    await pg.click('#modal.is-open .btn--gold'); await pg.waitForTimeout(700);
    const L = async (q, n) => { const b = await pg.evaluate(([src, q]) => { const re = new RegExp(src, 'i'), out = [], e = document.querySelector(q); if (!e) { return ['TIADA ' + q]; } const w = document.createTreeWalker(e, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !/^(Menteri Besar|Gabungan Parti Sarawak|Gabungan Rakyat Sabah|Pakatan Harapan)$/.test(t) && !(n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 140)); } } return out; }, [BM.source + '|(Gabungan|Janji|Persetujuan|Terbuka|Hari|Tawaran|Desak|Hujah|Rakan|Menteri|Sokongan|Lebihan|Wakil|Tugas|Kurang|Bersetuju|Keluar)', q]); semak(!b.length, 'EN ' + n + ': BM bocor:\n    ' + b.join('\n    ')); if (process.env.SKRIN) { await pg.setViewportSize({ width: 390, height: 1150 }); await pg.waitForTimeout(150); const lim = await pg.evaluate(() => { const m = document.querySelector('.mj'); return m ? m.scrollWidth - m.clientWidth : 0; }); semak(lim <= 1, n + ': limpah ' + lim); await pg.screenshot({ path: process.env.SKRIN + '-' + n + '.png' }); } };
    await pg.evaluate(() => { MyPolitikMeja.setRng(() => 0); });
    semak(await pg.$$eval('.mj .mj-rk', (l) => l.length) >= 3, 'meja dengan rakan'); await L('.mj', 'senarai');
    semak(!(await pg.$('[data-mj="sah"]')), 'tiada sahkan sebelum 112');
    await pg.click('[data-mj="rakan:GPS"]'); await pg.waitForTimeout(150); semak(await pg.$('[data-mj="pilih:tpm"].is-on'), 'tawaran lalai'); await L('.mj', 'meja');
    await pg.click('[data-mj="tawar"]'); await pg.waitForTimeout(200);
    for (let i = 0; i < 4 && await pg.$('[data-mj="tawar"]'); i++) { await pg.click('[data-mj="tawar"]'); await pg.waitForTimeout(200); }
    semak(await pg.evaluate(() => MyPolitikMeja.mejaPresiden(MyPolitikSave.loadPlayer()).r.GPS.setuju), 'GPS bersetuju'); 
    semak(await pg.$('[data-mj="sah"]'), 'boleh disahkan'); await L('.mj', 'perjanjian');
    await pg.click('[data-mj="sah"]'); await pg.waitForTimeout(600);
    const h = await pg.textContent('#modal.is-open').catch(() => '');
    semak(/coalition government|Negotiations failed|Talks failed/i.test(h), 'EN hasil rundingan: ' + h.replace(/\s+/g, ' ').slice(0, 220));
    const bocor2 = BM.test(h) ? h.replace(/\s+/g, ' ') : ''; semak(!bocor2, 'EN hasil: tiada BM: ' + bocor2.slice(0, 200));
    await pg.click('#modal.is-open .btn--gold').catch(() => {}); await pg.waitForTimeout(700);
    const pm = await pg.textContent('#modal.is-open').catch(() => '');
    const bocor3 = await pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = [], m = document.querySelector('#modal.is-open'); if (!m) { return out; } const w = document.createTreeWalker(m, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t)) { out.push(t.slice(0, 120)); } } return out; }, BM.source);
    semak(bocor3.length === 0, 'EN pilihan kerajaan: tiada BM bocor:\n    ' + bocor3.join('\n    ') + '\n    [' + pm.replace(/\s+/g, ' ').slice(0, 200) + ']');
    const st = await pg.evaluate(() => MyPolitikSave.loadPlayer().pru.nasional);
    semak(st.status === 'GABUNGAN' && st.perjanjian && !st.meja, 'status selepas rundingan: ' + JSON.stringify(st)); semak(!(await pg.$('[data-pilih="TPM"]')), 'TPM sudah dijanjikan'); semak(st.peluangPM === 100, 'PM dipersetujui ' + st.peluangPM);
    /* v16.26: Timbalan Presiden sebagai wakil runding, kad janji */
    const ada = await pg.evaluate(() => { const S = MyPolitikSave, P = MyPolitikPRU, tp = [{ kod: 'timbalan_presiden', jawatan: 'Timbalan Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 11, tahun: 2026 }]; document.querySelectorAll('#modal.is-open').forEach((m) => { m.classList.remove('is-open'); });
      for (let i = 0; i < 400; i++) { const p = S.loadPlayer(), k = p.tahun + '-' + p.bulan; S.applyEffects({}, { kiraTindakan: false, patch: { id: 'wk' + i, jawatan: 'Timbalan Presiden', jawatanList: tp, janjiGabungan: null, kabinet: null, pru: Object.assign({}, P.getPRU(p), { aktif: null, nasional: null, wakil: null, wakilBuka: k, sejarah: [], status: { jenis: 'MP', kerusi: 'X', kerajaan: false }, statusKedua: null, hubunganGabungan: 50 }) } });
        const q = S.loadPlayer(), kn = NusaPaparan.anggarKerusi(q, { tahun: q.tahun, bulan: q.bulan }, { pop: 42 }); S.applyEffects({}, { kiraTindakan: false, patch: { kerusiNasional: kn } }); const w = MyPolitikMeja.wakil(S.loadPlayer()); if (w && !w.kerajaan) { return true; } } return false; });
    semak(ada, 'tugasan wakil dijumpai');
    await pg.evaluate(() => { NusaUI.gotoTab('tindakan'); NusaUI.render(); }); await pg.waitForTimeout(400); semak(await pg.$('[data-mj-buka="wakil"]'), 'banner wakil');
    await pg.evaluate(() => { window.__h = NusaMejaUI.wakil(); }); await pg.waitForTimeout(400); await L('.mj', 'tugas');
    await pg.click('[data-mj="tugas:ya"]'); await pg.waitForTimeout(200); await L('.mj', 'wakil'); await pg.evaluate(() => { MyPolitikMeja.setRng(() => 0.999); });
    for (let i = 0; i < 2; i++) { const b = await pg.$('button[data-mj^="rakan:"]'); if (!b) { break; } await b.click(); await pg.waitForTimeout(150); semak(!(await pg.$('[data-mj="pilih:tpm"]')), 'wakil: tiada tawaran TPM'); await pg.click('[data-mj="tawar"]'); await pg.waitForTimeout(150); const k = await pg.$('[data-mj="kembali"]'); if (k) { await k.click(); await pg.waitForTimeout(150); } }
    if (await pg.$('[data-mj="sah"]')) { await L('.mj', 'lapor'); await pg.click('[data-mj="sah"]'); await pg.waitForTimeout(500); }
    semak(!(await pg.$('.mj')), 'meja ditutup'); const wh = await pg.textContent('#modal.is-open').catch(() => ''); semak(wh && !BM.test(wh), 'EN hasil wakil: ' + wh.replace(/\s+/g, ' ').slice(0, 260));
    await pg.evaluate(() => { document.querySelectorAll('#modal.is-open').forEach((m) => { m.classList.remove('is-open'); }); const S = MyPolitikSave, p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: { ap: 10, myr: 90000, janjiGabungan: ['GPS', 'BEBAS'].map((k) => ({ kod: k, tahun: p.kerusiNasional.tahun, bulan: p.kerusiNasional.bulan, mula: 1, tamat: p.tahun * 12 + p.bulan + 20, maju: 2 })) } }); NusaUI.subTindakan('kerajaan'); }); await pg.waitForTimeout(400);
    await L('.mj-janji', 'janji'); await pg.click('[data-mj-janji="0"]'); await pg.waitForTimeout(300); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().janjiGabungan.length) === 1, 'janji ditunaikan');
    /* v16.28: DUN tergantung */
    await pg.evaluate(() => { document.querySelectorAll('#modal.is-open').forEach((m) => { m.classList.remove('is-open'); }); const S = MyPolitikSave, N = MyPolitikNegeri, st = N.status; N.status = (p) => { const x = st(p); return Object.assign({}, x, { sayaPengerusi: true, bp: Object.assign({}, x.bp, { pengerusi: { nama: p.nama, pemain: true } }) }); };
      const p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: { jawatan: 'Ketua Bahagian', jawatanList: [], janjiGabungan: null, kabinet: null, pru: { status: { jenis: 'ADUN', kerusi: 'X', kerajaan: false }, hubunganGabungan: 60, sejarah: [] }, kerusiNasional: { tahun: p.tahun, bulan: p.bulan, parti: 40, rakan: 30, bebas: 2, pembangkang: 150, kerajaan: false, dun: { jumlah: 36, kerajaan: 14, bebas: 3, pembangkang: 19, negeri: p.negeri, pecah: { PH: 10, PN: 9 } } } } });
      MyPolitikMeja.setRng(() => 0); NusaUI.gotoTab('tindakan'); NusaUI.render(); }); await pg.waitForTimeout(400);
    semak(await pg.$('[data-mj-buka="negeri"]'), 'banner DUN tergantung'); await pg.click('[data-mj-buka="negeri"]'); await pg.waitForTimeout(400); await L('.mj', 'negeri senarai'); if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + 'n1.png' }); }
    await pg.click('[data-mj="rakan:PH"]'); await pg.waitForTimeout(150); semak(!(await pg.$('[data-mj="pilih:tpm"]')), 'negeri: tiada TPM'); await L('.mj', 'negeri meja'); if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + 'n2.png' }); }
    await pg.click('[data-mj="pilih:janji"]'); await pg.click('[data-mj="tawar"]'); await pg.waitForTimeout(150); if (await pg.$('[data-mj="pilih:desak"]')) { await pg.click('[data-mj="pilih:desak"]'); await pg.click('[data-mj="tawar"]'); await pg.waitForTimeout(150); }
    semak(await pg.$('[data-mj="sah"]'), 'negeri: boleh disahkan'); await L('.mj', 'negeri perjanjian'); if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + 'n3.png' }); }
    await pg.click('[data-mj="sah"]'); await pg.waitForTimeout(500); const nh = await pg.textContent('#modal.is-open').catch(() => ''); semak(/state government/i.test(nh) && !BM.test(nh), 'EN hasil negeri: ' + nh.replace(/\s+/g, ' ').slice(0, 260));
    await pg.click('#modal.is-open .btn--gold'); await pg.waitForTimeout(700); const mh = await pg.textContent('#modal.is-open').catch(() => ''); semak(/Menteri Besar/.test(mh) && /already agreed/.test(mh), 'EN tuntut MB: ' + mh.replace(/\s+/g, ' ').slice(0, 300));
  }
  semak(ralat.length === 0, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | '));
  await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian rundingan lulus.'); process.exit(gagal.length ? 1 : 0);
})();
