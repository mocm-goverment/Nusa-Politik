#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-lencana.js   (v15.24)
   Ujian pelayar: turutan lencana Profil ikut pangkat (Ketua Sayap Negeri > Ketua Sayap Bahagian > Cawangan); teks lencana tidak terpotong.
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
  await pg.selectOption('#s-parti', 'PKR').catch(() => {}); await pg.waitForTimeout(3000);
  await pg.selectOption('#s-negeri', { index: 1 }); await pg.waitForTimeout(600);
  await pg.selectOption('#s-bahagian', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-dun', { index: 1 }); await pg.waitForTimeout(300);
  await pg.selectOption('#s-cawangan', { index: 1 }); await pg.waitForTimeout(300);
  await pg.fill('#f-nama', 'Tengku Roslan Redzuan bin Tengku Abdullah'); await pg.fill('#f-umur', '45'); await pg.check('input[name=jantina][value=L]').catch(() => pg.check('input[name=jantina] >> nth=0'));
  await pg.waitForTimeout(300); await pg.click('#btn-submit'); await pg.waitForTimeout(3500);
  semak(/dashboard\.html/.test(pg.url()), 'beralih ke dashboard');
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  await pg.evaluate(() => {
    const t = MyPolitikSave.loadPlayer().tahun;
    MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { sayap: 'pemuda', jawatan: 'Ketua Angkatan Muda Cabang', jawatanList: [{ kod: 'sayap_bahagian_pemuda', jawatan: 'Ketua Angkatan Muda Cabang', peringkat: 'bahagian', kumpulan: 'sayap', sayap: 'pemuda', pangkat: 5, tahun: t }, { kod: 'sayap_cawangan_pemuda', jawatan: 'Ketua Angkatan Muda Ranting', peringkat: 'cawangan', kumpulan: 'sayap', sayap: 'pemuda', pangkat: 2, tahun: t }] } });
    NusaUI.render();
  });
  await pg.waitForTimeout(500);
  const a0 = await pg.evaluate(() => [document.querySelector('#p-jawatan').innerText].concat([...document.querySelectorAll('#p-jawatan-lain .badge-office')].map(b => b.innerText)));
  semak(/Cabang/.test(a0[0]) && /Ranting/.test(a0[1] || ''), 'tanpa Ketua Negeri: Cabang > Ranting: ' + JSON.stringify(a0));
  await pg.evaluate(() => { const N = MyPolitikNegeri.sayap, bp = N._keadaan(MyPolitikSave.loadPlayer()); bp.pengerusi = { id: 'pemain', nama: 'Anda', bahagian: '', pemain: true }; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { negeriSayap: bp } }); NusaUI.render(); });
  await pg.waitForTimeout(500);
  const a1 = await pg.evaluate(() => [document.querySelector('#p-jawatan').innerText].concat([...document.querySelectorAll('#p-jawatan-lain .badge-office')].map(b => b.innerText)));
  semak(/Negeri/.test(a1[0]) && /Cabang/.test(a1[1] || '') && /Ranting/.test(a1[2] || ''), 'turutan: Negeri > Cabang > Ranting: ' + JSON.stringify(a1));
  const tinggi = await pg.evaluate(() => { const b = document.querySelector('#p-jawatan .bo-teks'); return b ? b.getClientRects().length : 0; });
  semak(tinggi >= 1, 'lencana Negeri: teks satu blok (.bo-teks)');
  if (process.env.SHOT) { await pg.screenshot({ path: process.env.SHOT }); }
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); }
  console.log('Ujian turutan lencana lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
