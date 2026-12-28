#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pencen.js   (v16.51)
   Ujian pelayar (Playwright): kad pencen (Harta > Pendapatan), nama parti lawan tidak dijenamakan semula, peringatan sidang Dewan;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Pencen v16.51 dilangkau.'); process.exit(0); }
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
  const harta = async () => { await pg.evaluate(() => { NusaUI.gotoTab('profil'); NusaUI.subProfil('peribadi'); }); await pg.waitForTimeout(350); await pg.evaluate(() => { const b = document.querySelector('[data-kw="tab"][data-id="pendapatan"]'); if (b) { b.click(); } }); await pg.waitForTimeout(400); };
  await harta(); semak(!!(await pg.$('.pcn')), 'kad pencen kosong'); await bersih('.pcn', 'kad kosong');
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.demografik.umur = 52; p.pencen = { khid: { MP: { b: 60, g: 16000 }, MENTERI_PENUH: { b: 40, g: 14907 }, ADUN: { b: 20, g: 11250 } }, akhir: '', waris: { jumlah: 2100, baki: 90, nama: 'X' } }; S.savePlayer(p); NusaUI.render(); }); await harta();
  semak(/10,808/.test(await pg.textContent('.pcn')), 'jumlah pencen: ' + (await pg.textContent('.pcn'))); await bersih('.pcn', 'kad'); await bersih('.pn-ln', 'penyata'); await sk('kad', '.pcn'); await pg.setViewportSize({ width: 1300, height: 900 }); await pg.waitForTimeout(300); await sk('pc'); await pg.setViewportSize({ width: 420, height: 900 });
  /* baris 169, 171: PAS melawan UMNO: nama lawan kekal */
  await pg.evaluate(() => { const S = MyPolitikSave, R = MyPolitikPRU, p = S.loadPlayer(), q = R.getPRU(p); p.ip = 900; p.myr = 200000; p.ap = 12; q.tahunPRU = p.tahun; q.bulanPRU = p.bulan; p.pru = q; S.savePlayer(p); R.isytihar('penggal', { rng: () => 0.5 }); const z = S.loadPlayer(); z.pru.aktif.fasa = 'kempen'; z.pru.aktif.candidateType = 'PARLIMEN'; z.pru.aktif.kerusi = { jenis: 'PARLIMEN', nama: z.bahagian, kod: '' }; z.pru.aktif.voterSupport = 48; z.pru.aktif.campaignFunds = 20000; z.pru.aktif.lawan = ['UMNO', 'PKR']; S.savePlayer(z); NusaUI.render(); });
  await tutup(); await tab('pilihanraya'); await pg.waitForTimeout(500); const kt = await pg.$$eval('.pru-pecah-ket span', (l) => l.map((x) => x.className + ':' + x.textContent)); semak(kt.some((x) => /UMNO/.test(x) && !/^anda/.test(x)), 'lawan UMNO dipapar: ' + kt.join(' | ')); semak(!kt.some((x) => !/^anda/.test(x) && /PAS/.test(x)), 'tiada lawan PAS: ' + kt.join(' | ')); await sk('lawan');
  /* baris 164 */
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.pru.aktif = null; p.pru.status = { jenis: 'MP', kerusi: p.bahagian, sejakTahun: p.tahun, sejakBulan: p.bulan }; p.kabinet = Object.assign(MyPolitikKabinet.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Pendidikan', portfolioId: '' }); S.savePlayer(p); NusaUI.render(); const D = MyPolitikDewan, q = S.loadPlayer(); q.bulan = D.CONFIG.SESI[0]; S.savePlayer(q); NusaUI.render(); }); await tab('tindakan'); await pg.waitForTimeout(400);
  semak(!!(await pg.$('[data-ingat="dewan"]')), 'peringatan Dewan'); await bersih('#ingat-mes', 'peringatan'); await sk('ingat'); await pg.click('[data-ingat="dewan"]').catch(() => null); await pg.waitForTimeout(400); semak(!(await pg.$('[data-ingat="dewan"]')), 'tersembunyi di tab Dewan');
  semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Pencen v16.51.');
})().catch((e) => { console.error(e); process.exit(1); });
