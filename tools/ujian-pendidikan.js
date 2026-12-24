#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pendidikan.js   (v14.76)
   Ujian pelayar (Playwright): Pendidikan diperluas: kad, sambung belajar (bidang / institusi / mod), peristiwa, topik tesis, kursus bahasa; EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Pendidikan dilangkau.'); process.exit(0); }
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
  await pg.evaluate(() => { const S = MyPolitikSave; S.applyEffects({}, { kiraTindakan: false, patch: { myr: 400000, ap: 10, pendidikan: { tahap: 'ijazah' } } }); NusaUI.render(); });
  await pg.click('[data-tab="profil"]:visible'); await pg.waitForTimeout(400);
  await pg.evaluate(() => { try { NusaUI.subProfil('peribadi', true); } catch (e) { /* abaikan */ } }); await pg.waitForTimeout(400);
  let kad = await pg.textContent('.pdk-kad').catch(() => '');
  semak(/Ijazah Sarjana Muda · Pengajian Am/.test(kad) && /IPTA \(am\)/.test(kad) && /Kelebihan/.test(kad) && /Bahasa/.test(kad), 'kad: ijazah lama dipindah (v14.81: Pengajian Am, IPTA am) dan kelebihan (' + kad.slice(0, 300) + ')');
  await pg.click('.pdk-kad [data-pdk="sambung"]'); await pg.waitForTimeout(600);
  await pg.selectOption('#pdk-bidang', 'undang'); await pg.selectOption('#pdk-inst', 'oxbridge'); await pg.waitForTimeout(300);
  const rk = await pg.textContent('#pdk-ringkas').catch(() => '');
  semak(/RM 93,750/.test(rk) && /★★★★★/.test(rk) && /−2 \/ \+3/.test(rk), 'ringkasan Oxford / Cambridge / LSE (' + rk + ')');
  if (process.env.SKRIN) { await pg.addStyleTag({ content: '.toast-stack,.toast,[class*=toast]{display:none!important}' }); await (await pg.$('#modal .modal__kotak, #modal > *')).screenshot({ path: process.env.SKRIN.replace(/\.png$/, '-sambung.png') }).catch(() => {}); }
  await pg.click('#modal-kaki button:has-text("Mula pengajian")'); await pg.waitForTimeout(600);
  semak(await pg.evaluate(() => { const b = MyPolitikPendidikan.getPendidikan(MyPolitikSave.loadPlayer()).belajar; return b && b.ke === 'sarjana' && b.inst === 'oxbridge' && b.bidang === 'undang' && b.ap === 2; }), 'pengajian Sarjana Undang-undang di Oxford bermula');
  // peristiwa + topik tesis
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(), d = MyPolitikPendidikan.getPendidikan(p); d.belajar.bulan = d.belajar.jumlah - 2; d.peristiwa = { id: 'plagiat', bulan: d.belajar.bulan }; d.bahasa.inggeris = 2; S.applyEffects({}, { kiraTindakan: false, patch: { pendidikan: d } }); NusaUI.render(); });
  await pg.waitForTimeout(400); kad = await pg.textContent('.pdk-kad').catch(() => '');
  semak(/Tuduhan plagiat/.test(kad) && /Pilih topik tesis/.test(kad) && /Reformasi Perkara 49A/.test(kad), 'peristiwa dan pilihan topik tesis dipaparkan');
  if (process.env.SKRIN) { await (await pg.$('.pdk-kad')).screenshot({ path: process.env.SKRIN }).catch(() => {}); }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(700);
  let b = await bocorK('.pdk-kad'); semak(b.length === 0, 'EN: BM bocor (kad):\n    ' + b.slice(0, 12).join('\n    '));
  await pg.click('.pdk-kad [data-pdk="kursus"]'); await pg.waitForTimeout(500);
  b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (kursus):\n    ' + b.slice(0, 12).join('\n    '));
  await pg.click('#modal [data-pilih="mandarin"]'); await pg.waitForTimeout(500);
  await pg.click('.pdk-kad [data-pdk="sambung"]').catch(() => {}); await pg.waitForTimeout(300);
  await pg.evaluate(() => MyPolitikI18n.setLanguage('MS')); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => { const d = MyPolitikPendidikan.getPendidikan(MyPolitikSave.loadPlayer()); return d.kursus && d.kursus.bahasa === 'mandarin'; }), 'kursus Bahasa Mandarin bermula');
  await pg.click('.pdk-kad [data-pdk="topik"][data-v="0"]').catch(() => {}); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikPendidikan.getPendidikan(MyPolitikSave.loadPlayer()).belajar.topik === 'Reformasi Perkara 49A'), 'topik tesis dipilih');
  await pg.click('.pdk-kad [data-pdk="pe"][data-v="abaikan"]').catch(() => {}); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => !MyPolitikPendidikan.getPendidikan(MyPolitikSave.loadPlayer()).peristiwa), 'peristiwa dijawab');
  semak(ralat.length === 0, 'ralat JS: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Ujian Pendidikan lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
