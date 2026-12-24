#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-dhpp.js   (v14.91)
   Ujian pelayar (Playwright): kad DHPP (Profil › Parti), Pemilihan DHPP (tab Pemilihan) bagi Ahli PAS & Ahli Bersekutu,
   kempen, ucapan Muktamar, peristiwa istilah, struktur DHPP; EN tanpa BM bocor.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian DHPP v14.91 dilangkau.'); process.exit(0); }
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
  await pg.selectOption('#s-parti', 'PAS').catch(() => {}); await pg.waitForTimeout(3000);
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
  const PATCH = (o) => pg.evaluate((o) => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: o }); NusaUI.render(); }, o);
  const thP = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); let t = p.tahun; while (!MyPolitikPAS.adalahTahunPemilihan(p, t)) { t++; } return t; });
  const bocorSet = new Set(); const kumpul = async (sel) => { (await bocorK(sel)).forEach((x) => bocorSet.add(x)); };
  const keProfil = async () => { await pg.evaluate(() => document.querySelector('#tab-profil').click()); await pg.waitForTimeout(400); await pg.evaluate(() => { const b = document.querySelector('[data-act="pf-sub"][data-v="parti"]'); if (b) { b.click(); } document.querySelectorAll('details').forEach((d) => { if (/DHPP/.test(d.textContent.slice(0, 80))) { d.open = true; } }); }); await pg.waitForTimeout(400); };
  const kePemilihan = async () => { await pg.evaluate(() => document.querySelector('#tab-pemilihan').click()); await pg.waitForTimeout(500); await pg.evaluate(() => document.querySelectorAll('.dh-kad, .dh-st').forEach((d) => { d.open = true; })); await pg.waitForTimeout(200); };
  const imbas = async (lbl) => {
    await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(500);
    await keProfil(); await kumpul('.dh-kad'); await kePemilihan(); await kumpul('.dh-kad');
    await pg.evaluate(() => MyPolitikI18n.setLanguage('BM')); await pg.waitForTimeout(400);
  };
  // 1. Ahli PAS (Islam): kad info Pemilihan DHPP + sokong
  await PATCH({ tahun: thP, bulan: 3, ap: 20, myr: 100000, ip: 400, jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Yang Dipertua Kawasan', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: thP }] });
  await kePemilihan(); let t = await pg.evaluate(() => (document.querySelector('#panel-pemilihan .dh-kad') || {}).textContent || '');
  semak(/Pemilihan DHPP/.test(t) && /Sokong/.test(t), 'kad Pemilihan DHPP (Ahli PAS): ' + t.slice(0, 120));
  await imbas('islam');
  await pg.evaluate(() => document.querySelector('[data-dhpp="sk:0"]').click()); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => !!MyPolitikDHPP.getD(MyPolitikSave.loadPlayer()).sokongPusat), 'sokong calon Ketua Pusat');
  await imbas('islam2');
  // 2. Ahli Bersekutu belum sertai DHPP
  await PATCH({ keahlianJenis: 'bersekutu', jawatanList: [], jawatan: 'Ahli Biasa', dhpp: null, tahun: thP, bulan: 2 });
  await imbas('bersekutu0');
  // 3. Sertai, tahun pemilihan: bertanding Kawasan, kempen
  await pg.evaluate(() => { MyPolitikPAS.sertaiDewan('pendukung'); NusaUI.render(); });
  await keProfil(); t = await pg.evaluate(() => (document.querySelector('#panel-profil') || document.body).textContent);
  semak(/Ke tab Pemilihan/.test(t), 'pas-ui: butang Ke tab Pemilihan');
  await imbas('sertai');
  await kePemilihan(); await pg.evaluate(() => document.querySelector('[data-dhpp="df:kawasan"]').click()); await pg.waitForTimeout(400);
  await pg.evaluate(() => document.querySelector('[data-dhpp="km:lawatan"]').click()); await pg.waitForTimeout(400);
  t = await pg.evaluate(() => (document.querySelector('#panel-pemilihan .dh-kad') || {}).textContent || '');
  semak(/Lawatan perwakilan \(1\/3\)/.test(t), 'kempen lawatan 1/3: ' + t.slice(0, 160));
  await imbas('calon');
  if (process.env.SKRIN) { await kePemilihan(); await pg.addStyleTag({ content: SKIP }); const el = await pg.$('#panel-pemilihan .dh-kad'); if (el) { await el.screenshot({ path: process.env.SKRIN }).catch(() => {}); } }
  // 4. Negeri: ucapan Muktamar + peristiwa + keputusan; bukan tahun pemilihan
  await pg.evaluate((th) => { const p = MyPolitikSave.loadPlayer(), x = MyPolitikDHPP.getD(p); x.calon = null; x.keputusan = { ke: 'kawasan', tahun: th, menang: true, anda: 52, npc: [{ nama: 'Tan Ah Kow', kongsi: 30 }, { nama: 'Raju a/l Muthu', kongsi: 18 }] };
    x.ucapan = { tahun: th + 1, idx: (th + 1) * 12 + 10, selesai: false }; x.peristiwa = { idx: (th + 1) * 12 + 10, selesai: false };
    const m = JSON.parse(JSON.stringify(p.pas)); m.dewan.pendukung.jawatan = 'negeri';
    MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { dhpp: x, pas: m, tahun: th + 1, bulan: 10, ap: 20, ip: 400 } }); NusaUI.render(); }, thP);
  await keProfil(); t = await pg.evaluate(() => (document.querySelector('#panel-profil .dh-kad') || {}).textContent || '');
  semak(/Ucapan DHPP di Muktamar/.test(t) && /kafir/.test(t) && /Jelajah DHPP Negeri/.test(t), 'kad DHPP: ucapan, peristiwa, program: ' + t.slice(0, 160));
  await imbas('negeri');
  await pg.evaluate(() => document.querySelector('[data-dhpp="uc:kerusi"]').click()); await pg.waitForTimeout(300);
  await pg.evaluate(() => document.querySelector('[data-dhpp="ev:syura"]').click()); await pg.waitForTimeout(300);
  await pg.evaluate(() => document.querySelector('[data-dhpp="pr:jelajah"]').click()); await pg.waitForTimeout(300);
  semak(await pg.evaluate(() => MyPolitikDHPP.getD(MyPolitikSave.loadPlayer()).kuotaPL === 4), 'ucapan Tuntut kerusi: kuota 4');
  await imbas('selepas');
  // Struktur tab
  await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(300);
  await keProfil(); await pg.evaluate(() => { const b = document.querySelector('[data-act="pf-sub"][data-v="struktur"]'); if (b) { b.click(); } document.querySelectorAll('.org-ajk').forEach((d) => { d.open = true; }); }); await pg.waitForTimeout(400);
  const ad = await pg.evaluate(() => /DHPP/.test(document.querySelector('#panel-profil').textContent)); semak(ad, 'struktur DHPP dalam tab Struktur');
  (await bocorK('#panel-profil .org-baris, #panel-profil .org-h')).forEach((x) => bocorSet.add(x));
  if (process.env.DBG) { console.log((await pg.evaluate((xs) => xs.map((x) => x + ' => ' + MyPolitikI18n.terjemah(x)), JSON.parse(process.env.DBG))).join('\n')); }
  const b = [...bocorSet]; semak(b.length === 0, 'EN: BM bocor (DHPP) (' + b.length + '):\n    ' + b.slice(0, 60).join('\n    '));
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian DHPP diperluas v14.91.');
})().catch((e) => { console.error(e); process.exit(1); });
