#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-nama-kerusi.js   (v14.89)
   Ujian pelayar (Playwright): nama pasangan & anak (input), kad Kerusi Parti & Rundingan, EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian nama-kerusi v14.89 dilangkau.'); process.exit(0); }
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
  const teksModal = async () => pg.evaluate(() => { const m = document.querySelector('#modal.is-open'); return m ? m.textContent : ''; });
  // ---- 1. Nama anak ----
  await pg.evaluate(() => { const KL = MyPolitikKeluarga, S = MyPolitikSave, p = S.loadPlayer(), k = KL.getK(p); k.kaum = 'melayu'; k.anak = [{ id: 'a1', nama: 'Hakim bin ' + p.nama.split(' ')[0], j: 'L', lahir: p.tahun - 2 }];
    S.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k, ap: 20, myr: 100000 } }); NusaUI.render(); });
  await pg.evaluate(() => document.querySelector('#tab-profil').click()); await pg.waitForTimeout(400);
  await pg.evaluate(() => { const b = document.querySelector('[data-act="pf-sub"][data-v="keluarga"]'); if (b) { b.click(); } }); await pg.waitForTimeout(500);
  const adaBtn = await pg.evaluate(() => !!document.querySelector('[data-kl="namaAnak:a1"]')); semak(adaBtn, 'butang ✏️ Nama anak');
  if (adaBtn) {
    await pg.evaluate(() => document.querySelector('[data-kl="namaAnak:a1"]').click()); await pg.waitForTimeout(500);
    semak(!!(await pg.$('#kl-nama-input')), 'input nama');
    await pg.fill('#kl-nama-input', 'Ahmad Danial'); await pg.click('#modal.is-open [data-pilih="simpan"]'); await pg.waitForTimeout(500);
    const nm = await pg.evaluate(() => MyPolitikKeluarga.getK(MyPolitikSave.loadPlayer()).anak[0].nama); semak(/^Ahmad Danial bin /.test(nm), 'nama anak: ' + nm);
  }
  // ---- 2. Kerusi Parti ----
  await pg.evaluate(() => { const S = MyPolitikSave, pr = MyPolitikPRU.getPRU(S.loadPlayer());
    S.applyEffects({}, { kiraTindakan: false, patch: { ap: 10, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2026 }], tahun: pr.tahunPRU - 1, bulan: pr.bulanPRU } }); NusaUI.render(); });
  await pg.evaluate(() => document.querySelector('#tab-pemilihan').click()); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { const d = document.querySelector('.kp-kad'); if (d) { d.open = true; } }); await pg.waitForTimeout(300);
  let t = await pg.evaluate(() => { const k = document.querySelector('.kp-kad'); return k ? k.textContent : ''; });
  semak(/Parlimen ditandingi/.test(t) && /Ikut negeri/.test(t), 'kad Kerusi Parti (' + t.slice(0, 140) + ')');
  await pg.evaluate(() => { const b = document.querySelector('[data-kp="tegas"]'); if (b) { b.click(); } }); await pg.waitForTimeout(600);
  const rk = await pg.evaluate(() => (MyPolitikSave.loadPlayer().rundingKerusi || {}).pilihan); semak(rk === 'tegas', 'rundingan tegas: ' + rk);
  await pg.evaluate(() => { const d = document.querySelector('.kp-kad'); if (d) { d.open = true; } const n = document.querySelector('.kp-ng'); if (n) { n.open = true; } }); await pg.waitForTimeout(300);
  if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); const el = await pg.$('.kp-kad'); if (el) { await el.screenshot({ path: process.env.SKRIN }).catch(() => {}); } }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800);
  const b = await bocorK('.kp-kad'); semak(b.length === 0, 'EN: BM bocor (Kerusi Parti):\n    ' + b.slice(0, 20).join('\n    '));
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian nama & kerusi parti v14.89.');
})().catch((e) => { console.error(e); process.exit(1); });
