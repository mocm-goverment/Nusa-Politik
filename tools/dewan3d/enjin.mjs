/* ==========================================================================
   Nusa Politik — tools/dewan3d/enjin.mjs   (v16.00; v16.02: + undi.mjs; v16.03: + pejabat.mjs; v16.04: + ceramah.mjs; v16.06: + gelaran.mjs; v16.27: + sumpah.mjs; v16.31: + mini.mjs; v16.48: + pentas.mjs; v16.58: + kahwin.mjs)
   SUMBER enjin 3D dewan. Fail yang dimuat permainan ialah js/dewan-3d-enjin.js (dibina daripada fail ini):
     cd tools/dewan3d && npm i --no-save three@0.188.0 esbuild
     npx esbuild enjin.mjs --bundle --minify --format=iife --legal-comments=inline --outfile=../../js/dewan-3d-enjin.js
   Selepas dibina semula: naikkan ?v= dalam js/dewan-3d.js DAN KEKAL dalam sw.js.
   Paparan hanya dilukis apabila perlu; nisbah piksel diturunkan sendiri jika perlahan dan dipulihkan apabila berhenti.
   ========================================================================== */
import * as T from 'three';
import { buatUndi } from './undi.mjs';
import { buatPejabat } from './pejabat.mjs';
import { buatCeramah } from './ceramah.mjs';
import { buatGelaran } from './gelaran.mjs';
import { buatKahwin } from './kahwin.mjs';
import { buatDunia } from './dunia.mjs';
import { buatSumpah } from './sumpah.mjs';
import { buatMini } from './mini.mjs';
import { buatPentas } from './pentas.mjs';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const TG = .42, R0 = 6.6, DR = 1.35, LORONG = 1.05, BLOK = 6, INK = 0x111111;
const KULIT = ['#e0ac7e', '#c98f62', '#a86f45', '#f0c9a0', '#8a5636'];

/** Kedudukan n kerusi (disusun ikut sudut: kiri = pihak kerajaan, sama turutan dengan carta 2D). */
export function susun(n) {
  const W = Math.PI / BLOK, cap = (i) => Math.max(1, Math.round(((R0 + i * DR) * W - LORONG) / .82)) * BLOK;
  let baris = 1, jum = cap(0); while (jum < n && baris < 12) { jum += cap(baris); baris++; }
  const bil = []; let baki = n; for (let i = 0; i < baris; i++) { const m = i === baris - 1 ? baki : Math.min(baki, Math.round(n * cap(i) / jum)); bil.push(m); baki -= m; }
  const pos = [], tengah = [2, 3, 1, 4, 0, 5];
  bil.forEach((m, i) => {
    const r = R0 + i * DR, g = LORONG / r, per = Array(BLOK).fill(Math.floor(m / BLOK)); for (let k = 0; k < m % BLOK; k++) per[tengah[k]]++;
    per.forEach((q, w) => { for (let k = 0; k < q; k++) { const t = w * W + g / 2 + (W - g) * (k + .5) / q; pos.push({ t, r, x: -r * Math.cos(t), z: r * Math.sin(t), y: i * TG }); } });
  });
  pos.sort((a, b) => a.t - b.t || b.r - a.r);
  return { pos, baris, luar: R0 + (baris - 1) * DR + .9 };
}
const cincang = (i) => ((i * 2654435761) >>> 0) / 4294967296;

export function buat(o) {
  const kanvas = o.kanvas, bekas = o.bekas, lbl = o.label;
  const renderer = new T.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'low-power' });
  const penuh = Math.min(window.devicePixelRatio || 1, 2); let nisbah = penuh, kini = penuh;
  renderer.setPixelRatio(kini);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, .1, 250), ctl = new OrbitControls(cam, kanvas);
  ctl.enablePan = false; ctl.maxPolarAngle = 1.45; ctl.minDistance = .3; ctl.maxDistance = 110;
  kanvas.style.touchAction = 'pan-y';                                   // leret menegak tetap menatal halaman
  scene.add(new T.HemisphereLight(0xffffff, 0xd9c78a, 2.1)); const sun = new T.DirectionalLight(0xffffff, 1.7); sun.position.set(-8, 20, 12); scene.add(sun);
  const grad = new T.DataTexture(new Uint8Array([150, 215, 255]), 3, 1, T.RedFormat); grad.needsUpdate = true;
  const toon = (c) => new T.MeshToonMaterial({ color: c, gradientMap: grad }), hull = new T.MeshBasicMaterial({ color: INK, side: T.BackSide }), garis = new T.LineBasicMaterial({ color: INK });
  let akar = null, inst = null, ahli = [], anda = null, luar = 15.6, sorok = false, pandang = 'dewan', anim = [], perlu = false, lalu = 0, sel = [], lambat = 0, perlahan = 0, tamatUndi = null, nUndi = 0, nKam = 0, jamTajam = 0, mati = false;
  const lembut = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const M = new T.Matrix4(), V = new T.Vector3(), S1 = new T.Vector3(1, 1, 1), S0 = new T.Vector3(1e-4, 1e-4, 1e-4), Y = new T.Vector3(0, 1, 0), C = new T.Color(), PUDAR = new T.Color('#fffdf0');

  function buang(g) { g.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material && x.material !== hull && x.material !== garis) x.material.dispose(); if (x.isInstancedMesh) x.dispose(); }); scene.remove(g); }
  function kotak(w, h, d, c, x, y, z) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), toon(c)), l = new T.Mesh(new T.BoxGeometry(w + .1, h + .1, d + .1), hull); m.position.set(x, y, z); l.position.copy(m.position); akar.add(m, l); }
  function bilik(baris) {
    const RL = luar + 4.4;
    let m = new T.Mesh(new T.CylinderGeometry(RL, RL, .3, 64), toon('#fffdf0')); m.position.y = -.2; akar.add(m);
    m = new T.Mesh(new T.CylinderGeometry(RL + .25, RL + .25, .3, 64), new T.MeshBasicMaterial({ color: INK })); m.position.y = -.32; akar.add(m);
    for (let i = 1; i < baris; i++) {
      const s = new T.Shape(), e = .06; s.absarc(0, 0, luar, -e, Math.PI + e, false); s.absarc(0, 0, R0 + i * DR - .72, Math.PI + e, -e, true);
      const g = new T.ExtrudeGeometry(s, { depth: TG, bevelEnabled: false, curveSegments: 36 }); g.rotateX(Math.PI / 2);
      m = new T.Mesh(g, toon(i % 2 ? '#fff2a8' : '#fffdf0')); m.position.y = i * TG; const l = new T.LineSegments(new T.EdgesGeometry(g, 40), garis); l.position.y = i * TG; akar.add(m, l);
    }
    kotak(9, .5, 4, '#fff2a8', 0, .2, -5.2); kotak(5.4, .5, 2.8, '#fffdf0', 0, .7, -5.6); kotak(3.2, 1.3, .7, '#9b5a2c', 0, 1.6, -4.9); kotak(1.5, 3, .35, '#C8102E', 0, 2.4, -6.7);
    kotak(3.4, .8, 1.6, '#9b5a2c', 0, .45, .4); kotak(2.4, .16, .16, '#F2B705', 0, 1, .4); kotak(13, 5.4, .3, '#fffdf0', 0, 2.5, -8.2);
    const b = new T.Mesh(new T.CapsuleGeometry(.36, .7, 3, 10), toon('#222')), h = new T.Mesh(new T.SphereGeometry(.3, 14, 10), toon('#c98f62')); b.position.set(0, 1.7, -5.9); h.position.set(0, 2.6, -5.9); akar.add(b, h);
  }
  function mesh(g, m, n) { const x = new T.InstancedMesh(g, m, n); x.frustumCulled = false; akar.add(x); return x; }
  function letak(m, i, a, y, dz, s) { V.set(a.x + Math.sin(a.ry) * dz, a.y + y, a.z + Math.cos(a.ry) * dz); M.compose(V, a.q, s); m.setMatrixAt(i, M); }
  function lukis(i, statik) {
    const a = ahli[i], up = a.naik * .55, s = sorok && a === anda ? S0 : S1, k = inst;
    letak(k.badan, i, a, .62 + up, 0, s); letak(k.badanO, i, a, .62 + up, 0, s); letak(k.kep, i, a, 1.28 + up, 0, s); letak(k.kepO, i, a, 1.28 + up, 0, s);
    if (statik) { letak(k.ker, i, a, .55, -.34, s); letak(k.meja, i, a, .28, .5, s); letak(k.perabot, i, a, 0, 0, s); }
    C.set(a.warna); if (a.padam) C.lerp(PUDAR, .72); k.badan.setColorAt(i, C); k.ker.setColorAt(i, C);
    C.set(a.kulit); if (a.padam) C.lerp(PUDAR, .6); k.kep.setColorAt(i, C);
  }
  function siap(statik) { Object.keys(inst).forEach((n) => { const m = inst[n]; if (statik || !/^(ker|meja|perabot)$/.test(n)) { m.instanceMatrix.needsUpdate = true; m.boundingSphere = null; } if (m.instanceColor) m.instanceColor.needsUpdate = true; }); minta(); }

  /** d = { jumlah, blok:[{nama,warna,n}], kj (bil. kerusi kerajaan di kiri), anda:{i,nama,kj}|null } */
  let tanda = '';
  function data(d) {
    const t = JSON.stringify(d); if (t === tanda) { minta(); return; } tanda = t;
    batalUndi(); if (akar) buang(akar); akar = new T.Group(); scene.add(akar); sorok = false;
    const n = d.jumlah, L = susun(n); luar = L.luar; bilik(L.baris); ahli = []; anda = null;
    let i = 0; d.blok.forEach((b) => { for (let k = 0; k < b.n && i < n; k++, i++) { const q = L.pos[i], ry = Math.atan2(-q.x, -q.z), me = !!d.anda && d.anda.i === i, a = { ...q, i, ry, q: new T.Quaternion().setFromAxisAngle(Y, ry), blok: b.nama, warna: me ? '#FFC107' : b.warna, warnaB: b.warna, kj: me ? !!d.anda.kj : i < d.kj, me, nama: me ? d.anda.nama : '', kulit: KULIT[Math.floor(cincang(i + 1) * 5)], naik: 0, padam: false }; if (me) anda = a; ahli.push(a); } });
    const N = ahli.length;
    inst = { badan: mesh(new T.CapsuleGeometry(.25, .42, 2, 8), toon('#fff'), N), badanO: mesh(new T.CapsuleGeometry(.3, .42, 2, 8), hull, N), kep: mesh(new T.SphereGeometry(.21, 10, 7), toon('#fff'), N), kepO: mesh(new T.SphereGeometry(.255, 10, 7), hull, N),
      ker: mesh(new T.BoxGeometry(.66, .85, .12), toon('#fff'), N), meja: mesh(new T.BoxGeometry(.78, .5, .3), toon('#c98a4b'), N),
      perabot: mesh(mergeGeometries([new T.BoxGeometry(.75, .94, .21).translate(0, .55, -.34), new T.BoxGeometry(.86, .58, .38).translate(0, .28, .5)]), hull, N) };
    ahli.forEach((_, j) => lukis(j, true));
    if (anda) { const h = new T.MeshBasicMaterial({ color: INK }), c = new T.Mesh(new T.TorusGeometry(.62, .1, 8, 28), h), p = new T.Mesh(new T.ConeGeometry(.3, .6, 4), h); c.rotation.x = Math.PI / 2; p.rotation.x = Math.PI; c.position.set(anda.x, anda.y + .06, anda.z); p.position.set(anda.x, anda.y + 2.5, anda.z); anda.tanda = [c, p]; akar.add(c, p); }
    siap(true); ke(pandang === 'anda' && !anda ? 'dewan' : pandang, true);
  }

  /* ---- gelung lukis ---- */
  function nis(x) { if (x === kini) return; kini = x; renderer.setPixelRatio(x); }
  function minta() { if (!perlu && !mati) { perlu = true; requestAnimationFrame(bingkai); } }
  function bingkai(t) {
    perlu = false; if (mati || !kanvas.isConnected || !bekas.clientWidth) return;
    anim = anim.filter((f) => f(t) !== true); nis(nisbah); renderer.render(scene, cam); label(); ukur(t);
    clearTimeout(jamTajam); if (nisbah < penuh && !anim.length) jamTajam = setTimeout(() => { if (!mati && !perlu && bekas.clientWidth) { nis(penuh); renderer.render(scene, cam); } }, 300);
    if (anim.length) minta();
  }
  function ukur(t) {
    const d = t - lalu; lalu = t; if (d > 250 || d <= 0) { sel = []; return; }
    sel.push(d); if (sel.length < 24) return; const f = 1000 * sel.length / sel.reduce((a, b) => a + b, 0); sel = [];
    if (f < 45 && nisbah > 1) { nisbah = Math.max(1, nisbah - .25); }
    else if (f < 15 && nisbah <= 1) { if (++perlahan === 2 && o.perlahan) o.perlahan(Math.round(f)); } else perlahan = 0;
    api.fps = Math.round(f);
  }
  function label() {
    if (!lbl) return; if (!anda || sorok) { lbl.hidden = true; return; }
    V.set(anda.x, anda.y + 3, anda.z).project(cam); lbl.hidden = V.z > 1 || Math.abs(V.x) > 1 || Math.abs(V.y) > 1;
    lbl.style.transform = `translate(${(V.x + 1) / 2 * bekas.clientWidth}px,${(1 - V.y) / 2 * bekas.clientHeight}px) translate(-50%,-100%)`;
  }
  ctl.addEventListener('change', minta);

  /* ---- kamera ---- */
  function sasaran(v) {
    if (v === 'anda' && anda) { const h = new T.Vector3(-anda.x, 0, -anda.z).normalize(); return [new T.Vector3(anda.x, anda.y + 2.45, anda.z), new T.Vector3(anda.x, anda.y + 2.29, anda.z).addScaledVector(h, .5), 62]; }
    if (v === 'speaker') return [new T.Vector3(0, 6.2, -7.4), new T.Vector3(0, 1.6, 6), 68];
    const h = Math.atan(Math.tan(21 * Math.PI / 180) * cam.aspect), k = Math.max(.75, luar / 15.6), d = Math.max((luar + 1) / Math.tan(h), 36 * k);
    return [new T.Vector3(0, d * .74, 3 * k + d * .67), new T.Vector3(0, .5, 3.4 * k), 42];
  }
  function sorokkan(x) { if (!anda || sorok === x) return; sorok = x; anda.tanda.forEach((m) => { m.visible = !x; }); lukis(anda.i, true); siap(true); }
  function ke(v, terus) {
    pandang = v; const id = ++nKam, [p, q, f] = sasaran(v), p0 = cam.position.clone(), q0 = ctl.target.clone(), f0 = cam.fov; let t0 = 0; ctl.enabled = false; sorokkan(false);
    const set = (k) => { cam.position.lerpVectors(p0, p, k); ctl.target.lerpVectors(q0, q, k); cam.fov = f0 + (f - f0) * k; cam.updateProjectionMatrix(); cam.lookAt(ctl.target); };
    const tamat = () => { ctl.enabled = true; ctl.update(); if (v === 'anda') sorokkan(true); minta(); };
    if (terus || lembut) { set(1); tamat(); return; }
    anim.push((t) => { if (id !== nKam) return true; t0 = t0 || t; const x = Math.min(1, (t - t0) / 1000); set(x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); if (x >= 1) { tamat(); return true; } }); minta();
  }

  /* ---- belah bahagi: keputusan sudah dikira permainan; di sini hanya dimainkan semula ---- */
  function batalUndi() { nUndi++; tamatUndi = null; if (inst && ahli.some((a) => a.naik || a.padam)) { ahli.forEach((a, i) => { a.naik = 0; a.padam = false; lukis(i); }); siap(); } }
  function undi(u, kira, siapF) {
    batalUndi(); const id = nUndi, N = ahli.length, D = lembut ? 1 : 4200; let t0 = 0;
    const turut = ahli.map((a) => [a.i, (a.me ? -9 : 0) + (a.kj ? 0 : 5) + cincang(a.i + 7)]).sort((x, y) => x[1] - y[1]), ya = new Array(N).fill(false); turut.slice(0, u.sokong).forEach((x) => { ya[x[0]] = true; });
    const pada = (e) => { let s = 0, b = 0, ubah = false; ahli.forEach((a, i) => { const x = Math.max(0, Math.min(1, (e - i / N) * 14)); if (x > 0) { ya[i] ? s++ : b++; } const n = ya[i] ? x : 0, p = !ya[i] && x > .5; if (n !== a.naik || p !== a.padam) { a.naik = n; a.padam = p; lukis(i); ubah = true; } }); if (ubah) siap(); kira(s, b); };
    tamatUndi = () => { tamatUndi = null; nUndi++; pada(2); if (siapF) siapF(); };
    ke('dewan', true);
    anim.push((t) => { if (id !== nUndi) return true; t0 = t0 || t; const e = (t - t0) / D; if (e > 1.08) { tamatUndi(); return true; } pada(e); }); minta();
  }

  /* ---- ketik kerusi ---- */
  const ray = new T.Raycaster(), pt = new T.Vector2(); let dn = null;
  kanvas.addEventListener('pointerdown', (e) => { dn = [e.clientX, e.clientY]; }); kanvas.addEventListener('pointercancel', () => { dn = null; });
  kanvas.addEventListener('pointerup', (e) => {
    if (!dn || !inst || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 8) return; const r = kanvas.getBoundingClientRect();
    pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, cam);
    const k = ray.intersectObjects([inst.badanO, inst.kepO, inst.perabot], false)[0]; if (o.ketik) o.ketik(k ? ahli[k.instanceId] : null);
  });
  bekas.addEventListener('wheel', (e) => { if (!e.ctrlKey) e.stopPropagation(); }, { capture: true, passive: true });   // roda tetikus menatal halaman
  kanvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!mati && o.hilang) o.hilang(); });

  let lw = 0, lh = 0;
  function saiz() { const w = bekas.clientWidth, h = bekas.clientHeight; if (!w || !h) return; if (w !== lw || h !== lh) { lw = w; lh = h; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); ke(pandang, true); } minta(); }
  const ro = new ResizeObserver(saiz); ro.observe(bekas);
  const api = { data, ke, undi, batalUndi, langkau: () => { if (tamatUndi) tamatUndi(); }, saiz, fps: 0, latar: (c) => { scene.background = new T.Color(c); minta(); }, ahli: () => ahli, skrin: (i) => { const a = ahli[i]; V.set(a.x, a.y + 1.2, a.z).project(cam); return [(V.x + 1) / 2 * bekas.clientWidth, (1 - V.y) / 2 * bekas.clientHeight]; },
    mati: () => { mati = true; ro.disconnect(); ctl.dispose(); if (akar) buang(akar); renderer.dispose(); } };
  return api;
}
window.NusaDewan3DEnjin = { buat, susun, buatUndi, buatPejabat, buatCeramah, buatGelaran, buatSumpah, buatMini, buatPentas, buatKahwin, buatDunia };
