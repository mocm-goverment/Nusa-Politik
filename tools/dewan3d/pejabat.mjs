/* ==========================================================================
   Nusa Politik — tools/dewan3d/pejabat.mjs   (v16.03)
   Enjin pejabat 3D pemain (dibina bersama enjin.mjs ke js/dewan-3d-enjin.js). Lima bilik ikut kerjaya; perabot dibina daripada
   bentuk asas. Data dan semua teks datang daripada js/pejabat-3d.js: m = { tahap 0-4, plat, papan:{tajuk,nilai[5]}, stres 0-2, piala,
   keluarga:[{dewasa,warna}], saya:{baju,kulit,tudung,rambut,panjang,lencana}, bendera:{u,c}|null, bunting:[a,b] }.
   ========================================================================== */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
const INK = '#111111';

/** o = { kanvas, bekas, ketik(nama|null), perlahan(fps), hilang() } */
export function buatPejabat(o) {
const kanvas = o.kanvas, bekas = o.bekas; let mati = false, perlahan = 0;
const renderer = new T.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'low-power' });
const penuh = Math.min(window.devicePixelRatio || 1, 2); let nisbah = penuh, kini = penuh; renderer.setPixelRatio(kini);
const scene = new T.Scene(); scene.background = new T.Color('#FFE45C');
const cam = new T.PerspectiveCamera(30, 1, .1, 300), ctl = new OrbitControls(cam, kanvas); ctl.enablePan = false; ctl.minPolarAngle = .55; ctl.maxPolarAngle = 1.42; ctl.minAzimuthAngle = .04; ctl.maxAzimuthAngle = 1.35; ctl.minDistance = 6; ctl.maxDistance = 90;
const hemi = new T.HemisphereLight(0xffffff, 0xcdb98a, 2); scene.add(hemi); const sun = new T.DirectionalLight(0xffffff, 1.8); sun.position.set(6, 12, 9); scene.add(sun);
const grad = new T.DataTexture(new Uint8Array([140, 205, 255]), 3, 1, T.RedFormat); grad.needsUpdate = true;
const mW = new T.MeshToonMaterial({ vertexColors: true, gradientMap: grad }), mH = new T.MeshBasicMaterial({ color: INK, side: T.BackSide });
/* ---- pembina: bahagian -> satu mesh warna + satu garis luar bagi setiap barang ---- */
let P = null; const E = .045;
const M = new T.Matrix4(), Q = new T.Quaternion(), EU = new T.Euler(), V = new T.Vector3(), S1 = new T.Vector3(1, 1, 1);
function tambah(g, h, c, x, y, z, ry, rx, rz) {
  M.compose(V.set(x, y, z), Q.setFromEuler(EU.set(rx || 0, ry || 0, rz || 0)), S1); g.applyMatrix4(M); const k = new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new T.BufferAttribute(a, 3)); P.g.push(g); if (h) { h.applyMatrix4(M); P.h.push(h); }
}
const B = (w, h, d, c, x, y, z, ry, rx, rz) => tambah(new T.BoxGeometry(w, h, d), new T.BoxGeometry(w + E * 2, h + E * 2, d + E * 2), c, x, y + h / 2, z, ry, rx, rz);
const F = (w, h, d, c, x, y, z, ry) => tambah(new T.BoxGeometry(w, h, d), null, c, x, y + h / 2, z, ry);                       // tanpa garis luar (butiran rata)
const C = (a, b, h, c, x, y, z, rx, rz, s) => tambah(new T.CylinderGeometry(a, b, h, s || 14), new T.CylinderGeometry(a + E, b + E, h + E * 2, s || 14), c, x, y + h / 2, z, 0, rx, rz);
const S = (r, c, x, y, z, sy) => { const g = new T.SphereGeometry(r, 14, 10), h = new T.SphereGeometry(r + E, 14, 10); if (sy) { g.scale(1, sy, 1); h.scale(1, sy, 1); } tambah(g, h, c, x, y, z); };
let kumpulan = null, barang = [];
function b(nama, x, z, f, info, o) {
  o = o || {}; P = { g: [], h: [], t: [] }; f(); const G = new T.Group(); if (P.g.length) { const m = new T.Mesh(mergeGeometries(P.g), mW); m.userData.b = G; G.add(m); } if (P.h.length) G.add(new T.Mesh(mergeGeometries(P.h), mH)); P.t.forEach((t) => { t.userData.b = G; G.add(t); });
  G.position.set(x, o.y || 0, z); G.rotation.y = o.ry || 0; G.userData = { nama, info, lantai: !!o.lantai }; kumpulan.add(G); barang.push(G); return G;
}
function teks(w, h, x, y, z, f, ry) { const c = document.createElement('canvas'), s = 180; c.width = Math.round(w * s); c.height = Math.round(h * s); const g = c.getContext('2d'); f(g, c.width, c.height); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = ry || 0; P.t.push(m); }
const tulis = (g, t, x, y, s, c, a) => { g.fillStyle = c || INK; g.font = `800 ${s}px "Plus Jakarta Sans", sans-serif`; g.textAlign = a || 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
/* ---- barang ---- */
const KAYU = '#a9683a', KAYU2 = '#7a4524', KULIT = ['#d9a97e', '#c98f62', '#e8bd95', '#a86f45'];
function orang(baju, k, duduk, tudung, rambut, panjang) { const y = duduk ? .55 : .85; if (!duduk) { C(.13, .13, .85, '#2b2f3a', -.14, 0, 0); C(.13, .13, .85, '#2b2f3a', .14, 0, 0); } C(.3, .36, .75, baju, 0, y, 0); C(.09, .09, .55, baju, -.4, y + .12, .12, -.5); C(.09, .09, .55, baju, .4, y + .12, .12, -.5); if (tudung) { S(.33, tudung, 0, y + 1.0, -.03, 1.15); S(.24, KULIT[k], 0, y + 1.02, .13); } else { S(.27, KULIT[k], 0, y + 1.0, 0, 1.1); S(.275, rambut || '#1b1713', 0, y + 1.12, -.06, .8); if (panjang) S(.29, rambut || '#1b1713', 0, y + .92, -.12, 1.2); } F(.05, .06, .03, '#111', -.09, y + 1.0, tudung ? .36 : .27); F(.05, .06, .03, '#111', .09, y + 1.0, tudung ? .36 : .27); }
const kPlastik = (c) => { B(.62, .07, .6, c, 0, .48, 0); B(.62, .6, .07, c, 0, .58, -.28); [[-.26, -.24], [.26, -.24], [-.26, .24], [.26, .24]].forEach(([x, z]) => B(.07, .48, .07, c, x, 0, z)); };
const kPejabat = (c, t) => { C(.34, .38, .08, '#30303a', 0, 0, 0); C(.06, .06, .4, '#30303a', 0, .08, 0); B(.75, .14, .7, c, 0, .48, 0); B(.75, t || .8, .13, c, 0, .62, -.36); };
const kTamu = (c) => { B(.8, .16, .75, c, 0, .42, 0); B(.8, .6, .14, c, 0, .55, .36); B(.1, .5, .75, KAYU2, -.42, 0, 0); B(.1, .5, .75, KAYU2, .42, 0, 0); };
const sofa = (w, c) => { B(w, .4, .9, c, 0, .12, 0); B(w, .65, .25, c, 0, .4, -.42); B(.25, .62, .95, c, -w / 2, .12, 0); B(.25, .62, .95, c, w / 2, .12, 0); };
const pokok = (s) => { C(.28 * s, .2 * s, .45 * s, '#c8573a', 0, 0, 0); [[0, 1.1, 0, .42], [-.28, .85, .1, .3], [.27, .9, -.05, .32], [.05, .8, .25, .28]].forEach(([x, y, z, r]) => S(r * s, '#2f8f4e', x * s, y * s, z * s, 1.2)); };
const kabinetFail = (n) => { B(.75, .5 * n, .65, '#8f9bab', 0, 0, 0); for (let i = 0; i < n; i++) { F(.62, .4, .03, '#b3becb', 0, .05 + .5 * i, .33); F(.2, .06, .05, '#111', 0, .24 + .5 * i, .36); } };
const rak = (w, h, isi) => { B(w, h, .4, KAYU2, 0, 0, 0); const n = Math.round(h / .7), W = ['#C8102E', '#2a4fc0', '#137a55', '#F2B705', '#6b4bb5', '#e8e3d0']; for (let r = 0; r < n; r++) { const y = .12 + r * (h - .1) / n; F(w - .16, (h - .1) / n - .12, .02, '#4d2a14', 0, y, .2); if (r < isi) for (let x = -w / 2 + .2, k = r; x < w / 2 - .2; x += .16, k++) F(.12, .34 + (k * 7 % 3) * .06, .2, W[(k * 5 + r) % 6], x, y, .22); } };
const piala = (x, y, z, s) => { C(.13 * s, .16 * s, .1 * s, '#4d2a14', x, y, z); C(.03 * s, .03 * s, .14 * s, '#F2B705', x, y + .1 * s, z); C(.17 * s, .07 * s, .24 * s, '#F2B705', x, y + .24 * s, z); };
const bendera = (jenis) => { C(.26, .3, .1, '#7a4524', 0, 0, 0); C(.035, .035, 2.5, '#d9b13b', 0, .1, 0); S(.08, '#F2B705', 0, 2.66, 0); if (jenis === 'my') { for (let i = 0; i < 7; i++) F(.9, .11, .05, i % 2 ? '#ffffff' : '#C8102E', .5, 1.72 + i * .11, 0); F(.46, .46, .07, '#1f3a93', .27, 2.03, 0); F(.16, .16, .09, '#F2B705', .24, 2.18, 0, 0); B(.9, .77, .02, '#ffffff', .5, 1.72, 0); } else if (d.bendera.img) { B(.96, .64, .03, '#ffffff', .52, 1.8, 0); [1, -1].forEach((s) => teks(.96, .64, .52, 2.12, .03 * s, (g, w, h) => g.drawImage(d.bendera.img, 0, 0, w, h), s > 0 ? 0 : Math.PI)); } else { B(.9, .77, .05, d.bendera.u, .5, 1.72, 0); F(.9, .18, .07, d.bendera.c, .5, 2.015, 0); } };
function jendela(w, h, jenis) {                                                       // pemandangan ikut tahap kerjaya
  B(w + .2, h + .2, .1, '#fffdf0', 0, -.1, 0); F(w, h, .04, '#8fd3f7', 0, 0, .05); const L = w / 2, dz = .08;
  if (jenis === 0) { F(w, h * .3, .03, '#4da35a', 0, 0, dz); F(.7, .45, .04, '#c98a4b', -L * .35, h * .22, dz + .02); F(.9, .16, .05, '#8c2f20', -L * .35, h * .22 + .45, dz + .02); [[.35, .95], [.7, .75]].forEach(([x, t]) => { F(.06, t, .04, '#7a4524', L * x, h * .2, dz + .02); F(.5, .1, .04, '#2f8f4e', L * x, h * .2 + t, dz + .03, 0); F(.1, .3, .04, '#2f8f4e', L * x, h * .2 + t - .08, dz + .04); }); }
  if (jenis === 1) { F(w, h * .18, .03, '#8b8f99', 0, 0, dz); ['#e9c46a', '#e07a5f', '#81b29a', '#f2cc8f', '#6d9dc5'].forEach((c, i) => { const x = -L + (i + .5) * w / 5; F(w / 5 - .03, h * .5, .04, c, x, h * .16, dz + .02); F(w / 5 - .12, .14, .05, '#3a4a63', x, h * .46, dz + .03); }); }
  if (jenis >= 2) { const n = Math.round(w * 2.4), t = jenis === 2 ? .55 : jenis === 3 ? .78 : .6; if (jenis === 4) { F(w, h * .24, .03, '#4aa7d8', 0, 0, dz); F(w, .06, .04, '#e8e3d0', 0, h * .24, dz + .01); } for (let i = 0; i < n; i++) { const r = ((i * 73 + 17) % 41) / 41, H = h * (.2 + r * t), c = ['#5b7da6', '#7f9cc0', '#41618c', '#9db4cf'][i % 4], x = -L + (i + .5) * w / n; F(w / n - .02, H, .03, c, x, jenis === 4 ? h * .24 : 0, dz + .02); for (let y = .15; y < H - .12; y += .2) F(w / n * .5, .06, .04, '#ffe9a0', x, (jenis === 4 ? h * .24 : 0) + y, dz + .03); } }
  F(.07, h, .1, '#fffdf0', 0, 0, .09); if (w > 3) { F(.07, h, .1, '#fffdf0', -w / 4, 0, .09); F(.07, h, .1, '#fffdf0', w / 4, 0, .09); }
}
/* ---- lima tahap kerjaya ---- */
const TH = [
  { id: 0, W: 7, D: 6, H: 3, l: '#c9b79a', d1: '#e9e0c4', d2: '#dcd0ad' },
  { id: 1, W: 8.6, D: 7, H: 3.4, l: '#b9c3cc', d1: '#dfeaf0', d2: '#cddde6' },
  { id: 2, W: 10.4, D: 8.2, H: 3.9, l: '#c58f5c', d1: '#f3ead7', d2: '#e5d8bd' },
  { id: 3, W: 12.6, D: 9.8, H: 4.6, l: '#8a5a3a', d1: '#e6ecf4', d2: '#d3dce8' },
  { id: 4, W: 15.5, D: 12, H: 6, l: '#6f4126', d1: '#f4ecda', d2: '#e6d9ba' }
];
let th = TH[0], stres = 0, d = null;
function bina(m) {
  d = m; stres = m.stres; const t = TH[m.tahap]; th = t; const { W, D, H, id } = t, bx = -W / 2, bz = -D / 2; kumpulan = new T.Group(); barang = [];
  b('Bilik', 0, 0, () => { B(W, .3, D, t.l, 0, -.3, 0); for (let i = 1; i < W; i++) F(.03, .012, D, shade(t.l, .86), bx + i, 0, 0); B(W + .25, H, .25, t.d1, -.125, 0, bz - .125); B(.25, H, D, t.d2, bx - .125, 0, 0); F(W, .22, .05, id > 2 ? KAYU2 : '#fffdf0', 0, 0, bz + .03); F(.05, .22, D, id > 2 ? KAYU2 : '#fffdf0', bx + .03, 0, 0); if (id === 4) { for (let i = 0; i < 6; i++) { const x = bx + 1 + i * (W - 2) / 5; if (Math.abs(x) > 3.3) C(.28, .32, H, '#fffaf0', x, 0, bz + .3); } F(W, .3, .12, '#d9b13b', 0, H - .4, bz + .06); F(.12, .3, D, '#d9b13b', bx + .06, H - .4, 0); } }, null, { lantai: 1 });
  if (id >= 2) b('Permaidani', id === 4 ? 0 : -.2, id === 4 ? .8 : .6, () => { const w = W * .62, dd = D * .55; B(w, .05, dd, id === 4 ? '#1f3a93' : id === 3 ? '#8f1d2c' : '#2f6f62', 0, 0, 0); F(w - .5, .06, dd - .5, id === 4 ? '#2a4fc0' : id === 3 ? '#b3283a' : '#3b8878', 0, .001, 0); }, null, { lantai: 1 });
  /* tingkap */
  const jw = [2.2, 2.6, 3.2, 4.8, 6][id], jh = [1.3, 1.5, 1.8, 2.5, 3.6][id]; b('Tingkap', id === 4 ? 0 : W * .12, bz + .06, () => jendela(jw, jh, id), 1, { y: [1.15, 1.25, 1.35, 1.35, 1.3][id] });
  /* meja anda */
  const mz = bz + [1.9, 2.1, 2.5, 2.9, 3.6][id], mx = id === 4 ? 0 : W * .1, mw = [1.8, 2, 2.4, 2.9, 3.8][id];
  b('Meja', mx, mz, () => { if (id === 0) { B(mw, .07, .8, '#f1f1f1', 0, .78, 0); [[-.8, 0], [.8, 0]].forEach(([x]) => { B(.05, .78, .05, '#7b818c', x, 0, -.3); B(.05, .78, .05, '#7b818c', x, 0, .3); }); } else { B(mw, .12, 1.05, id === 4 ? KAYU2 : KAYU, 0, .78, 0); B(mw - .2, .74, .1, id === 4 ? '#5f3319' : KAYU2, 0, .04, .38); B(.5, .78, .9, id === 4 ? '#5f3319' : KAYU2, -mw / 2 + .32, 0, 0); B(.5, .78, .9, id === 4 ? '#5f3319' : KAYU2, mw / 2 - .32, 0, 0); if (id === 4) F(mw - .5, .1, .03, '#d9b13b', 0, .6, .45); } const y = id ? .9 : .85;
    if (id >= 1) { B(.75, .48, .05, '#22252e', -mw * .24, y + .14, -.1, .25); F(.66, .38, .07, '#7cc7ee', -mw * .24, y + .19, -.1, .25); B(.1, .14, .1, '#22252e', -mw * .24, y, -.12); }
    const n = [1, 3, 5][stres]; for (let k = 0; k < n; k++) { const H2 = stres ? .12 + (k % 3) * .13 : .06; B(.36, H2, .28, '#fffef4', mw * (stres ? -.02 : .2) + k * .33 - (stres ? .1 : 0), y, k % 2 ? .22 : -.18, k * .4); } if (stres > 1) { [[.1, .4], [-.35, .35], [.62, .42]].forEach(([x, z]) => { C(.07, .06, .15, '#fff', x, y, z); }); } else C(.07, .06, .15, '#C8102E', -mw * .02, y, .28);
    teks(id ? 1 : .8, .2, 0, y + .13, .46, (g, w, h) => { g.fillStyle = id === 4 ? '#5f3319' : '#111'; g.fillRect(0, 0, w, h); const j = String(d.plat || '').toUpperCase(); tulis(g, j, w / 2, h / 2 + 1, Math.min(h * .5, w * 1.45 / Math.max(6, j.length)), '#FFE45C'); }); }, 1);
  b('Anda', mx, mz - .95, () => { kPejabat(id === 0 ? '#b8bec8' : id === 4 ? '#6b1f1f' : '#2b2f3a', id === 4 ? 1.35 : .75 + id * .08); orang(d.saya.baju, d.saya.kulit, 1, d.saya.tudung, d.saya.rambut, d.saya.panjang); F(.12, .12, .04, d.saya.lencana, .16, 1.08, .31); }, 1);
  /* papan / carta */
  b('Papan', bx + .08, id === 0 ? .4 : -.2, () => { const w = [1.9, 2.2, 2.4, 3, 3.2][id], h = [1.2, 1.3, 1.45, 1.8, 2][id]; B(w + .12, h + .12, .08, id < 2 ? '#c9ced6' : '#22252e', 0, -.06, 0); teks(w, h, 0, h / 2, .06, (g, a, c) => { g.fillStyle = id < 2 ? '#fff' : '#15151B'; g.fillRect(0, 0, a, c); const k = id < 2 ? INK : '#fff'; const pj = String(d.papan.tajuk || '').toUpperCase(); tulis(g, pj, a / 2, c * .15, Math.min(c * .115, a * 1.45 / Math.max(8, pj.length)), k); d.papan.nilai.forEach((v, i) => { g.fillStyle = ['#C8102E', '#2a4fc0', '#137a55', '#F2B705', '#7b4fd0'][i]; const H2 = c * .6 * Math.max(.02, Math.min(1, v / 100)); g.fillRect(a * (.12 + i * .165), c * .92 - H2, a * .11, H2); }); g.fillStyle = k; g.fillRect(a * .07, c * .92, a * .86, c * .015); }); }, 1, { y: [1.1, 1.2, 1.35, 1.5, 1.9][id], ry: Math.PI / 2 });
  /* gambar keluarga + piala */
  b('Keluarga', id === 0 ? bx + .1 : mx - jw / 2 - .8, id === 0 ? -1.75 : bz + .08, () => { B(.75, .6, .07, '#d9b13b', 0, 0, 0); F(.62, .47, .09, '#bfe3f7', 0, .065, 0); d.keluarga.slice(0, 5).map((z, i, L) => [(i - (L.length - 1) / 2) * .13, z.dewasa ? .3 : .2, z.warna]).forEach(([x, h, c]) => { F(.11, h * .6, .11, c, x, .07, 0); F(.1, .1, .115, KULIT[0], x, .07 + h * .6, 0); }); }, 1, { y: id === 0 ? 1.4 : [0, 1.7, 1.9, 2.3, 2.6][id], ry: id === 0 ? Math.PI / 2 : 0 });
  const np = Math.max(0, Math.min([1, 6, 8, 10, 14][id], d.piala)), pw = [.9, 1.3, 1.7, 2.2, 3][id]; b('Piala', id === 4 ? W / 2 - 2.3 : W / 2 - pw / 2 - .25, bz + .35, () => { if (id === 0) B(.8, .75, .5, '#c98a4b', 0, 0, 0); else rak(pw, [0, 1.6, 2.3, 2.6, 3.2][id], [0, 1, 2, 2, 3][id]); for (let i = 0; i < np; i++) { const per = Math.max(1, Math.floor(pw / .42)), r = Math.floor(i / per), x = -pw / 2 + .25 + (i % per) * .42; if (id === 0) piala(0, .75, 0, 1); else if (r === 0) piala(x, [0, 1.6, 2.3, 2.6, 3.2][id], 0, .95); else piala(x, .12 + (Math.round([0, 1.6, 2.3, 2.6, 3.2][id] / .7) - 1) * ([0, 1.6, 2.3, 2.6, 3.2][id] - .1) / Math.round([0, 1.6, 2.3, 2.6, 3.2][id] / .7), .26, .62); } }, 1);
  /* barang mengikut tahap */
  if (id === 0) {
    b('Kipas', W / 2 - .7, -.3, () => { C(.3, .34, .08, '#e8e8ec', 0, 0, 0); C(.035, .035, 1.25, '#9aa0aa', 0, .08, 0); C(.42, .42, .1, '#c9ced6', 0, 1.3, 0, Math.PI / 2); C(.09, .09, .2, '#2a4fc0', 0, 1.3, .06, Math.PI / 2); }, 1, { ry: -.7 });
    b('Risalah', bx + .75, bz + .75, () => { B(.8, .55, .6, '#c98a4b', 0, 0, 0); B(.7, .5, .55, '#c98a4b', .1, .57, .05, .25); F(.36, .06, .28, '#fff', .1, 1.07, .05); }, 1);
    b('Bunting', 0, bz + .12, () => { const n = 14; for (let i = 0; i < n; i++) { const x = bx + .35 + i * (W - .7) / (n - 1), y = 2.62 - Math.sin(i / (n - 1) * Math.PI) * .22; F(.26, .24, .04, [d.bunting[0], '#ffffff', d.bunting[1]][i % 3], x, y, 0); } F(W - .5, .03, .03, '#111', 0, 2.8, 0); }, 1);
    [[-1.6, 1.3, .3], [-.4, 1.7, .1], [.9, 1.5, -.2]].forEach(([x, z, r], i) => b('Kerusi plastik', x, z, () => kPlastik('#d7262e'), 1, { ry: Math.PI + r }));
  }
  if (id >= 1) b('Penghawa dingin', W * .33, bz + .22, () => { B(1.3, .4, .32, '#fff', 0, 0, 0); F(1.1, .05, .34, '#9aa0aa', 0, .05, 0); }, 1, { y: H - .75 });
  if (id >= 1 && id < 4) b('Kabinet fail', bx + .55, bz + .5, () => kabinetFail(3), 1);
  if (id >= 1) [[-.55], [.55]].forEach(([x], i) => { if (id === 1 && i) return; b('Kerusi tetamu', mx + (id === 1 ? 0 : x * 1.3), mz + 1.75, () => kTamu(['', '#2a4fc0', '#137a55', '#8f1d2c', '#1f3a93'][id]), 1); });
  if (id >= 1) b('Bendera negara', mx + mw / 2 + .9, bz + .75, () => bendera('my'), 1);
  if (id >= 2 && d.bendera) b('Bendera parti', mx - mw / 2 - 1.7, bz + .75, () => bendera('parti'), 1);
  if (id >= 1) b('Pokok', W / 2 - .6, D / 2 - .7, () => pokok(id > 2 ? 1.35 : 1), 1);
  if (id >= 2) { b('Sofa', bx + .75, D / 2 - 2.1, () => sofa([0, 0, 1.9, 2.4, 3][id], ['', '', '#c98a4b', '#3a4a63', '#6b1f1f'][id]), 1, { ry: Math.PI / 2 }); b('Meja kopi', bx + 2.1, D / 2 - 2.1, () => { B(.7, .1, 1.2, KAYU2, 0, .36, 0); B(.5, .36, .9, KAYU, 0, 0, 0); C(.07, .06, .14, '#fff', .1, .46, .2); C(.07, .06, .14, '#fff', -.1, .46, -.25); }, 1); }
  if (id >= 3) { const mr = id === 4 ? [W / 2 - 3, D / 2 - 2.9, 3.4] : [W / 2 - 2.6, D / 2 - 2.4, 2.6]; b('Meja mesyuarat', mr[0], mr[1], () => { B(1.3, .12, mr[2], KAYU, 0, .74, 0); B(.5, .74, mr[2] - .8, KAYU2, 0, 0, 0); for (let i = 0; i < 3; i++) { F(.3, .02, .22, '#fff', -.35, .87, -mr[2] / 2 + .5 + i * (mr[2] - 1) / 2); F(.3, .02, .22, '#fff', .35, .87, -mr[2] / 2 + .5 + i * (mr[2] - 1) / 2); } }, 1);
    [-1, 0, 1].forEach((k) => [-1, 1].forEach((s) => b('Kerusi mesyuarat', mr[0] + s * 1.05, mr[1] + k * (mr[2] - 1) / 2, () => kPejabat('#2b2f3a', .6), null, { ry: s > 0 ? -Math.PI / 2 : Math.PI / 2 }))); }
  if (id === 4) { b('Lampu gantung', 0, 1, () => { C(.03, .03, 1.1, '#d9b13b', 0, 0, 0); C(.9, .7, .14, '#d9b13b', 0, -.12, 0, 0, 0, 20); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; S(.13, '#fff6c9', Math.cos(a) * .85, .12, Math.sin(a) * .85); } }, 1, { y: H - 1.1 }); }
  if (id >= 1) b('Kerusi plastik lama', bx + (id === 4 ? .8 : 1.55), bz + (id === 4 ? .9 : .65), () => kPlastik('#d7262e'), 1, { ry: .6 });
  /* kakitangan */
  const staf = [[], [[W * .28, .8, '#2a4fc0', 1, '#e8344f']], [[W * .33, .3, '#137a55', 2, null], [bx + 3.3, D / 2 - 1.1, '#e9c46a', 1, '#3b6ea5']], [[W * .36, -1.6, '#22252e', 3, null], [-W * .28, -.9, '#8f1d2c', 2, '#f1d9a8']], [[W * .22, -1.9, '#22252e', 3, null], [-W * .3, -1.5, '#1f3a93', 1, '#C8102E'], [bx + 3.6, 1.2, '#22252e', 2, null]]][id];
  staf.forEach(([x, z, c, k, td], i) => b('Kakitangan', x, z, () => { orang(c, k, 0, td); B(.3, .38, .05, '#c98a4b', .28, 1.05, .32, 0, -.2); }, 1, { ry: Math.atan2(mx - x, mz - z) }));
  if (stres > 1) for (let i = 0; i < 9 + id * 4; i++) b('Kertas', mx + ((i * 37) % 23 / 23 - .5) * W * .5, mz + .9 + ((i * 53) % 19) / 19 * D * .35, () => F(.32 + id * .05, .015, .24 + id * .04, '#fffef4', 0, .06, 0, i), null, { lantai: 1 });
  return kumpulan;
}
function shade(c, k) { const x = new T.Color(c); return '#' + x.multiplyScalar(k).getHexString(); }
/* ---- lukis apabila perlu ---- */
let perlu = false, anim = [], sel = [], lalu = 0, jam = 0, semasa = null; const api = { fps: 0 }, lembut = matchMedia('(prefers-reduced-motion: reduce)').matches;
function minta() { if (!perlu && !mati) { perlu = true; requestAnimationFrame(bingkai); } }
function bingkai(t) { perlu = false; if (mati) return; const j = t - lalu; lalu = t; if (j > 0 && j < 250) { sel.push(j); if (sel.length >= 24) { const f = 1000 * sel.length / sel.reduce((a, c) => a + c, 0); sel = []; api.fps = Math.round(f); if (f < 45 && nisbah > 1) nisbah = Math.max(1, nisbah - .25); else if (f < 12 && nisbah <= 1) { if (++perlahan === 2 && o.perlahan) { o.perlahan(Math.round(f)); if (mati) return; } } else perlahan = 0; } } else sel = [];
  const a = anim; anim = []; anim = a.filter((f) => f(t) !== true).concat(anim); if (kini !== nisbah) { kini = nisbah; renderer.setPixelRatio(kini); } renderer.render(scene, cam); clearTimeout(jam); if (anim.length) minta(); else if (nisbah < penuh) jam = setTimeout(() => { if (!perlu && !mati) { kini = penuh; renderer.setPixelRatio(kini); renderer.render(scene, cam); } }, 300); }
ctl.addEventListener('change', minta);
function sasaran() { const { W, D, H } = th, q = new T.Vector3(0, H * .36, 0), dir = (cam.aspect < 1 ? new T.Vector3(.72, .86, .8) : new T.Vector3(.56, .58, .82)).normalize(), k = cam.clone(); let lo = 5, hi = 120; for (let n = 0; n < 24; n++) { const m = (lo + hi) / 2; k.position.copy(q).addScaledVector(dir, m); k.lookAt(q); k.updateMatrixWorld(); let ok = true; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => [-.3, H].forEach((y) => { if (y === H && x > 0 && z > 0) return; V.set(x * W / 2, y, z * D / 2).project(k); if (Math.abs(V.x) > .94 || Math.abs(V.y) > .93) ok = false; })); ok ? hi = m : lo = m; } return [q.clone().addScaledVector(dir, hi), q]; }
let nk = 0;
function kamera(terus) { const id = ++nk, [p, q] = sasaran(), p0 = cam.position.clone(), q0 = ctl.target.clone(), set = (k) => { cam.position.lerpVectors(p0, p, k); ctl.target.lerpVectors(q0, q, k); cam.lookAt(ctl.target); }; if (terus || lembut) { set(1); ctl.enabled = true; ctl.update(); minta(); return; } ctl.enabled = false; let t0 = 0; anim.push((t) => { if (id !== nk) return true; t0 = t0 || t; const x = Math.min(1, (t - t0) / 900); set(1 - Math.pow(1 - x, 3)); if (x >= 1) { ctl.enabled = true; ctl.update(); return true; } }); minta(); }
function buang(g) { scene.remove(g); g.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material && x.material !== mW && x.material !== mH) { if (x.material.map) x.material.map.dispose(); x.material.dispose(); } }); }
/** Papar bilik m; terus = tanpa animasi perabot muncul. */
function pasang(m, terus) {
  const lama = semasa; semasa = bina(m); scene.add(semasa); if (lama) buang(lama); hemi.intensity = [2, 1.75, 1.35][m.stres]; sun.intensity = [1.8, 1.6, 1.25][m.stres];
  const L = barang.slice(), ini = semasa; if (!terus && !lembut) { L.forEach((g, n) => { if (n) g.scale.setScalar(.001); }); let t0 = 0; anim.push((t) => { if (ini !== semasa) return true; t0 = t0 || t; let habis = true; L.forEach((g, n) => { if (!n) return; const x = Math.max(0, Math.min(1, (t - t0 - 250 - n * 38) / 380)), k = x <= 0 ? .001 : 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2); g.scale.setScalar(Math.max(.001, k)); if (x < 1) habis = false; }); return habis; }); }
  kamera(terus);
}
function siap() { anim = []; nk++; ctl.enabled = true; barang.forEach((g) => g.scale.setScalar(1)); kamera(true); }
const ray = new T.Raycaster(), pt = new T.Vector2(); let dn = null;
kanvas.addEventListener('pointerdown', (e) => { dn = [e.clientX, e.clientY]; }); kanvas.addEventListener('pointercancel', () => { dn = null; });
kanvas.addEventListener('pointerup', (e) => { if (!semasa || !dn || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 8) return; const r = kanvas.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, cam);
  const k = ray.intersectObject(semasa, true).map((h) => { let x = h.object; while (x && !(x.userData && x.userData.nama)) x = x.parent; return x; }).filter(Boolean)[0], ok = k && k.userData.info; o.ketik(ok ? k.userData.nama : null); if (ok && !lembut) { let t0 = 0; anim.push((t) => { t0 = t0 || t; const x = Math.min(1, (t - t0) / 360); k.scale.setScalar(1 + Math.sin(x * Math.PI) * .12); return x >= 1; }); minta(); } });
kanvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!mati && o.hilang) o.hilang(); });
function saiz() { const r = bekas.getBoundingClientRect(); if (mati || !r.width || !r.height) return; renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); if (semasa) kamera(true); minta(); }
const ro = new ResizeObserver(saiz); ro.observe(bekas); saiz();
return Object.assign(api, { pasang, siap, barang: () => barang.map((g) => g.userData.nama), bil: (n) => barang.filter((g) => g.userData.nama === n).length, skrin: (n) => { const g = barang.find((x) => x.userData.nama === n), bx = new T.Box3().setFromObject(g); bx.getCenter(V).project(cam); const r = kanvas.getBoundingClientRect(); return [r.left + (V.x + 1) / 2 * r.width, r.top + (1 - V.y) / 2 * r.height]; },
  mati: () => { mati = true; clearTimeout(jam); ro.disconnect(); ctl.dispose(); if (semasa) buang(semasa); mW.dispose(); mH.dispose(); grad.dispose(); renderer.dispose(); } });
}
