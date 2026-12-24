#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-runding.js   (v15.22)
   Ujian pelayar: mini game Rundingan Kerusi dari modal PRK (PKR, kerusi kuota DAP): 3 kad -> berjaya -> sekatan kuota hilang.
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
  if (process.env.EN) { await pg.evaluate(() => localStorage.setItem('nusaLang', 'EN')); await pg.reload(); await pg.waitForTimeout(1500); for (let i = 0; i < 5; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); } }
  await pg.evaluate(() => MyPolitikKerusiParti.muat());
  const sedia = await pg.evaluate(() => {
    const KP = MyPolitikKerusiParti, d = KP.dataSegera(); const kod = KP.agihAsas('PH').DAP.filter(k => d.parlimen[k].negeri !== '13')[0];
    MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { bahagian: d.parlimen[kod].nama, ip: 3000, ap: 20, myr: 60000 } });
    const p = MyPolitikSave.loadPlayer(), kl = MyPolitikPRU.kelayakan(p).PARLIMEN;
    const t = MyPolitikPRK.triggerByElection({ paksa: true, jenis: 'PARLIMEN', pertahan: true, sebab: 'kematian' });
    NusaPRU_UI.selepasBulan([{ jenis: 'prk_isytihar' }]);
    return { parti: p.parti, nama: d.parlimen[kod].nama, kuota: kl.sebab.filter(MyPolitikRunding.sebabKuota).join('|'), t: !!t.ok };
  });
  semak(sedia.parti === 'PKR' && sedia.t, 'PKR + PRK dicetuskan: ' + JSON.stringify(sedia));
  semak(!!sedia.kuota, 'kerusi DAP di luar kuota PKR: ' + JSON.stringify(sedia));
  await pg.waitForTimeout(900);
  const m1 = await pg.evaluate(() => { const m = document.querySelector('#modal.is-open'); return m ? { t: m.innerText, r: !!m.querySelector('[data-pilih="runding"]:not([disabled])') } : null; });
  semak(m1 && m1.r, 'modal PRK: pilihan Runding kerusi'); semak(m1 && /(gabungan anda|your coalition)/i.test(m1.t) && !/dipertahankan oleh parti anda/.test(m1.t), 'teks: dipertahankan oleh gabungan, bukan parti anda');
  await pg.click('#modal.is-open [data-pilih="runding"]'); await pg.waitForTimeout(700);
  const r1 = await pg.evaluate(() => { const m = document.querySelector('#modal.is-open'); return m ? { t: m.innerText, kad: [...m.querySelectorAll('[data-pilih]')].map(b => b.getAttribute('data-pilih')).join(',') } : null; });
  semak(r1 && r1.kad === 'data,tukar,jentera,dun,desak', 'pusingan 1: 5 kad: ' + (r1 && r1.kad));
  semak(r1 && /DAP/.test(r1.t) && /\b\d+ \/ 70\b/.test(r1.t), 'meter persetujuan / 70 & wakil DAP');
  if (process.env.SHOT) { await pg.screenshot({ path: process.env.SHOT }); }
  for (const k of ['tukar', 'dun', 'jentera']) { const b = await pg.$('#modal.is-open [data-pilih="' + k + '"]:not([disabled])'); if (!b) { break; } await b.click(); await pg.waitForTimeout(700); }
  const hs = await pg.evaluate(() => { const m = document.querySelector('#modal.is-open'); return m ? m.innerText : ''; });
  semak(/(Rundingan berjaya|bersetuju menyerahkan|agreed to hand)/i.test(hs) || /✅/.test(hs), 'keputusan berjaya: ' + hs.slice(0, 160));
  if (process.env.EN) { const bm = hs.split(/\n+/).filter(l => BM.test(l) && !/Tengku|Abdullah/.test(l)); semak(!bm.length, 'EN: BM bocor (keputusan): ' + bm.join(' | ')); }
  await pg.click('#modal.is-open .modal__kaki button, #modal-kaki button').catch(() => {}); await pg.waitForTimeout(900);
  const m2 = await pg.evaluate(() => { const m = document.querySelector('#modal.is-open'); return m ? { kuota: /di luar kuota|outside .*quota/i.test(m.innerText), calon: !!m.querySelector('[data-pilih="calon"]'), runding: !!m.querySelector('[data-pilih="runding"]') } : null; });
  semak(m2 && m2.calon && !m2.runding && !m2.kuota, 'selepas berjaya: tiada sekatan kuota / pilihan runding: ' + JSON.stringify(m2));
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); }
  console.log('Ujian rundingan kerusi lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
