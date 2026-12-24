#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-prestasi-negeri.js   (v16.08)
   Ujian pelayar (Playwright): kad Prestasi Negeri (tab Tindakan › Kerajaan): ringkasan, carta, projek mega hingga siap, kedudukan, ADUN lihat sahaja;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Prestasi Negeri v16.08 dilangkau.'); process.exit(0); }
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
  const keKerajaan = async () => { await pg.evaluate(() => document.querySelector('#tab-tindakan').click()); await pg.waitForTimeout(400); await pg.evaluate(() => { const b = document.querySelector('[data-act="tn-sub"][data-v="kerajaan"]'); if (b) { b.click(); } }); await pg.waitForTimeout(500); };
  await pg.addStyleTag({ content: '.toast-stack,.pp-loceng,#mpa-bar,.mpa-bar{display:none!important}' }); const EN = !!process.env.EN; if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(600); }
  const RE2 = 'Kedudukan|Projek|Indeks|Ringkasan|Cadang|Tender terbuka|Rundingan|Bina\\b|Siap|juta|Lewat|Bayar|Tolak|Teruskan|Tiada|Kesan|Petunjuk|Perlu|Rakyat';
  const cek = async (n) => { if (!EN) { return; } const x = await pg.evaluate(([a, c]) => { const re = new RegExp(a + '|' + c, 'i'), out = [], k = document.querySelector('.pn-kad'); if (!k) { return ['tiada kad']; } const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !n.parentElement.closest('[data-i18n-skip]')) { out.push(t.slice(0, 110)); } } return out; }, [BM.source, RE2]); semak(!x.length, 'EN bocor (' + n + '): ' + x.join(' | ')); };
  const skrin = async (n) => { if (process.env.SKRIN) { const el = await pg.$('.pn-kad'); if (el) { await el.screenshot({ path: process.env.SKRIN + n + '.png' }); } } };
  const tab = async (t) => { await pg.click('[data-pn-tab="' + t + '"]'); await pg.waitForTimeout(350); };
  await keKerajaan(); semak(!(await pg.$('.pn-kad')), 'tiada kad tanpa jawatan kerajaan negeri');
  await pg.evaluate(() => { const S = MyPolitikSave; S.applyEffects({}, { kiraTindakan: false, patch: { negeri: 'Perak', ap: 20, kabinet: Object.assign({}, MyPolitikKabinet.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'EXCO_NEGERI', portfolioId: 'exco_kerjaraya', portfolioName: 'EXCO Kerja Raya, Infrastruktur & Kemudahan Awam', governanceRating: 60 }) } }); NusaUI.render(); });
  await keKerajaan(); semak(await pg.evaluate(() => document.querySelectorAll('.pn-i').length === 5 && !!document.querySelector('.pn-gl') && /Perak/.test(document.querySelector('.pn-kad h2').textContent)), 'ringkasan: 5 petunjuk + carta'); await cek('ringkasan'); await skrin('0');
  const ct = await (await pg.$('.pn-carta')).boundingBox(); await pg.evaluate(() => document.querySelector('.pn-carta').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(500); const c2 = await (await pg.$('.pn-carta')).boundingBox(); await pg.mouse.move(c2.x + c2.width / 2, c2.y + c2.height / 2); await pg.waitForTimeout(150); semak(ct && await pg.evaluate(() => { const t = document.querySelector('.pn-tip'); return !t.hidden && /\d/.test(t.textContent); }), 'petua carta');
  await tab('k'); semak(await pg.evaluate(() => document.querySelectorAll('.pn-jd tr').length === 13 && document.querySelectorAll('.pn-jd .is-anda').length === 1), '13 negeri'); await cek('kedudukan'); await skrin('1');
  await tab('p'); await cek('projek'); await skrin('2'); await pg.evaluate(() => { window.__r = Math.random; Math.random = () => 0.01; }); await pg.click('[data-pn="cadang:banjir"]'); await pg.waitForTimeout(400); semak(!!(await pg.$('[data-pn^="tender:buka"]')), 'pilihan tender'); await cek('tender'); await skrin('3'); await pg.click('[data-pn^="tender:terus"]'); await pg.waitForTimeout(400); await cek('bina');
  const maju = async () => { await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), b = p.bulan === 12; S.applyEffects({}, { kiraTindakan: false, patch: { bulan: b ? 1 : p.bulan + 1, tahun: b ? p.tahun + 1 : p.tahun } }); MyPolitikPrestasi.prosesBulan(); NusaUI.render(); }); await pg.waitForTimeout(200); };
  for (let i = 0; i < 6 && !(await pg.$('[data-pn^="kejutan:"]')); i++) { await maju(); await keKerajaan(); } semak(!!(await pg.$('[data-pn^="kejutan:"]')), 'kejutan projek'); await cek('kejutan'); await skrin('4'); await pg.click('[data-pn^="kejutan:"]'); await pg.waitForTimeout(400);
  for (let i = 0; i < 9 && !(await pg.$('.pn-siap')); i++) { await maju(); await keKerajaan(); } semak(!!(await pg.$('.pn-siap')), 'projek siap'); await cek('siap'); await skrin('5');
  /* v16.23: MB tiga projek serentak dan tiga kelulusan setahun */
  await pg.evaluate(() => { const S = MyPolitikSave, x = MyPolitikPrestasi.getP(S.loadPlayer()); x.dana = 104; x.projek = []; x.baru = []; x.siap = {}; S.applyEffects({}, { kiraTindakan: false, patch: { ap: 20, prestasi: x, kabinet: Object.assign({}, S.loadPlayer().kabinet, { roleLevel: 'MENTERI_BESAR' }) } }); NusaUI.render(); }); await keKerajaan(); await tab('p');
  for (const id of ['hospital', 'banjir']) { if (await pg.$('[data-pn-pilih="1"]')) { await pg.click('[data-pn-pilih="1"]'); await pg.waitForTimeout(300); } await pg.click('[data-pn="cadang:' + id + '"]'); await pg.waitForTimeout(400); }
  semak(await pg.evaluate(() => document.querySelectorAll('.pn-pr.is-kini').length === 2 && /2 \/ 3/.test(document.querySelector('.pn-pip').textContent) && !!document.querySelector('[data-pn-pilih="1"]')), 'dua projek, ruang ketiga'); await pg.click('[data-pn="tender:terus:banjir"]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => !!document.querySelector('[data-pn="tender:buka:hospital"]') && !document.querySelector('[data-pn="tender:buka:banjir"]')), 'tender ikut projek'); await cek('dua projek'); await skrin('7');
  await pg.click('[data-pn-pilih="1"]'); await pg.waitForTimeout(300); await cek('pilih ketiga'); await pg.evaluate(() => document.querySelectorAll('.pn-lagi').forEach((d) => { d.open = false; })); await skrin('8'); await pg.click('[data-pn="cadang:rimba"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => document.querySelectorAll('.pn-pr.is-kini').length === 3 && !!document.querySelector('.pn-kn') && !document.querySelector('[data-pn^="cadang:"]') && document.documentElement.scrollWidth <= 420), 'tiga kelulusan digunakan'); await cek('had'); await skrin('9');
  /* ADUN kerajaan: lihat sahaja */
  await pg.evaluate(() => { Math.random = window.__r; const S = MyPolitikSave, p = S.loadPlayer(), pru = MyPolitikPRU.getPRU(p); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: Object.assign({}, p.kabinet, { hasGovernmentRole: false, roleLevel: 'NONE', portfolioId: null }), pru: Object.assign({}, pru, { status: { jenis: 'ADUN', kerusi: 'Contoh', kerajaan: true, sejakTahun: p.tahun, sejakBulan: 1 } }) } }); NusaUI.render(); }); await keKerajaan(); if (await pg.$('[data-pn-tab="p"]')) { await tab('p'); } semak(await pg.evaluate(() => !!document.querySelector('.pn-kad') && !document.querySelector('[data-pn]')), 'ADUN lihat sahaja'); await cek('ADUN');
  if (process.env.SKRIN) { await pg.evaluate(() => document.documentElement.setAttribute('data-skema', 'gelap')); await tab('r'); await skrin('6'); }
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Prestasi Negeri v16.08.');
})().catch((e) => { console.error(e); process.exit(1); });
