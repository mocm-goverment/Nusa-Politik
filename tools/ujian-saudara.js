#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-saudara.js   (v16.65)
   Ujian pelayar (Playwright): kad ibu bapa dan adik-beradik ahli politik, haluan, cabaran sesama keluarga, runding;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian saudara v16.65 dilangkau.'); process.exit(0); }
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
  await pg.waitForTimeout(3000); await tutup();
  await pg.evaluate(() => { window.__UJI_SAUDARA__ = true; const S = MyPolitikSave, p = S.loadPlayer(); Object.assign(p, { tahun: 2031, bulan: 1, ap: 12, myr: 90000, reputasi: 60, kpol: { ortu: null } }); p.kabinet = Object.assign({}, MyPolitikKabinet.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Pertahanan', portfolioId: 'x' }); p.keluarga = MyPolitikKeluarga.getK(p); p.keluarga.saudara = [{ id: 's0', nama: 'Hanis Uji', j: 'P', kerjaya: 'guru', lahir: 2013, hub: 60 }, { id: 's1', nama: 'Faizal Uji', j: 'L', tua: true, kerjaya: 'kontraktor', lahir: 1999, hub: 60 }, { id: 's2', nama: 'Aisyah Uji', j: 'P', tua: true, kerjaya: 'guru', lahir: 1987, hub: 60 }, { id: 's3', nama: 'Rahim Uji', j: 'L', tua: true, kerjaya: 'penjawat', lahir: 1990, hub: 60 }]; S.savePlayer(p); NusaUI.render(); });
  const buka = async (e, n, v, r) => { await pg.evaluate(([e, r]) => { Math._r = Math._r || Math.random; Math.random = () => r; const S = MyPolitikSave, p = S.loadPlayer(), k = MyPolitikKeluarga.getK(p); MyPolitikSaudara.buka(k, p, e); S.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k } }); NusaSaudaraUI.selepasBulan(); }, [e, r]); await pg.waitForSelector('#modal.is-open [data-pilih="' + v + '"]'); await bersih('#modal', n); await sk(n); semak(await pg.evaluate(() => document.querySelector('#modal .modal, #modal > *').scrollWidth <= innerWidth), 'susun atur ' + n); await pg.click('#modal [data-pilih="' + v + '"]'); await pg.waitForTimeout(600); };
  const sd = (id) => pg.evaluate((i) => MyPolitikSave.loadPlayer().keluarga.saudara.find((x) => x.id === i), id);
  await buka({ jenis: 'umur18', id: 's0' }, 'umur18', 'ijazah', 0.01); semak((await sd('s0')).kerjaya === 'siswa', 'sambung belajar'); await buka({ jenis: 'tukar', id: 's1' }, 'tukar', 'sokong', 0.9); semak((await sd('s1')).kerjaya === 'politik', 'masuk politik');
  await buka({ jenis: 'kes', id: 's1', rm: 180000 }, 'kes', 'biar', 0.9); await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), x = p.keluarga.saudara[1]; delete x.kesM; delete x.pol; delete x.aras; delete x.parti; x.kerjaya = 'banduan'; x.hala = 'kontraktor'; x.penjara = { mula: p.tahun * 12 + p.bulan - 8, tamat: p.tahun * 12 + p.bulan + 40, tahun: 4 }; S.savePlayer(p); });
  await buka({ jenis: 'sakit', id: 's2' }, 'sakit', 'teman', 0.99); await pg.waitForSelector('#modal.is-open [data-pilih="doa"]'); await bersih('#modal', 'duka'); await sk('duka'); await pg.click('#modal [data-pilih="bantu"]'); await pg.waitForTimeout(500); semak(await pg.evaluate(() => { const k = MyPolitikSave.loadPlayer().keluarga; return k.saudara.length === 3 && k.arwah.length === 1; }), 'meninggal dunia');
  await pg.evaluate(() => { NusaUI.gotoTab('profil'); NusaUI.subProfil('keluarga'); }); await pg.waitForTimeout(1500); await tutup(); await pg.evaluate(() => document.querySelectorAll('.kl-sd details, .pg-det').forEach((d) => { d.open = true; })); semak((await pg.$$('.kl-sd')).length === 3, 'tiga kad'); await bersih('.kl-sd', 'kad'); for (let i = 0; i < 2; i++) { if (process.env.SKRIN) { await pg.locator('.kl-sd').nth(i).screenshot({ path: process.env.SKRIN + 'kad' + i + '.png' }); } }
  semak(await pg.evaluate(() => document.querySelector('[data-sdr="ampun:s1"]').disabled && !document.querySelector('[data-sdr="pengaruh:s1"]').disabled), 'pengampunan dikunci, pengaruh dibuka'); await pg.evaluate(() => { Math.random = () => 0.01; }); await tutup(); await pg.evaluate(() => document.querySelector('[data-sdr="pengaruh:s1"]').click()); await pg.waitForSelector('#modal.is-open'); await bersih('#modal', 'pengaruh'); await sk('pengaruh'); await pg.click('#modal-kaki .btn--danger'); await pg.waitForTimeout(600); semak(!(await sd('s1')).penjara && await pg.evaluate(() => MyPolitikSave.loadPlayer().sprm.kes.tahap === 'siasat'), 'bebas dan disiasat');
  if (EN) { const o = await pg.evaluate((src) => { const ev = [], S = MyPolitikSave, M = MyPolitikSaudara, KP = MyPolitikKeluargaPolitik; let n = 1; const r = () => (n = (n * 16807) % 2147483647) / 2147483647; Math.random = r; for (let i = 0; i < 700; i++) { const p = S.loadPlayer(); if (i % 12 === 0) { p.tahun += 1; } p.bulan = i % 12 + 1; p.myr = 90000; p.ap = 9; if (i % 240 === 0) { p.keluarga.saudara = [0, 1, 2, 3].map((q) => ({ id: 'q' + i + q, nama: 'Uji' + q + ' Ali', j: q % 2 ? 'P' : 'L', tua: q > 1, kerjaya: ['guru', 'kontraktor', 'penjawat', 'politik'][q], lahir: p.tahun - 17 - q * 4, hub: 60 })); } S.savePlayer(p); M.prosesBulan({ rng: r }).peristiwa.concat(KP.prosesBulan({ rng: r }).peristiwa).forEach((e) => ev.push(e.mesej)); const s = M.semasa(S.loadPlayer()); if (s) { const l = s.pilihan.filter((v) => !s.sebab[v]), j = M.jawab(l[Math.floor(r() * l.length)], { rng: r }); ev.push(j.mesej); } } return { n: ev.length, l: [...new Set(ev)].map((m) => MyPolitikI18n.terjemah(m) || m).filter((m) => new RegExp(src, 'i').test(m) || /Hubungan|Reputasi|Ketua|Cawangan|menyertai|kini/.test(m)) }; }, BM.source); semak(o.n > 20 && !o.l.length, 'BM bocor peristiwa (' + o.n + '): ' + [...new Set(o.l)].slice(0, 12).join(' ; ')); }
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian saudara v16.65.');
})().catch((e) => { console.error(String(e).slice(0, 300)); process.exit(1); });
