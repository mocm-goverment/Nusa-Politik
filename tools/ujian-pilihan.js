#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-pilihan.js   (v16.29)
   Ujian pelayar (telefon): jawatan lantikan politik, Pembantu Peribadi, pilihan keluarga, cadangan anak, tolak gelaran, siapa memerintah.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-pilihan.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian pilihan dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data(presiden) {
  P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 55, sayap: 'utama' }); const n = S.loadPlayer().negeri;
  P.tetap({ parti: 'UMNO', tahun: 2031, bulan: 5, ap: 10, ip: 900, myr: 60000, reputasi: 70, jawatan: presiden ? 'Presiden' : 'Ketua Cawangan', jawatanList: [presiden ? { kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2030 } : { kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 4, tahun: 2030 }],
    pru: { sejarah: [] }, kerusiNasional: { tahun: 2031, bulan: 3, parti: 90, rakan: 40, bebas: 2, pembangkang: 90, kerajaan: true, dun: { jumlah: 36, kerajaan: 24, bebas: 1, pembangkang: 11, negeri: n } },
    keluarga: { pasangan: { nama: 'Aishah binti Omar', j: 'P', lahir: 1980, tahun: 1999 }, anak: [{ id: 'a1', nama: 'Imran bin Haziq', j: 'L', lahir: 2000, minat: 90, didik: 80, sayap: 'pemuda', aras: 4, laluan: {}, wakil: { jenis: 'ADUN', kerusi: 'Y', tahun: 2031 } }] } });
  const o = {}; g.localStorage._peta.forEach((v, k) => { o[k] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {}), ralat = [];
  async function buka(d) {
    const pg = await (await br.newContext({ viewport: { width: 390, height: 844 } })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
    await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, d); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
    for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts{display:none!important}' }); return pg;
  }
  const L = async (pg, q, n) => {
    const e = await pg.$(q); if (!e) { semak(false, 'tiada ' + q + ' (' + n + ')'); return ''; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }).catch(() => {}); }
    if (EN) { const b = await pg.evaluate(([q0, src]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(q0), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !/Menteri Besar of/.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [q, BM]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((q0) => { const e0 = document.querySelector(q0); return e0.scrollWidth <= e0.clientWidth + 2; }, q), 'melimpah: ' + n); return (await e.innerText()).replace(/\s+/g, ' ');
  };
  let pg = await buka(data(false)); await pg.evaluate(() => { NusaUI.subTindakan('kerajaan'); }); await pg.waitForTimeout(400);
  await pg.click('.pg-lantik summary'); await L(pg, '.pg-lantik', 'lantik'); await L(pg, '.pg-kad', 'memerintah'); await pg.evaluate(() => { MyPolitikPegawai.setRng(() => 0); }); await pg.click('[data-lp="mohon:setpol"]'); await pg.waitForTimeout(400);
  semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().lantikan.semasa.kod) === 'setpol', 'dilantik'); await L(pg, '.pg-lantik', 'lantik2'); await pg.click('[data-lp="letak"]'); await pg.waitForTimeout(300); await L(pg, '#modal.is-open', 'letak'); await pg.click('#modal.is-open .btn--gold'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => !MyPolitikSave.loadPlayer().lantikan.semasa), 'meletak jawatan'); await pg.context().close();
  pg = await buka(data(true)); await pg.evaluate(() => { NusaUI.subTindakan('kerajaan'); }); await pg.waitForTimeout(400); await L(pg, '.pg-pa', 'pa'); await pg.click('[data-lp="pa-ambil"]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => !!MyPolitikSave.loadPlayer().lantikan.pa), 'PA'); await L(pg, '.pg-pa', 'pa2');
  /* v16.57 (baris 189): tugas, laporan, kesilapan */ for (const t of ['kawasan', 'media', 'belanja', 'jadual']) { await pg.click('[data-lp="pa-tugas:' + t + '"]'); await pg.waitForTimeout(200); await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.bulan = p.bulan % 12 + 1; if (p.bulan === 1) { p.tahun++; } S.savePlayer(p); MyPolitikPegawai.prosesBulan({ rng: () => 0.9 }); NusaUI.render(); }); await pg.waitForTimeout(400); await L(pg, '.pg-pa', 'pa-' + t); }
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.bulan = p.bulan % 12 + 1; if (p.bulan === 1) { p.tahun++; } S.savePlayer(p); MyPolitikPegawai.prosesBulan({ rng: () => 0 }); NusaUI.render(); }); await pg.waitForTimeout(400); await L(pg, '.pg-pa', 'pa-silap'); await pg.click('[data-lp="pa-tegur"]'); await pg.waitForTimeout(300); semak(!(await pg.$('[data-lp="pa-tegur"]')), 'ditegur');
  await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.keluargaUji = p.keluarga; p.keluarga = null; S.savePlayer(p); NusaUI.render(); NusaUI.gotoTab('profil'); NusaUI.subProfil('keluarga'); }); await pg.waitForTimeout(400); await pg.click('[data-kl="umur:40"]'); await pg.waitForTimeout(300); semak((await pg.$$('[data-kl^="kahwin:"]')).length === 3, 'tiga calon 40-an'); await L(pg, '#panel-profil [data-sub="keluarga"] > :first-child', 'umur'); await pg.evaluate(() => { const S = MyPolitikSave, p = S.loadPlayer(); p.keluarga = p.keluargaUji; delete p.keluargaUji; S.savePlayer(p); NusaUI.render(); });
  await pg.evaluate(() => { NusaUI.gotoTab('profil'); }); await pg.waitForTimeout(400); await pg.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.dataset && /keluarga/.test(x.dataset.sub || x.dataset.subprofil || x.dataset.pf || '') || /^👪|Keluarga$|Family$/.test(x.textContent.trim())); if (b) { b.click(); } }); await pg.waitForTimeout(500);
  if (await pg.$('.kp2-kad')) {
    await pg.evaluate(() => document.querySelectorAll('.kp2').forEach((d) => { d.open = true; })); await pg.waitForTimeout(200); await L(pg, '.kp2-kad', 'keluarga'); await pg.click('[data-kp="rancang:cuba"]'); await pg.waitForTimeout(300); semak(await pg.$('.kp2[data-kp2="nama"][open]'), 'kekal terbuka');
    await pg.click('[data-kp="nama:ibu"]'); await pg.waitForTimeout(300); await L(pg, '#modal.is-open', 'nama'); await pg.fill('#kl-nama-input', 'Siti Aminah binti Yusof'); await pg.click('#modal.is-open [data-pilih="simpan"]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().keluarga.ibubapa.ibu.nama) === 'Siti Aminah binti Yusof', 'nama ibu');
    await pg.click('[data-kp="bil:3"]'); await pg.waitForTimeout(300); await L(pg, '#modal.is-open', 'bil'); await pg.click('#modal.is-open .btn--gold'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => MyPolitikSave.loadPlayer().keluarga.saudara.length) === 3, 'bilangan');
    await pg.evaluate(() => { MyPolitikKeluargaPilihan.setRng(() => 0); }); await pg.click('[data-kp="cadang:a1:menteri"]'); await pg.waitForTimeout(400); semak(await pg.evaluate(() => !!MyPolitikSave.loadPlayer().keluarga.anak[0].lantik), 'anak dilantik'); await L(pg, '.kp2-kad', 'keluarga2');
  } else { semak(false, 'kad pilihan keluarga tidak dijumpai'); }
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Pilihan lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', e.message); process.exit(1); });
