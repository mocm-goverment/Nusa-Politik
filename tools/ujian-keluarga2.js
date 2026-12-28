#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-keluarga2.js   (v14.77)
   Ujian pelayar (Playwright): Keluarga diperluas: ibu bapa & adik-beradik, menantu & cucu, serah kerusi, pasangan bersayap, harta & amanah, wawancara; EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Keluarga dilangkau.'); process.exit(0); }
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
  const bocorK = async (sel) => pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), out = []; document.querySelectorAll(s).forEach((k) => { const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !(n.parentElement && n.parentElement.closest('[data-i18n-skip]'))) { out.push(t.slice(0, 140)); } } }); return out; }, [BM.source, sel]);
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); S.applyEffects({}, { kiraTindakan: false, patch: { myr: 2000000, ap: 10, tahun: 2030, bulan: 3, dun: 'Bukit Indah', pru: { status: { jenis: 'MP', kerusi: 'P.100', sejakTahun: 2028, sejakBulan: 5 } },
    keluarga: { kaum: 'melayu', pasangan: { nama: 'Salmah binti Ali', j: 'P', lahir: 1992, tahun: 2015, latar: 'aktivis' }, harmoni: 72, tahunProses: 2030, saudara: [{ nama: 'Faizal bin Osman', j: 'L', kerjaya: 'kontraktor' }, { nama: 'Rosnah binti Osman', j: 'P', kerjaya: 'guru' }],
      anak: [{ id: 'a1', nama: 'Aminah binti Rahim', j: 'P', lahir: 2001, minat: 70, sayap: 'wanita', sayapTahun: 2026, aras: 4, bimbing: 0, sifat: 'influencer', didik: 70, kerjaya: 'politik', kahwin: true, menantu: { nama: 'Hakim bin Kamal', j: 'L', jenis: 'besan', besan: "Dato' Kamal bin Hassan", jawatanBesan: 'Naib Presiden', tahun: 2028 }, cucu: [{ nama: 'Irfan bin Hakim', j: 'L', lahir: 2027 }] },
        { id: 'a2', nama: 'Danial bin Rahim', j: 'L', lahir: 2005, minat: 20, sayap: null, aras: 0, bimbing: 0, sifat: 'rajin', didik: 60, kerjaya: 'peniaga' }] } } }); NusaUI.render(); });
  await pg.click('[data-tab="profil"]:visible'); await pg.waitForTimeout(400);
  await pg.evaluate(() => { try { NusaUI.subProfil('keluarga', true); } catch (e) { /* abaikan */ } }); await pg.waitForTimeout(500);
  let kad = await pg.textContent('.kl-kad').catch(() => '');
  semak(/Ibu bapa/.test(kad) && /Faizal/.test(kad) && /Kontraktor/.test(kad) && /Menantu/.test(kad) && /Besan/.test(kad) && /Cucu/.test(kad) && /Amanah keluarga/.test(kad) && /Wawancara keluarga/.test(kad), 'kad: bahagian baharu (' + kad.slice(0, 300) + ')');
  semak(!!(await pg.$('.kl-kad [data-kl="serah:a1"]')) && !!(await pg.$('.kl-kad [data-kl="jodoh:a2"]')) && !!(await pg.$('.kl-kad [data-kl="psayap"]')), 'butang serah kerusi, jodohkan, pasangan sertai sayap');
  if (process.env.SKRIN) { await pg.addStyleTag({ content: '.toast-stack,.toast,[class*=toast],[class*=notif],.fab,[class*=bunyi]{display:none!important}' }); await (await pg.$('.kl-kad')).screenshot({ path: process.env.SKRIN }).catch(() => {}); }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(800);
  let b = await bocorK('.kl-kad'); semak(b.length === 0, 'EN: BM bocor (kad):\n    ' + b.slice(0, 25).join('\n    '));
  await pg.click('.kl-kad [data-kl="jodoh:a2"]'); await pg.waitForTimeout(600);
  b = await bocorK('#modal'); semak(b.length === 0, 'EN: BM bocor (calon menantu):\n    ' + b.slice(0, 12).join('\n    '));
  if (process.env.SKRIN) { await (await pg.$('#modal .modal__kotak, #modal > *')).screenshot({ path: process.env.SKRIN.replace(/\.png$/, '-menantu.png') }).catch(() => {}); }
  await pg.click('#modal [data-pilih="profesional"]'); await pg.waitForTimeout(600);
  await pg.evaluate(() => MyPolitikI18n.setLanguage('MS')); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().keluarga.anak[1].menantu.jenis === 'profesional'), 'jodohkan melalui modal');
  await pg.click('.kl-kad [data-kl="serah:a1"]'); await pg.waitForTimeout(500);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().keluarga.anak[0].calonPRU.kerusi === 'Bukit Indah'), 'serah kerusi');
  await pg.click('.kl-kad [data-kl="amanah:10000"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().keluarga.amanah === 10000), 'amanah');
  /* v16.46 (baris 157): poligami dan calon pasangan ikut umur */
  await pg.evaluate(() => { const S = MyPolitikSave, k = S.loadPlayer().keluarga; k.harmoni = 90; S.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k, ap: 10, myr: 2000000 } }); Math.random = () => 0; NusaUI.render(); }); await pg.waitForTimeout(400);
  semak((await pg.$$('.kl-poli [data-kl^="poligami:"]')).length === 3, 'tiga calon poligami'); await pg.click('.kl-poli > summary'); await pg.waitForTimeout(200);
  if (process.env.SKRIN) { await (await pg.$('.kl-poli')).screenshot({ path: process.env.SKRIN + 'poli.png' }); }
  await pg.click('.kl-poli [data-kl="poligami:0"]'); await pg.waitForTimeout(400); semak(/Mahkamah Syariah/.test(await pg.textContent('#modal')), 'modal pengesahan'); await pg.click('#modal .btn--gold'); await pg.waitForTimeout(500);
  semak(/Isteri kedua/.test(await pg.textContent('.kl-kad')) && !(await pg.$('.kl-poli')), 'isteri kedua dipapar');
  await pg.evaluate(() => { const S = MyPolitikSave, k = S.loadPlayer().keluarga; k.pasangan = null; k.pasangan2 = null; S.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k } }); NusaUI.render(); }); await pg.waitForTimeout(400);
  const kc = await pg.textContent('.kl-calon'); semak(/Lebih muda/.test(kc) && /Sebaya/.test(kc) && /Lebih tua/.test(kc), 'calon muda, sebaya, tua: ' + kc.slice(0, 200));
  if (process.env.SKRIN) { await (await pg.$('.kl-calon')).screenshot({ path: process.env.SKRIN + 'calon.png' }); }
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(600); b = await bocorK('.kl-kad'); semak(b.length === 0, 'EN: calon: ' + b.join(' | ')); await pg.evaluate(() => MyPolitikI18n.setLanguage('MS'));
  semak(ralat.length === 0, 'ralat JS: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Ujian Keluarga v14.77 lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
