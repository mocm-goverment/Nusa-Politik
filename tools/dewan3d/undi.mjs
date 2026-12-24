/* ==========================================================================
   Nusa Politik — tools/dewan3d/undi.mjs   (v16.02)
   Enjin peta 3D Malam Pengiraan Undi (dibina bersama enjin.mjs ke js/dewan-3d-enjin.js). Satu mesh untuk 222 kawasan;
   warna dan tinggi setiap kawasan dibaca daripada tekstur data kecil. Keputusan datang daripada js/undi-3d.js; di sini hanya dimainkan.
   ========================================================================== */
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
const LATAR = '#15151B', KOSONG = new T.Color('#4a4a5c'), EMAS = new T.Color('#FFE45C');

/** o = { kanvas, bekas, label, kawasan:[{id,nama,negeri,d}], pandang(v), ketik(i), perlahan(fps), hilang() } */
export function buatUndi(o) {
const kanvas = o.kanvas, bekas = o.bekas, D = o.kawasan, N = D.length; let ANDA = -1, mati = false, perlahan = 0;
const renderer = new T.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'low-power' });
const penuh = Math.min(window.devicePixelRatio || 1, 2); let nisbah = penuh, kini = penuh; renderer.setPixelRatio(kini);
const scene = new T.Scene(); scene.background = new T.Color(LATAR);
const cam = new T.PerspectiveCamera(32, 1, .1, 400), ctl = new OrbitControls(cam, kanvas); ctl.maxPolarAngle = 1.35; ctl.minDistance = 3; ctl.maxDistance = 120; ctl.zoomToCursor = true;
scene.add(new T.HemisphereLight(0xffffff, 0x5a5a80, 2)); const sun = new T.DirectionalLight(0xffffff, 1.9); sun.position.set(-6, 14, 9); scene.add(sun);
const V = new T.Vector3();
const SK = 1 / 1000, gel = D.map((x) => {                                           // laluan SVG relatif -> gelung titik
  const L = []; x.d.split('M').slice(1).forEach((s) => { const v = s.match(/-?\d+(\.\d+)?/g).map(Number); let a = v[0], b = v[1]; const g = [[a * SK, b * SK]]; for (let i = 2; i + 1 < v.length; i += 2) { a += v[i]; b += v[i + 1]; g.push([a * SK, b * SK]); } if (g.length > 3) L.push(g); }); return L; });
const luas = (g) => { let s = 0; g.forEach((p, i) => { const q = g[(i + 1) % g.length]; s += p[0] * q[1] - q[0] * p[1]; }); return s / 2; };
const borneo = D.map((x) => x.negeri === '12' || x.negeri === '13' || x.negeri === '15');
const kotak = (f) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; gel.forEach((L, i) => { if (f(i)) L.forEach((g) => g.forEach((p) => { a = Math.min(a, p[0]); b = Math.min(b, p[1]); c = Math.max(c, p[0]); d = Math.max(d, p[1]); })); }); return [a, b, c, d]; };
const KS = kotak((i) => !borneo[i]), KS0 = KS, KBn = kotak((i) => borneo[i]);
const pos = [], nor = [], kw = [], bor = [], lp = [], lk = [], lb = [];
gel.forEach((L, i) => { const bb = borneo[i] ? 1 : 0; L.forEach((g0) => {
  const g = luas(g0) > 0 ? g0.slice().reverse() : g0, kon = g.map((p) => new T.Vector2(p[0], p[1])); let tri = []; try { tri = T.ShapeUtils.triangulateShape(kon, []); } catch (e) { return; }
  const tolak = (x, y, z, nx, ny, nz) => { pos.push(x, y, z); nor.push(nx, ny, nz); kw.push(i); bor.push(bb); };
  tri.forEach((t) => { let [a, b, c] = t.map((k) => g[k]); if ((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]) > 0) [b, c] = [c, b]; [a, b, c].forEach((p) => tolak(p[0], 1, p[1], 0, 1, 0)); });
  g.forEach((p, k) => { const q = g[(k + 1) % g.length], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1, nx = dz / l, nz = -dx / l;
    [[p, 0], [p, 1], [q, 1], [p, 0], [q, 1], [q, 0]].forEach(([v, y]) => tolak(v[0], y, v[1], -nx * -1, 0, -nz * -1)); lp.push(p[0], 1, p[1], q[0], 1, q[1]); lk.push(i, i); lb.push(bb, bb); });
}); });
const tek = new T.DataTexture(new Float32Array(N * 2 * 4), N, 2, T.RGBAFormat, T.FloatType), TD = tek.image.data, uB = { value: new T.Vector2() }, uS = { value: 1 }, uR = { value: 0 }, uA = { value: -1 };
const PALA = 'attribute float kw;attribute float bor;uniform sampler2D tD;uniform vec2 uB;uniform float uS;uniform float uR;uniform float uA;varying vec3 vW;\n';
function pasang(m, garis) { m.onBeforeCompile = (s) => { s.uniforms.tD = { value: tek }; s.uniforms.uB = uB; s.uniforms.uS = uS; s.uniforms.uR = uR; s.uniforms.uA = uA;
  s.vertexShader = PALA + s.vertexShader.replace('#include <begin_vertex>', `vec4 a_=texelFetch(tD,ivec2(int(kw+.5),0),0);vec4 b_=texelFetch(tD,ivec2(int(kw+.5),1),0);float lain=uR*step(.5,abs(kw-uA));vW=mix(mix(a_.rgb,vec3(1.),b_.r),vec3(.045,.045,.065),lain*.62);float hh=mix(a_.a,.1,lain);float sk=mix(uS,1.,bor);vec3 transformed=vec3(position.x*sk+uB.x*bor,position.y*hh${garis ? '+.006' : ''},position.z*sk+uB.y*bor);`);
  if (!garis) s.fragmentShader = 'varying vec3 vW;\n' + s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb=vW;'); }; return m; }
const att = (a, k) => new T.Float32BufferAttribute(a, k), grad = new T.DataTexture(new Uint8Array([110, 190, 255]), 3, 1, T.RedFormat); grad.needsUpdate = true;
const G = new T.BufferGeometry(); G.setAttribute('position', att(pos, 3)); G.setAttribute('normal', att(nor, 3)); G.setAttribute('kw', att(kw, 1)); G.setAttribute('bor', att(bor, 1));
const GL = new T.BufferGeometry(); GL.setAttribute('position', att(lp, 3)); GL.setAttribute('kw', att(lk, 1)); GL.setAttribute('bor', att(lb, 1));
const peta = new T.Mesh(G, pasang(new T.MeshToonMaterial({ gradientMap: grad, side: T.DoubleSide }))), grs = new T.LineSegments(GL, pasang(new T.LineBasicMaterial({ color: LATAR }), 1)); peta.frustumCulled = grs.frustumCulled = false; scene.add(peta, grs);
const pusat0 = gel.map((L) => { let m = 0, c = [0, 0]; L.forEach((g) => T.ShapeUtils.triangulateShape(g.map((p) => new T.Vector2(p[0], p[1])), []).forEach((t) => { const q = t.map((k) => g[k]), a = Math.abs(luas(q)); if (a > m) { m = a; c = [(q[0][0] + q[1][0] + q[2][0]) / 3, (q[0][1] + q[1][1] + q[2][1]) / 3]; } })); return c; });
const letak = (i) => borneo[i] ? [pusat0[i][0] + uB.value.x, pusat0[i][1] + uB.value.y] : [pusat0[i][0] * uS.value, pusat0[i][1] * uS.value];
const tiang = new T.Mesh(new T.CylinderGeometry(.018, .018, .6, 8), new T.MeshBasicMaterial({ color: '#FFE45C' })); tiang.visible = false; scene.add(tiang);
/* ---- keadaan ---- */
const TK = .09, h = new Float32Array(N).fill(TK), hs = new Float32Array(N).fill(TK), kilat = new Float32Array(N), warna = D.map(() => KOSONG.clone());
let anim = [], perlu = false, lalu = 0, jam = 0, sel = [], main = null, laju = 1, pandang = 'semua', isy = 0;
const api = { fps: 0 }, tg = (x) => TK + .06 + Math.max(0, Math.min(1, x)) * .5, lembut = matchMedia('(prefers-reduced-motion: reduce)').matches;
function tulis() { for (let i = 0; i < N; i++) { const k = i * 4, c = warna[i]; TD[k] = c.r; TD[k + 1] = c.g; TD[k + 2] = c.b; TD[k + 3] = h[i]; TD[(N + i) * 4] = kilat[i]; } tek.needsUpdate = true; if (ANDA >= 0) { const p = letak(ANDA); tiang.position.set(p[0], h[ANDA] + .3, p[1]); } }
function minta() { if (!perlu && !mati) { perlu = true; requestAnimationFrame(bingkai); } }
function bingkai(t) {
  perlu = false; if (mati) return; const jarak = t - lalu, d = Math.min(120, jarak || 16); lalu = t;
  if (jarak > 0 && jarak < 250) { sel.push(jarak); if (sel.length >= 24) { const f = 1000 * sel.length / sel.reduce((a, b) => a + b, 0); sel = []; api.fps = Math.round(f); if (f < 45 && nisbah > 1) nisbah = Math.max(1, nisbah - .25); else if (f < 12 && nisbah <= 1) { if (++perlahan === 2 && o.perlahan) { o.perlahan(Math.round(f)); if (mati) return; } } else perlahan = 0; } } else sel = [];
  const a0 = anim; anim = []; const kekal = a0.filter((f) => f(t, d) !== true); anim = kekal.concat(anim); if (mati) return;   // animasi baharu yang ditambah semasa bingkai tidak hilang
  let gerak = false; const a = 1 - Math.pow(.004, d / 600), kl = Math.pow(.02, d / 600);
  for (let i = 0; i < N; i++) { const e = hs[i] - h[i]; if (Math.abs(e) > .001) { h[i] += e * a; gerak = true; } else h[i] = hs[i]; if (kilat[i] > .01) { kilat[i] *= kl; gerak = true; } else kilat[i] = 0; }
  tulis(); if (kini !== nisbah) { kini = nisbah; renderer.setPixelRatio(kini); } renderer.render(scene, cam); label();
  clearTimeout(jam); if (anim.length || gerak) minta(); else if (nisbah < penuh) jam = setTimeout(() => { if (!perlu && !mati) { kini = penuh; renderer.setPixelRatio(kini); renderer.render(scene, cam); } }, 300);
}
function label() { const e = o.label; if (ANDA < 0) { e.hidden = true; return; } const p = letak(ANDA); V.set(p[0], h[ANDA] + .62, p[1]).project(cam); e.hidden = V.z > 1 || Math.abs(V.x) > 1 || Math.abs(V.y) > 1; e.style.transform = `translate(${(V.x + 1) / 2 * bekas.clientWidth}px,${(1 - V.y) / 2 * bekas.clientHeight}px) translate(-50%,-100%)`; }
ctl.addEventListener('change', minta);
/* ---- kamera ---- */
let menegak = true;
function susun() { const b = bekas.getBoundingClientRect(); menegak = b.width / b.height < 1.15; uS.value = menegak ? 1.35 : 1; const k = uS.value; uB.value.set(menegak ? KS[0] * k - .2 - KBn[0] : KS[2] + .5 - KBn[0], menegak ? KS[3] * k - .75 - KBn[1] : (KS[1] + KS[3]) / 2 - (KBn[1] + KBn[3]) / 2 + .6); }
function kotakV(v) { const of = uB.value, KS = KS0.map((x) => x * uS.value), b = [KBn[0] + of.x, KBn[1] + of.y, KBn[2] + of.x, KBn[3] + of.y]; if (v === 'sem') return KS; if (v === 'bor') return b; if (v === 'anda') { const p = letak(ANDA), s = .62 * uS.value; return [p[0] - s, p[1] - s, p[0] + s, p[1] + s]; } return [Math.min(KS[0], b[0]), Math.min(KS[1], b[1]), Math.max(KS[2], b[2]), Math.max(KS[3], b[3])]; }
function muat(v, az) {
  const [a, b, c, d] = kotakV(v), q = new T.Vector3((a + c) / 2, 0, (b + d) / 2), el = v === 'anda' ? .95 : menegak ? .98 : .86, dir = new T.Vector3(Math.sin(az || 0) * Math.cos(el), Math.sin(el), Math.cos(az || 0) * Math.cos(el)), k = cam.clone(); let lo = 1, hi = 150;
  const had = menegak ? .97 : .93; for (let n = 0; n < 26; n++) { const m = (lo + hi) / 2; k.position.copy(q).addScaledVector(dir, m); k.lookAt(q); k.updateMatrixWorld(); let ok = true; [[a, b], [c, b], [a, d], [c, d]].forEach(([x, z]) => [0, .5].forEach((y) => { V.set(x, y, z).project(k); if (V.z > 1 || Math.abs(V.x) > had || V.y > .8 || V.y < -had) ok = false; })); ok ? hi = m : lo = m; }
  return [q.clone().addScaledVector(dir, hi), q];
}
let nk = 0;
function ke(v, terus, ms) {
  if (v === 'anda' && ANDA < 0) v = 'semua'; if (v !== 'anda') pandang = v; if (o.pandang) o.pandang(v);
  const id = ++nk, r0 = uR.value, r1 = v === 'anda' ? 1 : 0, [p, q] = muat(v), p0 = cam.position.clone(), q0 = ctl.target.clone(); ctl.enabled = false; const set = (k) => { uR.value = r0 + (r1 - r0) * k; cam.position.lerpVectors(p0, p, k); ctl.target.lerpVectors(q0, q, k); cam.lookAt(ctl.target); }, tamat = () => { ctl.enabled = true; ctl.update(); minta(); };
  if (terus || lembut) { set(1); tamat(); return; } let t0 = 0; anim.push((t) => { if (id !== nk) return true; t0 = t0 || t; const x = Math.min(1, (t - t0) / (ms || 1100)); set(x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); if (x >= 1) { tamat(); return true; } }); minta();
}
/* ---- malam undi: m = { warna[], tinggi[0..1], turut[], anda, duel: null | { ms, warna(e) }, isytihar(i), duelMula(), duelKira(e), duelTamat(), siap() } ---- */
function set1(m, i, senyap) { warna[i].set(m.warna[i]); hs[i] = tg(m.tinggi[i]); if (!senyap) kilat[i] = 1; isy++; m.isytihar(i); }
function sedia(anda) { main = null; anim = []; nk++; isy = 0; ANDA = anda == null ? -1 : anda; uA.value = ANDA; tiang.visible = ANDA >= 0; for (let i = 0; i < N; i++) { hs[i] = TK; h[i] = TK; kilat[i] = 0; warna[i].copy(i === ANDA ? EMAS : KOSONG); } ke('semua', true); }
function mula(m) {
  sedia(m.anda); main = m; if (lembut) { langkau(); return; } let u = 0, duel = false;
  anim.push((t, d) => {
    if (main !== m) return true; if (duel) return false; u += d * laju; const e = Math.min(1, u / 26000), sasar = Math.floor((e < .12 ? e * .45 : .054 + (e - .12) * 1.075) * (N + .5));
    while (isy < Math.min(N, sasar)) { const i = m.turut[isy]; if (i === m.anda && m.duel) { duel = true; lumba(m, () => { duel = false; }); return false; } set1(m, i); }
    if (isy >= N) { main = null; m.siap(); return true; }
  }); minta();
}
function lumba(m, tamat) {                                                             // kerusi pemain: kiraan langsung
  let u = 0; ke('anda', false, 1300); m.duelMula();
  anim.push((t, d) => { if (main !== m) return true; u += d * laju / m.duel.ms; const e = Math.min(1, Math.max(0, u - .18) / .82); if (e > .02) warna[ANDA].set(m.duel.warna(e)); hs[ANDA] = .22 + e * .3; m.duelKira(e);
    if (e >= 1) { set1(m, ANDA); hs[ANDA] = .6; m.duelTamat(); let w = 0; anim.push((t2, d2) => { if (main !== m) return true; w += d2 * laju; if (w > 2800) { ke('semua'); tamat(); return true; } }); return true; } });
}
function langkau() { const m = main; if (!m) return; main = null; while (isy < N) set1(m, m.turut[isy], true); ke('semua'); m.siap(); minta(); }
/* ---- ketik ---- */
const ray = new T.Raycaster(), pt = new T.Vector2(), pl = new T.Plane(new T.Vector3(0, 1, 0), 0); let dn = null;
const dalam = (g, x, y) => { let k = false; for (let i = 0, j = g.length - 1; i < g.length; j = i++) if ((g[i][1] > y) !== (g[j][1] > y) && x < (g[j][0] - g[i][0]) * (y - g[i][1]) / (g[j][1] - g[i][1]) + g[i][0]) k = !k; return k; };
function pada(cx, cy) { const r = kanvas.getBoundingClientRect(); pt.set((cx - r.left) / r.width * 2 - 1, 1 - (cy - r.top) / r.height * 2); ray.setFromCamera(pt, cam); for (let y = .75; y >= 0; y -= .02) { pl.constant = -y; if (!ray.ray.intersectPlane(pl, V)) continue; for (let i = 0; i < N; i++) { if ((uR.value > .5 && i !== ANDA ? .1 : h[i]) < y - .02) continue; const x = borneo[i] ? V.x - uB.value.x : V.x / uS.value, z = borneo[i] ? V.z - uB.value.y : V.z / uS.value; if (gel[i].some((g) => dalam(g, x, z))) return i; } } return -1; }
kanvas.addEventListener('pointerdown', (e) => { dn = [e.clientX, e.clientY]; }); kanvas.addEventListener('pointercancel', () => { dn = null; });
kanvas.addEventListener('pointerup', (e) => { if (dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) <= 8 && o.ketik) o.ketik(pada(e.clientX, e.clientY)); });
kanvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!mati && o.hilang) o.hilang(); });
function saiz() { const b = bekas.getBoundingClientRect(); if (!b.width || !b.height || mati) return; renderer.setSize(b.width, b.height, false); cam.aspect = b.width / b.height; cam.updateProjectionMatrix(); susun(); ke(uR.value > .5 ? 'anda' : pandang, true); }
const ro = new ResizeObserver(saiz); ro.observe(bekas); saiz();
return Object.assign(api, { sedia, mula, langkau, ke: (v) => ke(v), laju: (x) => { laju = x; }, isytihar: () => isy, skrin: (i) => { const p = letak(i), r = kanvas.getBoundingClientRect(); V.set(p[0], h[i], p[1]).project(cam); return [r.left + (V.x + 1) / 2 * r.width, r.top + (1 - V.y) / 2 * r.height]; },
  mati: () => { mati = true; clearTimeout(jam); ro.disconnect(); ctl.dispose(); G.dispose(); GL.dispose(); tek.dispose(); peta.material.dispose(); grs.material.dispose(); renderer.dispose(); } });
}
