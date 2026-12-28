#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-kahwin3d.js   (v16.58)
   Ujian pelayar (Playwright): skala majlis perkahwinan, persandingan 3D, simpan gambar, notis kelahiran;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian majlis perkahwinan dan kelahiran v16.58 dilangkau.'); process.exit(0); }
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
  const K = async (a) => { await pg.click('[data-kl="' + a + '"]'); await pg.waitForTimeout(500); };
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); Object.assign(p, { tahun: 2031, bulan: 12, ap: 12, myr: 900000, reputasi: 60, keluarga: null }); S.savePlayer(p); NusaKahwin3D.uji = true; NusaUI.render(); NusaUI.gotoTab('profil'); NusaUI.subProfil('keluarga'); }); await pg.waitForTimeout(600);
  await pg.waitForTimeout(3000); await tutup(); await K('kahwin:1'); await bersih('#modal', 'skala majlis'); await sk('majlis'); await pg.click('#modal [data-pilih="kampung"]'); await pg.waitForSelector('.kw3 canvas', { timeout: 8000 }); await pg.waitForFunction(() => NusaKahwin3D.semasa, null, { timeout: 30000 }); await pg.waitForTimeout(1500); await sk('arak'); await bersih('.kw3', '3D');
  await pg.click('[data-kw="langkau"]'); await pg.waitForFunction(() => !document.querySelector('.kw3 .g3-kad').hidden, null, { timeout: 25000 }); await pg.waitForTimeout(1500); await sk('sanding'); await bersih('.kw3 .g3-kad', 'kad 3D');
  const dl = await Promise.all([pg.waitForEvent('download', { timeout: 15000 }), pg.click('[data-kw="gambar"]')]); semak(/majlis-perkahwinan\.jpg/.test(dl[0].suggestedFilename()) && fs.statSync(await dl[0].path()).size > 8000, 'gambar disimpan'); await pg.click('[data-kw="terus"]'); await pg.waitForTimeout(600); semak(!(await pg.$('.kw3')) && await pg.evaluate(() => !!MyPolitikSave.loadPlayer().keluarga.pasangan), 'berkahwin dan ditutup');
  /* notis kelahiran melalui bulan sebenar */
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.tahun = 2032; p.bulan = 1; p.keluarga.tahunProses = 2031; p.ap = 8; S.savePlayer(p); MyPolitikKeluarga.prosesBulan({ rng: () => 0.01 }); NusaUI.render(); MyPolitikKeluargaUI.selepasBulan(); }); await pg.waitForSelector('#kl-lahir'); await bersih('#modal', 'kelahiran'); await sk('lahir');
  await pg.click('[data-kl-cad] >> nth=2'); await pg.fill('#kl-lahir', 'Iman'); await pg.click('#modal [data-pilih="cuti"]'); await pg.waitForTimeout(600); semak(await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return /^Iman /.test(p.keluarga.anak[0].nama) && p.ap === 6 && !p.keluarga.notisLahir; }), 'nama dan cuti disimpan');
  semak(await pg.evaluate(() => ['cina', 'india', 'dayak', 'kdm'].every((k) => { const p = MyPolitikSave.loadPlayer(); p.keluarga.kaum = k; return NusaKahwin3D.data(p, { skala: 'besar', pasangan: { j: 'P' } }).tema === k; })), 'tema ikut kaum');
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian majlis perkahwinan dan kelahiran v16.58.');
})().catch((e) => { console.error(String(e).slice(0, 300)); process.exit(1); });
