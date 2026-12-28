/* ==========================================================================
   Nusa Politik — tools/dewan3d/gelaran.mjs   (v16.06)
   Enjin istiadat pengurniaan gelaran 3D (dibina bersama enjin.mjs ke js/dewan-3d-enjin.js). Garis masa ~6 saat ikut jam sendiri; tiada teks.
   Bintang dan dewan ialah rekaan (bukan darjah sebenar); tiada watak Sultan atau Agong. Data daripada js/gelaran-3d.js:
   m = { tahap 0-3, saya:{ jan (wanita), tudung|null, songkok, rambut, panjang, kulit } }.
   v16.53: m.graduan = true: majlis konvokesyen: jubah dan topi graduan, skrol ganti bintang, selempang ikut tahap (0 Diploma, 1 Sarjana Muda, 2 Sarjana, 3 PhD).
   ========================================================================== */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const INK = '#111111';

/** o = { kanvas, bekas, tepuk(), kad(), perlahan(fps), hilang() } */
export function buatGelaran(o) {
const kanvas = o.kanvas, bekas = o.bekas, lembut = matchMedia('(prefers-reduced-motion: reduce)').matches; let mati = false, perlahan = 0;
const renderer = new T.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'low-power' });
const penuh = Math.min(window.devicePixelRatio || 1, 2); let nisbah = penuh; renderer.setPixelRatio(nisbah);
const scene = new T.Scene(); const cam = new T.PerspectiveCamera(34, 1, .1, 300);
const hemi = new T.HemisphereLight(0xffffff, 0xd8b98a, 2.0); scene.add(hemi); const sun = new T.DirectionalLight(0xfff0c8, 1.7); sun.position.set(7, 12, 9); scene.add(sun); const lp = new T.DirectionalLight(0xffe2a0, 1.2); lp.position.set(0, 7, -14); scene.add(lp);
const grad = new T.DataTexture(new Uint8Array([120, 195, 255]), 3, 1, T.RedFormat); grad.needsUpdate = true;
const mW = new T.MeshToonMaterial({ vertexColors: true, gradientMap: grad }), mH = new T.MeshBasicMaterial({ color: INK, side: T.BackSide }), mN = new T.MeshBasicMaterial({ vertexColors: true });
/* ---- pembina (sama seperti enjin pejabat) ---- */
let P = null; const E = .05, M = new T.Matrix4(), Q = new T.Quaternion(), EU = new T.Euler(), V = new T.Vector3(), S1 = new T.Vector3(1, 1, 1);
function warna(g, c) { const k = new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; }
function tambah(g, h, c, x, y, z, ry, rx, rz, n) { M.compose(V.set(x, y, z), Q.setFromEuler(EU.set(rx || 0, ry || 0, rz || 0)), S1); g.applyMatrix4(M); warna(g, c); (n ? P.n : P.g).push(g); if (h) { h.applyMatrix4(M); P.h.push(h); } }
const B = (w, h, d, c, x, y, z, ry, rx, rz) => tambah(new T.BoxGeometry(w, h, d), new T.BoxGeometry(w + E * 2, h + E * 2, d + E * 2), c, x, y + h / 2, z, ry, rx, rz);
const F = (w, h, d, c, x, y, z, ry) => tambah(new T.BoxGeometry(w, h, d), null, c, x, y + h / 2, z, ry);
const N = (w, h, d, c, x, y, z, ry) => tambah(new T.BoxGeometry(w, h, d), null, c, x, y + h / 2, z, ry, 0, 0, 1);      // menyala
const NS = (r, c, x, y, z) => tambah(new T.SphereGeometry(r, 8, 6), null, c, x, y, z, 0, 0, 0, 1);
const C = (a, b, h, c, x, y, z, rx, rz, s) => tambah(new T.CylinderGeometry(a, b, h, s || 12), new T.CylinderGeometry(a + E, b + E, h + E * 2, s || 12), c, x, y + h / 2, z, 0, rx, rz);
const S = (r, c, x, y, z, sy) => { const g = new T.SphereGeometry(r, 14, 10), h = new T.SphereGeometry(r + E, 14, 10); if (sy) { g.scale(1, sy, 1); h.scale(1, sy, 1); } tambah(g, h, c, x, y, z); };
function kump(f, x, y, z, ry, induk) { const lama = P; P = { g: [], h: [], n: [], t: [] }; f(); const G = new T.Group(); [['g', mW], ['h', mH], ['n', mN]].forEach(([k, m]) => { if (P[k].length) G.add(new T.Mesh(mergeGeometries(P[k]), m)); }); P.t.forEach((t) => G.add(t)); G.position.set(x || 0, y || 0, z || 0); G.rotation.y = ry || 0; (induk || dunia).add(G); P = lama; return G; }
function teks(w, h, x, y, z, f, ry) { const c = document.createElement('canvas'), s = 110; c.width = Math.round(w * s); c.height = Math.round(h * s); f(c.getContext('2d'), c.width, c.height); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = ry || 0; P.t.push(m); }
const tulis = (g, t, x, y, s, c) => { g.fillStyle = c; g.font = `800 ${s}px PJS, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
const KULIT = ['#d9a97e', '#c98f62', '#e8bd95', '#8d5a38']; let bibit = 7; const rnd = () => (bibit = (bibit * 16807) % 2147483647) / 2147483647; let dunia;
function orangBesar(baju, k, o) { o = o || {}; const y = o.duduk ? .5 : .85; if (!o.duduk) { C(.13, .13, .85, '#2b2f3a', -.14, 0, 0); C(.13, .13, .85, '#2b2f3a', .14, 0, 0); } else { B(.4, .16, .5, '#2b2f3a', 0, .42, .22); } C(.3, .36, .75, baju, 0, y, 0); if (!o.tanpaLengan) { C(.09, .09, .55, baju, -.4, y + .12, .12, -.5); C(.09, .09, .55, baju, .4, y + .12, .12, -.5); } if (o.td) { S(.33, o.td, 0, y + 1, -.03, 1.15); S(.24, KULIT[k], 0, y + 1.02, .13); } else { S(.27, KULIT[k], 0, y + 1, 0, 1.1); S(.275, '#1b1713', 0, y + 1.12, -.06, .8); if (o.songkok) C(.26, .28, .24, '#15151b', 0, y + 1.15, 0); } F(.05, .06, .03, '#111', -.09, y + 1, o.td ? .36 : .27); F(.05, .06, .03, '#111', .09, y + 1, o.td ? .36 : .27); }

/* ---- bintang kebesaran rekaan (bukan darjah sebenar) ---- */
const G4 = [{ n: 8, r: 1, w: '#dfe5ee', w2: '#aab4c4', b: '#2a4fc0' }, { n: 10, r: 1.05, w: '#F2C230', w2: '#d99a12', b: '#C8102E' }, { n: 12, r: 1.12, w: '#F2C230', w2: '#ffffff', b: '#137a55' }, { n: 16, r: 1.22, w: '#F2C230', w2: '#ffe9a0', b: '#6B3FA0' }];
function bentuk(n, R, r) { const h = new T.Shape(); for (let i = 0; i <= n * 2; i++) { const a = i * Math.PI / n, q = i % 2 ? r : R; h[i ? 'lineTo' : 'moveTo'](Math.sin(a) * q, Math.cos(a) * q); } return h; }
function ek(sh, d, c, z) { const o = { depth: d, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 1, curveSegments: 20 }, g = new T.ExtrudeGeometry(sh, o); g.translate(0, 0, z); g.deleteAttribute('uv'); const g2 = g.index ? g.toNonIndexed() : g; warna(g2, c); P.g.push(g2); }
function bintang(t) { const q = G4[t], G = new T.Group(); const lama = P; P = { g: [], h: [], n: [], t: [] };
  const bl = (n, R, r, d, z) => { const g = new T.ExtrudeGeometry(bentuk(n, R, r), { depth: d, bevelEnabled: false }); g.translate(0, 0, z); return g; };
  ek(bentuk(q.n, q.r, q.r * .62), .1, q.w, -.05); if (t >= 1) ek(bentuk(q.n, q.r * .8, q.r * .5), .1, q.w2, .06); if (t >= 3) { const g = bentuk(24, q.r * 1.28, q.r * .9); ek(g, .05, '#ffe9a0', -.12); }
  const c1 = new T.CylinderGeometry(q.r * .42, q.r * .42, .34, 28).toNonIndexed(); c1.rotateX(Math.PI / 2); c1.deleteAttribute('uv'); warna(c1, q.w); P.g.push(c1); const c2 = new T.CylinderGeometry(q.r * .33, q.r * .33, .4, 28).toNonIndexed(); c2.rotateX(Math.PI / 2); c2.deleteAttribute('uv'); warna(c2, q.b); P.g.push(c2); ek(bentuk(5, q.r * .22, q.r * .1), .05, '#fff', .2);
  const m = new T.Mesh(mergeGeometries(P.g), mW), R2 = t >= 3 ? q.r * 1.36 : q.r * 1.09, h = new T.Mesh(bl(t >= 3 ? 24 : q.n, R2, R2 * (t >= 3 ? .72 : .65), .1, t >= 3 ? -.16 : -.09), mH2); G.add(m, h); P = lama; return G; }
const mH2 = new T.MeshBasicMaterial({ color: INK, side: T.BackSide });
/* ---- konvokesyen (v16.53) ---- */
const JUBAH = ['#1f6f8b', '#1f3a93', '#6B3FA0', '#a3182e'], TUDUNG_K = ['#8fd3e8', '#F2C230', '#f0a63c', '#F2C230'];
function skrol(t) { const lama = P; let G; P = { g: [], h: [], n: [], t: [] }; C(.26, .26, 1.9, '#fff8e3', 0, -.95, 0); C(.3, .3, .28, JUBAH[t], 0, -.14, 0); S(.13, '#F2C230', 0, 0, .32); [-1, 1].forEach((s) => C(.16, .16, .1, '#e3d3a6', 0, s * .95 - .05, 0)); G = new T.Group(); const a = new T.Mesh(mergeGeometries(P.g), mW), b = new T.Mesh(mergeGeometries(P.h), mH2); a.rotation.z = b.rotation.z = Math.PI / 4; G.add(a, b); P = lama; return G; }
function topi(y, c, x, z) { C(.27, .27, .16, '#15151b', x || 0, y, z || 0); B(.78, .06, .78, '#15151b', x || 0, y + .16, z || 0); S(.05, c, x || 0, y + .25, z || 0); F(.03, .32, .03, c, (x || 0) + .38, y - .1, (z || 0) + .3); }
let pemain, kaki = [], tgn = [], bint, kilau, tepuk = [], konf = null, seling = [], aras = 0;
function bina(t, me) {
  const wanita = me.jan;
  aras = t; if (dunia) { scene.remove(dunia); dunia.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material && ![mW, mH, mN, mH2].includes(x.material)) x.material.dispose(); if (x.isInstancedMesh) x.dispose(); }); } dunia = new T.Group(); scene.add(dunia); tepuk = []; kaki = []; tgn = []; seling = []; scene.background = new T.Color('#7a1326'); bibit = 9;
  kump(() => { F(24, .3, 30, '#e9dcc0', 0, -.3, 0); for (let i = 0; i < 12; i++) for (let j = 0; j < 15; j++) if ((i + j) % 2) F(2, .01, 2, '#dccba6', -11 + i * 2, 0, -14 + j * 2); B(3, .04, 20, '#F2B705', 0, 0, 5); F(2.4, .05, 20, '#C8102E', 0, .001, 5);
    B(11, .35, 5, '#8f1d2c', 0, 0, -8); B(9.6, .35, 4.2, '#a92338', 0, .35, -8.4); F(9.4, .04, .1, '#F2C230', 0, .62, -6.28); F(10.8, .04, .1, '#F2C230', 0, .27, -5.48);
    B(24, 9, .4, '#f4ecda', 0, 0, -11.2); for (let i = 0; i < 15; i++) C(.42, .42, 7.2, i % 2 ? '#F2C230' : '#f7d25a', -5.6 + i * .8, .7, -10.8); for (let i = 0; i < 9; i++) { S(.85, '#E0A90E', -5.6 + i * 1.4, 7.9, -10.6, .55); } B(12.4, .5, .9, '#C8102E', 0, 8, -10.6); F(12.4, .12, .95, '#F2C230', 0, 8.02, -10.6);
    [-7.6, 7.6].forEach((x) => [-9, -3.5, 2, 7.5].forEach((z) => { C(.42, .5, 8.4, '#fffaf0', x, 0, z); B(1.3, .4, 1.3, '#F2C230', x, 0, z); B(1.3, .35, 1.3, '#F2C230', x, 8.2, z); })); [-1, 1].forEach((s) => { C(.32, .22, .6, '#c8573a', s * 4.3, .7, -7.4); [[0, 1.75, .5], [-.3, 1.5, .38], [.3, 1.5, .38]].forEach(([a, y, r]) => S(r, a ? '#ff9ab0' : '#fff', s * 4.3 + a, y, -7.4)); }); });
  [2.5, -4].forEach((z) => kump(() => { C(.04, .04, 1.4, '#d9b13b', 0, .3, 0); C(1.3, 1, .16, '#d9b13b', 0, .2, 0, 0, 0, 20); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; NS(.16, '#fff6c9', Math.cos(a) * 1.2, .5, Math.sin(a) * 1.2); } }, 0, 7, z));
  const W = ['#22252e', '#1f3a93', '#137a55', '#6B3FA0', '#8f1d2c', '#e9e3cd'], TD = ['#F2C230', '#f8fafc', '#e8a0b4', '#7fc6b0'];
  [-1, 1].forEach((s) => { for (let r = 0; r < 5; r++) for (let k = 0; k < 2; k++) { const x = s * (3.1 + k * 1.5), z = -2.2 + r * 1.9, j = Math.floor(rnd() * 9); const g = kump(() => { B(.75, .12, .7, '#8f1d2c', 0, .3, 0); B(.75, .85, .12, '#8f1d2c', 0, .42, -.36); orangBesar(W[(j + r) % 6], j % 4, { duduk: 1, tanpaLengan: 1, td: (j + k) % 2 ? TD[j % 4] : null, songkok: !((j + k) % 2) && j % 3 < 2 }); }, x, 0, z, -s * .75 + Math.PI); const l = [-1, 1].map((q) => { const a = kump(() => { C(.08, .08, .5, W[(j + r) % 6], 0, -.25, .22, -1.1); S(.1, KULIT[j % 4], 0, .12, .5); }, .28 * q, 1.05, .12, 0, g); a.userData.q = q; a.userData.f = rnd() * 6; return a; }); tepuk.push(...l); } });
  /* alas pingat */
  kump(() => { C(.35, .5, 1.1, '#7a4524', 0, 0, 0); C(.62, .62, .1, '#F2C230', 0, 1.1, 0, 0, 0, 20); B(.95, .2, .95, '#C8102E', 0, 1.2, 0); [-1, 1].forEach((a) => [-1, 1].forEach((b) => S(.09, '#F2C230', a * .48, 1.28, b * .48))); }, 0, .7, -8.2);
  /* pemain */
  pemain = new T.Group(); dunia.add(pemain); const gr = !!me.graduan, bj = gr ? JUBAH[t] : wanita ? '#1f3a93' : '#22252e'; kump(() => { C(.3, .36, .75, bj, 0, .85, 0); if (gr) { C(.36, .5, .8, bj, 0, .1, 0); F(.09, .8, .04, '#ffffff', 0, .75, .36); topi(2.06, TUDUNG_K[t]); } else if (wanita) { C(.36, .46, .85, bj, 0, .06, 0); } else { C(.375, .4, .34, '#F2C230', 0, .72, 0); [0, 1, 2].forEach((i) => S(.035, '#F2C230', 0, 1.2 + i * .15, .34)); } if (me.tudung) { S(.33, '#F2C230', 0, 1.85, -.03, 1.15); S(.24, KULIT[me.kulit || 0], 0, 1.87, .13); } else { S(.27, KULIT[me.kulit || 0], 0, 1.85, 0, 1.1); S(.275, me.rambut || '#1b1713', 0, 1.97, -.06, .8); if (me.panjang) S(.29, me.rambut || '#1b1713', 0, 1.77, -.12, 1.2); if (me.songkok) C(.26, .28, .24, '#15151b', 0, 2, 0); } const z = me.tudung ? .36 : .27; F(.05, .06, .03, '#111', -.09, 1.85, z); F(.05, .06, .03, '#111', .09, 1.85, z); { const g = new T.TorusGeometry(.065, .016, 6, 10, Math.PI); g.rotateZ(Math.PI); tambah(g, null, '#7a2a20', 0, 1.75, z - .005); } }, 0, 0, 0, 0, pemain);
  if (!wanita && !gr) [-1, 1].forEach((q) => { const k = kump(() => C(.13, .13, .8, '#22252e', 0, -.8, 0), .15 * q, .82, 0, 0, pemain); k.userData.q = q; kaki.push(k); });
  [-1, 1].forEach((q) => { const k = kump(() => { C(.09, gr ? .17 : .1, .55, bj, 0, -.55, 0); S(.1, KULIT[me.kulit || 0], 0, -.6, 0); }, .37 * q, 1.5, 0, 0, pemain); k.userData.q = q; tgn.push(k); });
  const sel = kump(() => { const w = gr ? TUDUNG_K[t] : ['#2a4fc0', '#F2C230', '#F2C230', '#F2C230'][t]; [[.4, .2, w], [.405, .05, t ? '#C8102E' : '#ffffff']].forEach(([j, h, c]) => { const g = new T.CylinderGeometry(j, j, h, 28, 1, false); g.scale(1.5, 1, 1.0); tambah(g, null, c, 0, 1.24, 0, 0, 0, .86); }); }, 0, 0, 0, 0, pemain); sel.visible = false; pemain.userData.sel = sel;
  bint = gr ? skrol(t) : bintang(t); dunia.add(bint);
  kilau = new T.Group(); for (let i = 0; i < 14; i++) { const g = new T.PlaneGeometry(.16, 9); g.translate(0, 4.9, 0); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: '#FFE45C', transparent: true, opacity: .3, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending })); m.rotation.z = i * Math.PI / 7; kilau.add(m); } kilau.visible = false; dunia.add(kilau);
  const n = [90, 160, 260, 420][t]; konf = new T.InstancedMesh(new T.PlaneGeometry(.2, .13), new T.MeshBasicMaterial({ side: T.DoubleSide }), n); konf.userData.d = [...Array(n)].map(() => (() => { const x = (rnd() - .5) * 13; return [x, rnd() * 9, Math.abs(x) < 1.5 ? -10 + rnd() * 3 : -10 + rnd() * 8, rnd() * 6.28, .8 + rnd()]; })()); const c = new T.Color(); for (let i = 0; i < n; i++) konf.setColorAt(i, c.set(['#FFE45C', '#ffffff', '#E4002B', '#F2C230'][i % 4])); konf.visible = false; konf.frustumCulled = false; dunia.add(konf);
}
/* ---- garis masa (saat) ---- */
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, lan = (x) => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
const JALAN = 2.4, PUSING = 4.8, KAD = 6.1; let mt = 0, sudah = false; const A = new T.Vector3(), Bv = new T.Vector3();
function kam(p, q, f) { cam.position.copy(p); cam.fov = f; cam.updateProjectionMatrix(); cam.lookAt(q); }
function babak(t, u) {
  const tegak = cam.aspect < 1, j = ease(t / JALAN), z = 9 - j * 15.4, y = z > -5.6 ? 0 : z > -6.4 ? .35 : .7, jl = t < JALAN ? 1 : 0; pemain.position.set(0, y + jl * Math.abs(Math.sin(t * 9)) * .05, z); pemain.rotation.y = Math.PI + ease((t - PUSING + .5) / .5) * Math.PI;
  kaki.forEach((k) => { k.rotation.x = jl * Math.sin(t * 9) * .6 * k.userData.q; }); const hm = ease((t - 3.6) / .5) * (1 - ease((t - 4.4) / .4)), mg = t > 5 ? Math.sin(Math.min(1, (t - 5) / .3) * Math.PI / 2) : 0; tgn.forEach((k) => { k.rotation.x = -jl * Math.sin(t * 9) * .5 * k.userData.q - hm * 1.2; k.rotation.z = k.userData.q * (.15 + (k.userData.q > 0 ? mg * (2.5 + Math.sin(u * 8) * .25) : 0)); });
  /* bintang: alas -> naik berpusing -> dada */
  const naik = ease((t - JALAN) / .7), ke = ease((t - 3.75) / .55), dada = A.set(.2, 1.25, .42).applyAxisAngle(V.set(0, 1, 0), pemain.rotation.y).add(pemain.position); bint.position.set(0, 2.2 + naik * 1.35, -8.2).lerp(dada, ke); const sk = (.42 + naik * .5) * (1 - ke) + .24 * ke; bint.scale.setScalar(sk); bint.rotation.set((1 - naik) * -1.2, naik * (1 - ke) * (u * 3.4) + ke * pemain.rotation.y, 0);
  kilau.visible = t > JALAN + .2 && t < 4.1; kilau.position.copy(bint.position).z -= .3; kilau.rotation.z = u * .5; kilau.scale.setScalar(ease((t - JALAN - .2) / .5) * (1 - ease((t - 3.7) / .4))); pemain.userData.sel.visible = t > 4.15; pemain.userData.sel.scale.setScalar(Math.max(.01, lan((t - 4.15) / .4)));
  const tp = t > 4.6 ? 1 : 0; tepuk.forEach((g) => { g.rotation.y = -g.userData.q * (tp ? .32 + .3 * Math.abs(Math.sin(u * 11 + g.userData.f)) : .1); });
  konf.visible = t > 4.9; if (konf.visible) { konf.userData.d.forEach((d, i) => { const yy = ((d[1] - (t - KAD) * d[4] * 1.4) % 9 + 9) % 9; M.compose(V.set(d[0] + Math.sin(u * 1.5 + d[3]) * .3, yy, d[2]), Q.setFromEuler(EU.set(u * 2 + d[3], u * 1.4 + d[3], 0)), S1); konf.setMatrixAt(i, M); }); konf.instanceMatrix.needsUpdate = true; }
  /* kamera */
  const kf = tegak ? 1.25 : 1; if (t < JALAN) { const k = ease(t / JALAN); kam(A.set(2.4 - k * 1.2, 3.1 + k * .5, z + 6.2 * kf), Bv.set(0, 1.7 + k * .7, z - 5), 44); } else if (t < 4.05) { const k = ease((t - JALAN) / 1.4); kam(A.set(-1.6 + k * .9, 3.4, -8.2 + (4.4 - k * .9) * kf), Bv.set(0, 3.2, -8.2), 40); } else if (t < 4.95) { const k = ease((t - 4.05) / .9); kam(A.set((1 - k) * 1.7, 2.75, -6.4 + 4.6 * kf), Bv.set(0, 2, -6.4), 38); } else if (t < KAD) { const k = ease((t - 4.95) / 1.2); kam(A.set(-2.3 + k * .5, 3.7, -9.7), Bv.set(.5, 1.3, -1.5), tegak ? 58 : 46); } else { const k = ease((t - KAD) / 1.4); kam(A.set((1 - k) * -.9, 2.5, -6.4 + (5.6 + k * .5) * kf), Bv.set(0, tegak ? 1.45 : 1.35, -6.4), 38); }
}
/* ---- lukis ---- */
let perlu = false, lalu = 0, sel = [], ada = false, tp = false; const api = { fps: 0 };
function minta() { if (!perlu && !mati && ada) { perlu = true; requestAnimationFrame(bingkai); } }
function bingkai(n) { perlu = false; if (mati) return; const j = n - lalu; lalu = n; if (j > 0 && j < 400) { sel.push(j); if (sel.length >= 24) { const f = 1000 * sel.length / sel.reduce((a, b) => a + b, 0); sel = []; api.fps = Math.round(f); if (f < 45 && nisbah > 1) { nisbah = Math.max(1, nisbah - .25); renderer.setPixelRatio(nisbah); } else if (f < 12 && nisbah <= 1) { if (++perlahan === 2 && o.perlahan) { o.perlahan(api.fps); if (mati) return; } } else perlahan = 0; } } else sel = [];
  mt += Math.min(.05, Math.max(0, j / 1000)); lukis(); if (!mati && !document.hidden && !(lembut && sudah)) minta(); }
function lukis() { babak(mt, mt); renderer.render(scene, cam); if (mt > 4.6 && !tp) { tp = true; if (o.tepuk) o.tepuk(); } if (mt >= KAD && !sudah) { sudah = true; o.kad(); } }
function saiz() { const r = bekas.getBoundingClientRect(); if (mati || !r.width || !r.height) return; renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); if (ada) { babak(mt, mt); renderer.render(scene, cam); } }
const ro = new ResizeObserver(saiz); ro.observe(bekas); saiz(); document.addEventListener('visibilitychange', minta);
kanvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!mati && o.hilang) o.hilang(); });
return Object.assign(api, { pasang: (m) => { bina(m.tahap, Object.assign({}, m.saya, { graduan: !!m.graduan })); mt = lembut ? KAD : 0; sudah = tp = false; ada = true; lalu = 0; minta(); }, langkau: () => { if (mt < KAD) { mt = KAD; minta(); } }, ke: (t) => { mt = t; minta(); }, masa: () => mt,
  mati: () => { mati = true; ro.disconnect(); document.removeEventListener('visibilitychange', minta); if (dunia) dunia.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material) x.material.dispose(); if (x.isInstancedMesh) x.dispose(); }); [mW, mH, mN, mH2, grad].forEach((x) => x.dispose()); renderer.dispose(); } });
}
