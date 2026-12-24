#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pejuang.js   (v16.17)
   Ujian pelayar (Playwright): PEJUANG: pendaftaran dalam PN, kuota, minta kerusi (mini game), tab Pemilihan / Mesyuarat / Struktur;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian PEJUANG v16.17 dilangkau.'); process.exit(0); }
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
  await pg.click('[data-gab=PN]'); await pg.waitForTimeout(300); await pg.click('[data-parti=PEJUANG]'); await pg.waitForTimeout(3500);
  semak(/Jerlun/.test(await pg.textContent('#h-parti')), 'petunjuk parti'); await pg.selectOption('#s-negeri', { label: 'Kedah' }); await pg.waitForTimeout(600);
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
  const set = async (l, mu) => { await pg.evaluate(([l, m]) => { const S = MyPolitikSave, p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ ap: 12, ip: 700, myr: 90000, pejuang: Object.assign(MyPolitikPejuang.keadaan(p), m || {}) }, l || {}) }); NusaUI.render(); }, [l, mu]); await pg.waitForTimeout(350); };
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  const a = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return { pt: p.parti, sy: p.sayap, b: p.bahagian }; }); semak(a.pt === 'PEJUANG' && a.sy === 'pemuda' && a.b !== 'Jerlun', 'profil: ' + JSON.stringify(a));
  await set({}); await pg.waitForTimeout(600); await tab('tindakan', 'parti', 'tn-sub'); await sk('-tindakan', '#panel-tindakan .bsm-kump'); semak(await pg.locator('#panel-tindakan .pjg .bsm-tg').count() === 3 && await pg.locator('.pjg-cip').count() === 2, 'kad kuota'); await bersih('#panel-tindakan .pjg', 'kad tindakan');
  for (const x of ['negeri', 'bantu']) { await pg.click('[data-pjg="' + x + '"]'); await pg.waitForTimeout(400); }
  semak(await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return p.ap === 9 && p.pejuang.kekuatan === 7 && p.pru.hubunganGabungan === 54; }), 'persidangan negeri dan bantu'); await bersih('#panel-tindakan .pjg', 'selepas tindakan');
  await pg.click('[data-pjg="minta"]'); await pg.waitForSelector('#modal.is-open'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => { const r = MyPolitikRunding.ringkasan(MyPolitikSave.loadPlayer()); return !!r.aktif && r.aktif.gab === 'PN'; }), 'mini game dibuka'); await sk('-runding'); await tutup(); await pg.waitForTimeout(400);
  semak(/Sambung|Resume|Continue/.test(await pg.textContent('[data-pjg="minta"]')), 'sambung rundingan'); await bersih('#panel-tindakan .pjg', 'sambung');
  await tab('profil', 'parti', 'pf-sub'); await bersih('#panel-profil .pjg', 'kad profil'); await sk('-profil', '#panel-profil .pjg');
  await set({ tahun: 2027, bulan: 6 }); await tab('pemilihan'); await bersih('#panel-pemilihan .banner', 'pemilihan'); await sk('-pemilihan'); semak(!/\bPemuda\b|\bPuteri\b|\bPAU\b/.test(await pg.textContent('#panel-pemilihan')), 'istilah sayap'); await tab('mesyuarat'); await sk('-mesyuarat');
  const um = await pg.evaluate(() => { const w = document.createTreeWalker(document.body, 4); let n; while ((n = w.nextNode())) { const e = n.parentElement; if (/\bUMNO\b|undefined|NaN/.test(n.nodeValue) && !/^(SCRIPT|STYLE)$/.test(e.tagName) && !e.closest('[data-jenama-skip]')) { return n.nodeValue.trim().slice(0, 80); } } return ''; }); semak(um === '', 'teks UMNO / undefined: ' + um);
  await pg.evaluate(() => document.getElementById('btn-struktur').click()); await pg.waitForSelector('#modal.is-open .org-peringkat'); semak(await pg.locator('#modal .org-peringkat').count() >= 2 && !!(await pg.$('#modal .org-tab')), 'struktur: tab sayap'); await bersih('#modal .modal__box, #modal', 'struktur'); await sk('-struktur'); await tutup();
  semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  for (const t of ['peta', 'dewan', 'pilihanraya', 'tindakan']) { await tab(t); }
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian PEJUANG v16.17.');
})().catch((e) => { console.error(e); process.exit(1); });
