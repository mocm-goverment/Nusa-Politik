#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-berita.js   (v16.10)
   Ujian pelayar (Playwright): kad berita, tiga akhbar, bulan sebelumnya, keratan dan PNG; bukan kerajaan; nama panjang;
   EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Berita v16.10 dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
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
  const keKerajaan = async () => { await pg.evaluate(() => document.querySelector('#tab-tindakan').click()); await pg.waitForTimeout(400); await pg.evaluate(() => { const b = document.querySelector('[data-act="tn-sub"][data-v="kerajaan"]'); if (b) { b.click(); } }); await pg.waitForTimeout(500); };
  const EN = process.env.EN === '1', sk = async (n) => { if (process.env.SKRIN) { await pg.addStyleTag({ content: SKIP }); await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  await pg.evaluate(() => { document.querySelector('#tab-tindakan').click(); }); await pg.waitForTimeout(300); semak(!(await pg.$('.br-kad')), 'tiada kad sebelum bulan pertama tamat');
  /* bulan biasa, kemudian bulan PRU menang; edisi dijana oleh majuBulan sebenar */
  await pg.evaluate(() => {
    const S = MyPolitikSave, C = MyPolitikCalendar, lg = (t, n, patch) => S.applyEffects({}, { kiraTindakan: false, patch: patch || {}, log: { tindakan: t, nama: n } });
    C.majuBulan(); const p = S.loadPlayer(), pr = MyPolitikPRU.getPRU(p); pr.sejarah = [{ jenis: 'PARLIMEN', kerusi: p.bahagian, hasil: 'menang', anda: 51.2, majoriti: 1234, tahun: p.tahun, bulan: p.bulan }]; pr.status = { jenis: 'MP', kerusi: p.bahagian, kerajaan: true };
    lg('pru_keputusan', 'MENANG ' + p.bahagian, { pru: pr, kerusiNasional: NusaPaparan.anggarKerusi(p, { tahun: p.tahun, bulan: p.bulan }, { pop: 60 }) }); lg('lobi_jaya', 'Dilantik: Menteri Kesihatan'); window.R = C.majuBulan(); NusaUI.render();
  });
  if (EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(900); await pg.evaluate(() => NusaUI.render()); }
  await pg.waitForTimeout(1500); for (let i = 0; i < 4 && await pg.$('#modal.is-open'); i++) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(400); }   // peringatan sandaran selepas PRU
  await pg.waitForSelector('.br-kad'); semak(await pg.evaluate(() => R.ok), 'majuBulan'); await pg.evaluate(() => document.querySelector('.br-kad').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(200); await sk('-kad');
  if (EN) { const b = await bocorK('.br-kad'); semak(!b.length, 'BM bocor kad: ' + b.join(' ; ')); }
  semak(await pg.$('.br-baru'), 'lencana Baharu'); await pg.click('.br-kad .btn'); await pg.waitForSelector('#modal.is-open .br-pp'); await pg.waitForTimeout(400); semak(!(await pg.$('.br-baru')), 'lencana hilang selepas dibaca');
  const T = async () => pg.evaluate(() => [...document.querySelectorAll('#modal .br-hd, #modal .br-ld, #modal .br-pt')].map((x) => x.textContent).join(' | ')), t = [await T()]; await sk('-suara');
  semak(/1,234/.test(t[0]) && /Ahmad Uji/.test(t[0]), 'tajuk PRU: nama dan majoriti: ' + t[0]);
  for (const a of ['warta', 'lensa']) { await pg.click('#modal [data-br="a:' + a + '"]'); t.push(await T()); await sk('-' + a); }
  semak(new Set(t).size === 3, 'tiga sudut berbeza'); semak((await pg.$$('#modal .br-sr button')).length === 1, 'satu keratan');
  if (EN) { const re = new RegExp(BM.source, 'i'); semak(!t.some((z) => re.test(z)), 'BM dalam akhbar EN: ' + t.join(' ; ')); const b = await bocorK('#modal .modal__box, #modal'); semak(!b.length, 'BM bocor tetingkap: ' + b.join(' ; ')); }
  const png = await pg.evaluate(async () => { const e = MyPolitikBerita.getB(MyPolitikSave.loadPlayer()).edisi[0], c = await NusaBeritaUI.lukisPNG(e, MyPolitikI18n.getLanguage()); return { w: c.width, h: c.height, d: c.toDataURL('image/png') }; }); semak(png.w === 1080 && png.h > 1300 && png.h < 2600, 'saiz PNG ' + png.w + 'x' + png.h);
  if (process.env.SKRIN) { fs.writeFileSync(process.env.SKRIN + '-png.png', Buffer.from(png.d.split(',')[1], 'base64')); }
  const [dl] = await Promise.all([pg.waitForEvent('download'), pg.click('#modal [data-br="png"]')]); semak(/^nusa-politik-berita-\d+-\d+\.png$/.test(dl.suggestedFilename()), 'muat turun PNG');
  await pg.click('#modal .br-bt [data-br^="id:"]'); semak(!/1,234/.test(await T()), 'bulan sebelumnya: berita lain'); await pg.waitForTimeout(200); await sk('-biasa');
  if (EN) { const b = await bocorK('#modal .br'); semak(!b.length, 'BM bocor bulan biasa: ' + b.join(' ; ')); }
  await pg.click('#modal .br-sr button'); semak(/1,234/.test(await T()), 'buka keratan'); semak(await pg.evaluate(() => document.querySelector('#modal .br').scrollWidth <= document.querySelector('#modal .br').clientWidth + 1), 'tiada limpahan'); await pg.keyboard.press('Escape');
  semak(!(await pg.$('#modal.is-open')), 'Esc menutup akhbar');
  /* v16.50 (baris 163): akhbar kelihatan pada menu Tindakan telefon */
  for (let i = 0; i < 4 && await pg.$('#modal.is-open'); i++) { await pg.keyboard.press('Escape'); await pg.waitForTimeout(250); }
  await pg.evaluate(() => { window.__UJI_SUSUN__ = 1; document.documentElement.classList.add('ss'); NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('menu'); NusaUI.render(); }); await pg.waitForTimeout(500); await sk('-menu'); semak(await pg.isVisible('#panel-tindakan > .br-kad'), 'akhbar pada menu Tindakan');
  semak(ralat.length === 0, 'ralat halaman: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n - ' + gagal.join('\n - ')); process.exit(1); }
  console.log('Lulus: ujian Berita v16.10.');
})().catch((e) => { console.error(e); process.exit(1); });
