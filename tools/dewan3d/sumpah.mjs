/* ==========================================================================
   Nusa Politik — tools/dewan3d/sumpah.mjs   (v16.27)
   Enjin istiadat angkat sumpah 3D (PM / Menteri Besar / Ketua Menteri / Premier; EXCO dan Menteri beramai-ramai; pemain menyaksikan).
   Dibina bersama enjin.mjs ke js/dewan-3d-enjin.js. Singgahsana kosong: tiada watak Agong, Sultan atau Yang di-Pertua Negeri. Garis masa ~10.6 saat; tiada teks.
   m = { cara:'ketua'|'ramai'|'saksi', w1, w2 (warna langsir, permaidani), panji:[[a,b,c]...], takhta (bool), rakan:[warna], saya:{jan,tudung,songkok,rambut,panjang,kulit}, ketua:{...} }
   o = { kanvas, bekas, babak(n), tepuk(), kad(), perlahan(fps), hilang() }
   ========================================================================== */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const INK = '#111111';

export function buatSumpah(o) {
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

let tokoh = [], saya, tepuk = [], konf = null, cara = 'ketua', bk = -1;
function watak(me, bj) { const G = new T.Group(); dunia.add(G); const w = me.jan, k = KULIT[me.kulit || 0]; kump(() => { C(.3, .36, .75, bj, 0, .85, 0); if (w) C(.36, .46, .85, bj, 0, .06, 0); else { C(.375, .4, .34, '#F2C230', 0, .72, 0); [0, 1, 2].forEach((i) => S(.035, '#F2C230', 0, 1.2 + i * .15, .34)); } if (me.tudung) { S(.33, me.tudung === true ? '#F2C230' : me.tudung, 0, 1.85, -.03, 1.15); S(.24, k, 0, 1.87, .13); } else { S(.27, k, 0, 1.85, 0, 1.1); S(.275, me.rambut || '#1b1713', 0, 1.97, -.06, .8); if (me.panjang) S(.29, me.rambut || '#1b1713', 0, 1.77, -.12, 1.2); if (me.songkok) C(.26, .28, .24, '#15151b', 0, 2, 0); } const z = me.tudung ? .36 : .27; F(.05, .06, .03, '#111', -.09, 1.85, z); F(.05, .06, .03, '#111', .09, 1.85, z); { const g = new T.TorusGeometry(.06, .015, 6, 10, Math.PI); g.rotateZ(Math.PI); tambah(g, null, '#7a2a20', 0, 1.75, z - .005); } }, 0, 0, 0, 0, G);
  const kaki = w ? [] : [-1, 1].map((q) => { const x = kump(() => C(.13, .13, .8, '#22252e', 0, -.8, 0), .15 * q, .82, 0, 0, G); x.userData.q = q; return x; }), tgn = [-1, 1].map((q) => { const x = kump(() => { C(.09, .1, .55, bj, 0, -.55, 0); S(.1, k, 0, -.6, 0); }, .37 * q, 1.5, 0, 0, G); x.userData.q = q; return x; }); return { G, kaki, tgn }; }
function duduk(me, bj, x, z, ry) { const g = kump(() => { B(.75, .12, .7, '#8f1d2c', 0, .3, 0); B(.75, .85, .12, '#8f1d2c', 0, .42, -.36); orangBesar(bj, me.kulit || 0, { duduk: 1, tanpaLengan: 1, td: me.tudung ? (me.tudung === true ? '#F2C230' : me.tudung) : null, songkok: me.songkok }); }, x, 0, z, ry); [-1, 1].forEach((q) => { const a = kump(() => { C(.08, .08, .5, bj, 0, -.25, .22, -1.1); S(.1, KULIT[me.kulit || 0], 0, .12, .5); }, .28 * q, 1.05, .12, 0, g); a.userData.q = q; a.userData.f = rnd() * 6; tepuk.push(a); }); return g; }
function bina(m) {
  cara = m.cara; if (dunia) { scene.remove(dunia); dunia.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material && ![mW, mH, mN].includes(x.material)) x.material.dispose(); if (x.isInstancedMesh) x.dispose(); }); } dunia = new T.Group(); scene.add(dunia); tepuk = []; tokoh = []; saya = null; scene.background = new T.Color(m.w2).multiplyScalar(.55); bibit = 11;
  const e1 = m.w1, e2 = m.w2;
  kump(() => { F(24, .3, 30, '#e9dcc0', 0, -.3, 0); for (let i = 0; i < 12; i++) for (let j = 0; j < 15; j++) if ((i + j) % 2) F(2, .01, 2, '#dccba6', -11 + i * 2, 0, -14 + j * 2); B(3, .04, 20, '#F2B705', 0, 0, 5); F(2.4, .05, 20, e2, 0, .001, 5);
    B(12, .35, 5, e2, 0, 0, -8.6); B(9.6, .35, 4.2, e2, 0, .35, -9); F(9.4, .04, .1, '#F2C230', 0, .62, -6.88); F(11.8, .04, .1, '#F2C230', 0, .27, -6.08);
    B(24, 9, .4, '#f4ecda', 0, 0, -11.6); for (let i = 0; i < 15; i++) C(.42, .42, 7.2, e1, -5.6 + i * .8, .7, -11.2); for (let i = 0; i < 9; i++) S(.85, '#E0A90E', -5.6 + i * 1.4, 7.9, -11, .55); B(12.4, .5, .9, e2, 0, 8, -11); F(12.4, .12, .95, '#F2C230', 0, 8.02, -11);
    [-7.6, 7.6].forEach((x) => [-9, -3.5, 2, 7.5].forEach((z) => { C(.42, .5, 8.4, '#fffaf0', x, 0, z); B(1.3, .4, 1.3, '#F2C230', x, 0, z); B(1.3, .35, 1.3, '#F2C230', x, 8.2, z); }));
    /* singgahsana (atau kerusi rasmi) kosong */
    [m.takhta ? [-1.05, 1.05] : [0]].flat().forEach((x) => { B(1.3, .3, 1.1, '#F2C230', x, .7, -9.4); B(1.1, .25, .95, e2, x, 1, -9.35); B(1.2, m.takhta ? 2.3 : 1.7, .2, '#F2C230', x, 1, -9.9); B(.9, m.takhta ? 1.7 : 1.2, .1, e2, x, 1.35, -9.78); [-1, 1].forEach((q) => B(.14, .55, .9, '#F2C230', x + q * .58, 1.2, -9.4)); if (m.takhta) { S(.2, '#F2C230', x, 3.5, -9.9); [-1, 1].forEach((q) => S(.13, '#F2C230', x + q * .5, 3.4, -9.9)); } });
    /* meja watikah */
    B(1.9, .75, .9, '#7a4524', -2.3, 0, -4.7); B(2, .08, 1, e2, -2.3, .75, -4.7); F(.62, .03, .45, '#ffffff', -2.3, .84, -4.6); F(.5, .012, .04, '#777', -2.3, .87, -4.68); F(.5, .012, .04, '#777', -2.3, .87, -4.6); C(.05, .07, .16, '#F2C230', -1.75, .83, -4.75);
    /* mikrofon */
    C(.2, .24, .06, '#333', .5, 0, -4); C(.025, .025, 1.2, '#555', .5, .05, -4); S(.065, '#222', .46, 1.3, -3.96);
    [-1, 1].forEach((s) => { C(.32, .22, .6, '#c8573a', s * 5, .35, -7); [[0, 1.45, .5], [-.3, 1.2, .38], [.3, 1.2, .38]].forEach(([a, y, r]) => S(r, a ? '#ff9ab0' : '#fff', s * 5 + a, y, -7)); }); });
  /* panji: jalur warna sahaja (tiada jata) */
  m.panji.forEach((c, i) => { const s = i % 2 ? 1 : -1, x = s * (3.3 + Math.floor(i / 2) * .95); kump(() => { C(.05, .05, 4, '#d9b13b', 0, 0, 0); S(.11, '#F2C230', 0, 4.1, 0); c.forEach((q, j) => { const h = 1.9 / c.length; B(.62, h, .1, q, .1 * s, 1.75 + (c.length - 1 - j) * h, .06); }); }, x, .7, -8.2); });
  [2.5, -4].forEach((z) => kump(() => { C(.04, .04, 1.4, '#d9b13b', 0, .3, 0); C(1.3, 1, .16, '#d9b13b', 0, .2, 0, 0, 0, 20); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; NS(.16, '#fff6c9', Math.cos(a) * 1.2, .5, Math.sin(a) * 1.2); } }, 0, 7, z));
  const W = ['#22252e', '#1f3a93', '#137a55', '#6B3FA0', '#8f1d2c', '#e9e3cd'], TD = ['#F2C230', '#f8fafc', '#e8a0b4', '#7fc6b0'], R = m.rakan.length ? m.rakan : W;
  [-1, 1].forEach((s) => { for (let r = 0; r < 5; r++) for (let k = 0; k < 2; k++) { const x = s * (3.1 + k * 1.5), z = -1.6 + r * 1.9, j = Math.floor(rnd() * 9), ry = s * .75 + Math.PI; if (cara === 'saksi' && s === 1 && r === 0 && k === 0) { saya = duduk(m.saya, m.saya.jan ? '#1f3a93' : '#22252e', x, z, ry); continue; } duduk({ kulit: j % 4, tudung: (j + k) % 2 ? TD[j % 4] : null, songkok: !((j + k) % 2) && j % 3 < 2 }, r < 2 ? R[(r * 2 + k + (s > 0 ? 1 : 0)) % R.length] : W[(j + r) % 6], x, z, ry); } });
  /* pegawai istiadat */
  const pg = watak({ songkok: true, kulit: 1 }, '#f7f2e2'); pg.G.position.set(2.2, 0, -4.6); pg.G.rotation.y = -1.15; pg.tgn.forEach((t) => { t.rotation.x = -.9; }); kump(() => { B(.5, .05, .36, e2, 0, 1.12, .62); F(.44, .02, .3, '#fff', 0, 1.17, .62); }, 0, 0, 0, 0, pg.G);
  if (cara === 'ramai') { [-2.6, -1.3, 0, 1.3, 2.6].forEach((x, i) => { const me = i === 2 ? m.saya : { jan: i % 2 === 0, tudung: i === 0 ? '#e8a0b4' : null, panjang: i === 4, songkok: i === 1, kulit: (i * 3) % 4 }; const t = watak(me, me.jan ? ['#6B3FA0', 0, '#1f3a93', 0, '#137a55'][i] : '#22252e'); t.x = x; tokoh.push(t); }); const kt = watak(m.ketua, '#22252e'); kt.G.position.set(-4.4, 0, -5.2); kt.G.rotation.y = 1.0; saya = tokoh[2].G; }
  else { const t = watak(cara === 'ketua' ? m.saya : m.ketua, (cara === 'ketua' ? m.saya : m.ketua).jan ? '#1f3a93' : '#22252e'); t.x = 0; tokoh.push(t); if (cara === 'ketua') saya = t.G; }
  const n = cara === 'ketua' ? 300 : 200; konf = new T.InstancedMesh(new T.PlaneGeometry(.2, .13), new T.MeshBasicMaterial({ side: T.DoubleSide }), n); konf.userData.d = [...Array(n)].map(() => [(rnd() - .5) * 13, rnd() * 9, -9 + rnd() * 12, rnd() * 6.28, .8 + rnd()]); const c = new T.Color(), KW = ['#FFE45C', '#ffffff', e1, e2]; for (let i = 0; i < n; i++) konf.setColorAt(i, c.set(KW[i % 4])); konf.visible = false; konf.frustumCulled = false; dunia.add(konf);
}
/* ---- garis masa (saat) ---- */
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const JALAN = 2.4, TANDA = 6, PUSING = 8.4, KAD = 10.2; let mt = 0, sudah = false; const A = new T.Vector3(), Bv = new T.Vector3();
function kam(x, y, z, a, b, c, f) { cam.position.set(x, y, z); cam.fov = f; cam.updateProjectionMatrix(); cam.lookAt(a, b, c); }
function babak(t, u) {
  const tg = cam.aspect < 1, kf = tg ? 1.25 : 1, ramai = cara === 'ramai', saksi = cara === 'saksi', jl = t < JALAN && !ramai ? 1 : 0, j = ease(t / JALAN);
  const nb = t < JALAN ? 0 : t < TANDA ? 1 : t < PUSING && !ramai ? 2 : 3; if (nb !== bk) { bk = nb; if (o.babak) o.babak(nb); }
  tokoh.forEach((w, i) => { const ps = ease((t - PUSING + .4) / .6), km = ramai ? 0 : ease((t - TANDA) / .7) * (1 - ease((t - PUSING + .4) / .6)); w.G.position.set(w.x - 2.3 * km, jl * Math.abs(Math.sin(t * 9)) * .05, ramai ? -3.2 : (9 - j * 12.3)); w.G.rotation.y = Math.PI * (1 - ps) + (ps ? 0 : 0);
    w.kaki.forEach((k) => { k.rotation.x = jl * Math.sin(t * 9) * .6 * k.userData.q; }); const ak = ease((t - JALAN - .4 - i * .06) / .5) * (1 - ease((t - TANDA + .4) / .4)), tl = !ramai && t > TANDA + .7 && t < PUSING - .4 ? 1 : 0, lam = t > PUSING + .3 ? Math.sin(Math.min(1, (t - PUSING - .3) / .3) * Math.PI / 2) : 0;
    w.tgn.forEach((k) => { const kn = k.userData.q < 0; /* tangan kanan watak (x negatif apabila menghadap +z) */ k.rotation.x = -jl * Math.sin(t * 9) * .5 * k.userData.q - (kn ? ak * 2.55 + tl * (1.15 + Math.sin(u * 14) * .06) : 0) - (ramai && t > PUSING ? 1.1 : 0); k.rotation.z = k.userData.q * (.15 + (kn && !ramai ? lam * (2.4 + Math.sin(u * 8) * .25) : 0)) + (kn ? tl * Math.sin(u * 14) * .08 : 0) + (ramai && t > PUSING ? -k.userData.q * (.3 + .25 * Math.abs(Math.sin(u * 11))) : 0); }); });
  const tp = t > PUSING ? 1 : 0; tepuk.forEach((g) => { g.rotation.y = -g.userData.q * (tp ? .32 + .3 * Math.abs(Math.sin(u * 11 + g.userData.f)) : .1); });
  konf.visible = t > PUSING + .3; if (konf.visible) { konf.userData.d.forEach((d, i) => { const yy = ((d[1] - (t - KAD) * d[4] * 1.4) % 9 + 9) % 9; M.compose(V.set(d[0] + Math.sin(u * 1.5 + d[3]) * .3, yy, d[2]), Q.setFromEuler(EU.set(u * 2 + d[3], u * 1.4 + d[3], 0)), S1); konf.setMatrixAt(i, M); }); konf.instanceMatrix.needsUpdate = true; }
  /* kamera */
  const zk = 9 - j * 12.3;
  if (t < JALAN) { if (saksi) kam(4.6, 2.3, .6 + 1.2 * kf, 0 - j * .3, 1.5, zk - 1, tg ? 66 : 50); else if (ramai) { const k = ease(t / JALAN); kam(4.5 - k * 4, 3.2, 3.5 - k * .5 + (kf - 1) * 8, 0, 1.5, -5, tg ? 58 : 44); } else kam(2.4 - j * 1.2, 3.1, zk + 6.2 * kf, 0, 1.9, zk - 5, 44); }
  else if (t < TANDA) { const k = ease((t - JALAN) / 3.4); if (saksi && t > JALAN + 1.7) kam(5.1, 2.15, .9 + .6 * kf, .2, 1.55, -4.4, tg ? 58 : 46); else kam((ramai ? 1.6 : 1.1) - k * .7, 2.15, (ramai ? -8 - (kf - 1) * 7 : -6.6 - (kf - 1) * 3) + k * .3, 0, 1.5, -3.2, ramai ? (tg ? 62 : 46) : tg ? 54 : 38); }
  else if (t < PUSING && !ramai) { const k = ease((t - TANDA) / 2.2); kam(-.3 - k * .5, 2.7, -6.7 - (kf - 1) * 2, -2.3, 1.1, -4.1, tg ? 60 : 44); }
  else if (saksi) { const k = ease((t - PUSING) / 1.2); kam(1.35 - k * .2, 1.75, -3.6 - .5 * kf, 3.1, 1.1, -1.6, tg ? 52 : 44); }
  else { const k = ease((t - PUSING) / 1.6); kam((1 - k) * -1.6, 2.3 + k * .2, -3.2 + ((ramai ? 6.6 : 5.4) + k * .4) * kf, 0, tg ? 1.35 : 1.5, -3.2, ramai && tg ? 52 : 38); }
}
/* ---- lukis ---- */
let perlu = false, lalu = 0, sel = [], ada = false, tp = false; const api = { fps: 0 };
function minta() { if (!perlu && !mati && ada) { perlu = true; requestAnimationFrame(bingkai); } }
function bingkai(n) { perlu = false; if (mati) return; const j = n - lalu; lalu = n; if (j > 0 && j < 400) { sel.push(j); if (sel.length >= 24) { const f = 1000 * sel.length / sel.reduce((a, b) => a + b, 0); sel = []; api.fps = Math.round(f); if (f < 45 && nisbah > 1) { nisbah = Math.max(1, nisbah - .25); renderer.setPixelRatio(nisbah); } else if (f < 12 && nisbah <= 1) { if (++perlahan === 2 && o.perlahan) { o.perlahan(api.fps); if (mati) return; } } else perlahan = 0; } } else sel = [];
  mt += Math.min(.05, Math.max(0, j / 1000)); lukis(); if (!mati && !document.hidden && !(lembut && sudah)) minta(); }
function lukis() { babak(mt, mt); renderer.render(scene, cam); if (mt > PUSING + .2 && !tp) { tp = true; if (o.tepuk) o.tepuk(); } if (mt >= KAD && !sudah) { sudah = true; o.kad(); } }
function saiz() { const r = bekas.getBoundingClientRect(); if (mati || !r.width || !r.height) return; renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); if (ada) { babak(mt, mt); renderer.render(scene, cam); } }
const ro = new ResizeObserver(saiz); ro.observe(bekas); saiz(); document.addEventListener('visibilitychange', minta);
kanvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!mati && o.hilang) o.hilang(); });
return Object.assign(api, { pasang: (m) => { bk = -1; bina(m); mt = lembut ? KAD : 0; sudah = tp = false; ada = true; lalu = 0; minta(); }, langkau: () => { if (mt < KAD) { mt = KAD; minta(); } }, ke: (t) => { mt = t; minta(); }, masa: () => mt,
  mati: () => { mati = true; ro.disconnect(); document.removeEventListener('visibilitychange', minta); if (dunia) dunia.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material) x.material.dispose(); if (x.isInstancedMesh) x.dispose(); }); [mW, mH, mN, grad].forEach((x) => x.dispose()); renderer.dispose(); } });
}
