#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-sentuh.js   (v15.07)
   Ujian pelayar (Playwright, skrin sentuh): ketik butang lumpuh -> toast sebab (title); anak pemain bernama "Tengku ..." mewarisi awalan keturunan.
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
  const pg = await (await br.newContext({ viewport: { width: 400, height: 860 }, hasTouch: true, isMobile: true })).newPage();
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
  await pg.evaluate(() => { const S = MyPolitikSave; S.applyEffects({}, { kiraTindakan: false, patch: { ap: 10,
    keluarga: { kaum: 'melayu', pasangan: { nama: 'Najwa binti Jamal', j: 'P', lahir: 2041, tahun: 2060, latar: 'peniaga' }, harmoni: 74,
      anak: [{ id: 'a1', nama: 'Nur Farhana binti Tengku Roslan Redzuan', j: 'P', lahir: S.loadPlayer().tahun - 2 }, { id: 'a2', nama: 'Muhammad Ikhwan bin Tengku Roslan Redzuan', j: 'L', lahir: S.loadPlayer().tahun }] } } }); NusaUI.render(); });
  await pg.click('[data-tab="profil"]:visible'); await pg.waitForTimeout(400);
  await pg.evaluate(() => { try { NusaUI.subProfil('keluarga', true); } catch (e) { /* abaikan */ } }); await pg.waitForTimeout(500);
  const kad = await pg.textContent('.kl-kad').catch(() => '');
  semak(/Tengku Nur Farhana binti Tengku Roslan Redzuan/.test(kad) && /Tengku Muhammad Ikhwan bin Tengku Roslan Redzuan/.test(kad), 'anak mewarisi "Tengku" (' + (kad.match(/[A-Z][a-z]+ [A-Za-z ]+ bin(ti)? Tengku Roslan Redzuan/g) || []).join(' | ') + ')');
  const b = await pg.$('.kl-kad button[disabled][title]');
  semak(!!b, 'ada butang lumpuh bertitle dalam kad Keluarga');
  if (b) {
    await b.scrollIntoViewIfNeeded(); const t = await b.getAttribute('title'), r = await b.boundingBox();
    await pg.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); await pg.waitForTimeout(500);
    const toast = await pg.evaluate(() => Array.from(document.querySelectorAll('#toasts *, .toast, .pp-toast')).map((e) => e.textContent).join(' | '));
    semak(toast.indexOf(t) >= 0, 'ketik butang lumpuh: toast sebab "' + t + '" (dapat: ' + toast.slice(0, 200) + ')');
  }
  // v15.11: ibu bapa bernama + interaksi adik-beradik
  await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { ap: 10, myr: 100000, keluarga: Object.assign({}, p.keluarga, { saudara: [{ nama: 'Amirul Farhan bin Tengku Abdullah', j: 'L', kerjaya: 'penjawat', tua: true }, { nama: 'Habsah Ain binti Tengku Abdullah', j: 'P', kerjaya: 'politik', tua: true }, { nama: 'Mazlan Iskandar bin Tengku Abdullah', j: 'L', kerjaya: 'guru', tua: false }] }) } }); NusaUI.render(); });
  await pg.waitForTimeout(400);
  const kad2 = await pg.textContent('.kl-kad');
  semak(/Tengku Abdullah bin Tengku /.test(kad2), 'v15.11: nama ayah daripada nama pemain');
  semak(/Kakak · Tengku Habsah Ain binti Tengku Abdullah/.test(kad2), 'v15.11: label & nama adik-beradik (awalan Tengku)');
  semak((await pg.$$('.kl-kad [data-kl^="sd:"]')).length >= 6, 'v15.11: butang tindakan adik-beradik');
  const hub0 = await pg.evaluate(() => MyPolitikKeluarga.getK(MyPolitikSave.loadPlayer()).saudara[0].hub);
  await pg.click('.kl-kad [data-kl="sd:s0:jumpa"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikKeluarga.getK(MyPolitikSave.loadPlayer()).saudara[0].hub) === Math.min(100, hub0 + 8), 'v15.11: jumpa: hubungan +8');
  await pg.click('.kl-kad [data-kl="ortu:ziarah"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikKeluarga.getK(MyPolitikSave.loadPlayer()).ziarahBulan > 0), 'v15.11: ziarah ibu bapa');
  if (process.env.SHOT) { const el = await pg.$('.kl-sd'); if (el) { await el.scrollIntoViewIfNeeded(); } await pg.screenshot({ path: process.env.SHOT, fullPage: false }); }
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); } else { console.log('Ujian sentuh & keturunan lulus.'); }
})();
