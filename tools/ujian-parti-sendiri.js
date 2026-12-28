#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-parti-sendiri.js   (v16.11)
   Ujian pelayar (Playwright): tubuh parti sendiri: borang, ROS (pertanyaan, lulus), pelancaran, kad parti, jenama di semua tab;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Parti Sendiri v16.11 dilangkau.'); process.exit(0); }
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
  const keKerajaan = async () => { await pg.evaluate(() => document.querySelector('#tab-tindakan').click()); await pg.waitForTimeout(400); await pg.evaluate(() => { const b = document.querySelector('[data-act="tn-sub"][data-v="kerajaan"]'); if (b) { b.click(); } }); await pg.waitForTimeout(500); };
  const EN = process.env.EN === '1', sk = async (n, sel) => { if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await (sel ? pg.locator(sel).first() : pg).screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  const tutup = async () => { for (let i = 0; i < 6 && await pg.$('#modal.is-open'); i++) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(350); } };
  const tab = async (t, sub, act) => { await pg.evaluate((x) => { const b = document.querySelector('#tab-' + x); if (b) { b.click(); } }, t); await pg.waitForTimeout(350); if (sub) { await pg.evaluate(([a, s]) => { const b = document.querySelector('[data-act="' + a + '"][data-v="' + s + '"]'); if (b) { b.click(); } }, [act, sub]); await pg.waitForTimeout(350); } };
  const kod = async (di) => { const x = await pg.evaluate(() => { const w = document.createTreeWalker(document.body, 4), o = []; let n; while ((n = w.nextNode())) { if (/PSENDIRI/.test(n.nodeValue) && !/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)) { o.push(n.nodeValue.trim().slice(0, 90)); } } return o; }); semak(!x.length, 'kod dalaman terdedah (' + di + '): ' + x.slice(0, 4).join(' ; ')); };
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), pr = MyPolitikPRU.getPRU(p); pr.status = { jenis: 'MP', kerusi: p.bahagian, sejakTahun: 2026, sejakBulan: 1, kerajaan: true };
    S.applyEffects({}, { kiraTindakan: false, pindahan: true, patch: { ip: 900, myr: 120000, ap: 12, reputasi: 62, pru: pr, jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2026 }] } }); });
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); }
  await pg.evaluate(() => NusaUI.render()); await tab('profil', 'kerjaya', 'pf-sub'); await pg.waitForTimeout(200);
  if (!(await pg.$('.pse-mula'))) { await pg.evaluate(() => { const b = [...document.querySelectorAll('#panel-profil button')].find((x) => /Kerjaya|Career/.test(x.textContent)); if (b) { b.click(); } }); await pg.waitForTimeout(400); }
  semak(await pg.$('.pse-mula'), 'kad Tubuh Parti Sendiri dalam Profil'); await pg.evaluate(() => document.querySelector('[data-pse="borang"]').click()); await pg.waitForSelector('#modal.is-open .pse-sy'); await pg.waitForTimeout(400); await sk('-syarat');
  if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor syarat: ' + b.join(' ; ')); }
  await pg.click('[data-pse="langkah:1"]'); await pg.fill('[data-pse-in="nm"]', 'Parti Suara Desa'); await pg.fill('[data-pse-in="sk"]', 'umno'); semak(await pg.isDisabled('[data-pse="langkah:2"]') && (await pg.textContent('[data-pse-er]')).length > 10, 'singkatan UMNO ditolak');
  await pg.fill('[data-pse-in="sk"]', 'desa'); semak(!(await pg.isDisabled('[data-pse="langkah:2"]')), 'nama sah'); for (const x of ['s:w1:2', 's:w2:1', 's:b:2', 's:a:0']) { await pg.click('[data-pse="' + x + '"]'); }
  semak(await pg.inputValue('[data-pse-in="nm"]') === 'Parti Suara Desa', 'nama kekal selepas pilih logo'); await sk('-identiti'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor identiti: ' + b.join(' ; ')); }
  /* v16.57 (baris 197): langkah bendera: reka, muat naik, kembali kepada reka */
  await pg.click('[data-pse="langkah:2"]'); await pg.click('[data-pse="bd:k:3"]'); await pg.click('[data-pse="bd:l:1"]'); await sk('-bendera'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor bendera: ' + b.join(' ; ')); }
  await pg.click('[data-pse="bdm:1"]'); const png = await pg.evaluate(() => { const c = document.createElement('canvas'); c.width = 600; c.height = 300; const g = c.getContext('2d'); g.fillStyle = '#5B2A86'; g.fillRect(0, 0, 600, 300); g.fillStyle = '#FFD43B'; g.fillRect(0, 100, 600, 100); return c.toDataURL('image/png').split(',')[1]; });
  await pg.setInputFiles('[data-pse-gambar]', { name: 'b.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') }); await pg.waitForSelector('[data-pse="bdb"]'); semak(/^data:image\/jpeg/.test(await pg.getAttribute('.pse-bd', 'src')), 'gambar dimuat naik'); await sk('-muatnaik'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor muat naik: ' + b.join(' ; ')); }
  await pg.click('[data-pse="langkah:3"]'); for (const i of [0, 1, 2, 5]) { await pg.click('[data-pse="pj:' + i + '"]'); } semak(await pg.isDisabled('[data-pse="pj:3"]'), 'maksimum 4 penaja'); await sk('-penaja'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor penaja: ' + b.join(' ; ')); }
  await pg.click('[data-pse="mohon"]'); await pg.waitForTimeout(600); await tutup();
  semak(await pg.evaluate(() => /^data:image\/jpeg/.test(MyPolitikSave.loadPlayer().partiSendiri.bd.g)), 'bendera disimpan');
  const a = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return { st: p.partiSendiri && p.partiSendiri.status, ip: p.ip, mp: !!(p.pru && p.pru.status), jw: p.jawatan, prk: p.lompat.prk.length }; }); semak(a.st === 'proses' && a.ip === 370 && !a.mp && a.jw === 'Ahli Biasa' && a.prk === 1, 'selepas mohon: ' + JSON.stringify(a));
  await tab('tindakan'); await pg.waitForSelector('.pse-ros'); await pg.evaluate(() => document.querySelector('.pse-ros').scrollIntoView({ block: 'center' })); if (EN) { const b = await bocorK('.pse-ros'); semak(!b.length, 'BM bocor ROS: ' + b.join(' ; ')); const b2 = await bocorK('#p-gantung'); semak(!b2.length, 'BM bocor banner: ' + b2.join(' ; ')); }
  await pg.evaluate(() => { for (let i = 0; i < 2; i++) { MyPolitikCalendar.majuBulan(); const p = MyPolitikSave.loadPlayer(); if (p.prk && p.prk.aktif) { p.prk.aktif = null; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { prk: p.prk } }); } } NusaUI.render(); });
  await pg.waitForTimeout(400); await tutup(); await sk('-ros', '.pse-ros'); if (EN) { const b = await bocorK('.pse-ros'); semak(!b.length, 'BM bocor pertanyaan: ' + b.join(' ; ')); } await pg.click('[data-pse="q:pinda"]'); await pg.waitForTimeout(300); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().partiSendiri.q) === 'pinda', 'jawapan ROS disimpan');
  await pg.evaluate(() => { const S = MyPolitikSave, x = S.loadPlayer().partiSendiri; x.status = 'lulus'; S.applyEffects({}, { kiraTindakan: false, patch: { partiSendiri: x, ap: 12 } }); NusaUI.render(); }); await pg.waitForSelector('[data-pse="lancar"]'); await kod('sebelum lancar');
  await Promise.all([pg.waitForNavigation(), pg.click('[data-pse="lancar"]')]); await pg.waitForSelector('.pse-lc'); await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' }); await pg.waitForTimeout(500); await sk('-lancar'); if (EN) { const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor lancar: ' + b.join(' ; ')); } await tutup();
  const c = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return { pt: p.parti, jw: p.jawatan, sub: (document.querySelector('.brand__sub') || {}).textContent, logo: (document.querySelector('img.brand__img') || {}).src || '' }; }); semak(c.pt === 'PSENDIRI' && c.jw === 'Presiden' && /DESA/.test(c.sub) && /^data:image\/svg/.test(c.logo), 'jenama parti baharu: ' + JSON.stringify(c).slice(0, 200));
  await tab('tindakan', 'parti', 'tn-sub'); await pg.waitForSelector('#panel-tindakan .pse-parti'); if (EN) { const b = await bocorK('#panel-tindakan .pse-parti'); semak(!b.length, 'BM bocor kad parti: ' + b.join(' ; ')); }
  await pg.click('#panel-tindakan [data-pse="rekrut"]'); await pg.waitForTimeout(300); const bh = await pg.evaluate(() => [...document.querySelectorAll('#panel-tindakan [data-pse-bhg] option')].length); semak(bh > 180, 'senarai kawasan: ' + bh);
  await pg.selectOption('#panel-tindakan [data-pse-bhg]', 'P.004'); await pg.click('#panel-tindakan [data-pse="buka"]'); await pg.waitForTimeout(300); semak(await pg.evaluate(() => { const x = MyPolitikSave.loadPlayer().partiSendiri; return x.bahagian.length === 2 && x.kekuatan === 10 && x.ahli > 4000; }), 'rekrut dan buka Bahagian'); await sk('-parti', '#panel-tindakan .pse-parti');
  semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  for (const t of ['peta', 'tindakan', 'profil', 'pemilihan', 'mesyuarat', 'dewan']) { await tab(t); await kod(t); const s = await pg.evaluate((x) => [...document.querySelectorAll('#panel-' + x + ' [data-act="pf-sub"], #panel-' + x + ' [data-act="tn-sub"]')].map((b) => [b.getAttribute('data-act'), b.getAttribute('data-v')]), t); for (const z of s) { await pg.evaluate(([q, v]) => { const b = document.querySelector('[data-act="' + q + '"][data-v="' + v + '"]'); if (b) { b.click(); } }, z); await pg.waitForTimeout(250); await kod(t + '/' + z[1]); } }
  await tab('profil'); await sk('-profil'); await tab('pemilihan'); await sk('-pemilihan');
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Parti Sendiri v16.11.');
})().catch((e) => { console.error(e); process.exit(1); });
