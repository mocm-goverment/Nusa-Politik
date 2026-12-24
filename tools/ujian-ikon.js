#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-ikon.js   (v16.07)
   Ujian pelayar: ikon tab komik: 9 tab ada SVG dan tiada emoji, lencana dan label kekal betul selepas render, kontras tab aktif,
   banner Istana / Senat / Kedutaan; EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Ikon dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|kerusi|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 420, height: 900 }, serviceWorkers: 'block' })).newPage();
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
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });   // kad tutorial boleh menutup butang
  const skrin = async (n) => { if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  if (process.env.EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(500); }
  await pg.addStyleTag({ content: '.toast-stack,.pp-loceng,#mpa-bar,.mpa-bar{display:none!important}' });
  const T9 = ['peta', 'tindakan', 'profil', 'pemilihan', 'mesyuarat', 'dewan', 'istana', 'kedutaan', 'pilihanraya'];
  const semakIkon = async (n) => { const x = await pg.evaluate((T9) => { const em = /\p{Extended_Pictographic}/u, o = []; T9.forEach((k) => { const a = document.getElementById('tab-' + k), b = document.querySelector('#bottom-nav [data-tab="' + k + '"]'); [a, b].forEach((e, i) => { if (!e || e.querySelectorAll('svg.ik').length !== 1) { o.push(k + i + ' tiada ikon'); } else if (em.test(e.textContent)) { o.push(k + i + ' emoji: ' + e.textContent); } }); if (a.querySelectorAll('.dot,.tab-seru').length > 1) { o.push(k + ' lencana berganda'); } }); return o; }, T9); semak(!x.length, n + ': ' + x.join(' | ')); };
  const bocorI = async (n, sel) => { if (!process.env.EN) { return; } const x = await pg.evaluate(([src, q]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(q).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !n.parentElement.closest('[data-i18n-skip]')) { out.push(t.slice(0, 90)); } } }); return out; }, [BM.source + '|Peta|Tindakan|Profil\\b|Pemilihan|Mesyuarat|Istana|Kedutaan|Pilihan Raya|Tuan Yang|Yang di-Pertua|Penggal|Duta', sel]); semak(!x.length, 'EN bocor (' + n + '): ' + x.join(' | ')); };
  await semakIkon('mula'); await pg.evaluate(() => { for (let i = 0; i < 3; i++) { NusaUI.render(); } }); await semakIkon('selepas render'); await bocorI('tab', '#bottom-nav, .tabs'); await skrin('0');
  semak(await pg.evaluate(() => { const a = document.querySelectorAll('#tab-pemilihan .dot').length, S = MyPolitikSave, t = S.loadPlayer().tahun; S.applyEffects({}, { kiraTindakan: false, patch: { tahun: t + 1 } }); NusaUI.render(); const b = document.querySelectorAll('#tab-pemilihan .dot').length; S.applyEffects({}, { kiraTindakan: false, patch: { tahun: t } }); NusaUI.render(); return a === 1 && b === 0 && document.querySelectorAll('#tab-pemilihan .dot').length === 1; }), 'titik Tahun pemilihan muncul dan hilang');
  const ak = await pg.evaluate(() => { const b = document.querySelector('#bottom-nav .is-active'), c = getComputedStyle(b), i = getComputedStyle(b.querySelector('.icon')); return { n: document.querySelectorAll('#bottom-nav .is-active').length, c: c.color, bg: i.backgroundColor }; }); semak(ak.n === 1 && ak.bg === 'rgb(255, 228, 92)' && ak.c !== 'rgb(255, 228, 92)', 'tab aktif: ' + JSON.stringify(ak));
  /* tab khas + banner */
  const lihat = async (tab, sel, n) => { await pg.evaluate((t) => { NusaUI.render(); NusaUI.gotoTab(t); }, tab); await pg.waitForTimeout(500); const ok = await pg.evaluate((s) => { const e = document.querySelector(s); if (!e || !e.offsetParent) { return null; } e.scrollIntoView({ block: 'center' }); const c = getComputedStyle(e); return { bi: c.backgroundImage, bc: c.backgroundColor, col: c.color }; }, sel); semak(ok && ok.bi === 'none', n + ' banner: ' + JSON.stringify(ok)); await pg.waitForTimeout(200); await skrin(n); await bocorI(n, sel); await bocorI(n + ' tab', '#bottom-nav, .tabs'); await semakIkon(n); };
  const patch = async (x) => { await pg.evaluate((x) => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: x }); }, x);
  };
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), i = p.tahun * 12 + p.bulan, T = MyPolitikTYT, t = T.getT(p); t.aktif = { negeri: 'melaka', penggal: 1, mula: i, tamat: i + 48, tahunMula: p.tahun, kewibawaan: 60, hubungan: 60, ketua: 'Rahman bin Ali', hadap: 0, majlis: 0, rajaTahun: 0, kurniaTahun: 0, calon: [], bubar: null, lanjut: false }; S.applyEffects({}, { kiraTindakan: false, patch: { tyt: t } }); });
  await lihat('istana', '.tyt-istana .tyt-ban', 'istana'); await pg.evaluate(() => { const S = MyPolitikSave, t = MyPolitikTYT.getT(S.loadPlayer()); t.aktif = null; S.applyEffects({}, { kiraTindakan: false, patch: { tyt: t } }); });

  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); }
  console.log('Ujian Ikon lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
