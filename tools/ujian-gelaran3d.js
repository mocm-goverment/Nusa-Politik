#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-gelaran3d.js   (v16.06)
   Ujian pelayar: istiadat gelaran 3D: dimainkan semasa bulan maju, langkau, Esc, nama tidak berubah, enjin gagal dan togol mati = notis biasa;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Gelaran 3D dilangkau.'); process.exit(0); }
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
  await pg.evaluate(() => { NusaGelaran3D.uji = true; });
  const cek = async (n, sel) => { if (!process.env.EN) { return; } const x = await pg.evaluate(([src, q]) => { const re = new RegExp(src, 'i'), out = [], k = document.querySelector(q); if (!k) { return ['tiada ' + q]; } const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !n.parentElement.closest('[data-i18n-skip]')) { out.push(t.slice(0, 100)); } } return out; }, [BM.source + '|Istiadat|Dikurniakan|Reputasi|Langkau|Teruskan|Animasi|hidup|Persekutuan', sel]); semak(!x.length, 'EN bocor (' + n + '): ' + x.join(' | ')); };
  const K = (x) => Object.assign({ nama: "Dato'", negeri: 'Johor', aras: 0, reputasi: 2, dulu: '', kini: "Dato' " }, x);
  const main = async (k) => { await pg.evaluate((k) => { window.__h = undefined; NusaGelaran3D.main(k).then((v) => { window.__h = v; }); }, k); };
  /* enjin gagal: main() pulang false */
  await pg.route('**/dewan-3d-enjin.js*', (r) => r.abort()); await main(K()); await pg.waitForFunction(() => window.__h !== undefined, null, { timeout: 8000 }); semak(await pg.evaluate(() => window.__h === false && !document.querySelector('.g3') && !document.body.classList.contains('u3-buka')), 'enjin gagal: notis biasa'); await pg.unroute('**/dewan-3d-enjin.js*');
  /* penuh hingga kad */
  await main(K()); await pg.waitForFunction(() => document.querySelector('.g3 canvas') && !document.querySelector('.g3-muat'), null, { timeout: 20000 }); await pg.waitForTimeout(700); await skrin('0'); await cek('babak', '.g3-tajuk'); await cek('langkau', '.g3-langkau');
  await pg.waitForFunction(() => !document.querySelector('.g3-kad').hidden, null, { timeout: 60000 }); await pg.waitForTimeout(2500); await skrin('1'); await cek('kad', '.g3-kad');
  semak(await pg.evaluate(() => document.querySelector('.g3-nama').textContent === "Dato' Ahmad Uji" && document.querySelector('.g3-dulu').textContent === 'Ahmad Uji' && document.activeElement.getAttribute('data-g3') === 'terus'), 'nama lama dan baharu'); await pg.click('[data-g3="terus"]'); semak(await pg.evaluate(() => window.__h === true && !document.querySelector('.g3')), 'teruskan menutup');
  /* langkau, wanita, Tun, nama tidak berubah */
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: { avatar: 'wanita', demografik: Object.assign({}, p.demografik, { jantina: 'P' }) } }); }); await main(K({ nama: 'Tun', negeri: null, aras: 3, reputasi: 3, dulu: "Tan Sri Dato' Seri ", kini: 'Tun ' })); await pg.waitForFunction(() => document.querySelector('.g3') && !document.querySelector('.g3-muat'), null, { timeout: 20000 }); await pg.click('[data-g3="langkau"]'); await pg.waitForFunction(() => !document.querySelector('.g3-kad').hidden, null, { timeout: 9000 }); await pg.waitForTimeout(3000); await skrin('2'); await cek('Tun', '.g3-kad'); await pg.keyboard.press('Escape'); semak(await pg.evaluate(() => window.__h === true && !document.querySelector('.g3')), 'Esc menutup kad');
  await main(K({ nama: 'Datuk', negeri: 'Sabah', dulu: 'Tan Sri ', kini: 'Tan Sri ' })); await pg.waitForFunction(() => document.querySelector('.g3') && !document.querySelector('.g3-muat'), null, { timeout: 20000 }); await pg.keyboard.press('Escape'); await pg.waitForFunction(() => !document.querySelector('.g3-kad').hidden, null, { timeout: 9000 }); await cek('tidak berubah', '.g3-kad'); semak(await pg.evaluate(() => !document.querySelector('.g3-dulu') && !!document.querySelector('.g3-nota')), 'nama tidak berubah'); await pg.click('[data-g3="terus"]');
  /* dalam permainan: bulan maju ke bulan istiadat -> istiadat, bukan modal */
  const sedia = async () => pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), GL = MyPolitikGelaran, k = Object.assign({}, MyPolitikKabinet.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Pengangkutan' }); GL.peluang0 = GL.peluang0 || Math.random; Math.random = () => 0.01; S.applyEffects({}, { kiraTindakan: false, patch: { tahun: 2041, bulan: 6, reputasi: 80, integriti: { skor: 80 }, kabinet: k, gelaran: { bulanDato: 60, v87: 1 } } }); const e = GL.prosesBulan({ rng: () => 0 }).peristiwa.filter((x) => x.kurnia); Math.random = GL.peluang0; window.__e = e; return e.map((x) => x.kurnia.nama).join(); });
  semak(/Datuk/.test(await sedia()), 'kurniaan Datuk'); await pg.evaluate(() => { window.__h = 0; NusaUI.lapor(window.__e.slice(0, 1)).then(() => { window.__h = 1; }); }); await pg.waitForSelector('.g3', { timeout: 8000 }); { const mt = await pg.evaluate(() => { const m = document.querySelector('#modal.is-open'); return m ? m.innerText.slice(0, 120) : ''; }); semak(!/Anugerah|Awards/.test(mt), 'istiadat menggantikan notis: ' + mt); if (mt) { console.log('(modal lain terbuka: ' + mt.replace(/\n/g, ' ') + ')'); } } await pg.waitForFunction(() => !document.querySelector('.g3-muat'), null, { timeout: 20000 }); await pg.keyboard.press('Escape'); await pg.waitForFunction(() => !document.querySelector('.g3-kad').hidden, null, { timeout: 9000 }); await pg.keyboard.press('Escape'); await pg.waitForFunction(() => window.__h === 1, null, { timeout: 5000 });
  /* togol mati -> modal biasa */
  await pg.evaluate(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('media'); NusaUI.render(); }); await pg.waitForTimeout(500); await pg.evaluate(() => { document.querySelector('[data-g3-togol]').click(); }); await pg.waitForTimeout(400); semak(await pg.evaluate(() => document.querySelector('[data-g3-togol]').getAttribute('aria-pressed') === 'false'), 'togol'); await pg.evaluate(() => { document.querySelector('[data-g3-togol]').parentElement.id = 'uji-tg'; }); await cek('togol', '#uji-tg');
  await pg.evaluate(() => { NusaUI.lapor(window.__e.slice(0, 1)); }); await pg.waitForSelector('#modal.is-open', { timeout: 5000 }); semak(await pg.evaluate(() => !document.querySelector('.g3')), 'togol mati: notis biasa');
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); }
  console.log('Ujian Gelaran 3D lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
