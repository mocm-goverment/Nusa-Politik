#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-kemaskini.js   (v16.22)
   Ujian pelayar (Playwright): tetingkap Apa yang baharu: pemain baharu, muncul sekali, versi terlepas, menu, tapisan, matikan;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian kemas kini v16.22 dilangkau.'); process.exit(0); }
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
  const EN = process.env.EN === '1', sk = async (n) => { if (process.env.SKRIN) { await pg.waitForTimeout(400); await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  const ls = (k) => pg.evaluate((k) => localStorage.getItem(k), k), set = (o) => pg.evaluate((o) => Object.keys(o).forEach((k) => { if (o[k] === null) { localStorage.removeItem(k); } else { localStorage.setItem(k, o[k]); } }), o);
  const KINI = await pg.evaluate(() => NusaKemasKini.KINI), ada = () => pg.evaluate(() => !!document.querySelector('#km-win.is-open'));
  const muat = async (ms) => { await pg.reload(); await pg.waitForTimeout(ms || 5500); for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(2400); } };
  semak(await ls('nusa_versi_lihat') === KINI, 'pemain baharu ditanda sudah dibaca');
  await pg.addInitScript(() => { window.__UJI_KEMASKINI__ = 1; }); await pg.setViewportSize({ width: 390, height: 844 });
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  await muat(); semak(!(await ada()), 'pemain baharu tidak melihat tetingkap');
  // pemain sedia ada tanpa rekod: sejak v16.17
  await set({ nusa_versi_lihat: null }); await muat(); semak(await ada(), 'pemain sedia ada melihat tetingkap'); await sk('ringkas');
  const r = await pg.evaluate(() => ({ n: document.querySelectorAll('.km-isi > .km-r').length, t: document.querySelector('.km').textContent, l: document.documentElement.scrollWidth, h: document.querySelector('.km').getBoundingClientRect().height, lihat: document.querySelectorAll('[data-km^="ke:"]').length }));
  semak(r.n === await pg.evaluate(() => { const n = NusaKemasKini.himpun('v16.17').baharu.length; return n <= 4 ? n : 3; }) && r.l <= 390 && r.h < 760 && r.lihat >= 2, 'tetingkap ' + JSON.stringify([r.n, r.l, r.h, r.lihat])); semak(/38 \/ 54/.test(r.t) && !/PEJUANG/.test(r.t), 'kandungan sejak v16.17'); semak(await ls('nusa_versi_lihat') === KINI, 'ditanda dibaca');
  await pg.evaluate(() => document.querySelectorAll('#km-win details').forEach((d) => { d.open = true; }));   // v16.24: catatan lama mungkin dilipat
  await pg.click('[data-km="ke:tindakan:utama"]'); await pg.waitForTimeout(500); semak(!(await ada()) && await pg.evaluate(() => !document.getElementById('panel-tindakan').hidden && !document.body.classList.contains('modal-open')), 'Lihat membawa ke Tindakan');
  await muat(); semak(!(await ada()), 'muncul sekali sahaja');
  // lama tidak bermain
  await set({ nusa_versi_lihat: 'v16.05' }); await muat(); semak(await ada(), 'versi terlepas'); const l = await pg.evaluate(() => ({ n: document.querySelectorAll('.km-isi > .km-r').length, d: document.querySelectorAll('.km-lg').length, t: document.querySelector('.km').textContent })); semak(l.n === 3 && l.d === 2 && /PEJUANG/.test(l.t) && /BERSAMA/.test(l.t), 'digabungkan ' + l.n + ' ' + l.d); await sk('lama');
  await pg.click('#km-auto'); semak(await ls('nusa_kemaskini_auto') === '0', 'boleh dimatikan'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); semak(!(await ada()), 'Escape menutup');
  await set({ nusa_versi_lihat: 'v16.05' }); await muat(); semak(!(await ada()), 'dimatikan: tidak muncul'); 
  // menu dan senarai penuh
  await pg.click('#btn-menu'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => { const e = document.getElementById('km-lencana'); return !e.hidden && e.textContent; }) === KINI, 'label merah'); await sk('menu'); await pg.click('#btn-kemaskini'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => document.querySelectorAll('.km-v').length === NusaKemasKiniData.length && document.getElementById('km-lencana').hidden), 'senarai penuh, label hilang'); await sk('penuh');
  await pg.click('[data-km="tapis:betul"]'); semak(await pg.evaluate(() => document.querySelectorAll('.km-v').length === NusaKemasKiniData.filter((x) => x.f).length && !document.querySelector('.km-v .km-r')), 'tapis Dibetulkan');
  if (EN) { await pg.click('[data-km="tapis:semua"]'); const b = await pg.evaluate((src) => { const re = new RegExp(src, 'i'), out = []; const w = document.createTreeWalker(document.querySelector('.km'), 4); let n; while ((n = w.nextNode())) { if (re.test(n.textContent)) { out.push(n.textContent); } } return out; }, BM.source); semak(!b.length, 'BM bocor: ' + b.join(' ; ')); }
  await pg.click('.km-kk [data-maklumbalas]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => { const m = document.querySelector('#mb-win.is-open'); return !!m && !document.querySelector('#km-win.is-open'); }), 'maklum balas dibuka di atas'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); await pg.keyboard.press('Escape');
  // menunggu tetingkap lain; hanya pembetulan = tiada tetingkap; gelap dan komputer
  await set({ nusa_kemaskini_auto: '1', nusa_versi_lihat: 'v16.05' }); await pg.reload(); await pg.waitForTimeout(500); await pg.evaluate(() => { NusaUI.modal({ tajuk: 'Uji', isi: 'x' }); }); await pg.waitForTimeout(4500); semak(!(await ada()), 'menunggu tetingkap lain'); await pg.click('#modal-kaki button'); await pg.waitForTimeout(3500); semak(await ada(), 'muncul selepas tetingkap lain ditutup'); await pg.keyboard.press('Escape');
  await pg.setViewportSize({ width: 1200, height: 900 }); await pg.evaluate(() => { document.documentElement.setAttribute('data-skema', 'gelap'); NusaKemasKini.bukaRingkas('v16.17'); }); await sk('gelap'); semak(await pg.evaluate(() => document.querySelector('.km').getBoundingClientRect().width <= 525 && !/telefon lebih|Simpler phone/.test(document.querySelector('.km').textContent)), 'komputer: tiada perkara telefon');
  semak(!ralat.length, 'ralat JS: ' + ralat.join(' | ')); await br.close(); srv.close();
  if (gagal.length) { console.error('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); } console.log('Ujian kemas kini lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
