#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-keluarga-politik.js   (v16.59)
   Ujian pelayar (Playwright): kad ibu bapa dan adik-beradik ahli politik, haluan, cabaran sesama keluarga, runding;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian keluarga politik v16.59 dilangkau.'); process.exit(0); }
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
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); Object.assign(p, { tahun: 2031, bulan: 1, ap: 12, reputasi: 60, kpol: { ortu: 'ayah' }, keluarga: null }); S.savePlayer(p); MyPolitikKeluargaPolitik.sedia(); const q = S.loadPlayer(); q.keluarga.saudara = [{ id: 's0', nama: 'Faizal Uji', j: 'L', kerjaya: 'politik', lahir: 2005, hub: 60, aras: 2, parti: 'PAS' }, { id: 's1', nama: 'Aisyah Uji', j: 'P', tua: true, kerjaya: 'politik', lahir: 1996, hub: 60, aras: 3, parti: 'PKR' }, { id: 's2', nama: 'Aqil Uji', j: 'L', kerjaya: 'politik', lahir: 2019, hub: 60, aras: 2, parti: 'PAS' }]; S.savePlayer(q); MyPolitikKeluargaPolitik.sedia(); NusaUI.render(); });
  await pg.waitForTimeout(3000); await tutup(); await pg.evaluate(() => { NusaKeluargaPolitikUI.selepasBulan(); }); await pg.waitForSelector('#modal.is-open'); await bersih('#modal', 'haluan'); await sk('haluan'); await tutup();
  await pg.evaluate(() => { NusaUI.gotoTab('profil'); NusaUI.subProfil('keluarga'); }); await pg.waitForTimeout(500); semak((await pg.$$('.kpl')).length === 3, 'bapa dan dua adik-beradik: ' + (await pg.$$('.kpl')).length); await pg.evaluate(() => document.querySelectorAll('.kpl details').forEach((d) => { d.open = true; })); await bersih('.kpl', 'kad keluarga politik'); semak((await pg.$$eval('.kl-sd', (l) => l.filter((e) => /🎒/.test(e.textContent) && !e.querySelector('.kpl')).length)) === 1, 'v16.61: adik 12 tahun masih belajar'); await bersih('.kl-sd small', 'adik-beradik'); await sk('belajar', '.kl-sd:has-text("🎒")'); await sk('bapa', '.kl-ev.kpl'); await sk('adik', '.kl-sd'); semak(!!(await pg.$('[data-kpl="runding:s1"]')) && !(await pg.$('[data-kpl="runding:s0"]')), 'runding hanya parti berlainan');
  await pg.click('[data-kpl="runding:s1"]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().ap === 11 && document.querySelector('[data-kpl="runding:s1"]').disabled), 'runding 1 AP');
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.keluarga.cabar = { id: 's0', lv: 'cawangan', tahun: p.tahun, mod: null }; S.savePlayer(p); NusaKeluargaPolitikUI.selepasBulan(); }); await pg.waitForSelector('#modal.is-open'); await bersih('#modal', 'cabaran'); await sk('cabar'); await pg.click('#modal [data-pilih="laluan"]'); await pg.waitForTimeout(500); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().keluarga.cabar.mod === 'laluan'), 'beri laluan');
  if (EN) { const o = await pg.evaluate((src) => { const ev = [], M = MyPolitikKeluargaPolitik; for (let i = 0; i < 14; i++) { const S = MyPolitikSave, p = S.loadPlayer(); p.tahun += 1; p.bulan = 1; p.kerusiNasional = Object.assign({}, p.kerusiNasional || {}, { tahun: p.tahun }); S.savePlayer(p); [0.1, 0.9][i % 2] && M.prosesBulan({ rng: () => [0.1, 0.95][Math.floor(i / 5) % 2] }).peristiwa.forEach((e) => ev.push(e.mesej)); } return [...new Set(ev)].map((m) => MyPolitikI18n.terjemah(m) || m).filter((m) => new RegExp(src, 'i').test(m) || /Ketua|Pimpinan|Naib|Timbalan|Menteri/.test(m)); }, BM.source); semak(!o.length, 'BM bocor peristiwa: ' + o.join(' ; ')); }
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian keluarga politik v16.59.');
})().catch((e) => { console.error(String(e).slice(0, 300)); process.exit(1); });
