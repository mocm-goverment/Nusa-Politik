#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-undi3d.js   (v16.02)
   Ujian pelayar: Malam Pengiraan Undi 3D: tawaran selepas hari mengundi, jumlah kerusi dan undi kerusi pemain sama dengan permainan, langkau,
   tonton semula, pilihan 'terus' diingat, padanan 222 kawasan bagi banyak parti; EN tanpa BM bocor (EN=1). SKRIN=awalan untuk tangkapan skrin.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Undi 3D dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = []; const semak = (ok, msg) => { if (!ok) { gagal.push(msg); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|perwakilan|kerusi|tiada|perlu|pilih|jelajah|dana|lantikan|kedekatan|keahlian|sumbangan)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] } : {});
  const pg = await (await br.newContext({ viewport: { width: 420, height: 900 }, serviceWorkers: 'block' })).newPage();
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
  await pg.addStyleTag({ content: '.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#tut-petua{display:none!important}' });   // kad tutorial boleh menutup butang
  const skrin = async (n) => { if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } };
  const kempen = async (jenis) => pg.evaluate((jenis) => {
    const S = MyPolitikSave, PR = MyPolitikPRU, KB = { kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', sayap: null, pangkat: 7, tahun: 2026 };
    let pru = PR.getPRU(S.loadPlayer()); if (pru.aktif) { pru.aktif = null; }
    S.applyEffects({}, { kiraTindakan: false, patch: { pru, ip: 2500, reputasi: 65, myr: 300000, ap: 10, jawatan: 'Ketua Bahagian', jawatanList: [KB] } });
    pru = PR.getPRU(S.loadPlayer()); S.applyEffects({}, { kiraTindakan: false, patch: { tahun: pru.tahunPRU, bulan: pru.bulanPRU } }); PR.isytihar('tamat_penggal', { rng: () => 0.01 });
    const pk = PR.pilihKerusi(jenis, { rng: () => 0.01 }); if (!pk.ok) { return 'pilihKerusi: ' + pk.ralat; }
    let a = PR.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PR.runding('abai'); a = PR.getPRU(S.loadPlayer()).aktif; }
    const r = PR.mulaKempen(PR.JANJI.map((x) => x.id).slice(0, 3), 60000, { rng: () => 0.5 }); if (!r.ok) { return r.ralat; }
    pru = PR.getPRU(S.loadPlayer()); Object.assign(pru.aktif, { kejutanHari: {}, undiAwal: 6, hari: 14, campaignDaysLeft: 0, awalSnap: 50, voterSupport: 55, isThreeCorneredFight: false }); S.applyEffects({}, { kiraTindakan: false, patch: { pru } }); NusaUI.render(); return 'ok';
  }, jenis);
  const undi = async () => { await pg.evaluate(() => { NusaUI.gotoTab && NusaUI.gotoTab('pilihanraya'); const t = document.querySelector('[data-tab="pilihanraya"]'); if (t) { t.click(); } }); await pg.waitForTimeout(500); await pg.evaluate(() => document.querySelector('.pru-kempen [data-pru="selesai"]').click()); await pg.waitForTimeout(500); await pg.click('#modal [data-pilih="paca"]'); await pg.waitForTimeout(700); };
  await pg.evaluate(() => { NusaUndi3D.uji = true; });
  const k0 = await kempen('PARLIMEN'); semak(k0 === 'ok', 'sedia kempen Parlimen: ' + k0);
  if (process.env.EN) { await pg.evaluate(() => MyPolitikI18n.setLanguage('EN')); await pg.waitForTimeout(500); }
  const bocorU = async (sel) => process.env.EN ? pg.evaluate(([src, q]) => { const re = new RegExp(src, 'i'), out = [], k = document.querySelector(q); if (!k) { return []; } const w = document.createTreeWalker(k, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && re.test(t) && !n.parentElement.closest('[data-i18n-skip]')) { out.push(t.slice(0, 100)); } } return out; }, [BM.source + '|Malam|Tonton|Terus|Langkau|diumumkan|dikira|menang|tewas|Lihat|Kerajaan|Pembangkang|Rakan', sel]) : [];
  await undi();
  semak(await pg.evaluate(() => /Tonton|Watch/.test(document.getElementById('modal-kaki').textContent) && getComputedStyle(document.getElementById('toasts')).visibility === 'hidden'), 'tawaran 3D sebelum keputusan; notis disorok');
  let bb = await bocorU('#modal'); semak(!bb.length, 'EN bocor (tawaran): ' + bb.join(' | '));
  await pg.click('#modal-kaki button >> nth=0'); await pg.waitForSelector('.u3 canvas', { timeout: 20000 }); await pg.click('[data-u3l="3"]');
  await pg.waitForFunction(() => NusaUndi3D.semasa.enjin.isytihar() > 100, null, { timeout: 120000 }); await skrin('1'); bb = await bocorU('.u3'); semak(!bb.length, 'EN bocor (kiraan): ' + bb.join(' | '));
  await pg.waitForFunction(() => { const d = document.querySelector('.u3-duel'); return !d.hidden && parseInt(document.querySelector('.u3-dp').textContent, 10) > 50; }, null, { timeout: 120000 }); await skrin('2'); bb = await bocorU('.u3-duel'); semak(!bb.length, 'EN bocor (duel): ' + bb.join(' | '));
  await pg.waitForFunction(() => /is-menang|is-kalah/.test(document.querySelector('.u3-duel').className), null, { timeout: 120000 });
  const du = await pg.evaluate(() => { const a = MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()).aktif, k = a.keputusan, n = [...document.querySelectorAll('.u3-dn b')].map((x) => +x.textContent.replace(/,/g, '')), X = NusaUndi3D.semasa; return { beza: n[0] - n[1], maj: (k.menang ? 1 : -1) * k.majoriti, anda: n[0], sepatut: Math.round(k.anda / 100 * k.jumlahUndi), kelas: document.querySelector('.u3-duel').className, menang: k.menang, blok: X.blok.blok[X.padan.blok[X.i]].anda, kerusi: a.kerusi.nama, teks: document.querySelector('.u3-dh').innerText }; });
  semak(du.beza === du.maj && du.anda === du.sepatut && /is-menang/.test(du.kelas) === du.menang && du.blok === du.menang, 'undi & majoriti kerusi pemain sama dengan permainan: ' + JSON.stringify(du)); await skrin('3');
  await pg.waitForFunction(() => document.querySelector('[data-u3="siap"]'), null, { timeout: 180000 }); await pg.waitForTimeout(1500); await skrin('4'); bb = await bocorU('.u3'); semak(!bb.length, 'EN bocor (siap): ' + bb.join(' | '));
  const jm = await pg.evaluate(() => { const X = NusaUndi3D.semasa, b = NusaDewan_UI.blokNasional(MyPolitikSave.loadPlayer()).blok; return { sama: X.kira.join() === b.map((x) => x.n).join() && [...document.querySelectorAll('.u3-r > b')].map((x) => x.textContent).join() === X.kira.join(), j: X.kira.reduce((a, c) => a + c, 0), kn: MyPolitikSave.loadPlayer().kerusiNasional, b: b.map((x) => x.nama + ' ' + x.n) }; });
  semak(jm.sama && jm.j === 222, 'jumlah kerusi blok sama dengan permainan: ' + JSON.stringify(jm));
  const pt = await pg.evaluate(() => { const X = NusaUndi3D.semasa; return X.enjin.skrin(X.i); }); await pg.mouse.click(pt[0], pt[1]); await pg.waitForTimeout(200); semak(await pg.evaluate(() => !document.querySelector('.u3-info').hidden), 'ketik kawasan'); bb = await bocorU('.u3-info'); semak(!bb.length, 'EN bocor (info): ' + bb.join(' | '));
  await pg.click('[data-u3="siap"]'); await pg.waitForTimeout(700);
  semak(await pg.evaluate(() => !document.querySelector('.u3') && !!document.querySelector('#modal.is-open .v78-tick') && !document.body.classList.contains('d3-sidang')), 'terus ke modal keputusan biasa');
  await pg.click('#modal-kaki button:has-text("3D")'); await pg.waitForSelector('.u3 canvas', { timeout: 20000 }); await pg.click('[data-u3="langkau"]'); await pg.waitForTimeout(600);
  semak(await pg.evaluate(() => NusaUndi3D.semasa.kira.reduce((a, c) => a + c, 0) === 222 && !!document.querySelector('[data-u3="siap"]')), 'tonton semula & langkau'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(600);
  semak(await pg.evaluate(() => !document.querySelector('.u3') && !!document.querySelector('#modal.is-open .v78-tick')), 'Esc menutup, kembali ke keputusan');
  await pg.evaluate(() => { document.querySelector('#modal-tutup').click(); }); await pg.waitForTimeout(500); for (let i = 0; i < 6; i++) { const x = await pg.$('#modal.is-open #modal-tutup'); if (!x) { break; } await x.click(); await pg.waitForTimeout(350); }
  /* DUN + pilihan "terus" diingat */
  const k1 = await kempen('DUN'); semak(k1 === 'ok', 'sedia kempen DUN: ' + k1); await undi(); await pg.click('#modal-kaki button >> nth=1'); await pg.waitForTimeout(600);
  semak(await pg.evaluate(() => localStorage.getItem('nusa-undi-3d') === '0' && !!document.querySelector('#modal.is-open .v78-tick')), 'Terus ke keputusan diingat');
  await pg.click('#modal-kaki button:has-text("3D")'); await pg.waitForSelector('.u3 canvas', { timeout: 20000 });
  semak(await pg.evaluate(() => { const X = NusaUndi3D.semasa, p = MyPolitikSave.loadPlayer(); return X.saya.jenis === 'DUN' && X.i >= 0 && localStorage.getItem('nusa-undi-3d') === null; }), 'DUN: kawasan Parlimen induk dijumpai');
  await pg.click('[data-u3="tutup"]'); await pg.waitForTimeout(500);
  /* padanan bagi banyak parti: jumlah tepat, setiap kawasan ada pemenang */
  const pd = await pg.evaluate(async () => { const G = await NusaUndi3D.muatGeo(), p0 = MyPolitikSave.loadPlayer(), out = []; ['UMNO', 'MCA', 'PAS', 'BERSATU', 'PKR', 'DAP', 'AMANAH', 'PBB', 'WARISAN', 'GAGASAN', 'PSM', 'BERJASA'].forEach((k) => { for (let t = 0; t < 4; t++) { const p = Object.assign({}, p0, { parti: k, tahun: 2030 + t * 5, kerusiNasional: null }), B = NusaDewan_UI.blokNasional(p), M = NusaUndi3D.padan(G.fitur, G.d, B, p, { i: 60, blok: 0 }), n = B.blok.map(() => 0); let kosong = 0; for (let i = 0; i < 222; i++) { if (M.blok[i] === undefined) { kosong++; } else { n[M.blok[i]]++; } } if (kosong || n.join() !== B.blok.map((x) => x.n).join() || M.blok[60] !== 0) { out.push(k + t + ':' + n + '|' + B.blok.map((x) => x.n)); } } }); return out; });
  semak(!pd.length, 'padanan 222 kawasan: ' + pd.join(' ; '));
  semak(!ralat.length, 'Ralat JavaScript: ' + ralat.join(' | '));
  await br.close(); srv.close();
  if (gagal.length) { console.log('GAGAL:\n- ' + gagal.join('\n- ')); process.exit(1); }
  console.log('Ujian Malam Undi 3D lulus.');
})().catch((e) => { console.error(e); process.exit(1); });
