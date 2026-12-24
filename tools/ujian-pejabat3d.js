#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pejabat3d.js   (v16.03)
   Ujian pelayar: Pejabat Anda 3D: tahap ikut jawatan (5 bilik), isi ikut simpanan (Stress, pencapaian, bendera), ketik dan pintasan,
   babak pindah pejabat & langkau, Esc; EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Pejabat 3D dilangkau.'); process.exit(0); }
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
  await pg.evaluate(() => { NusaPejabat3D.uji = true; });
  const bocorP = async (sel) => process.env.EN ? pg.evaluate(([src, q]) => { const re = new RegExp(src, 'i'), out = [], k = document.querySelector(q); if (!k) { return []; } const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !n.parentElement.closest('[data-i18n-skip]')) { out.push(t.slice(0, 100)); } } return out; }, [BM.source + '|Pejabat|Bilik|Buka|Meja|Kerusi|Masuk|Memuatkan|Ketik|Langkau|Akar umbi', sel]) : [];
  const set = async (patch) => { await pg.evaluate((x) => { const S = MyPolitikSave, p = S.loadPlayer(), q = {}; if ('jw' in x) { q.jawatanList = x.jw; q.jawatan = x.jw[0] ? x.jw[0].jawatan : 'Ahli Biasa'; } if ('st' in x) { q.pru = Object.assign({}, MyPolitikPRU.getPRU(p), { status: x.st, statusKedua: null }); } if ('rl' in x) { q.kabinet = Object.assign({}, MyPolitikKabinet.getKabinet(p), { hasGovernmentRole: !!x.rl, roleLevel: x.rl || 'NONE', portfolioName: x.nama || '' }); } if ('stress' in x) { q.stress = x.stress; } S.applyEffects({}, { kiraTindakan: false, patch: q }); NusaUI.gotoTab('profil'); NusaUI.subProfil('ringkasan'); NusaUI.render(); }, patch); await pg.waitForTimeout(400); };
  const buka = async (tunggu) => { await pg.click('[data-pj-buka]'); await pg.waitForFunction(() => document.querySelector('.pj canvas') && !document.querySelector('.pj-muat'), null, { timeout: 20000 }); await pg.waitForTimeout(tunggu || 3500); };
  const hal = async () => pg.evaluate(() => { const X = NusaPejabat3D.semasa; return { t: X.x.th.t, j: document.querySelector('.pj-jaw').innerText, plat: X.x.m.plat, n: X.enjin.barang(), kertas: X.enjin.bil('Kertas') }; });
  const ST = { jenis: 'MP', kerusi: 'Pekan', kerajaan: true, sejakTahun: 2027, sejakBulan: 1 };
  await set({ jw: [], st: null, rl: null, stress: 5 });
  /* enjin gagal dimuat: tutup dengan notis, boleh dicuba semula */
  await pg.route('**/dewan-3d-enjin.js*', (r) => r.abort()); await pg.click('[data-pj-buka]'); await pg.waitForTimeout(1200); semak(await pg.evaluate(() => !document.querySelector('.pj') && !document.body.classList.contains('u3-buka')), 'enjin gagal: pejabat ditutup'); await pg.unroute('**/dewan-3d-enjin.js*');
  await buka(); let h = await hal(); await skrin('0');
  semak(h.t === 0 && h.n.indexOf('Kipas') >= 0 && !h.kertas && h.plat && h.n.indexOf('Kerusi plastik lama') < 0, 'tahap 0: ' + JSON.stringify(h)); let b1 = await bocorP('.pj'); semak(!b1.length, 'EN bocor (0): ' + b1.join(' | '));
  /* ketik setiap barang yang ada maklumat */
  for (const n of ['Anda', 'Papan', 'Meja', 'Kipas']) { const s = await pg.evaluate((n) => NusaPejabat3D.semasa.enjin.skrin(n), n); await pg.mouse.click(s[0], s[1]); await pg.waitForTimeout(450); semak(await pg.evaluate(() => !document.querySelector('.pj-info').hidden), 'ketik ' + n); b1 = await bocorP('.pj-info'); semak(!b1.length, 'EN bocor (' + n + '): ' + b1.join(' | ')); }
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(200); semak(await pg.evaluate(() => !document.querySelector('.pj') && !document.body.classList.contains('u3-buka')), 'Esc menutup');
  await set({ jw: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2026 }] });
  semak(await pg.evaluate(() => !!document.querySelector('.pj-kad .badge')), 'lencana Berpindah pada kad'); b1 = await bocorP('.pj-kad'); semak(!b1.length, 'EN bocor (kad): ' + b1.join(' | '));
  await buka(700); semak(await pg.evaluate(() => !document.querySelector('.pj-pindah').hidden && NusaPejabat3D.semasa.enjin.barang().indexOf('Kipas') >= 0), 'babak pindah: bilik lama dahulu'); await skrin('1'); b1 = await bocorP('.pj'); semak(!b1.length, 'EN bocor (pindah): ' + b1.join(' | '));
  await pg.click('[data-pj="langkau"]'); await pg.waitForTimeout(900); h = await hal(); semak(h.t === 1 && h.n.indexOf('Kabinet fail') >= 0 && h.n.indexOf('Kerusi plastik lama') >= 0 && await pg.evaluate(() => document.querySelector('.pj-pindah').hidden), 'langkau -> pejabat Bahagian: ' + JSON.stringify(h)); await skrin('2');
  await pg.click('[data-pj="tutup"]'); await set({ st: ST }); await buka(6500); h = await hal(); semak(h.t === 2 && h.n.indexOf('Bendera parti') >= 0, 'wakil rakyat: ' + JSON.stringify(h)); await skrin('3'); await pg.click('[data-pj="tutup"]');
  await set({ rl: 'MENTERI_PENUH', nama: 'Menteri Pengangkutan', stress: 45 }); await buka(7000); h = await hal(); semak(h.t === 3 && h.n.indexOf('Meja mesyuarat') >= 0 && !h.kertas, 'Menteri: ' + JSON.stringify(h)); await skrin('4'); b1 = await bocorP('.pj'); semak(!b1.length, 'EN bocor (3): ' + b1.join(' | ')); await pg.click('[data-pj="tutup"]');
  await set({ rl: 'PERDANA_MENTERI', nama: 'Perdana Menteri', stress: 80 }); await buka(8000); h = await hal(); semak(h.t === 4 && h.n.indexOf('Lampu gantung') >= 0 && h.kertas > 10, 'PM, Stress tinggi: ' + JSON.stringify(h)); await skrin('5');
  const s2 = await pg.evaluate(() => NusaPejabat3D.semasa.enjin.skrin('Piala')); await pg.mouse.click(s2[0], s2[1]); await pg.waitForTimeout(500); await skrin('6');
  semak(await pg.evaluate(() => { const b = document.querySelector('.pj-info [data-pj="ke"]'); return b && b.getAttribute('data-v') === 'profil:pencapaian'; }), 'pintasan piala'); await pg.click('.pj-info [data-pj="ke"]'); await pg.waitForTimeout(500);
  semak(await pg.evaluate(() => !document.querySelector('.pj') && !!document.querySelector('.tn-seg__b.is-on[data-v="pencapaian"]')), 'pintasan membuka Profil › Pencapaian');
  await set({ rl: null, st: null, jw: [] }); await buka(6500); h = await hal(); semak(h.t === 0, 'hilang jawatan: kembali ke bilik gerakan'); await pg.click('[data-pj="tutup"]');
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); }
  console.log('Ujian Pejabat 3D lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
