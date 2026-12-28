#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-usul-rapor.js   (v16.56)
   Ujian pelayar (Playwright): usul Ahli Parlimen, rapor kerajaan, paparan Bebas dan lantikan wakil Bebas;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian usul dan rapor v16.56 dilangkau.'); process.exit(0); }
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
  /* baris 183: usul Ahli Parlimen */
  const isi = async (kj, x) => { await pg.evaluate(([kj, x]) => { const S = MyPolitikSave, p = S.loadPlayer(), q = MyPolitikPRU.getPRU(p); Object.assign(p, { tahun: 2029, bulan: 4, ap: 12, ip: 5000, myr: 900000, reputasi: 70, usulMP: null, dewan: null, pembangkang: null }, x || {}); q.aktif = null; q.tahunPRU = 2032; q.bulanPRU = 2; q.sejarah = [{ jenis: 'PARLIMEN', hasil: 'menang', tahun: 2027, bulan: 2, kerusi: 'Uji' }]; q.status = { jenis: 'MP', kerusi: 'Uji', sejakTahun: 2027, sejakBulan: 2, kerajaan: kj >= 112 }; q.statusKedua = null; q.nasional = { tahun: 2027, bulan: 2, selesai: true, hasil: kj >= 112 ? 'KABINET' : 'PEMBANGKANG' }; p.pru = q; p.kerusiNasional = { tahun: 2027, bulan: 2, parti: kj, rakan: 0, pembangkang: 220 - kj, bebas: 2, kerajaan: kj >= 112, dun: { jumlah: 56, kerajaan: 25, bebas: 2, pembangkang: 29, negeri: p.negeri } }; S.savePlayer(p); NusaUI.render(); }, [kj, x]); await pg.waitForTimeout(3000); await tutup(); };
  const rg = (n) => pg.evaluate((n) => { Math.random = () => n; }, n), K = async (a) => { await pg.click('[data-um="' + a + '"]'); await pg.waitForTimeout(400); };
  await isi(109); await tab('dewan'); semak(!!(await pg.$('.um-kad [data-um="hantar"]')), 'kad usul'); await bersih('#panel-dewan', 'usul'); await sk('usul1', '.um-kad'); await rg(0.01); await K('hantar'); await bersih('#modal', 'diterima'); await tutup(); await bersih('.um-kad', 'kumpul undi'); await sk('usul2', '.um-kad'); await rg(0.9); await K('media'); await K('pujuk'); await K('pujuk'); semak(await pg.evaluate(() => document.querySelector('[data-um="pujuk"]').disabled), 'tiga hari'); await rg(0.01); await K('undi'); await bersih('#modal', 'keputusan'); await sk('usul3', '#modal .modal__box, #modal > *'); semak(await pg.evaluate(() => !!MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()).aktif || !!document.querySelector('#modal.is-open')), 'kerajaan tumbang'); await rg(0.5); await tutup();
  await isi(109); await tab('dewan'); await pg.click('.um-kad [data-um^="s:Menteri"]'); await pg.waitForTimeout(300); await bersih('.um-kad', 'usul Menteri'); await rg(0.01); await K('hantar'); await tutup(); await rg(0.9); await K('pujuk'); await K('pujuk'); await rg(0.01); await K('undi'); await bersih('#modal', 'Menteri digugurkan'); await sk('usul4', '#modal .modal__box, #modal > *'); await tutup(); await rg(0.5); await bersih('.um-kad', 'rekod usul');
  await isi(130); await tab('dewan'); await K('j:percaya'); await rg(0.01); await K('hantar'); await tutup(); await K('undi'); await bersih('#modal', 'usul percaya'); await tutup(); await rg(0.5);
  /* baris 182: rapor kerajaan */
  await pg.evaluate(() => { const S = MyPolitikSave; MyPolitikRapor.prosesBulan(); const p = S.loadPlayer(); p.rapor.sejarah = [Object.assign({}, p.rapor.papar, { dari: 2022, hingga: 2027, gab: 'PH', gred: 'C' })]; S.savePlayer(p); NusaUI.render(); }); await tab('tindakan', 'kerajaan', 'tn-sub'); semak(!!(await pg.$('.um-rapor')), 'kad rapor'); await pg.evaluate(() => document.querySelectorAll('.um-rapor details').forEach((d) => { d.open = true; })); await bersih('.um-rapor', 'rapor'); await sk('rapor', '.um-rapor');
  /* baris 182: paparan Bebas dan lantikan */
  await isi(109, { etika: { status: 'dipecat', modal: 0, risiko: 0, salah: 1, amaran: 0, rekod: [], hukuman: { jenis: 'dipecat', perkara: 'Ingkar arahan parti', tahun: 2028, bulan: 7, tamatTahun: 2031, tamatBulan: 7 } } }); await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.pru.status.bebas = true; p.pru.status.sikap = 'berkecuali'; p.pru.status.sikapPenggal = p.pru.mulaIdx; S.savePlayer(p); NusaUI.render(); }); await tab('tindakan');
  semak(!!(await pg.$('#p-gantung [data-act="pecat-dibaca"]')), 'butang Faham'); await sk('bebas0', '#p-gantung'); await pg.click('#p-gantung [data-act="pecat-dibaca"]'); await pg.waitForTimeout(500); semak(!/PAS/.test(await pg.textContent('#p-gantung')) && !(await pg.$('[data-act="pecat-dibaca"]')), 'notis dibaca, nama parti lama hilang'); await bersih('#p-gantung', 'kad Bebas'); await sk('bebas1', '#p-gantung');
  await tab('profil', 'kerjaya', 'pf-sub'); semak(/2028/.test(await pg.textContent('#panel-profil [data-sub="kerjaya"]')), 'sejarah keahlian di Kerjaya'); await bersih('#panel-profil [data-sub="kerjaya"]', 'kerjaya'); await tab('profil', 'jawatan', 'pf-sub'); semak(!!(await pg.$('[data-bebas="lantik"]')), 'mohon lantikan'); await bersih('#panel-profil [data-sub="jawatan"]', 'lantikan'); await sk('bebas2', '#panel-profil [data-sub="jawatan"]');
  await pg.click('[data-bebas="lantik"]'); await pg.waitForTimeout(500); await tab('tindakan', 'media', 'tn-sub'); await pg.evaluate(() => document.querySelectorAll('#panel-tindakan details').forEach((d) => { d.open = true; })); semak(await pg.evaluate(() => document.querySelectorAll('[data-act="glc-syarikat"]').length) === 3, 'tiga badan negeri'); await bersih('#panel-tindakan [data-lipat="tn-aset"]', 'GLC Bebas');
  semak(await pg.evaluate(() => document.documentElement.scrollWidth) <= 420, 'tiada limpahan');
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian usul dan rapor v16.56.');
})().catch((e) => { console.error(String(e).slice(0, 300)); process.exit(1); });
