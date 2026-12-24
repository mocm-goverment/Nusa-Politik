#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-putaran.js   (v14.94)
   Ujian pelayar (Playwright): putaran pemimpin sayap (NPC) — tag 🆕 dalam Struktur, notifikasi, EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Putaran sayap v14.94 dilangkau.'); process.exit(0); }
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
  const ev = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(), npc = { nama: {}, sejak: {}, baru: {}, penggal: {}, putaran: {} };
    MyPolitikPutaran.putarBlok(p, npc, 'bahagian', 'wanita', () => 0.99); MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { npc: npc } });
    npc.penggal[MyPolitikOrganisasi.blok(p, 'bahagian', 'pemuda').ketua.kunci] = 3; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { npc: npc } });
    const r = MyPolitikPutaran.putar(MyPolitikSave.loadPlayer(), 'bahagian'); NusaUI.render(); return r.peristiwa.map((e) => e.mesej); });
  const keStruktur = async () => { await pg.evaluate(() => document.querySelector('#tab-profil').click()); await pg.waitForTimeout(400); await pg.evaluate(() => { const b = document.querySelector('[data-act="pf-sub"][data-v="struktur"]') || [...document.querySelectorAll('button')].find((x) => /Struktur/.test(x.textContent)); if (b) { b.click(); } }); await pg.waitForTimeout(400); await pg.evaluate(() => { const b = document.querySelector('[data-org="wanita"]'); if (b) { b.click(); } }); await pg.waitForTimeout(500); };
  await keStruktur();
  const t = await pg.evaluate(() => [...document.querySelectorAll('.org-baru')].map((x) => x.textContent).join(','));
  semak(/🆕/.test(t), 'tag 🆕 dalam Struktur Wanita: ' + t);
  if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); const el = await pg.$('.org-baru'); if (el) { const blk = await el.evaluateHandle((x) => x.closest('section, .card, details') || x.parentElement); await blk.asElement().screenshot({ path: process.env.SKRIN }).catch(() => {}); } }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800); await keStruktur();
  const b = await pg.evaluate(() => [...document.querySelectorAll('.org-baru, .org-sejak')].map((x) => x.textContent.trim()).filter((x) => /sejak/.test(x)));
  semak(b.length === 0, 'EN: "sejak" bocor: ' + b.join(' | '));
  if (process.env.DBG) { console.log(ev); }
  const evEN = await pg.evaluate((xs) => xs.map((x) => MyPolitikI18n.terjemah(x) || x), ev);
  if (process.env.DBG) { console.log(evEN); }
  const bocorEv = evEN.filter((x) => /Ketua baharu|berundur|sebelum ini|penggal|Pemilihan/.test(x));
  semak(ev.some((x) => /had umur/.test(x)), 'notifikasi had umur Pemuda: ' + ev.join(' | '));
  semak(bocorEv.length === 0, 'EN: notifikasi putaran bocor:\n    ' + bocorEv.join('\n    '));
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Putaran sayap v14.94.');
})().catch((e) => { console.error(e); process.exit(1); });
