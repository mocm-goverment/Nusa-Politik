#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-mula-bebas.js   (v16.41)
   Ujian pelayar (Playwright): mula sebagai calon Bebas dari borang pendaftaran, Pejabat Khidmat, penentu kerajaan (EN=1, SWK=1, SKRIN=awalan).
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian sentuh dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|kerusi|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 400, height: 860 }, hasTouch: false })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1200);
  await pg.click('text=Permainan baharu'); await pg.waitForTimeout(1000);
  const EN = !!process.env.EN, SH = async (n, sel) => { if (process.env.SKRIN) { const e = sel ? await pg.$(sel) : pg; if (e) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); } } };
  await pg.check('#f-laluan input[value="bebas"]'); await pg.waitForTimeout(400); semak(!(await pg.isVisible('#f-parti')), 'medan parti disembunyikan'); semak(await pg.isVisible('#s-wilayah'), 'medan wilayah'); semak(!(await pg.isVisible('#sayap-grid')), 'pilihan sayap disembunyikan');
  if (process.env.SWK) { await pg.selectOption('#s-wilayah', 'PBB'); } await pg.waitForTimeout(3000); await SH('borang', '#reg-form');
  await pg.selectOption('#s-negeri', { index: 1 }); await pg.waitForTimeout(600); await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300); if (!process.env.SWK) { await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300); } await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Roslan bin Ali'); await pg.fill('#f-umur', '45'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0')); await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500); semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate((en) => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } if (en) { localStorage.setItem('nusaLang', 'EN'); } }, EN); await pg.reload(); await pg.waitForTimeout(1800); for (let k = 0; k < 6; k++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  const p = await pg.evaluate(() => { const x = MyPolitikSave.loadPlayer(); return { b: x.mulaBebas, d: MyPolitikPRU.dipecat(x), parti: x.parti, sayap: x.sayap }; }); semak(p.b && p.d && p.sayap === 'utama' && p.parti === (process.env.SWK ? 'PBB' : 'UMNO'), 'profil Bebas: ' + JSON.stringify(p));
  const tidakPecat = async (n) => { const t = await pg.evaluate(() => document.body.innerText); const m = t.match(/.{0,40}(dipecat|pemecatan|Hantar Rayuan|expelled|Bukan Ahli \().{0,40}/i); semak(!m, 'teks pemecatan (' + n + '): ' + (m && m[0])); };
  await tidakPecat('utama'); await SH('utama'); semak(/Ahli Politik Bebas|Independent Politician/.test(await pg.textContent('#p-jawatan')), 'lencana');
  await pg.evaluate(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kawasan', true); }); await pg.waitForTimeout(500); semak(await pg.$('.pk-kad'), 'kad Pejabat Khidmat'); await pg.evaluate(() => document.querySelector('[data-pk="ziarah"]').click()); await pg.waitForTimeout(300); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().khidmat.kenal === 16), 'ziarah'); await SH('khidmat', '.pk-kad'); await tidakPecat('kawasan');
  if (EN) { const t = await pg.evaluate(() => document.querySelector('.pk-kad').innerText.split('\n').slice(2).join(' | ')); semak(!/\b(Dikenali|Kepercayaan|Sukarelawan|Ziarah|Kumpul|Setiap|Jentera|Undi|sudah|bulan)\b/i.test(t), 'BM bocor: ' + t); }
  for (const s of ['kerjaya', 'jawatan', 'ringkasan']) { await pg.evaluate((x) => { NusaUI.gotoTab('profil'); try { NusaUI.subProfil(x, true); } catch (e) { /* abai */ } }, s); await pg.waitForTimeout(400); await tidakPecat('profil ' + s); await SH('p_' + s); }
  for (const t of ['pemilihan', 'mesyuarat', 'peta']) { await pg.evaluate((x) => NusaUI.gotoTab(x), t); await pg.waitForTimeout(500); await tidakPecat(t); await SH('t_' + t); }
  await pg.evaluate(() => { const x = MyPolitikSave.loadPlayer(), pr = MyPolitikPRU.getPRU(x); pr.status = { jenis: 'MP', kerusi: 'X', sejakTahun: x.tahun, bebas: true, kerajaan: false }; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { pru: pr, kerusiNasional: { tahun: x.tahun, bulan: x.bulan, parti: 60, rakan: 20, bebas: 12, pembangkang: 130, kerajaan: false } } }); NusaUI.render(); window.__t = MyPolitikKhidmatUI.penentu(); });
  await pg.waitForSelector('#modal.is-open [data-pilih="peruntukan"]'); await pg.waitForTimeout(300); await SH('penentu', '#modal'); await pg.click('#modal.is-open [data-pilih="jawatan"]'); await pg.waitForTimeout(500); semak(await pg.evaluate(() => MyPolitikKabinet.getKabinet(MyPolitikSave.loadPlayer()).roleLevel === 'TIMBALAN_MENTERI'), 'Timbalan Menteri');
  semak(!ralat.length, 'ralat: ' + ralat.join(' | ')); await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); } console.log('Ujian Mula Bebas lulus.');
})().catch((e) => { console.log('GAGAL: ' + gagal.join(' | ') + ' ' + (e.stack || e)); process.exit(1); });
