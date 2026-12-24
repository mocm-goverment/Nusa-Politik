#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/build-psm.js   (v14.96)
   Jana data PSM (Parti Sosialis Malaysia) daripada data peta sedia ada (data/demografi.json + data/dun.json):
     data/psm-semenanjung.csv : Kawasan = kawasan Parlimen, Cawangan = kawasan DUN (parti kader kecil)
     js/psm-data.js           : jadual kawasan (peratus Bumiputera m, peratus India i, bilangan Cawangan b, anggaran ahli a) untuk js/psm.js
   ANDAIAN (mockup PSM, dipersetujui): kawasan operasi = semua kawasan Parlimen & DUN Semenanjung; keahlian ~3,000 dibahagi ikut
   pemilih x (0.5 + 3 x peratus India) (kubu pekerja ladang & bandar); minimum 2 ahli setiap Cawangan.
   Guna: node tools/build-psm.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), rd = (f) => JSON.parse(fs.readFileSync(path.join(R, f), 'utf8'));
const demo = rd('data/demografi.json'), dun = rd('data/dun.json');
const SEMENANJUNG = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '14', '16'];
const JUMLAH = 3000, MIN = 2;
const D = require(path.join(R, 'js', 'data.js'));
const pl = Object.values(demo.parlimen).filter((x) => SEMENANJUNG.indexOf(String(x.negeri)) >= 0).sort((a, b) => a.kod.localeCompare(b.kod));
const kawasan = { parlimen: {}, dun: {} };
pl.forEach((x) => { kawasan.parlimen[x.kod] = { n: x.nama, m: x.bumi, i: x.india, ng: String(x.negeri), b: 0, a: 0 }; });
const namaDun = {}; dun.fitur.forEach((f) => { namaDun[f.id] = f.nama; });
const senarai = []; let jumBerat = 0;
pl.forEach((x) => {
  const ds = Object.values(demo.dun).filter((d) => d.parlimen === x.kod).sort((a, b) => a.kod.localeCompare(b.kod));
  const unit = ds.length ? ds : [{ kod: '_', nama: x.nama, pemilih: x.pemilih, india: x.india, bumi: x.bumi }];   // WP tanpa DUN: satu Cawangan
  unit.forEach((d) => {
    if (d.kod !== '_') { kawasan.dun[d.kod] = { n: d.nama, m: d.bumi, i: d.india, p: d.parlimen }; }
    const w = (d.pemilih || 20000) * (0.5 + 3 * (Number(d.india) || 0) / 100); jumBerat += w; senarai.push({ x, d, w });
  });
});
let skala = JUMLAH / jumBerat;
for (let n = 0; n < 40; n++) { const t = senarai.reduce((a, s) => a + Math.max(MIN, Math.round(s.w * skala)), 0); if (t <= JUMLAH) { break; } skala *= 1 - (t - JUMLAH) / t; }
const baris = ['ID,Nama Negeri,Nama Parlimen,Nama DUN,Nama Lokaliti,Jumlah Ahli,Lelaki,Perempuan,Bawah 40,Atas 40'];
const q = (s) => '"' + String(s || '').replace(/"/g, '""') + '"';
let jum = 0;
senarai.forEach((s) => {
  const no = parseInt(s.x.kod.replace('P.', ''), 10), noD = s.d.kod === '_' ? 0 : parseInt(s.d.kod.split('_N.')[1], 10);
  const ahli = Math.max(MIN, Math.round(s.w * skala)), lk = Math.round(ahli * 0.6), b40 = Math.round(ahli * 0.45);
  const k = kawasan.parlimen[s.x.kod]; k.a += ahli; k.b++; jum += ahli;
  const nmD = s.d.kod === '_' ? '' : (namaDun[s.d.kod] || s.d.nama);
  baris.push([String(no).padStart(3, '0') + '/' + String(noD).padStart(3, '0') + '/001', D.negeriDariKod(no), q(s.x.nama), q(nmD), q('Cawangan PSM ' + (nmD || s.x.nama)), ahli, lk, ahli - lk, b40, ahli - b40].join(','));
});
fs.writeFileSync(path.join(R, 'data', 'psm-semenanjung.csv'), baris.join('\n') + '\n');
fs.writeFileSync(path.join(R, 'js', 'psm-data.js'), '/* Dijana oleh tools/build-psm.js. Jangan sunting dengan tangan. Kawasan operasi PSM (andaian permainan): semua kawasan Parlimen Semenanjung; m = peratus Bumiputera, i = peratus India, a = anggaran ahli Kawasan, b = bilangan Cawangan (kawasan DUN). */\n' +
  '(function (r) { var d = ' + JSON.stringify(kawasan) + '; if (typeof module === \'object\' && module.exports) { module.exports = d; } r.MyPolitikPSMData = d; })(typeof globalThis !== \'undefined\' ? globalThis : this);\n');
console.log('Parlimen', pl.length, '· DUN', Object.keys(kawasan.dun).length, '· Cawangan', senarai.length, '· ahli', jum);
