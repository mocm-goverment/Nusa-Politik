#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-bebas.js   (v15.17)
   Ujian pelayar (Playwright): wakil Bebas pilih kedudukan (modal), lencana, kad Profil, tukar; EN tanpa BM bocor.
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
  await pg.selectOption('#s-parti', 'UMNO').catch(() => {}); await pg.waitForTimeout(3000);
  await pg.selectOption('#s-negeri', { index: 1 }); await pg.waitForTimeout(600);
  await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Tengku Roslan Redzuan bin Tengku Abdullah'); await pg.fill('#f-umur', '45'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  if (process.env.EN) { await pg.evaluate(() => localStorage.setItem('nusaLang', 'EN')); await pg.reload(); await pg.waitForTimeout(1500); for (let i = 0; i < 5; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); } }
  await pg.evaluate(() => { const pr = MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()); pr.status = { jenis: 'MP', kerusi: 'Damansara', sejakTahun: 2026, kerajaan: false, bebas: true }; pr.mulaIdx = 2026 * 12 + 1; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { ap: 10, pru: pr } }); NusaUI.render(); });
  await pg.waitForTimeout(300);
  const tanya = pg.evaluate(() => MyPolitikBebasUI.tanya()); await pg.waitForSelector('#modal.is-open [data-pilih="kerajaan"]', { timeout: 5000 });
  const BM = /\b(Kedudukan anda|Mesra kerajaan|Pembangkang bebas|peruntukan kawasan|wajib menyokong|Bebas mengundi|Imej Awam|Sebagai wakil)\b/;
  const bocorModal = await pg.$eval('#modal.is-open', (m) => m.innerText); if (process.env.EN) { semak(!BM.test(bocorModal), 'BM bocor (modal): ' + bocorModal.slice(0, 300)); }
  if (process.env.SHOT) { await (await pg.$('#modal.is-open')).screenshot({ path: process.env.SHOT.replace('.png', '-modal.png') }); }
  await pg.click('#modal.is-open [data-pilih="kerajaan"]'); await tanya; await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().pru.status.kerajaan === true), 'pilih mesra kerajaan');
  await pg.click('[data-tab="profil"]:visible'); await pg.waitForTimeout(400); await pg.evaluate(() => { try { NusaUI.subProfil('jawatan', true); } catch (e) { /* abai */ } }); await pg.waitForTimeout(400);
  const kadB = await pg.$('[data-bebas="tukar:pembangkang"]'); semak(!!kadB, 'kad Wakil Rakyat Bebas dengan butang tukar');
  const teks = await pg.evaluate(() => document.body.innerText); semak(/mesra kerajaan|government-friendly/i.test(teks), 'lencana mesra kerajaan');
  if (kadB) { const vis = await kadB.isVisible(); semak(vis, "kad Bebas kelihatan dalam Profil"); await pg.evaluate(() => document.querySelector('[data-bebas="tukar:pembangkang"]').click()); await pg.waitForTimeout(400); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().pru.status.sikap === 'pembangkang'), 'tukar ke pembangkang'); }
  if (process.env.EN) { const tk = await pg.evaluate(() => { const c = document.querySelector('[data-bebas]'); return c ? c.closest('section').innerText : ''; }); semak(!BM.test(tk), 'BM bocor (kad): ' + tk.slice(0, 300)); }
  // v15.18: pemain dipecat (Bebas): tiada unsur parti di bar atas, kad kerusi & sentimen pengundi
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(), e = MyPolitikEtika.getEtika(p); e.status = 'dipecat'; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { etika: e } }); NusaUI.render(); });
  await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => /^(Bebas|Independent)$/.test((document.querySelector('.brand__sub') || {}).textContent || '') && /logo-nusa/.test(document.querySelector('img.brand__img').getAttribute('src'))), 'bar atas: logo Nusa + Bebas');
  await pg.evaluate(() => { try { NusaUI.gotoTab('pilihanraya'); } catch (e) { document.querySelector('[data-tab="pilihanraya"]') && document.querySelector('[data-tab="pilihanraya"]').click(); } }); await pg.waitForTimeout(600);
  const tPR = await pg.evaluate(() => document.body.innerText);
  semak(!/★ parti anda|★ your party/.test(tPR), 'tiada "★ parti anda"'); semak(!/Sokongan AJK|AJK Support|Populariti parti|Party popularity/.test(tPR), 'tiada Sokongan AJK / Populariti parti');
  // v15.18: Dewan Rakyat: kerusi pemain dalam blok Bebas/lain, tiada "Bukan kerajaan" / "Blok anda"
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { kerusiNasional: { tahun: p.tahun, bulan: p.bulan, parti: 60, rakan: 25, pembangkang: 130, bebas: 7, kerajaan: false } } }); NusaUI.render(); });
  await pg.evaluate(() => { try { NusaUI.gotoTab('dewan'); } catch (e) { const t = document.querySelector('[data-tab="dewan"]'); if (t) { t.click(); } } }); await pg.waitForTimeout(700);
  const dw = await pg.evaluate(() => { const c = document.querySelector('#panel-dewan circle[data-hemi-anda]'); return { t: (document.querySelector('#panel-dewan') || document.body).innerText, anda: c ? c.textContent : '' }; });
  semak(/Bebas|Independent/.test(dw.anda), 'titik kerusi anda dalam blok Bebas/lain: ' + dw.anda);
  semak(!/Bukan kerajaan|Not in government|Blok anda|Your bloc/.test(dw.t), 'tiada "Bukan kerajaan" / "Blok anda" di Dewan');
  semak(/Ahli Parlimen Bebas \(pembangkang\)|Independent MP \(opposition\)/.test(dw.t), 'kad pembangkang: Ahli Parlimen Bebas (pembangkang)');
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); } else { console.log('Ujian wakil Bebas lulus.'); }
})();
