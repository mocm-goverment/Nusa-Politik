/* ==========================================================================
   Nusa Politik — js/app.js
   Borang pendaftaran di index.html:
   - muat data Google Sheets (js/data.js)
   - dropdown 4 peringkat: Negeri > Bahagian (Parlimen) > DUN > Cawangan (Lokaliti)
   - simpan profil pemain (js/save.js) dan beralih ke dashboard.html

   Fail ini mengandungi DUA pengawal; hanya satu aktif bergantung pada halaman:
     1. index.html     (ada #reg-form)  — borang pendaftaran
     2. dashboard.html (ada #btn-tahun) — pengawal dashboard (bahagian kedua fail ini)

   URL Google Sheets ditetapkan dalam index.html:
     window.MYPOLITIK_CONFIG = { sheetCsvUrl: 'https://docs.google.com/.../pub?output=csv' };
   ========================================================================== */
(function () {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function esSW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  function tanpaPuteri(k) { return esSW(k) || k === 'MCA' || k === 'PBRS' || k === 'PAS' || k === 'PKR' || k === 'DAP' || k === 'PSM' || k === 'BERSAMA' || k === 'MUDA' || /^(PBS|UPKO|LDP|PHRS|PCS)$/.test(k); }                      // v13.1: MCA juga tiada sayap Puteri
  if (!document.getElementById('reg-form')) { return; }      // halaman lain (dashboard.html): lihat pengawal dashboard di bawah

  var D = window.MyPolitikData, S = window.MyPolitikSave;
  var CFG = window.MYPOLITIK_CONFIG || {};
  var DASHBOARD_URL = CFG.dashboardUrl || 'dashboard.html';

  function $(id) { return document.getElementById(id); }
  function fmt(n) { return Number(n || 0).toLocaleString('ms-MY'); }
  function fmtN(n) { return n === null || n === undefined ? '\u2013' : fmt(n); }   // tanda sempang jika tiada data

  var el = {
    form: $('reg-form'), nama: $('f-nama'), umur: $('f-umur'),
    negeri: $('s-negeri'), bahagian: $('s-bahagian'), dun: $('s-dun'), cawangan: $('s-cawangan'),
    status: $('status'), statusText: $('status-text'), retry: $('btn-retry'),
    info: $('info'), submit: $('btn-submit'), formError: $('form-error'),
    resume: $('resume'), resumeText: $('resume-text'), resumeNew: $('btn-resume-new')
  };

  var state = { data: null, negeri: null, bahagian: null, dun: null, cawangan: null, parti: 'UMNO', blok: null, blokManual: false };
  var PT = window.MyPolitikParti;

  /* ---------- Pembantu UI ---------- */
  function cari(senarai, id) {
    for (var i = 0; i < senarai.length; i++) { if (senarai[i].id === id) { return senarai[i]; } }
    return null;
  }

  function reset(sel, teks) {
    sel.innerHTML = '';
    sel.appendChild(new Option(teks, ''));
    sel.value = '';
    sel.disabled = true;
  }

  function isi(sel, teks, senarai, labelFn) {
    sel.innerHTML = '';
    sel.appendChild(new Option(teks, ''));
    senarai.forEach(function (it) { sel.appendChild(new Option(labelFn(it), it.id)); });
    sel.value = '';
    sel.disabled = senarai.length === 0;
  }

  function setError(kunci, mesej) {
    var p = $('e-' + kunci), ctl = $('f-' + kunci) || $('s-' + kunci);
    if (p) { p.textContent = mesej || ''; }
    if (ctl) {
      if (mesej) { ctl.setAttribute('aria-invalid', 'true'); } else { ctl.removeAttribute('aria-invalid'); }
    }
  }

  function setStatus(keadaan, teks) {
    el.status.setAttribute('data-state', keadaan);
    el.statusText.textContent = teks;
    el.retry.hidden = !(keadaan === 'fallback' || keadaan === 'cache');
  }

  function sembunyiInfo() { el.info.hidden = true; }

  function tunjukInfo(c) {
    $('i-nama').textContent = c.nama + (c.dunNama ? ', ' + c.dunNama : '');
    $('i-jumlah').textContent = fmt(c.jumlahAhli);
    $('i-lelaki').textContent = fmtN(c.lelaki);
    $('i-perempuan').textContent = fmtN(c.perempuan);
    $('i-bawah40').textContent = fmtN(c.bawah40);
    $('i-atas40').textContent = fmtN(c.atas40);
    $('i-kod').textContent = c.idSheet || c.id;
    el.info.hidden = false;
  }

  /* ---------- Cascade 4 peringkat ---------- */
  function kosongkanSemua(teksMuat) {
    reset(el.negeri, teksMuat || 'Pilih negeri');
    reset(el.bahagian, 'Pilih negeri dahulu');
    reset(el.dun, 'Pilih bahagian dahulu');
    reset(el.cawangan, 'Pilih DUN dahulu');
    state.negeri = state.bahagian = state.dun = state.cawangan = null;
    sembunyiInfo();
  }

  function isiNegeri() {
    kosongkanSemua();
    isi(el.negeri, 'Pilih negeri', state.data.negeri, function (n) { return n.nama; });
  }

  /* v7.14: Sheet berbilang tab. Setiap tab = satu negeri, dimuat apabila dipilih. */
  state.tab = null; state.cacheTab = {};
  async function pilihNegeriTab() {
    var nama = el.negeri.value;
    state.negeri = null; state.bahagian = state.dun = state.cawangan = null;
    setError('negeri'); sembunyiInfo();
    reset(el.dun, 'Pilih bahagian dahulu'); reset(el.cawangan, 'Pilih DUN dahulu');
    if (!nama) { reset(el.bahagian, 'Pilih negeri dahulu'); return; }
    reset(el.bahagian, 'Memuatkan data ' + nama + '...');
    el.submit.disabled = true; setStatus('loading', 'Memuatkan data ' + nama + '...');
    var h = state.cacheTab[nama];
    if (!h) {
      try { h = await D.loadPartyData({ appsScriptUrl: CFG.appsScriptUrl, tab: nama }); state.cacheTab[nama] = h; }
      catch (e) {
        if (el.negeri.value !== nama) { return; }
        reset(el.bahagian, 'Data gagal dimuatkan'); setStatus('fallback', (e && e.message ? e.message : e) + ' Tekan Cuba Semula.'); el.retry.hidden = false; return;
      }
    }
    if (el.negeri.value !== nama) { return; }                    // pemain sudah menukar negeri semasa memuat
    state.data = h; state.negeri = { id: nama, nama: nama, bahagian: h.bahagian };
    setStatus(h.source === 'cache' ? 'cache' : 'sheet', (h.source === 'cache' ? 'Salinan tersimpan: ' : 'Data langsung: ') + nama + ' (' + ringkasan(h) + ').');
    el.submit.disabled = false;
    isi(el.bahagian, esSW(state.parti) ? 'Pilih bahagian (DUN)' : 'Pilih bahagian (parlimen)', state.negeri.bahagian, function (p) { return esSW(state.parti) ? p.nama : p.nama + ' (P.' + p.kod + ')'; });
  }

  el.negeri.addEventListener('change', function () {
    if (state.tab) { pilihNegeriTab(); return; }
    state.negeri = cari(state.data.negeri, el.negeri.value);
    state.bahagian = state.dun = state.cawangan = null;
    var hpS = $('h-parti');                                                                        // v13.16: MCA & MIC Sabah
    if (hpS && (state.parti === 'MCA' || state.parti === 'MIC')) { hpS.textContent = state.negeri && /sabah/i.test(state.negeri.nama || '') ? (state.parti === 'MCA' ? HINT_MCA_SABAH : HINT_MIC_SABAH) : (state.parti === 'MCA' ? HINT_MCA : HINT_MIC); }
    setError('negeri'); sembunyiInfo();
    reset(el.dun, 'Pilih bahagian dahulu');
    reset(el.cawangan, 'Pilih DUN dahulu');
    if (state.negeri) {
      isi(el.bahagian, esSW(state.parti) ? 'Pilih bahagian (DUN)' : 'Pilih bahagian (parlimen)', state.negeri.bahagian,
        function (p) { return esSW(state.parti) ? p.nama : p.nama + ' (P.' + p.kod + ')'; });
    } else { reset(el.bahagian, 'Pilih negeri dahulu'); }
  });

  el.bahagian.addEventListener('change', function () {
    state.bahagian = state.negeri ? cari(state.negeri.bahagian, el.bahagian.value) : null;
    state.dun = state.cawangan = null; if (state.parti === 'PBS') { cadangKomuniti(); }
    setError('bahagian'); sembunyiInfo();
    reset(el.cawangan, 'Pilih DUN dahulu');
    if (state.bahagian && esSW(state.parti)) {               // v8.32: DUN ialah Bahagian PBB; terus pilih cawangan (DM)
      state.dun = state.bahagian.dun[0]; cadangBlok();
      isi(el.cawangan, 'Pilih cawangan (daerah mengundi)', state.dun.cawangan, function (c) { return c.nama; });
    } else if (state.bahagian && state.bahagian.tiadaDUN) {            // v7.14: Wilayah Persekutuan: tiada DUN, terus pilih cawangan
      state.dun = state.bahagian.dun[0];
      reset(el.dun, 'Tiada DUN (Wilayah Persekutuan)');
      isi(el.cawangan, 'Pilih cawangan (lokaliti)', state.dun.cawangan, function (c) { return c.nama + ' (' + c.kod + ')'; });
    } else if (state.bahagian) {
      isi(el.dun, 'Pilih DUN', state.bahagian.dun, function (d) { return d.nama + ' (N.' + d.kod + ')'; });
    } else { reset(el.dun, 'Pilih bahagian dahulu'); }
    notaKuotaMCA();
  });
  /** v13.2: MCA dibuka di semua kawasan Semenanjung; beritahu awal jika kerusi Parlimen Bahagian ini di luar kuota kerusi MCA. */
  function notaKuotaMCA() {
    var hp = $('h-parti'); if (!hp || (state.parti !== 'MCA' && state.parti !== 'MIC' && state.parti !== 'PPP' && state.parti !== 'PBRS' && state.parti !== 'PAS' && state.parti !== 'PKR' && state.parti !== 'DAP' && state.parti !== 'AMANAH' && state.parti !== 'BERSATU' && state.parti !== 'BERJASA' && state.parti !== 'PSM' && !/^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(state.parti))) { return; }
    if (state.parti === 'PBRS') { hp.textContent = HINT_PBRS; var bS = state.bahagian, xS = bS && window.MyPolitikPBRSData ? window.MyPolitikPBRSData.parlimen['P.' + String(parseInt(bS.kod, 10)).padStart(3, '0')] : null; if (xS) { var nS = document.createElement('strong'); nS.style.display = 'block'; nS.style.marginTop = '4px'; nS.textContent = xS.q ? '✅ Bahagian ini dalam kuota kerusi Parlimen PBRS (Pensiangan).' : '⛔ Kerusi Parlimen Bahagian ini di luar kuota PBRS; kerusi DUN dipertandingkan dalam PRN Sabah ikut kuota BN.'; hp.appendChild(nS); } return; }      // v13.9
    if (state.parti === 'BERSATU') { hp.textContent = HINT_BERSATU; var bB = state.bahagian, xB = bB && window.MyPolitikBersatuData ? window.MyPolitikBersatuData.parlimen['P.' + String(parseInt(bB.kod, 10)).padStart(3, '0')] : null; if (xB) { var nB = document.createElement('strong'); nB.style.display = 'block'; nB.style.marginTop = '4px'; nB.textContent = 'Bahagian ' + xB.n + ': Bumiputera ' + xB.m + '% · ' + (xB.r <= 60 ? 'dalam kuota BERSATU dalam PN' : 'di luar kuota BERSATU dalam PN (kerusi rakan PN)'); hp.appendChild(nB); } return; }   // v13.89
    if (state.parti === 'AMANAH') { hp.textContent = HINT_AMANAH; var bA = state.bahagian, xA = bA && window.MyPolitikAmanahData ? window.MyPolitikAmanahData.parlimen['P.' + String(parseInt(bA.kod, 10)).padStart(3, '0')] : null; if (xA) { var nA = document.createElement('strong'); nA.style.display = 'block'; nA.style.marginTop = '4px'; nA.textContent = 'Kawasan ' + xA.n + ': Bumiputera ' + xA.m + '%, kedudukan ' + xA.r + ' / ' + Object.keys(window.MyPolitikAmanahData.parlimen).length + (dlmKuota('AMANAH', bA, xA.r <= 32) ? ' (dalam kuota Amanah dalam PH).' : ' (kerusi Parlimen untuk rakan PH).'); hp.appendChild(nA); } return; }      // v13.56
    if (state.parti === 'DAP') { hp.textContent = HINT_DAP; var bD = state.bahagian, xD = bD && window.MyPolitikDAPData ? window.MyPolitikDAPData.parlimen['P.' + String(parseInt(bD.kod, 10)).padStart(3, '0')] : null; if (xD) { var nD = document.createElement('strong'); nD.style.display = 'block'; nD.style.marginTop = '4px'; nD.textContent = dlmKuota('DAP', bD, xD.r <= 55) ? '✅ Kawasan ini dalam kuota kerusi Parlimen DAP dalam PH (pengundi Bumiputera ' + xD.m + '%; ' + (xD.w || 0) + ' Wakil Kongres).' : '⛔ Kawasan ini di luar kuota kerusi Parlimen DAP dalam PH (pengundi Bumiputera ' + xD.m + '%; ' + (xD.w || 0) + ' Wakil Kongres): kerusi ini biasanya untuk rakan PH.'; hp.appendChild(nD); } return; }   // v13.37
    if (state.parti === 'PKR') { hp.textContent = HINT_PKR; var bK = state.bahagian, xK = bK && window.MyPolitikPKRData ? window.MyPolitikPKRData.parlimen['P.' + String(parseInt(bK.kod, 10)).padStart(3, '0')] : null; if (xK) { var nK = document.createElement('strong'); nK.style.display = 'block'; nK.style.marginTop = '4px'; nK.textContent = dlmKuota('PKR', bK, xK.r <= 70) ? '✅ Cabang ini dalam kuota kerusi Parlimen PKR dalam PH (pengundi Bumiputera ' + xK.m + '%).' : '⛔ Cabang ini di luar kuota kerusi Parlimen PKR dalam PH (pengundi Bumiputera ' + xK.m + '%): kerusi ini biasanya untuk rakan PH.'; hp.appendChild(nK); } return; }   // v13.34
    if (state.parti === 'PAS') { hp.textContent = HINT_PAS; var bA = state.bahagian, xA = bA && window.MyPolitikPASData ? window.MyPolitikPASData.parlimen['P.' + String(parseInt(bA.kod, 10)).padStart(3, '0')] : null; if (xA) { var nA = document.createElement('strong'); nA.style.display = 'block'; nA.style.marginTop = '4px'; nA.textContent = xA.r <= 70 ? '✅ Kawasan ini dalam kuota kerusi Parlimen PAS dalam PN (pengundi Bumiputera ' + xA.m + '%).' : '⛔ Kawasan ini di luar kuota kerusi Parlimen PAS dalam PN (pengundi Bumiputera ' + xA.m + '%): kerusi ini biasanya untuk rakan PN.'; hp.appendChild(nA); } return; }   // v13.31
    if (state.parti === 'WARISAN') { hp.textContent = HINT_WARISAN; var bW = state.bahagian, xW = bW && window.MyPolitikWarisanData ? window.MyPolitikWarisanData.parlimen['P.' + String(parseInt(bW.kod, 10)).padStart(3, '0')] : null; if (xW) { var nW = document.createElement('strong'); nW.style.display = 'block'; nW.style.marginTop = '4px'; nW.textContent = xW.ng === '12' || xW.n === 'Labuan' ? 'Kawasan Sabah: kubu Warisan, bertanding tanpa kuota gabungan.' : 'Kawasan Semenanjung: Warisan sedang berkembang; calon sangat sukar menang.'; hp.appendChild(nW); } return; }      // v13.55
    if (/^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(state.parti)) { hp.textContent = HINT_GRS[state.parti]; var bG = state.bahagian, GD = window.MyPolitikGRSData, xG = bG && GD ? GD.parlimen['P.' + String(parseInt(bG.kod, 10)).padStart(3, '0')] : null; if (xG) { var kG = 'P.' + String(parseInt(bG.kod, 10)).padStart(3, '0'), nG = document.createElement('strong'); nG.style.display = 'block'; nG.style.marginTop = '4px'; nG.textContent = GD.parti[state.parti].qPL.indexOf(kG) >= 0 ? 'Kerusi Parlimen ' + xG.n + ' dalam kuota ' + state.parti + ' dalam GRS.' : 'Kerusi Parlimen ' + xG.n + ' di luar kuota ' + state.parti + ' dalam GRS (semak kuota DUN dalam kad GRS selepas mendaftar).'; hp.appendChild(nG); } return; }      // v13.54
    if (state.parti === 'PEJUANG') { hp.textContent = HINT_PEJUANG; var bJ = state.bahagian, xJ = bJ && window.MyPolitikPejuangData ? window.MyPolitikPejuangData.parlimen['P.' + String(parseInt(bJ.kod, 10)).padStart(3, '0')] : null; if (xJ) { var nJ = document.createElement('strong'); nJ.style.display = 'block'; nJ.style.marginTop = '4px'; nJ.textContent = parseInt(bJ.kod, 10) === 5 ? 'Bahagian Jerlun: sudah dalam kuota PEJUANG, anggaran ' + xJ.a + ' ahli.' : 'Bahagian ' + xJ.n + ': di luar kuota, anggaran ' + xJ.a + ' ahli. Minta kerusi ini daripada PN dalam permainan.'; hp.appendChild(nJ); } return; }   // v16.17
    if (state.parti === 'MUDA') { hp.textContent = HINT_MUDA; var bU = state.bahagian, xU = bU && window.MyPolitikMudaData ? window.MyPolitikMudaData.parlimen['P.' + String(parseInt(bU.kod, 10)).padStart(3, '0')] : null; if (xU) { var nU = document.createElement('strong'); nU.style.display = 'block'; nU.style.marginTop = '4px'; nU.textContent = 'Kawasan ' + xU.n + ': indeks bandar ' + xU.u + '/100, anggaran ' + xU.a + ' ahli. MUDA lebih kuat di bandar.'; hp.appendChild(nU); } return; }   // v16.16
    if (state.parti === 'BERSAMA') { hp.textContent = HINT_BERSAMA; var bB = state.bahagian, xB = bB && window.MyPolitikBersamaData ? window.MyPolitikBersamaData.parlimen['P.' + String(parseInt(bB.kod, 10)).padStart(3, '0')] : null; if (xB) { var nB = document.createElement('strong'); nB.style.display = 'block'; nB.style.marginTop = '4px'; nB.textContent = 'Kawasan ' + xB.n + ': indeks bandar ' + xB.u + '/100, anggaran ' + xB.a + ' ahli. BERSAMA lebih kuat di bandar.'; hp.appendChild(nB); } return; }   // v16.15
    if (state.parti === 'PSM') { hp.textContent = HINT_PSM; var bP = state.bahagian, xP = bP && window.MyPolitikPSMData ? window.MyPolitikPSMData.parlimen['P.' + String(parseInt(bP.kod, 10)).padStart(3, '0')] : null; if (xP) { var nP = document.createElement('strong'); nP.style.display = 'block'; nP.style.marginTop = '4px'; nP.textContent = 'Kawasan ' + xP.n + ': India ' + xP.i + '%. PSM tiada gabungan: bertanding solo atau melalui pakatan pilihan raya.'; hp.appendChild(nP); } return; }      // v14.96
    if (state.parti === 'BERJASA') { hp.textContent = HINT_BERJASA; var bJ = state.bahagian, xJ = bJ && window.MyPolitikBERJASAData ? window.MyPolitikBERJASAData.parlimen['P.' + String(parseInt(bJ.kod, 10)).padStart(3, '0')] : null; if (xJ) { var nJ = document.createElement('strong'); nJ.style.display = 'block'; nJ.style.marginTop = '4px'; nJ.textContent = 'Kawasan ' + xJ.n + ': Bumiputera ' + xJ.m + '%. BERJASA tiada gabungan: bertanding solo atau melalui pakatan pilihan raya.'; hp.appendChild(nJ); } return; }      // v13.53
    if (state.parti === 'PPP') { hp.textContent = HINT_PPP; var bP = state.bahagian, xP = bP && window.MyPolitikPPPData ? window.MyPolitikPPPData.parlimen['P.' + String(parseInt(bP.kod, 10)).padStart(3, '0')] : null; if (xP) { var nP = document.createElement('strong'); nP.style.display = 'block'; nP.style.marginTop = '4px'; nP.textContent = 'Kawasan campuran: Bumiputera ' + xP.m + '%, Cina ' + xP.c + '%, India ' + xP.i + '%. PPP tiada kerusi tetap di sini; dapatkan kerusi melalui Tuntut Kerusi BN.'; hp.appendChild(nP); } return; }      // v13.8
    var mic = state.parti === 'MIC', d = mic ? window.MyPolitikMICData : window.MyPolitikMCAData, b = state.bahagian, x = d && b ? d.parlimen['P.' + String(parseInt(b.kod, 10)).padStart(3, '0')] : null;
    hp.textContent = mic ? HINT_MIC : HINT_MCA; if (!x) { return; }
    if (mic) { var nM = document.createElement('strong'); nM.style.display = 'block'; nM.style.marginTop = '4px'; nM.textContent = x.r <= 10 ? '✅ Bahagian ini dalam kuota kerusi Parlimen MIC (pengundi India ' + x.i + '%).' : '⛔ Bahagian ini di luar kuota kerusi Parlimen MIC (pengundi India ' + x.i + '%): anda boleh naik dalam parti, tetapi sukar mendapat tiket PRU.'; hp.appendChild(nM); return; }
    var n = document.createElement('strong'); n.style.display = 'block'; n.style.marginTop = '4px';            // nod teks sendiri supaya terjemahan EN sepadan
    n.textContent = x.r <= 40 ? '✅ Bahagian ini dalam kuota kerusi Parlimen MCA (pengundi Cina ' + x.c + '%).' : '⛔ Bahagian ini di luar kuota kerusi Parlimen MCA (pengundi Cina ' + x.c + '%): anda boleh naik dalam parti, tetapi sukar mendapat tiket PRU.';
    hp.appendChild(n);
  }

  el.dun.addEventListener('change', function () {
    state.dun = state.bahagian ? cari(state.bahagian.dun, el.dun.value) : null;
    state.cawangan = null;
    setError('dun'); sembunyiInfo();
    if (state.dun) {
      isi(el.cawangan, 'Pilih cawangan (lokaliti)', state.dun.cawangan, function (c) { return c.nama + ' (' + c.kod + ')'; });
    } else { reset(el.cawangan, 'Pilih DUN dahulu'); }
  });

  el.cawangan.addEventListener('change', function () {
    state.cawangan = state.dun ? cari(state.dun.cawangan, el.cawangan.value) : null;
    setError('cawangan');
    if (state.cawangan) { tunjukInfo(state.cawangan); } else { sembunyiInfo(); }
  });

  /* ---------- Pilihan avatar ---------- */
  var AV = window.MyPolitikAvatar;
  var avatarState = { kod: 'pemuda', manual: false };

  function avatarTerpilih() {
    var r = el.form.querySelector('input[name="avatar"]:checked');
    return r ? r.value : avatarState.kod;
  }

  function kemaskiniPratonton() {
    var box = $('preview-avatar');
    if (!box || !AV) { return; }
    var kod = avatarTerpilih(), info = AV.senarai(state.parti).filter(function (a) { return a.kod === kod; })[0];
    box.innerHTML = AV.svg(kod, { saiz: 64, parti: state.parti }) + '<div><b></b><span></span></div>';
    box.querySelector('b').textContent = el.nama.value.trim() || 'Nama anda';
    box.querySelector('span').textContent = 'Watak ' + (info ? info.label : '');
    segarBarPratonton(kod);
  }
  /* v15.00: bar pratonton watak melekat (telefon & tablet) dan keterangan avatar dipilih di bawah grid avatar (telefon) */
  function segarBarPratonton(kod) {
    var av = $('pb-av'); if (!av) { return; }
    if (AV) { av.innerHTML = AV.svg(kod || avatarTerpilih(), { saiz: 36, parti: state.parti }); }
    $('pb-nama').textContent = el.nama.value.trim() || 'Nama anda';
    $('pb-parti').textContent = document.documentElement.classList.contains('mula-bebas') ? 'Bebas' : state.parti || 'UMNO';
    [['pb-jawatan', 'm-jawatan'], ['pb-ip', 'm-ip'], ['pb-myr', 'm-myr'], ['pb-ap', 'm-ap']].forEach(function (x) { var d = $(x[1]); if (d && $(x[0]).textContent !== d.textContent) { $(x[0]).textContent = d.textContent; } });
    var kt = $('avatar-ket'), lb = document.querySelector('#avatar-grid input[name="avatar"]:checked'), ds = lb ? lb.closest('.av').querySelector('.av__desc') : null;
    if (kt) { var tx = ds ? (lb.closest('.av').querySelector('.av__nama') || {}).textContent + ': ' + ds.textContent : ''; if (kt.textContent !== tx) { kt.textContent = tx; } }
  }

  function pilihAvatar(kod, manual) {
    avatarState.kod = kod; if (manual) { avatarState.manual = true; }
    var r = el.form.querySelector('input[name="avatar"][value="' + kod + '"]');
    if (r) { r.checked = true; }
    Array.prototype.forEach.call(document.querySelectorAll('#avatar-grid .av'), function (l) {
      l.classList.toggle('is-saran', !avatarState.manual && l.getAttribute('data-kod') === kod);
    });
    setError('avatar'); kemaskiniPratonton();
  }

  function cadangkanAvatar() {
    if (avatarState.manual || !AV || !D) { return; }
    var j = el.form.querySelector('input[name="jantina"]:checked'), u = parseInt(el.umur.value, 10);
    if (!j || !isFinite(u) || u < (state.parti === 'DAP' ? 17 : 18) || u > 100) { return; }
    var dem = D.tentukanDemografi(j.value, u, state.parti);
    if (dem) { pilihAvatar(AV.cadangan(dem, state.parti), false); }
  }

  function binaPemilihAvatar() {
    var grid = $('avatar-grid');
    if (!grid || !AV) { if (grid && grid.parentNode) { grid.parentNode.hidden = true; } return; }
    grid.innerHTML = AV.senarai(state.parti).map(function (a) {
      return '<label class="av" data-kod="' + a.kod + '"><input type="radio" name="avatar" value="' + a.kod + '"' + (a.kod === avatarState.kod ? ' checked' : '') + '>' +
        '<span class="av__box">' + AV.svg(a.kod, { saiz: 72, parti: state.parti }) + '<span class="av__nama">' + a.label + '</span><span class="av__desc">' + a.penerangan + '</span><span class="av__saran">Dicadangkan</span></span></label>';
    }).join('');
    if (!grid.getAttribute('data-terikat')) { grid.setAttribute('data-terikat', '1');
    grid.addEventListener('click', function (ev) { if (ev.target && ev.target.name === 'avatar') { pilihAvatar(ev.target.value, true); } });   // 'click' (bukan 'change') supaya klik pada kad yang sudah dicadangkan pun mengunci pilihan
    Array.prototype.forEach.call(el.form.querySelectorAll('input[name="jantina"]'), function (r) { r.addEventListener('change', cadangkanAvatar); });
    el.umur.addEventListener('input', cadangkanAvatar);
    el.nama.addEventListener('input', kemaskiniPratonton); }
    kemaskiniPratonton();
  }
  binaPemilihAvatar();
  /** v10.5: bina semula watak apabila parti bertukar (bukan-UMNO: tiada Puteri, rupa umum). */
  function segarAvatar() {
    if (!AV || !$('avatar-grid')) { return; }
    if (state.parti !== 'UMNO' && avatarState.kod === 'puteri') { avatarState.kod = 'wanita'; }
    binaPemilihAvatar(); pilihAvatar(avatarState.kod, false); cadangkanAvatar();
  }

  /* ---------- Pilihan sayap / laluan kerjaya (v5.9) ---------- */
  var SYP = window.MyPolitikSayap;
  var sayapState = { kod: 'utama', manual: false };

  function sayapTerpilih() {
    var r = el.form.querySelector('input[name="sayap"]:checked');
    return r ? r.value : sayapState.kod;
  }

  function pilihSayap(kod, manual) {
    sayapState.kod = kod; if (manual) { sayapState.manual = true; }
    var r = el.form.querySelector('input[name="sayap"][value="' + kod + '"]');
    if (r) { r.checked = true; }
    Array.prototype.forEach.call(document.querySelectorAll('#sayap-grid .sy'), function (l) {
      l.classList.toggle('is-saran', !sayapState.manual && l.getAttribute('data-kod') === kod);
    });
    setError('sayap');
  }

  /** Kemas kini kelayakan setiap laluan mengikut jantina dan umur; cadangkan laluan lalai. */
  function kemaskiniSayap() {
    if (!SYP || !$('sayap-grid')) { return; }
    var fsY = $('sayap-grid').closest('fieldset'); if (fsY) { fsY.hidden = /^(BERSAMA|MUDA)$/.test(state.parti); } if (/^(BERSAMA|MUDA)$/.test(state.parti)) { pilihSayap('utama', true); return; }   // v16.15: tiada sayap
    var j = el.form.querySelector('input[name="jantina"]:checked'), u = parseInt(el.umur.value, 10);
    var ok = !!j && isFinite(u) && u >= 18 && u <= 100, kel = ok ? SYP.kelayakan(j.value, u, state.parti) : SYP.kelayakan('', 0, state.parti);
    Array.prototype.forEach.call(document.querySelectorAll('#sayap-grid .sy'), function (l) {
      var k = l.getAttribute('data-kod'), inp = l.querySelector('input'), sy = l.querySelector('.sy__syarat');
      inp.disabled = !kel[k].boleh; sy.textContent = kel[k].boleh ? '' : kel[k].sebab;
      l.style.display = (tanpaPuteri(state.parti) && k === 'puteri') || (k === 'putera' && state.parti !== 'MIC' && state.parti !== 'PPP') ? 'none' : '';         // v8.32: PBB tiada sayap Puteri; v13.3: Putera MIC sahaja
    });
    if (!(kel[sayapState.kod] && kel[sayapState.kod].boleh)) { sayapState.manual = false; }       // pilihan manual tidak lagi sah selepas jantina/umur diubah
    if (!sayapState.manual) { pilihSayap(ok ? SYP.cadangan(j.value, u, state.parti) : 'utama', false); }
  }

  function escS(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function binaPemilihSayap() {
    var grid = $('sayap-grid');
    if (!grid || !SYP) { if (grid && grid.parentNode) { grid.parentNode.hidden = true; } return; }
    grid.innerHTML = SYP.SENARAI.map(function (k) {
      var i = SYP.INFO[k];
      return '<label class="sy" data-kod="' + k + '"><input type="radio" name="sayap" value="' + k + '"' + (k === sayapState.kod ? ' checked' : '') + '>' +
        '<span class="sy__box"><span class="sy__ikon" aria-hidden="true">' + i.ikon + '</span><span class="sy__nama">' + escS(i.nama) + '</span><span class="sy__desc">' + escS(i.ringkas) + '</span>' +
        '<ul class="sy__buff">' + i.kelebihan.map(function (b) { return '<li>' + escS(b) + '</li>'; }).join('') + '</ul>' +
        '<span class="sy__syarat"></span><span class="sy__saran">Dicadangkan</span></span></label>';
    }).join('');
    grid.addEventListener('click', function (ev) { if (ev.target && ev.target.name === 'sayap' && !ev.target.disabled) { pilihSayap(ev.target.value, true); } });
    Array.prototype.forEach.call(el.form.querySelectorAll('input[name="jantina"]'), function (r) { r.addEventListener('change', kemaskiniSayap); });
    el.umur.addEventListener('input', kemaskiniSayap);
    kemaskiniSayap();
  }
  binaPemilihSayap();
  try { var um0 = window.sessionStorage.getItem('myPolitik_umurMula'); if (um0 && el.umur) { el.umur.value = um0; window.sessionStorage.removeItem('myPolitik_umurMula'); cadangkanAvatar(); kemaskiniSayap(); } } catch (e) { /* abaikan */ }   // v5.2: Main Semula bermula umur 18

  /* ---------- Muat data ---------- */
  function ringkasan(h) {
    return fmt(h.jumlah.bahagian) + ' bahagian, ' + fmt(h.jumlah.cawangan) + ' cawangan';
  }

  async function muatData() {
    if (esSW(state.parti)) { return muatDataPBB(); }
    if (state.parti === 'MCA' || state.parti === 'MIC' || state.parti === 'PPP' || state.parti === 'PBRS' || state.parti === 'PAS' || state.parti === 'PKR' || state.parti === 'DAP' || state.parti === 'AMANAH' || state.parti === 'BERSATU' || state.parti === 'BERJASA' || state.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(state.parti)) { return muatDataMCA(state.parti); }                 // v13.1; v13.3: MIC guna pemuat yang sama
    var parti0 = state.parti;                                       // v10.5: abaikan hasil lambat jika parti sudah ditukar
    kosongkanSemua('Memuatkan data...');
    el.submit.disabled = true;
    setStatus('loading', 'Memuatkan data daripada Google Sheets...');
    var url = CFG.sheetCsvUrl || D.CONFIG.SHEET_CSV_URL;
    var h, sen = null;
    try { sen = D.loadSenaraiTab ? await D.loadSenaraiTab({ appsScriptUrl: CFG.appsScriptUrl }) : null; } catch (e) { sen = null; }
    if (state.parti !== parti0) { return; }
    if (sen && sen.tab.length) {                                  // v7.14: Sheet berbilang tab (satu tab = satu negeri)
      state.tab = sen.tab; state.cacheTab = {}; state.data = { negeri: [], bahagian: [] };
      kosongkanSemua();
      isi(el.negeri, 'Pilih negeri', sen.tab.map(function (n) { return { id: n, nama: D.namaNegeriTab(n) }; }), function (n) { return n.nama; });
      setStatus(sen.sumber === 'cache' ? 'cache' : 'sheet', (sen.sumber === 'cache' ? 'Senarai negeri daripada salinan tersimpan' : 'Data langsung daripada Google Sheets') + ' (' + sen.tab.length + ' negeri). Data negeri dimuat apabila dipilih.');
      el.submit.disabled = false;
      return;
    }
    state.tab = null;
    try {
      h = await D.loadPartyData({ url: url, appsScriptUrl: CFG.appsScriptUrl });
      if (state.parti !== parti0) { return; }
    } catch (e) {
      setStatus('fallback', 'Data tidak dapat dimuatkan: ' + (e && e.message ? e.message : e));
      el.retry.hidden = false;
      return;
    }
    state.data = h;
    if (h.source === 'sheet') {
      setStatus('sheet', 'Data langsung daripada Google Sheets (' + ringkasan(h) + ').');
    } else if (h.source === 'cache') {
      setStatus('cache', 'Tiada sambungan ke Google Sheets. Menggunakan salinan tersimpan (' + ringkasan(h) + ').');
    } else {
      setStatus('fallback', 'Tidak dapat menyambung ke Google Sheets, jadi data contoh digunakan (' + ringkasan(h) + ').');   // v14.99: sebab teknikal ke konsol sahaja; butang "Cuba lagi" kelihatan di sebelah
      try { console.warn('Google Sheets:', h.amaran.join(' ') || 'tidak diketahui'); } catch (eW) { /* abaikan */ }
    }
    isiNegeri();
    el.submit.disabled = false;
  }

  /* ---------- v8.32: PBB (Sarawak). Bahagian = DUN, Cawangan = DM; data tempatan data/pbb-sarawak.csv ---------- */
  /** v13.3: kumpulan ahli Cawangan ikut parti. MCA: Puteri digabung ke Wanita. MIC: Putera = anggaran 55% daripada Pemuda (lelaki bawah 30 daripada lelaki bawah 40; ANDAIAN). */
  function kumpulanParti(kg, kodP) {
    if (kodP === 'GAGASAN' || kodP === 'WARISAN' || kodP === 'AMANAH' || kodP === 'BERSATU' || kodP === 'PEJUANG') { kg.langsung = false; return kg; }   // v13.54: Gagasan ada Beliawanis (Puteri)
    if (kodP === 'MIC' || kodP === 'PPP') { kg.putera = Math.round((kg.pemuda || 0) * 0.55); kg.langsung = false; return kg; }
    kg.wanita += kg.puteri; kg.puteri = 0; kg.langsung = false; return kg;
  }
  var HINT_MIC = 'MIC (mod penuh, komponen BN): keahlian untuk warganegara Malaysia keturunan India berumur 18 tahun ke atas (Perkara 7). Kawasan operasi ialah semua 165 kawasan Parlimen Semenanjung; Cawangan ialah Daerah Mengundi (60 hingga 200 ahli). Hanya 10 kerusi Parlimen dan 20 kerusi DUN yang paling ramai pengundi India dalam kuota kerusi MIC. Semua jawatan tinggi mensyaratkan anda sedang menjadi Pengerusi Cawangan. Pemilihan parti setiap 3 tahun bermula 2027. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.';
  /** v14.38: kawasan Sarawak ikut pembahagian kerusi PH Sarawak (js/ph-sarawak.js). */
  function dlmKuota(parti, b, asal) { var X = window.MyPolitikSarawakPH, n = b ? parseInt(b.kod, 10) : 0; return X && n >= 192 && n <= 222 ? X.pemilikPL('P.' + String(n).padStart(3, '0')) === parti : asal; }
  var HINT_PBRS = 'PBRS (mod ringan, komponen BN di Sabah): parti pedalaman Sabah yang memperjuangkan orang asal dan Perjanjian 20 Perkara. Kawasan operasi ialah 7 kawasan Parlimen pedalaman (20 DUN); Cawangan ialah Daerah Mengundi (30 hingga 150 ahli). Kerusi DUN dipertandingkan dalam PRN Sabah, kerusi Parlimen dalam PRU. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.';
  var HINT_PAS = 'PAS (mod penuh, komponen Perikatan Nasional): Cawangan, Kawasan (Yang Dipertua Kawasan) dan Pusat ikut Perlembagaan PAS. Kawasan operasi ialah seluruh Semenanjung, Sabah dan Labuan, serta 8 kawasan Parlimen di Sarawak; Cawangan ialah Daerah Mengundi (sekurang-kurangnya 25 ahli). Pemilihan parti setiap 2 tahun. PN bermula sebagai pembangkang persekutuan, dan memerintah Kelantan, Terengganu, Kedah dan Perlis.';   // v13.31
  var HINT_DAP = 'DAP (mod penuh, komponen Pakatan Harapan): Cawangan, Jawatankuasa Perhubungan Kawasan Parlimen (JPKP), Jawatankuasa Negeri dan Jawatankuasa Tertinggi Pusat (JTP, 30 ahli) ikut Perlembagaan DAP. Kawasan operasi: semua 222 kawasan Parlimen. Kongres Kebangsaan setiap 3 tahun (2028). Ahli boleh berumur 17 tahun; DAPSY untuk ahli 35 tahun ke bawah. Penyelaras JPKP ialah Ahli Parlimen DAP kawasan itu.';   // v13.37
  var HINT_PKR = 'PKR (mod penuh, komponen Pakatan Harapan): Ranting, Cabang dan Majlis Pimpinan Pusat ikut Perlembagaan PKR. Cabang ialah kawasan Parlimen (semua 222 kawasan, termasuk Sabah dan Sarawak); Ranting ialah Daerah Mengundi. Pemilihan parti setiap 3 tahun (2028). Angkatan Muda (AMK) untuk ahli 35 tahun ke bawah. PH memimpin Kerajaan Perpaduan dan Selangor, Pulau Pinang serta Negeri Sembilan.';   // v13.34
  var HINT_BERSATU = 'BERSATU (mod penuh, komponen Perikatan Nasional): Parti Pribumi Bersatu Malaysia, ikut Perlembagaan BERSATU. Bahagian ialah kawasan Parlimen; Cawangan ialah Daerah Mengundi. Ketua, Timbalan dan Naib Ketua Bahagian dipilih oleh ahli di Persidangan Cawangan; Presiden dan Majlis Pimpinan Tertinggi dipilih di Persidangan Bahagian. Sayap Armada (lelaki 35 tahun ke bawah), Srikandi dan Srikandi Muda. Kuota BERSATU dalam PN dan bilangan ahli ialah anggaran permainan. Simulasi permainan.';
  var HINT_AMANAH = 'Amanah (mod penuh, komponen PH): Parti Amanah Negara, ikut Perlembagaan 2022. Kawasan ialah kawasan Parlimen; Cawangan ialah Daerah Mengundi. Sayap AWAN, Pemuda Amanah (40 tahun ke bawah) dan WARDA (35 tahun ke bawah). Konvensyen Nasional memilih 27 ahli JPN, kemudian mesyuarat 44 orang memilih Presiden. Kuota Amanah dalam PH dan bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.';
  var HINT_WARISAN = 'Warisan (mod ringan, tanpa gabungan): parti berbilang kaum yang ditubuhkan pada 2016, pembangkang utama Sabah (25 kerusi DUN). Kawasan operasi ialah Sabah, Labuan dan Semenanjung; Cawangan ialah Daerah Mengundi. Sayap Wira, Wanita dan Wirawati Warisan. Mekanik Pembangkang Utama Sabah: bina Gelombang Warisan dan tumbangkan GRS dalam PRN Sabah. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.';
  var HINT_GRS = {
    GAGASAN: 'Gagasan Rakyat (mod ringan, parti terbesar GRS): parti Ketua Menteri Sabah Hajiji Noor. Bahagian ikut 25 kawasan Parlimen Sabah dan Labuan (pindaan perlembagaan Mei 2026); Cawangan ialah Daerah Mengundi. Sayap Pemuda, Wanita dan Beliawanis. Mekanik Kerajaan Negeri Sabah: jaga Kestabilan Gabungan dan menangi PRN Sabah. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.',
    PBS: 'PBS (mod ringan, komponen GRS): parti tempatan tertua Sabah (1985). Kawasan operasi ialah 10 kawasan Parlimen Kadazandusun-Murut; Cawangan ialah Daerah Mengundi. Kuota kerusi dalam GRS ikut PRN 2025 (andaian). Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.',
    UPKO: 'UPKO (mod ringan, komponen GRS sejak Jun 2026): parti berbilang kaum berpangkalan Kadazandusun-Murut. Kawasan operasi ialah 10 kawasan Parlimen pedalaman dan pantai barat; Cawangan ialah Daerah Mengundi. Kuota kerusi dalam GRS ialah andaian. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.',
    LDP: 'LDP (mod ringan, parti kecil GRS): parti berpangkalan Cina di Sabah. Kawasan operasi ialah 5 kawasan Parlimen bandar; Cawangan ialah Daerah Mengundi. Tiada kerusi tetap: bina Kekuatan Parti dan runding kuota GRS sebelum pilihan raya. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.',
    PHRS: 'PHRS (mod ringan, parti kecil GRS): Parti Harapan Rakyat Sabah, berpangkalan di Tawau. Kawasan operasi ialah 4 kawasan Parlimen pantai timur; Cawangan ialah Daerah Mengundi. Tiada kerusi tetap: bina Kekuatan Parti dan runding kuota GRS sebelum pilihan raya. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.',
    PCS: 'PCS (mod ringan, parti kecil GRS): Parti Cinta Sabah. Kawasan operasi ialah 4 kawasan Parlimen pantai barat selatan; Cawangan ialah Daerah Mengundi. Tiada kerusi tetap: bina Kekuatan Parti dan runding kuota GRS sebelum pilihan raya. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.'
  };
  var HINT_PEJUANG = 'PEJUANG (mod ringan, komponen Perikatan Nasional): Parti Pejuang Tanah Air. Parti kecil dalam PN: kuota bermula dengan kerusi Jerlun dan satu kerusi yang perlu dirunding. Sayap Pejuang Muda, Pejuanita dan Pejuanita Muda. Kawasan operasi dalam permainan ialah semua kawasan Parlimen Semenanjung. Simulasi, bukan data rasmi parti.';   // v16.17
  var HINT_MUDA = 'MUDA (mod ringan, tanpa gabungan): Ikatan Demokratik Malaysia. Tiada cawangan atau sayap: ahli terus berada dalam Bahagian. Perwakilan Bahagian memilih 25 ahli JKEP, kemudian JKEP memilih Presiden. Blok Progresif bersama PSM. Kawasan operasi dalam permainan ialah semua kawasan Parlimen Semenanjung. Simulasi, bukan data rasmi parti.';   // v16.16
  var HINT_BERSAMA = 'BERSAMA (mod ringan, tanpa gabungan): Parti Bersama Malaysia. Tiada cawangan, bahagian atau sayap: semua ahli diurus melalui aplikasi Kancil. Naik pangkat dengan mengumpul Mata Kancil, lulus penilaian calon, dan semua ahli mengundi pemimpin secara digital. Bertanding solo. Kawasan operasi dalam permainan ialah semua kawasan Parlimen Semenanjung. Simulasi, bukan data rasmi parti.';   // v16.15
  var HINT_PSM = 'PSM (mod ringan, tanpa gabungan): Parti Sosialis Malaysia, ditubuhkan 1998 dan didaftarkan 2008. Kawasan operasi ialah semua kawasan Parlimen Semenanjung; Cawangan ialah kawasan DUN. Sayap Pemuda Sosialis dan Wanita Sosialis. Mekanik Parti Kecil: bina Kekuatan Parti melalui kempen isu rakyat, runding pakatan (Kongres Nasional meluluskan) dan jadi penentu kerajaan. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.';   // v14.96
  var HINT_BERJASA = 'BERJASA (mod ringan, tanpa gabungan): parti Islam yang ditubuhkan pada 1977. Kawasan operasi ialah kawasan Parlimen Semenanjung dengan Bumiputera 50% ke atas; Cawangan ialah Daerah Mengundi. Sayap Wanita BERJASA dan ANGKASA (had umur 40). Mekanik Parti Kecil: bina Kekuatan Parti, runding pakatan pilihan raya dan jadi penentu kerajaan. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.';
  var HINT_PPP = 'PPP (mod ringan, komponen BN): parti berbilang kaum. Kawasan operasi ialah 39 kawasan Parlimen Semenanjung yang campuran (tiada kaum melebihi 60%); Cawangan ialah Daerah Mengundi (27 hingga 120 ahli). PPP tiada kerusi tetap dalam BN: bina Pengaruh dalam BN dan tuntut kerusi sebelum PRU. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.';
  var HINT_MCA_SABAH = 'MCA Sabah: kedudukan MCA lemah di Sabah selepas 2018 (kalah semua kerusi yang ditandingi pada PRN 2020 dan 2025). Anda bermula dengan Pemulihan Sabah yang rendah; kuota BN 2 hingga 4 kerusi DUN ikut Pemulihan. Ikut jadual PRN Sabah.';
  var HINT_MIC_SABAH = 'MIC Sabah: 25 cawangan di bandar Sabah dan tiada kuota kerusi (pengundi India kecil). Bantu calon BN, bina Pemulihan Sabah dan berpeluang dilantik Senator. Ikut jadual PRN Sabah.';
  var HINT_MCA = 'MCA (mod penuh, komponen BN): keahlian untuk warganegara Malaysia keturunan Cina berumur 18 tahun ke atas (Perkara 9). Kawasan operasi ialah semua 165 kawasan Parlimen Semenanjung; Cawangan ialah Daerah Mengundi. Hanya 40 kerusi Parlimen dan 90 kerusi DUN yang paling ramai pengundi Cina dalam kuota kerusi MCA. Pemilihan parti diadakan selepas setiap PRU. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.';
  var HINT_PBB = null, HINT_SUPP = 'SUPP (mod ringan): kawasan operasi ialah DUN Cina 25% ke atas (bandar dan separa bandar). Tiada Premier, imbangan blok atau Majlis Tertinggi penuh. Ciri teras: Sokongan Bandar. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.', HINT_PDP = 'PDP (mod ringan): kawasan operasi ialah DUN campuran (tiada kumpulan terbesar melebihi 55%). Tiada Premier, imbangan blok atau Majlis Tertinggi penuh. Ciri teras: Imbangan Kaum Kawasan. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.', HINT_PSB = 'PSB (mod ringan, pembangkang): kawasan operasi ialah DUN yang Melayu/Melanaunya kurang 40%. Parti di luar GPS: tiada Premier, Menteri, kuota atau rundingan GPS. Ciri teras: Naratif Pembangkang. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.', HINT_PRS = 'PRS (mod ringan): kawasan operasi ialah DUN Dayak 60% ke atas. Tiada Premier, imbangan blok atau Majlis Tertinggi penuh. Bilangan ahli ialah anggaran permainan. Simulasi, bukan data rasmi parti.';
  function suaikanBorangParti() {
    if (HINT_PBB === null) { var h0 = $('h-parti'); HINT_PBB = h0 ? h0.textContent : ''; }
    var pbb = esSW(state.parti);
    var la = $('l-ahli'); if (la) { la.textContent = 'Menjadi ahli ' + state.parti + ' sejak'; }
    var sa = $('s-ahli'); if (sa && (state.parti === 'MCA' || state.parti === 'MIC') && sa.value === '0' && !sa.__mcaUbah) { sa.value = '3'; sa.__mcaUbah = true; }      // v13.1: MCA perlu 3 tahun keahlian untuk bertanding (Perkara 120); lalai 3 tahun, boleh ditukar
    var ha = $('h-ahli'); if (ha) { ha.hidden = state.parti !== 'UMNO'; }
    var fd = el.dun && el.dun.closest ? el.dun.closest('.field') : null; if (fd) { fd.hidden = pbb; }
    var tb = $('t-bahagian'), tc = $('t-cawangan'), hp = $('h-parti');
    if (tb) { tb.textContent = pbb ? 'Bahagian (DUN)' : 'Bahagian (Parlimen)'; }
    if (tc) { tc.textContent = pbb || state.parti === 'MCA' || state.parti === 'MIC' || state.parti === 'PPP' || state.parti === 'PBRS' || state.parti === 'PAS' || state.parti === 'PKR' || state.parti === 'DAP' || state.parti === 'AMANAH' || state.parti === 'BERSATU' || state.parti === 'BERJASA' || state.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(state.parti) ? 'Cawangan (Daerah Mengundi)' : 'Cawangan (Lokaliti)'; }
    if (hp) { hp.hidden = !pbb && state.parti !== 'MCA' && state.parti !== 'MIC' && state.parti !== 'PPP' && state.parti !== 'PBRS' && state.parti !== 'PAS' && state.parti !== 'PKR' && state.parti !== 'DAP' && state.parti !== 'AMANAH' && state.parti !== 'BERSATU' && state.parti !== 'BERJASA' && state.parti !== 'PSM' && !/^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(state.parti); }
    var fb = $('f-blok'); if (fb) { fb.hidden = state.parti !== 'PBB'; }
    var fk = $('f-komPBS'); if (fk) { fk.hidden = state.parti !== 'PBS'; }   // v13.65
    var fpb = $('f-pas-bidang'), fpj = $('f-pas-jenis'); if (fpb) { fpb.hidden = state.parti !== 'PAS'; } if (fpj) { fpj.hidden = state.parti !== 'PAS'; }   // v13.32: PAS Fasa 2
    if (hp && state.parti === 'MCA') { hp.textContent = HINT_MCA; }
    if (hp && state.parti === 'MIC') { hp.textContent = HINT_MIC; }
    if (hp && state.parti === 'PPP') { hp.textContent = HINT_PPP; }
    if (hp && state.parti === 'PBRS') { hp.textContent = HINT_PBRS; }
    if (hp && state.parti === 'PAS') { hp.textContent = HINT_PAS; }
    if (hp && state.parti === 'PKR') { hp.textContent = HINT_PKR; }
    if (hp && state.parti === 'DAP') { hp.textContent = HINT_DAP; }
    if (hp && state.parti === 'AMANAH') { hp.textContent = HINT_AMANAH; }
    if (hp && state.parti === 'BERSATU') { hp.textContent = HINT_BERSATU; }
    var fbj = $('f-bersatu-jenis'); if (fbj) { fbj.hidden = state.parti !== 'BERSATU'; }   // v13.89: Ahli Biasa / Ahli Bersekutu (Fasal 7)
    if (hp && state.parti === 'BERJASA') { hp.textContent = HINT_BERJASA; }
    if (hp && state.parti === 'PEJUANG') { hp.textContent = HINT_PEJUANG; }   // v16.17
    if (hp && state.parti === 'MUDA') { hp.textContent = HINT_MUDA; }   // v16.16
    if (hp && state.parti === 'BERSAMA') { hp.textContent = HINT_BERSAMA; }   // v16.15
    if (hp && state.parti === 'PSM') { hp.textContent = HINT_PSM; }   // v14.96
    if (hp && HINT_GRS[state.parti]) { hp.textContent = HINT_GRS[state.parti]; }
    if (hp && state.parti === 'WARISAN') { hp.textContent = HINT_WARISAN; }
    if (hp && pbb) { hp.textContent = state.parti === 'PRS' ? HINT_PRS : state.parti === 'SUPP' ? HINT_SUPP : state.parti === 'PDP' ? HINT_PDP : state.parti === 'PSB' ? HINT_PSB : HINT_PBB; }
    if (typeof kemaskiniSayap === 'function') { kemaskiniSayap(true); }
    if (typeof segarAvatar === 'function') { segarAvatar(); }
    kemasTakwimIndex(state.parti);
  }
  /* v14.99: kad "Cara bermain" dan panel "Takwim setahun" mengikut takwim parti dipilih (js/calendar.js dimuat malas bagi parti bukan UMNO).
     Bulan diletak dalam elemen data-jenama-skip supaya peta bulan js/parti.js tidak menukarnya kali kedua. */
  var TAKWIM_UMNO = [{ kod: 'akar_umbi', mula: 1, tamat: 3 }, { kod: 'cawangan', mula: 4, tamat: 5 }, { kod: 'bahagian', mula: 6, tamat: 6 }, { kod: 'antara', mula: 7, tamat: 8 }, { kod: 'pau', mula: 9, tamat: 9 }, { kod: 'pasca_pau', mula: 10, tamat: 12 }];
  var TAKWIM_GAYA = { akar_umbi: ['#2ECC71', 'Akar umbi & bina pengaruh'], cawangan: ['#4DA3FF', 'Mesyuarat & pemilihan Cawangan'], bahagian: ['#F2B705', 'Mesyuarat & pemilihan Bahagian'],
    antara: ['#9AA0AE', 'Antara musim'], pau: ['#E8344F', 'Perhimpunan Agung (PAU) & Pusat'], pasca_pau: ['#A78BFA', 'Pasca-PAU & khidmat masyarakat'] };
  function julatBulan(f) { return f.mula === f.tamat ? String(f.mula) : f.mula + '\u2013' + f.tamat; }
  function lukisTakwimIndex(fasa) {
    var ft = fasa.filter(function (f) { return f.mula > 0 && TAKWIM_GAYA[f.kod]; });
    var cari = function (k) { return ft.filter(function (f) { return f.kod === k; })[0] || null; };
    var mt = $('mini-takwim'), lg = $('mini-legend');
    if (mt) { var sel = ''; for (var b = 1; b <= 12; b++) { var fb = ft.filter(function (f) { return b >= f.mula && b <= f.tamat; })[0]; sel += '<i style="--c:' + (fb ? TAKWIM_GAYA[fb.kod][0] : '#9AA0AE') + '">' + b + '</i>'; } mt.innerHTML = sel; }
    if (lg) { var dilihat = {}; lg.innerHTML = ft.filter(function (f) { if (f.kod === 'antara') { if (dilihat.antara) { return false; } dilihat.antara = true; } return true; }).map(function (f) {
      var jl = f.kod === 'antara' ? ft.filter(function (x) { return x.kod === 'antara'; }).map(function (x) { return 'B' + julatBulan(x); }).join(', ') : 'B' + julatBulan(f);
      return '<li style="--c:' + TAKWIM_GAYA[f.kod][0] + '"><b></b><span data-jenama-skip data-i18n-skip>' + jl + '</span>' + escS(TAKWIM_GAYA[f.kod][1]) + '</li>'; }).join(''); }
    var ak = cari('akar_umbi') || cari('pasca_pau'), c = cari('cawangan'), bh = cari('bahagian'), pa = cari('pau'), hp = document.querySelectorAll('.howto p');
    /* v15.01: perenggan dibina semula (nod baharu) supaya penjenamaan parti dan terjemahan EN berjalan seperti legenda (nod lama EN tidak dijenamakan semula) */
    var sp = function (k, t) { return '<span class="howto__bln" data-jenama-skip data-takwim="' + k + '">' + t + '</span>'; };
    if (hp.length === 3 && ak && !c && bh && pa) {                            // v16.16: MUDA: tiada musim Cawangan
      [sp('akar', 'Bulan ' + julatBulan(ak) + ':') + ' turun ke akar umbi, kumpul IP dan sokongan ahli.', sp('musim', 'Bulan ' + julatBulan(bh) + ':') + ' pemilihan Bahagian dan perwakilan.', 'Tahun pemilihan: perwakilan memilih 25 ahli JKEP, kemudian JKEP memilih Presiden, <span data-jenama-skip data-takwim="pau">bulan ' + pa.mula + '</span>.'].forEach(function (h, i) { hp[i].innerHTML = h; });
    }
    if (hp.length === 3 && ak && !c && !bh && pa) {                                  // v16.15: BERSAMA: tiada musim Cawangan / Bahagian
      [sp('akar', 'Bulan ' + julatBulan(ak) + ':') + ' kumpul Mata Kancil melalui tugasan aplikasi.', 'Naik pangkat ikut Mata Kancil: Sukarelawan, Pasukan Tugas, kemudian Bakal Calon.', 'Tahun undi digital: semua ahli memilih pemimpin dalam Konvensyen <span data-jenama-skip data-takwim="pau">bulan ' + pa.mula + '</span>.'].forEach(function (h, i) { hp[i].innerHTML = h; });
    }
    if (hp.length === 3 && ak && c && bh && pa) {
      var h1 = sp('akar', 'Bulan ' + julatBulan(ak) + ':') + ' turun ke akar umbi, kumpul IP dan sokongan ahli.',
        h2 = sp('musim', 'Bulan ' + julatBulan({ mula: c.mula, tamat: Math.max(c.tamat, bh.tamat) }) + ':') + ' pemilihan Cawangan dan Bahagian, termasuk Sayap.',
        h3 = 'Tahun pemilihan: rebut kerusi Pusat hingga Presiden, kemudian Perhimpunan Agung (PAU) <span data-jenama-skip data-takwim="pau">bulan ' + pa.mula + '</span>.';
      [h1, h2, h3].forEach(function (h, i) { hp[i].innerHTML = h; });
    }
  }
  function kemasTakwimIndex(kod) {
    if (!$('mini-legend')) { return; }
    if (!kod || kod === 'UMNO') { lukisTakwimIndex(TAKWIM_UMNO); return; }
    muatSkrip('js/calendar.js').then(function () {
      if (state.parti !== kod) { return; }
      var K = window.MyPolitikCalendar, cf = K && K.takwimParti ? K.takwimParti(kod) : null;
      lukisTakwimIndex(cf ? cf.FASA : TAKWIM_UMNO);
    });
  }
  /** v9.0: cadangkan blok (Bumiputera/Pesaka) mengikut majoriti etnik DUN; pilihan manual dihormati. */
  function cadangBlok() {
    var SW = window.MyPolitikSarawak, info = state.dunData && state.bahagian ? state.dunData[parseInt(state.bahagian.kod, 10)] : null;
    if (!state.blokManual) { state.blok = SW && info ? SW.blokLalai(info) : 'bumiputera'; }
    var r = el.form.querySelector('input[name="blokPBB"][value="' + state.blok + '"]'); if (r) { r.checked = true; }
  }
  /** v13.65: cadangkan komuniti PBS mengikut Parlimen (js/struktur.js komunitiLalai); pilihan manual dihormati. */
  function cadangKomuniti() {
    var St = window.MyPolitikStruktur, kod = state.bahagian ? state.bahagian.kod : null;
    if (!state.komManual) { state.komuniti = St && St.komunitiLalai ? St.komunitiLalai(kod) : 'bbi'; }
    var r = el.form.querySelector('input[name="komunitiPBS"][value="' + (state.komuniti || 'bbi') + '"]'); if (r) { r.checked = true; }
  }
  Array.prototype.forEach.call(el.form.querySelectorAll('input[name="komunitiPBS"]'), function (r) { r.addEventListener('change', function () { if (r.checked) { state.komuniti = r.value; state.komManual = true; } }); });
  Array.prototype.forEach.call(el.form.querySelectorAll('input[name="blokPBB"]'), function (r) { r.addEventListener('change', function () { if (r.checked) { state.blok = r.value; state.blokManual = true; } }); });
  /** v10.5.1: muat js/data-sarawak.js (skrip, berfungsi walaupun fetch disekat) sekali sahaja. */
  var terbenamJanji = null;
  function muatDataTerbenam() {
    if (window.MyPolitikDataSarawak) { return Promise.resolve(window.MyPolitikDataSarawak); }
    if (!terbenamJanji) { terbenamJanji = new Promise(function (ok) { var sc = document.createElement('script'); sc.src = 'js/data-sarawak.js'; sc.onload = function () { ok(window.MyPolitikDataSarawak || null); }; sc.onerror = function () { ok(null); }; document.head.appendChild(sc); }); }
    return terbenamJanji;
  }
  async function muatDataPBB() {
    kosongkanSemua('Memuatkan data...');
    el.submit.disabled = true; el.retry.hidden = true; state.tab = null;
    var parti1 = state.parti;
    setStatus('loading', 'Memuatkan data PBB Sarawak...');
    try {
      var teksCsv = null, kodP = state.parti.toLowerCase();
      try { var res = await fetch(PT.info(state.parti).data, { cache: 'no-cache' }); if (!res.ok) { throw new Error('HTTP ' + res.status); } teksCsv = await res.text(); }
      catch (eF) { var emb = await muatDataTerbenam(); if (emb && emb.csv[kodP]) { teksCsv = emb.csv[kodP]; } else { throw eF; } }      // v10.5.1: fetch gagal (cth. buka dari folder) -> guna data terbenam
      var h = D.rowsToHierarchy(D.teksKeBaris(teksCsv));
      h.bahagian.forEach(function (b) { b.cawangan.forEach(function (c) { if (c.kumpulan) { c.kumpulan.wanita += c.kumpulan.puteri; c.kumpulan.puteri = 0; c.kumpulan.langsung = false; } }); });   // PBB tiada Puteri
      if (state.parti !== parti1) { return; }
      state.data = h;
      try { var rd = await fetch('data/pbb-dun.json', { cache: 'no-cache' }); state.dunData = rd.ok ? await rd.json() : null; } catch (e2) { state.dunData = null; }      // v8.33
      if (!state.dunData) { var emb2 = await muatDataTerbenam(); state.dunData = emb2 ? emb2.dun : null; }
      if (state.parti !== parti1) { return; }
    } catch (e) {
      setStatus('fallback', 'Data PBB tidak dapat dimuatkan: ' + (e && e.message ? e.message : e)); el.retry.hidden = false; return;
    }
    setStatus('sheet', 'Data PBB Sarawak (' + ringkasan(state.data) + '). Bilangan ahli ialah anggaran permainan.');
    isiNegeri();
    el.negeri.value = 'sarawak'; el.negeri.dispatchEvent(new Event('change'));
    el.submit.disabled = false;
  }
  /* ---------- v13.1: MCA (Semenanjung). Bahagian = kawasan Parlimen, DUN, Cawangan = Daerah Mengundi; data tempatan data/mca-semenanjung.csv ---------- */
  /* v14.98: data kawasan parti (js/*-data.js, ~420 KB) dimuat hanya apabila parti dipilih, bukan semasa halaman dibuka. */
  var SKRIP_PARTI = { MCA: ['js/mca-data.js'], MIC: ['js/mic-data.js'], PPP: ['js/ppp-data.js'], BERJASA: ['js/berjasa-data.js'], PSM: ['js/psm-data.js'], BERSAMA: ['js/bersama-data.js'], MUDA: ['js/muda-data.js'], PEJUANG: ['js/pejuang-data.js'], WARISAN: ['js/warisan-data.js'],
    AMANAH: ['js/amanah-data.js', 'js/ph-sarawak.js'], BERSATU: ['js/bersatu-data.js'], PBRS: ['js/pbrs-data.js'], PAS: ['js/pas-data.js'], PKR: ['js/pkr-data.js', 'js/ph-sarawak.js'], DAP: ['js/dap-data.js', 'js/ph-sarawak.js'],
    GAGASAN: ['js/grs-data.js'], PBS: ['js/grs-data.js'], UPKO: ['js/grs-data.js'], LDP: ['js/grs-data.js'], PHRS: ['js/grs-data.js'], PCS: ['js/grs-data.js'] };
  var skripDimuat = {};
  function muatSkrip(src) {
    if (!skripDimuat[src]) {
      if (document.querySelector('script[src="' + src + '"]')) { skripDimuat[src] = Promise.resolve(); }
      else { skripDimuat[src] = new Promise(function (ok) { var s = document.createElement('script'); s.src = src; s.onload = function () { ok(); }; s.onerror = function () { delete skripDimuat[src]; ok(); }; document.body.appendChild(s); }); }
    }
    return skripDimuat[src];
  }
  function muatSkripParti(kodP) { return Promise.all((SKRIP_PARTI[kodP] || []).map(muatSkrip)); }
  window.NusaMuatSkripParti = muatSkripParti;
  async function muatDataMCA(kodP) {
    kodP = kodP === 'MIC' || kodP === 'PPP' || kodP === 'PBRS' || kodP === 'PAS' || kodP === 'PKR' || kodP === 'DAP' || kodP === 'AMANAH' || kodP === 'BERSATU' || kodP === 'BERJASA' || kodP === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(kodP) ? kodP : 'MCA';
    kosongkanSemua('Memuatkan data...');
    el.submit.disabled = true; el.retry.hidden = true; state.tab = null;
    setStatus('loading', 'Memuatkan data ' + kodP + '...');
    try {
      await muatSkripParti(kodP);                                                            // v14.98: data kawasan parti dimuat secara malas
      var res = await fetch(PT.info(kodP).data, { cache: 'no-cache' }); if (!res.ok) { throw new Error('HTTP ' + res.status); }
      var h = D.rowsToHierarchy(D.teksKeBaris(await res.text()));
      h.bahagian.forEach(function (b) { b.cawangan.forEach(function (c) { if (c.kumpulan) { kumpulanParti(c.kumpulan, kodP); } }); });   // MCA tiada Puteri; MIC ada Puteri dan Putera
      if (state.parti !== kodP) { return; }
      state.data = h;
    } catch (e) { setStatus('fallback', 'Data ' + kodP + ' tidak dapat dimuatkan: ' + (e && e.message ? e.message : e)); el.retry.hidden = false; return; }
    setStatus('sheet', 'Data ' + kodP + (kodP === 'PKR' || kodP === 'DAP' ? ' seluruh Malaysia' : kodP === 'PAS' ? ' Semenanjung, Sabah, Labuan dan Sarawak' : kodP === 'MCA' || kodP === 'MIC' ? ' Semenanjung dan Sabah' : kodP === 'AMANAH' || kodP === 'BERSATU' ? ' Semenanjung, Sabah dan Labuan' : kodP === 'WARISAN' ? ' Sabah, Labuan dan Semenanjung' : kodP === 'GAGASAN' ? ' Sabah dan Labuan' : /^(PBS|UPKO|LDP|PHRS|PCS|PBRS)$/.test(kodP) ? ' Sabah' : ' Semenanjung') + ' (' + ringkasan(state.data) + '). Bilangan ahli ialah anggaran permainan.');
    isiNegeri();
    el.submit.disabled = false;
  }
  var selParti = $('s-parti');
  if (selParti) {
    selParti.addEventListener('change', function () {
      var v = selParti.value; if (PT && !PT.sah(v)) { v = 'UMNO'; }
      state.parti = v; state.blok = null; state.blokManual = false; state.komuniti = null; state.komManual = false; if (PT) { PT.tetapPilihan(v); }
      suaikanBorangParti(); muatData();
    });
    var fLal = $('f-laluan'), sWil = $('s-wilayah');   // v16.41 (baris 137): mula sebagai calon Bebas; data kawasan UMNO / PBB digunakan
    if (fLal && sWil) {
      var lalUbah = function () {
        var vL = el.form.querySelector('input[name="laluan"]:checked').value, b = vL !== 'parti', pf = b && vL !== 'bebas'; document.documentElement.classList.toggle('mula-bebas', b); document.documentElement.classList.toggle('mula-pro', pf); if ($('h-laluan-pro')) { $('h-laluan-pro').hidden = !pf; $('h-pelajar').hidden = vL !== 'pelajar'; $('h-profesional').hidden = vL !== 'profesional'; } if (pf) { el.umur.value = vL === 'pelajar' ? '19' : '24'; setError('umur'); } $('f-parti').hidden = b; $('f-wilayah').hidden = !b; $('h-laluan').hidden = vL !== 'bebas';
        var v = b ? sWil.value : selParti.value; if (v !== state.parti) { state.parti = v; state.blok = null; state.blokManual = false; state.komuniti = null; state.komManual = false; if (PT) { PT.tetapPilihan(v); } suaikanBorangParti(); muatData(); } if (b) { selParti.value = v; } if (typeof segarBarPratonton === 'function') { segarBarPratonton(); }
      };
      fLal.addEventListener('change', lalUbah); sWil.addEventListener('change', lalUbah);
    }
    try {                                                                                    // v12.0: parti dipilih daripada cip poster di menu utama (selepas muat semula slot)
      var pMula = window.sessionStorage.getItem('nusa_parti_mula');
      if (pMula && (!PT || PT.sah(pMula))) { window.sessionStorage.removeItem('nusa_parti_mula'); if (selParti.value !== pMula) { selParti.value = pMula; selParti.dispatchEvent(new Event('change')); } }
    } catch (ePM) { /* abaikan */ }
  }

  el.retry.addEventListener('click', function () { if (esSW(state.parti)) { muatDataPBB(); } else if (state.parti === 'MCA' || state.parti === 'MIC' || state.parti === 'PPP' || state.parti === 'PBRS' || state.parti === 'PAS' || state.parti === 'PKR' || state.parti === 'DAP' || state.parti === 'AMANAH' || state.parti === 'BERSATU' || state.parti === 'BERJASA' || state.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(state.parti)) { muatDataMCA(state.parti); } else if (state.tab && el.negeri.value) { pilihNegeriTab(); } else { muatData(); } });

  /* ---------- Padam ralat sebaik pengguna membetulkan medan ---------- */
  el.nama.addEventListener('input', function () { if (el.nama.value.trim().length >= 3) { setError('nama'); } });
  el.umur.addEventListener('input', function () {
    var u = parseInt(el.umur.value, 10);
    if (isFinite(u) && u >= 18 && u <= 60) { setError('umur'); }
  });
  Array.prototype.forEach.call(el.form.querySelectorAll('input[name="jantina"]'), function (r) {
    r.addEventListener('change', function () { setError('jantina'); });
  });

  /* ---------- Pengesahan dan hantar ---------- */
  function sahkan() {
    var salah = [], nama = el.nama.value.trim();
    var jantinaEl = el.form.querySelector('input[name="jantina"]:checked');
    var umur = parseInt(el.umur.value, 10), lalV = (el.form.querySelector('input[name="laluan"]:checked') || {}).value;

    setError('nama'); setError('jantina'); setError('umur');
    setError('negeri'); setError('bahagian'); setError('dun'); setError('cawangan');

    if (nama.length < 3) { setError('nama', 'Masukkan nama sekurang-kurangnya 3 huruf.'); salah.push(el.nama); }
    if (!jantinaEl) { setError('jantina', 'Pilih jantina.'); salah.push(el.form.querySelector('input[name="jantina"]')); }
    var umurMin = state.parti === 'DAP' ? 17 : 18;   // v13.37: DAP umur minimum ahli 17 tahun (Fasal III.2)
    if (!isFinite(umur) || umur < umurMin || umur > (LOMPAT ? 120 : 60)) { setError('umur', umurMin === 17 ? 'Umur permulaan mesti antara 17 dan 60 tahun.' : 'Umur permulaan mesti antara 18 dan 60 tahun.'); salah.push(el.umur); }
    else if (lalV === 'pelajar' && umur > 25) { setError('umur', 'Pelajar bermula pada umur 18 hingga 25 tahun.'); salah.push(el.umur); }   // v16.49
    else if (lalV === 'profesional' && (umur < 22 || umur > 45)) { setError('umur', 'Profesional bermula pada umur 22 hingga 45 tahun.'); salah.push(el.umur); }
    if (!state.negeri) { setError('negeri', 'Pilih negeri.'); salah.push(el.negeri); }
    else if (!state.bahagian) { setError('bahagian', 'Pilih bahagian.'); salah.push(el.bahagian); }
    else if (!state.dun) { setError('dun', 'Pilih DUN.'); salah.push(el.dun); }
    else if (!state.cawangan) { setError('cawangan', 'Pilih cawangan.'); salah.push(el.cawangan); }

    if (salah.length) { salah[0].focus(); return null; }
    return { nama: nama, jantina: jantinaEl.value, umur: umur };
  }

  el.form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    el.formError.textContent = '';
    var v = sahkan();
    if (!v) { return; }

    var demografik = D.tentukanDemografi(v.jantina, v.umur, state.parti);
    if (!demografik) { setError('umur', 'Umur dan jantina tidak sah.'); el.umur.focus(); return; }

    var ahliEl = document.getElementById('s-ahli');
    var pdEl = document.getElementById('s-pendidikan');                                          // v13.13
    var bdEl = $('s-bidang'), jaEl = $('s-jenis-ahli'), jbEl = $('s-jenis-ahli-bersatu');
    var profil = S.buildPlayerProfile({ modalMula: $('s-modal') ? $('s-modal').value : null, pendidikan: pdEl ? pdEl.value : null, bidang: state.parti === 'PAS' && bdEl ? bdEl.value : null, keahlianJenis: state.parti === 'PAS' && jaEl ? jaEl.value : state.parti === 'BERSATU' && jbEl ? jbEl.value : null, parti: state.parti, blokPBB: state.parti === 'PBB' ? (state.blok || 'bumiputera') : null, komunitiPBS: state.parti === 'PBS' ? (state.komuniti || 'bbi') : null, dunInfo: esSW(state.parti) && state.dunData && state.bahagian ? state.dunData[parseInt(state.bahagian.kod, 10)] : null, nama: v.nama, demografik: demografik, cawangan: state.cawangan, avatar: avatarTerpilih(), sayap: sayapTerpilih(), difficultyLevel: (el.form.querySelector('input[name="kesukaran"]:checked') || {}).value, careerBackground: (el.form.querySelector('input[name="kerjaya"]:checked') || {}).value, tahunAhli: ahliEl ? ahliEl.value : 0 });
    var lalEl = el.form.querySelector('input[name="laluan"]:checked'); if (!LOMPAT && lalEl && lalEl.value !== 'parti' && window.MyPolitikKhidmat) { window.MyPolitikKhidmat.mulakan(profil); if (/^(pelajar|profesional)$/.test(lalEl.value) && window.MyPolitikProfesional) { window.MyPolitikProfesional.mulakan(profil, lalEl.value); } }   // v16.41 (baris 137)
    if (!LOMPAT && window.MyPolitikKeluargaPolitik) { window.MyPolitikKeluargaPolitik.mulakan(profil); }   // v16.59 (baris 193)
    var ktEl = $('s-keturunan');   // v14.93: Keturunan (js/kerabat.js)
    if (ktEl && ktEl.value === 'kerabat' && window.MyPolitikKerabat) { var kbB = window.MyPolitikKerabat.dariBorang(profil); if (!kbB) { el.formError.textContent = 'Kerabat Diraja hanya untuk watak Melayu di negeri beraja (Perlis, Kedah, Kelantan, Terengganu, Perak, Pahang, Selangor, Negeri Sembilan, Johor).'; return; } profil.kerabat = kbB; }
    if (LOMPAT && window.MyPolitikLompat) { var lamaLp = S.loadPlayer(); if (lamaLp && lamaLp.lompatTertunda) { profil = window.MyPolitikLompat.gabung(lamaLp, profil); } }   // v13.51: lompat parti
    var hasil = S.savePlayer(profil);
    if (!hasil.ok) { el.formError.textContent = hasil.ralat; return; }

    el.submit.disabled = true;
    el.submit.textContent = 'Mendaftar...';
    window.location.assign(DASHBOARD_URL);
  });

  /* ---------- v13.51: mod Lompat Parti (dari dashboard; js/lompat.js) ---------- */
  var LOMPAT = null;
  try { var pLp = S.loadPlayer(); if (pLp && pLp.lompatTertunda && window.MyPolitikLompat) { LOMPAT = pLp; } } catch (eLp) { LOMPAT = null; }
  function tungguPilihan(sel, n) { return new Promise(function (ok) { var t0 = Date.now(); (function cuba() { if (sel && sel.options.length > 1) { return ok(true); } if (Date.now() - t0 > (n || 6000)) { return ok(false); } setTimeout(cuba, 120); })(); }); }
  function pilihIkutNama(sel, nama) {
    if (!sel || !nama) { return false; }
    var x = String(nama).toLowerCase().trim(), o = Array.prototype.filter.call(sel.options, function (op) { return op.value && op.textContent.toLowerCase().trim() === x; })[0]
      || Array.prototype.filter.call(sel.options, function (op) { return op.value && op.textContent.toLowerCase().indexOf(x) >= 0; })[0];
    if (!o) { return false; }
    sel.value = o.value; sel.dispatchEvent(new Event('change')); return true;
  }
  if (LOMPAT && $('f-laluan')) { $('f-laluan').hidden = true; }   // v16.41
  if (LOMPAT && selParti) {
    var keLp = LOMPAT.lompatTertunda.ke, namaLp = PT && PT.info ? (PT.info(keLp).nama || keLp) : keLp;
    var umurLp = (parseInt(LOMPAT.demografik && LOMPAT.demografik.umur, 10) || 30) + Math.max(0, (parseInt(LOMPAT.tahun, 10) || 2026) - 2026);
    var banLp = document.createElement('div'); banLp.className = 'info lompat-banner';
    var jpLp = !!LOMPAT.lompatTertunda.jemput; banLp.innerHTML = '<p><b>' + (jpLp ? '🤝 Sertai ' : '🔀 Lompat ke ') + namaLp + '</b></p><p>Pilih cawangan baharu anda. Nama, jantina, umur, Dana, harta, gelaran dan trofi kekal.</p><button type="button" class="btn btn--ghost btn--sm" id="lp-batal">' + (jpLp ? 'Batal' : 'Batal lompat parti') + '</button>';
    el.form.insertBefore(banLp, el.form.firstChild); setTimeout(function () { try { banLp.scrollIntoView({ block: 'start' }); } catch (eS) { /* abaikan */ } }, 300);
    $('lp-batal').addEventListener('click', function () { window.MyPolitikLompat.batal(); window.location.assign(DASHBOARD_URL); });
    el.nama.value = LOMPAT.nama; el.nama.readOnly = true;
    var pdLp = $('s-pendidikan'); if (pdLp && LOMPAT.pendidikan && LOMPAT.pendidikan.tahap) { pdLp.value = LOMPAT.pendidikan.tahap; pdLp.disabled = true; }   // pendidikan kekal
    el.umur.value = String(umurLp); el.umur.readOnly = true;
    Array.prototype.forEach.call(el.form.querySelectorAll('input[name="jantina"]'), function (r) { r.checked = r.value === String((LOMPAT.demografik && LOMPAT.demografik.jantina) || '').charAt(0).toUpperCase(); r.disabled = !r.checked; });
    selParti.value = keLp; selParti.disabled = true;
    state.parti = keLp; state.blok = null; state.blokManual = false; if (PT) { PT.tetapPilihan(keLp); }
    suaikanBorangParti();
    var ahLp = $('s-ahli'); if (ahLp) { ahLp.value = '0'; if (ahLp.options[0]) { ahLp.options[0].textContent = 'Ahli baharu (' + (parseInt(LOMPAT.tahun, 10) || 2026) + ')'; } ahLp.disabled = true; }   // v15.15: lompat = ahli baharu tahun semasa permainan (dahulu '2026')
    Promise.resolve(muatData()).then(function () { return tungguPilihan(el.negeri); }).then(function () {
      if (!pilihIkutNama(el.negeri, LOMPAT.negeri)) { return; }
      return tungguPilihan(el.bahagian).then(function () { if (pilihIkutNama(el.bahagian, LOMPAT.bahagian)) { return tungguPilihan(el.dun).then(function () { pilihIkutNama(el.dun, LOMPAT.dun); }); } });
    });
  }

  /* ---------- Pemain sedia ada ---------- */
  function semakPemain() {
    if (LOMPAT) { el.resume.hidden = true; return; }                     // v13.51: mod lompat parti
    var p = S.loadPlayer();
    if (!p) { el.resume.hidden = true; return; }
    el.resumeText.textContent = p.nama + ', ' + p.jawatan + ' Cawangan ' + p.cawangan + ' (' + p.bahagian + ', ' + p.negeri + ')';
    el.resume.hidden = false;
  }

  el.resumeNew.addEventListener('click', function () {
    var Sl = window.MyPolitikSlot;                                   // v5.4: guna slot kosong supaya watak sedia ada tidak terpadam
    if (Sl) {
      var k = Sl.slotKosong();
      if (k && k !== Sl.aktif() && Sl.aktifkan(k).ok) { window.location.reload(); return; }
      if (!k && !window.confirm('Semua slot penuh. Padam watak di slot ' + Sl.aktif() + ' dan daftar watak baharu?')) { return; }
    }
    S.clearPlayer();
    el.resume.hidden = true;
    el.nama.focus();
  });

  /* ---------- Mula ---------- */
  function segerakNilaiMula() {
    var d = S.DEFAULTS;
    $('m-jawatan').textContent = d.jawatan;
    $('m-ip').textContent = fmt(d.ip);
    $('m-myr').textContent = 'RM ' + fmt(d.myr);
    $('m-ap').textContent = fmt(d.ap);
    $('m-tahun').textContent = d.tahun;
    segarBarPratonton();
  }

  segerakNilaiMula();
  semakPemain();
  if (PT && !S.loadPlayer()) { PT.tetapPilihan('UMNO'); }
  muatData();
})();


/* ==========================================================================
   PENGAWAL DASHBOARD (dashboard.html)
   Menggabungkan: save.js, ordinaryMember.js, incumbent.js, election.js,
   meeting.js, map.js. Semua keadaan dibaca daripada localStorage
   ('myPolitik_player') dan UI dilukis semula pada setiap perubahan profil.
   ========================================================================== */
(function () {
  'use strict';
  function tanpaStr(p) { return !!(p && p.parti === 'BERSAMA'); }   // v16.15: parti tanpa cawangan / bahagian / sayap
  function esSW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  function tanpaPuteri(k) { return esSW(k) || k === 'MCA' || k === 'PBRS' || k === 'PAS' || k === 'PKR' || k === 'DAP' || k === 'PSM' || k === 'BERSAMA' || k === 'MUDA' || /^(PBS|UPKO|LDP|PHRS|PCS)$/.test(k); }                      // v13.1: MCA juga tiada sayap Puteri
  if (!document.getElementById('btn-tahun')) { return; }

  var W = window, S = W.MyPolitikSave, D = W.MyPolitikData, O = W.MyPolitikOrdinaryMember,
      I = W.MyPolitikIncumbent, J = W.MyPolitikJawatan, E = W.MyPolitikElection, M = W.MyPolitikMeeting, MAP = W.MyPolitikMap, ET = W.MyPolitikEtika, WK = W.MyPolitikWatak, HY = W.MyPolitikHayat, ST = W.MyPolitikStres, K = W.MyPolitikCalendar, EV = W.MyPolitikEvents, TUT = W.MyPolitikTutorial, LAT = W.MyPolitikLatihan;
  var SYP = W.MyPolitikSayap, BLK = W.MyPolitikBlok, MIS = W.MyPolitikMisi;
  function PUIh(p, jenis) { var u = W.NusaPRU_UI; return u && u.kad ? u.kad(p, jenis) : ''; }
  function musimPR(p) { var u = W.NusaPRU_UI; return !!(u && u.musim && u.musim(p)); }                    // v7.10: tab khas Pilihan Raya                      // v7.3: kad PRU/PRN & Kabinet (js/pru-ui.js)                          // v6.5/v6.6 (Dashboard)
  var CFG = W.MYPOLITIK_CONFIG || {};
  var INDEX_URL = CFG.indexUrl || 'index.html';

  function $(id) { return document.getElementById(id); }
  function fmt(n) { return Number(n || 0).toLocaleString('ms-MY'); }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  var TABS = ['peta', 'tindakan', 'profil', 'pemilihan', 'mesyuarat', 'dewan', 'istana', 'kedutaan', 'pilihanraya'];   // v14.6: Kedutaan (Duta)   // v13.52: Istana (TYT)
  var TAB_LAMA = { pencapaian: 'profil', harta: 'profil' };                           // v8.30: tab lama digabung ke Profil
  var state = {
    tab: 'peta', kodSimulasi: '', anggaran: {}, mesej: {},
    peta: { status: 'kosong', instance: null, data: null }, renderTerjadual: false
  };

  /* ---------- Toast & modal ---------- */
  function toast(teks, jenis) {
    if (window.NusaPaparan && $('toasts')) { return window.NusaPaparan.toast(teks, jenis); }   // v7.26
    var st = $('toasts'), t = document.createElement('div');
    t.className = 'toast' + (jenis === 'ok' ? ' toast--success' : jenis === 'ralat' ? ' toast--danger' : '');
    t.textContent = teks;
    st.appendChild(t);
    setTimeout(function () { if (t.parentNode) { t.parentNode.removeChild(t); } }, jenis === 'ralat' ? 6500 : 4500);
    while (st.children.length > 4) { st.removeChild(st.firstChild); }
  }

  var modalAktif = null;
  /** modal({tajuk, isi(html), butang:[{label, nilai, kelas}]}) -> Promise<nilai | null> */
  var bilModal = 0;   // v14.43: kiraan tetingkap (had tetingkap selepas Teruskan bulan)
  function modal(o) {
    bilModal += 1;
    return new Promise(function (selesai) {
      var ov = $('modal'), kaki = $('modal-kaki'), lama = document.activeElement;
      $('modal-tajuk').textContent = o.tajuk || '';
      $('modal-isi').innerHTML = o.isi || '';
      kaki.innerHTML = ''; kaki.hidden = !!(o.butang && !o.butang.length);
      Array.prototype.forEach.call($('modal-isi').querySelectorAll('[data-pilih]'), function (el) { el.addEventListener('click', function () { tutup(el.getAttribute('data-pilih')); }); });
      (o.butang || [{ label: 'Tutup', nilai: true, kelas: 'btn--gold' }]).forEach(function (b) {
        var bt = document.createElement('button');
        bt.type = 'button'; bt.className = 'btn ' + (b.kelas || 'btn--ghost'); bt.textContent = b.label; bt.disabled = !!b.nonaktif;
        bt.addEventListener('click', function () { tutup(b.nilai); });
        kaki.appendChild(bt);
      });
      function tutup(v) {
        ov.classList.remove('is-open'); ov.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open');
        document.removeEventListener('keydown', kunci); ov.removeEventListener('click', luar); $('modal-tutup').removeEventListener('click', x);
        modalAktif = null;
        if (lama && lama.focus) { try { lama.focus(); } catch (e) { /* abaikan */ } }
        selesai(v === undefined ? null : v);
      }
      function x() { tutup(null); }
      function luar(ev) { if (ev.target === ov) { tutup(null); } }
      function kunci(ev) {
        if (ev.key === 'Escape') { tutup(null); return; }
        if (ev.key === 'Tab') {                                   // perangkap fokus
          var f = ov.querySelectorAll('button:not([disabled])');
          if (!f.length) { return; }
          var a = f[0], z = f[f.length - 1];
          if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); z.focus(); }
          else if (!ev.shiftKey && document.activeElement === z) { ev.preventDefault(); a.focus(); }
        }
      }
      modalAktif = tutup;
      document.addEventListener('keydown', kunci); ov.addEventListener('click', luar); $('modal-tutup').addEventListener('click', x);
      ov.classList.add('is-open'); ov.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
      var fb = kaki.querySelector('button:last-child') || $('modal-isi').querySelector('[data-pilih]:not([disabled])'); if (fb) { fb.focus(); }
    });
  }

  /** Paparkan peristiwa penting (jawatan, cabaran) sebagai modal, selebihnya toast. */
  async function urusPeristiwa(senarai) {
    var penting = { isu_semasa: 'Isu Semasa', krisis_negara_mula: '🚨 Krisis Negara', legasi_rekod: '📜 Rekod Penggal', legasi_projek: '🏗️ Projek Negara', pbb_usul: '🌐 Perhimpunan Agung PBB', pbb_tamat: '🕊️ Berita Dunia', legasi_kedudukan: '🏅 Kedudukan Negara', gps_majlis: '🤝 Majlis Tertinggi GPS', kparti_audit: '🧾 Audit tahunan parti', tukar_kerajaan: '🤫 Rundingan bocor', krisis_peta: 'Krisis Tempatan', krisis_peta_lewat: 'Krisis Tempatan Terabai', harta_audit: 'Audit SPRM', gelaran_kurniaan: 'Anugerah & Gelaran', prestasi_siap: 'Projek Mega', ps_ros: '📩 Pertanyaan ROS', ps_keputusan: '🏛️ Keputusan ROS', ps_gabungan: '🤝 Gabungan Parti', prestasi_audit: 'Laporan Audit', lantikan_negeri: 'Lantikan Pimpinan Negeri', pru_isytihar: 'Pilihan Raya Diisytiharkan', prk_isytihar: 'Pilihan Raya Kecil (PRK)', kabinet_rombak: 'Rombakan Kabinet', janji_nilai: 'Penilaian Manifesto', disiplin: 'Tataetika & Disiplin', hukuman: 'Keputusan Lembaga Disiplin', jawatan_baharu: 'Jawatan Baharu', jawatan_hilang: 'Kehilangan Jawatan', cabaran_jawatan: 'Jawatan Anda Dicabar', cabaran_selesai: 'Keputusan Cabaran Jawatan',
                    kelayakan_dibuka: 'Kelayakan Dibuka', perwakilan_terpilih: 'Terpilih Sebagai Perwakilan',
                    pemilihan_dibuka: 'Tahun Pemilihan', tahun_pentadbiran: 'Tahun Pentadbiran',
                    kategori_bertukar: 'Kategori Keahlian Bertukar', fasa_bulan: 'Takwim Bulan Baharu', mesyuarat_ditutup_auto: 'Mesyuarat Ditutup Automatik', mesyuarat_terlepas: 'Mesyuarat Terlepas', pemilihan_auto: 'Pengundian Dijalankan', blok_janji_tunai: 'Janji Kuota Ditunaikan', transisi_rasmi: 'Upacara Graduasi Sayap', transisi_amaran: 'Notis Rasmi Transisi', undi_tp_amaran: 'Amaran Undi Tidak Percaya', undi_tp_kalah: 'Kalah Undi Tidak Percaya', undi_tp_menang: 'Selamat Undi Tidak Percaya', blok_janji_mungkir: 'Janji Kuota Dimungkiri', penggal_tamat: 'Penggal Jawatan Tamat' };
    for (var i = 0; i < (senarai || []).length; i++) {
      var e = senarai[i];
      if (!e || !e.mesej) { continue; }
      if (e.grad && W.NusaGelaran3D && await W.NusaGelaran3D.konvo(e.grad)) { continue; }   // v16.53: majlis konvokesyen 3D
      if (e.kurnia && W.NusaGelaran3D && await W.NusaGelaran3D.main(e.kurnia)) { continue; }                   // v16.06: istiadat kurniaan 3D (gagal / dimatikan: notis biasa)
      if (penting[e.jenis]) { await modal({ tajuk: penting[e.jenis], isi: '<p>' + esc(e.mesej) + '</p>' }); }
      else { toast(e.mesej); }
    }
  }

  /** Papar hasil tindakan: toast + peristiwa. */
  async function lapor(r, sendiri) {
    if (!r) { return; }
    if (!r.ok) { toast(r.ralat || 'Tindakan gagal.', 'ralat'); return; }
    if (!sendiri) { toast(r.mesej || 'Berjaya.', 'ok'); }
    if (W.MyPolitikUndo && ((r.peristiwa && r.peristiwa.length) || r.dilapor || (r.kesan && r.kesan.isu))) { W.MyPolitikUndo.rawak(); }   // v8.15: keputusan rawak tidak boleh di-undo
    var amaran = r.amaran && r.amaran.amaran ? [{ jenis: 'amaran_kesetiaan', mesej: r.amaran.mesej }] : [];
    await urusPeristiwa((r.peristiwa || []).concat(amaran.filter(function (a) {
      return !(r.peristiwa || []).some(function (p) { return p.jenis === 'cabaran_jawatan'; });
    })));
  }

  /* ---------- Pembantu profil ---------- */
  function adalahTahunPemilihan(tahun) {
    return E ? E.adalahTahunPemilihan(tahun) : ((tahun - 2026) % 3 === 0);
  }
  function labelTahun(tahun) { return tahun + ' - ' + (adalahTahunPemilihan(tahun) ? 'TAHUN PEMILIHAN' : 'PENTADBIRAN'); }
  function kelasLencana(j) {
    j = String(j || '');
    if (/Cawangan/i.test(j)) { return 'cawangan'; }
    if (/Bahagian/i.test(j)) { return 'bahagian'; }
    if (/MKT/i.test(j)) { return 'mt'; }
    if (/Timbalan Presiden/i.test(j)) { return 'timbalan'; }
    if (/Naib Presiden/i.test(j)) { return 'naib'; }
    if (/Presiden/i.test(j)) { return 'presiden'; }
    if (/Menteri/i.test(j)) { return 'menteri'; }
    return j === 'Ahli Biasa' || !j ? 'ahli' : 'mt';
  }
  function pemegang(p) { return !!(I && I.adalahPemegangJawatan(p)); }
  function inisial(nama) {
    var k = String(nama || '?').trim().split(/\s+/);
    return ((k[0] || '?').charAt(0) + (k.length > 1 ? k[k.length - 1].charAt(0) : '')).toUpperCase();
  }

  /* v14.32: status keahlian (dipecat / digantung / bebas) untuk lencana, banner dan tab Profil */
  function statusAhli(p) {
    var rg = ET ? ET.ringkasan(p) : null, st = rg ? rg.status : 'baik', h = rg && rg.hukuman;
    var bebas = st === 'dipecat' && W.MyPolitikPRU && W.MyPolitikPRU.semuaStatus && W.MyPolitikPRU.semuaStatus(p).length > 0;
    return { pecat: st === 'dipecat', gantung: st === 'digantung', bebas: !!bebas, rg: rg, h: h,
      sejak: h && h.bulan ? h.bulan + '/' + h.tahun : '', hingga: h && h.tamatBulan ? h.tamatBulan + '/' + h.tamatTahun : '',
      baki: h && h.tamatTahun ? Math.max(0, (h.tamatTahun * 12 + h.tamatBulan) - (Number(p.tahun) * 12 + Number(p.bulan))) : 0 };
  }
  function namaPartiP(p) { var PTn = W.MyPolitikParti && W.MyPolitikParti.jenama ? W.MyPolitikParti.jenama(p.parti) : null; return (PTn && PTn.pendek) || p.parti || 'parti'; }
  function kunciPecat(sa) { return sa.sejak || 'ya'; }
  function dibacaPecat(p, sa) { return !!(sa.pecat && p.notisPecat && p.notisPecat === kunciPecat(sa) && !p.mulaBebas && !(p.etika && p.etika.terhenti)); }
  function bannerPecat(p, sa) {
    if (W.MyPolitikProfesional && W.MyPolitikProfesional.aktif(p)) { return '<strong>🎓 <span>Sebelum politik</span></strong><span>Bina pengajian dan kerjaya dahulu.</span>'; }   // v16.49
    if (p.mulaBebas && !(W.MyPolitikPartiSendiri && W.MyPolitikPartiSendiri.menunggu(p))) {   // v16.41 (baris 137)
      return '<strong>🧍 <span>Ahli Politik Bebas</span></strong><span>Anda tidak berparti. Bina nama di Pejabat Khidmat, kemudian bertanding di kawasan anda.</span><span class="ban-btns"><button type="button" class="btn btn--gold btn--sm" data-act="ke-sub" data-v="tindakan:kawasan">🏠 <span>Pejabat Khidmat</span></button><button type="button" class="btn btn--sm" data-act="ke-sub" data-v="profil:kerjaya">🚩 <span>Sertai parti</span></button></span>';
    }
    var ry = sa.rg && sa.rg.rayuan, th = p.etika && p.etika.terhenti;
    if (W.MyPolitikPartiSendiriUI && W.MyPolitikPartiSendiri.menunggu(p)) { return W.MyPolitikPartiSendiriUI.banner(p, th && W.MyPolitikLompat ? W.MyPolitikLompat.prkTerhenti(p)[0] : null); }   // v16.11: keluar untuk menubuhkan parti
    if (th) {                                                                                     // v14.66: keahlian terhenti (DAP / AMANAH)
      var LPx = W.MyPolitikLompat, pk = LPx && LPx.prkTerhenti ? LPx.prkTerhenti(p) : [], x = pk[0];
      var tk = x ? Math.floor((x.i - 1) / 12) : 0, bk = x ? ((x.i - 1) % 12) + 1 : 0;
      return '<strong>🚪 <span>Keahlian anda terhenti:</span> ' + esc(th.parti) + ' (<span>Perlembagaan parti, pindaan 2022</span>)</strong>' +
        '<span>Kerusi dikosongkan kerana anda terus ingkar arahan parti (Perkara 49A).</span>' + (x ? ' <span>PRK ' + esc(x.nama) + ' pada ' + bk + '/' + tk + '.</span>' + (x.bebas ? ' <span>Anda calon Bebas.</span>' : '') : '') +
        '<span class="ban-btns">' + (x && !x.bebas ? '<button type="button" class="btn btn--gold btn--sm" data-act="prk-bebas">🗳️ <span>Bertanding PRK sebagai Bebas</span></button><button type="button" class="btn btn--sm" data-act="prk-tidak">Tidak bertanding</button>' : '') +
        '<button type="button" class="btn btn--sm" data-act="ke-sub" data-v="profil:kerjaya">🔀 Sertai parti lain</button></span>';
    }
    if (dibacaPecat(p, sa)) {   // v16.56 (baris 182): notis hilang selepas dibaca; nama parti lama tidak dipapar
      var stW = W.MyPolitikPRU && W.MyPolitikPRU.semuaStatus ? W.MyPolitikPRU.semuaStatus(p) : [], gW = stW.some(function (z) { return z.jenis === 'MP'; }) ? 'Ahli Parlimen Bebas' : stW.length ? 'ADUN Bebas' : 'Ahli Politik Bebas';
      return '<strong>🧍 <span>' + gW + '</span></strong><span>Tidak berparti.</span><span class="ban-btns"><button type="button" class="btn btn--gold btn--sm" data-act="ke-sub" data-v="tindakan:kawasan">🏠 <span>Pejabat Khidmat</span></button><button type="button" class="btn btn--sm" data-act="ke-sub" data-v="profil:kerjaya">🔀 Sertai parti lain</button>' +
        (ry && ry.boleh ? '<button type="button" class="btn btn--sm" data-act="rayu">⚖️ <span>Rayuan keahlian</span></button>' : sa.hingga ? '<button type="button" class="btn btn--sm" disabled>🔒 <span>Rayuan dibuka</span> ' + esc(sa.hingga) + '</button>' : '') + '</span>';
    }
    return '<strong>⛔ <span>Anda telah dipecat daripada</span> ' + esc(namaPartiP(p)) + (sa.sejak ? ' (' + sa.sejak + ')' : '') + '</strong>' +
      '<span>Anda bukan ahli: tidak boleh mencalon, mengundi atau bertanding dalam pemilihan parti.</span>' + (sa.bebas ? ' <span>Kerusi wakil rakyat anda kekal sebagai Ahli Politik Bebas.</span>' : '') +
      '<span class="ban-btns"><button type="button" class="btn btn--gold btn--sm" data-act="pecat-dibaca">✓ <span>Faham</span></button>' + (ry && ry.boleh ? '<button type="button" class="btn btn--sm" data-act="rayu">⚖️ Hantar Rayuan</button>' : '<button type="button" class="btn btn--sm" disabled>⚖️ <span>Rayuan dibuka</span> ' + esc(sa.hingga) + '</button>') +
      '<button type="button" class="btn btn--sm" data-act="ke-sub" data-v="profil:kerjaya">🔀 Sertai parti lain</button>' +
      '<button type="button" class="btn btn--sm" data-act="ke-sub" data-v="tindakan:kawasan">🧍 Bertanding Bebas (PRU)</button></span>';
  }

  /* ---------- Header & bar sumber ---------- */
  function renderHeader(p) {
    $('p-nama').textContent = (W.MyPolitikGelaran && W.MyPolitikGelaran.awalan ? W.MyPolitikGelaran.awalan(p) : '') + p.nama;                       // v7.64: Dato'/Tan Sri
    if (W.MyPolitikAvatar) { W.MyPolitikAvatar.pasang($('p-avatar'), p.avatar || (p.demografik && p.demografik.kategoriKod), { saiz: 84, jantina: p.demografik && p.demografik.jantina, rasmi: W.MyPolitikAvatar.rasmiDari ? W.MyPolitikAvatar.rasmiDari(p) : null, pinDN: !!(W.MyPolitikSenat && W.MyPolitikSenat.aktif(p)) || !!(p.tamat && p.tamat.sebab === 'senator'), pinVeteran: W.MyPolitikVeteran ? W.MyPolitikVeteran.tahapPin(p) : 0 }); }   // v15.03: pin Veteran UMNO   // v7.50: jantina untuk avatar Veteran; v14.16: avatar rasmi TYT / Duta
    else { $('p-avatar').textContent = inisial(p.nama); }
    var lp = $('p-perwakilan'), sp = M ? M.getStatusPerwakilan(p) : null;
    if (lp) { var lb = sp && (sp.pau.lencana || sp.bahagian.lencana); lp.hidden = !lb; lp.textContent = lb || ''; }
    var l = $('p-jawatan'); l.textContent = p.jawatan; l.removeAttribute('title'); l.className = 'badge-office badge-office--' + kelasLencana(p.jawatan);
    var sa = statusAhli(p), rg = sa.rg, gantung = sa.gantung, pecat = sa.pecat, bebasP = sa.bebas;   // v14.32: lencana status keahlian tersendiri
    if (gantung) { l.textContent = sa.hingga ? 'Ahli Digantung · hingga ' + sa.hingga : 'Ahli Digantung'; l.className = 'badge-office badge-office--gantung'; if (lp) { lp.hidden = true; } }     // v4.6
    if (pecat) { l.textContent = bebasP || (p.mulaBebas && !(W.MyPolitikPartiSendiri && W.MyPolitikPartiSendiri.menunggu(p))) ? 'Ahli Politik Bebas' : (W.MyPolitikPartiSendiri && W.MyPolitikPartiSendiri.menunggu(p) ? 'Pengasas Parti Baharu' : p.etika && p.etika.terhenti ? 'Keahlian Terhenti' : 'Dipecat · Bukan Ahli'); l.className = 'badge-office ' + (bebasP || p.mulaBebas ? 'badge-office--bebas' : 'badge-office--pecat'); if (lp) { lp.hidden = true; } }   // v7.57/v7.58
    if (W.MyPolitikProfesional && W.MyPolitikProfesional.aktif(p)) { l.textContent = W.MyPolitikProfesional.gelaran(p); l.className = 'badge-office badge-office--bebas'; }   // v16.49
    var kg = $('p-gantung');
    if (kg) {
      kg.hidden = !gantung && !pecat;
      kg.className = 'banner ' + (pecat ? (dibacaPecat(p, sa) ? 'banner--bebas' : 'banner--pecat') : 'banner--gantung');
      kg.innerHTML = pecat ? bannerPecat(p, sa) : gantung ? '<strong>⏸️ <span>Keahlian anda DIGANTUNG hingga</span> ' + esc(sa.hingga) + (sa.baki ? ' (<span>lagi ' + sa.baki + ' bulan</span>)' : '') + '</strong>' +
        (rg.hukuman && rg.hukuman.perkara ? '<span>Sebab:</span> <b><span>' + esc(rg.hukuman.perkara) + '</span></b>. ' : '') +   // v16.54 (baris 179)
        '<span>Semua jawatan anda telah dilucutkan (Fasal 20.10b).</span>' + (rg.hukuman && rg.hukuman.jawatanDilucut ? ' <span>Jawatan dilucutkan:</span> ' + esc(rg.hukuman.jawatanDilucut) + '.' : '') +
        ' <span>Anda tidak boleh mencalon, mengundi atau bertanding dalam pemilihan parti, dan tidak boleh menggunakan AP untuk tugas rasmi jawatan.</span>' : '';
    }
    var nA = notisAbsen(p); if (kg && nA && !gantung && !pecat) {   // v14.75: notis ketidakhadiran MCA / MIC kelihatan dalam semua tab
      kg.hidden = false; kg.className = 'banner banner--gantung';
      kg.innerHTML = '<strong>⚠️ <span>Notis ketidakhadiran (Perkara ' + esc(nA.fasal) + ')</span></strong><span>Anda tidak hadir 3 mesyuarat berturut-turut. Anda akan hilang kerusi ' + esc(nA.jawatan) + ' kecuali merayu bulan ini.</span> <button type="button" class="btn btn--sm btn--primary" ' + nA.butang + '>' + esc(nA.label) + ' (' + nA.ap + ' AP, peluang ' + nA.peluang + '%)</button>';
    }
    var SPj = W.MyPolitikSPRM; if (kg && SPj && SPj.dipenjara(p)) {                     // v14.40: penjara
      var kj = SPj.keadaan(p); kg.hidden = false; kg.className = 'banner banner--pecat';
      kg.innerHTML = '<strong>🔒 <span>Anda sedang menjalani hukuman penjara</span> · <span>bebas</span> ' + esc(kj.bebasLabel) + '</strong><span>Tiada AP, elaun atau jawatan kerajaan. Rayuan, pengampunan dan memoir di tab Profil › Harta › Integriti.</span>';
    }
    var jl = $('p-jawatan-lain');
    if (jl) {                                                                            // v15.24: lencana disusun ikut pangkat: parti (termasuk Ketua Negeri) -> wakil rakyat / kerajaan -> Badan / Veteran
      var semua = J ? J.ringkas(p) : [], pkJ = J && J.getJawatan ? J.getJawatan(p) : [], NGl = W.MyPolitikNegeri;
      var items = semua.map(function (j, i) { var dj = pkJ.filter(function (x) { return x.kod === j.kod; })[0]; return { inner: esc(j.jawatan), kelas: kelasLencana(j.jawatan), title: j.label, pangkat: dj ? Number(dj.pangkat) || 0 : 0, utama: i === 0, n: i }; });
      if (NGl && NGl.lencanaData) { [NGl.lencanaData(p), NGl.sayap && NGl.sayap.lencanaData ? NGl.sayap.lencanaData(p) : null].forEach(function (x, k) { if (x) { items.push({ inner: x.inner, kelas: x.kelas, title: x.title, pangkat: x.pangkat, negeri: true, n: 100 + k }); } }); }
      items.sort(function (a, b) { return (b.pangkat - a.pangkat) || (a.n - b.n); });
      if (!gantung && !pecat && items.length && items[0].negeri) { l.innerHTML = items[0].inner; l.className = 'badge-office badge-office--' + items[0].kelas; l.title = items[0].title || ''; items = items.slice(1); }
      else { items = items.filter(function (x) { return !x.utama; }); }
      jl.innerHTML = items.map(function (x) { return '<span class="badge-office badge-office--' + x.kelas + '" title="' + esc(x.title || '') + '">' + x.inner + '</span>'; }).join(' ');
      var lcn = W.NusaPRU_UI && W.NusaPRU_UI.lencana ? W.NusaPRU_UI.lencana(p) : '';                          // v7.3: lencana ADUN / MP / EXCO / Menteri
      var lvt = (W.MyPolitikBadan ? W.MyPolitikBadan.lencanaHTML(p) : '') + (W.MyPolitikVeteran ? W.MyPolitikVeteran.lencanaHTML(p) : '');   // v15.03: Veteran UMNO; v15.04: Badan UMNO
      jl.innerHTML += (items.length && lcn ? ' ' : '') + lcn + lvt;
      jl.hidden = !items.length && !lcn && !lvt;
    }
    var sb = $('p-sayap'), SYd = W.MyPolitikSayap;                                       // v5.9: lencana laluan sayap
    if (sb && SYd) {
      var si = SYd.info(p);
      sb.className = 'badge-sayap badge-sayap--' + si.kod;
      sb.textContent = si.ikon + ' Laluan ' + si.nama;
      sb.title = si.ringkas + '. Kelebihan: ' + si.kelebihan.join('; ');
      sb.setAttribute('aria-label', 'Laluan kerjaya ' + si.nama + '. Kelebihan: ' + si.kelebihan.join(', '));
      sb.hidden = pecat;                                                            // v7.57: dipecat tidak lagi mempunyai laluan sayap
    }
    var um = $('p-umur');                                                                // v5.0: umur sentiasa dipaparkan
    if (um) {
      var hr = HY ? HY.ringkasan(p) : null;
      um.textContent = hr && hr.umur !== null ? hr.umur + ' tahun' + (hr.nampakRisiko ? ' · risiko kesihatan ' + hr.label.toLowerCase() : '') : '–';
      um.title = hr && hr.nampakRisiko ? 'Risiko tamat kerjaya (kesihatan) tahun depan: ' + hr.peratus + '%' : '';
      um.parentNode.classList.toggle('is-risiko', !!(hr && hr.label === 'Tinggi'));
    }
    $('p-negeri').textContent = p.negeri || '–'; $('p-bahagian').textContent = p.bahagian || '–';
    $('p-dun').textContent = p.dun || '–'; if ($('p-dun-li')) { $('p-dun-li').hidden = !p.dun || esSW(p.parti); } $('p-cawangan').textContent = p.cawangan || '–';
    var pem = adalahTahunPemilihan(p.tahun);
    var tk = K ? K.getTakwim(p) : null;
    var tp = $('p-tahun'); tp.textContent = labelTahun(p.tahun) + (tk ? ' · BULAN ' + tk.bulan : ''); tp.setAttribute('data-fasa', pem ? 'pemilihan' : 'pentadbiran');
    $('r-ip').textContent = fmt(p.ip); $('r-myr').textContent = 'RM ' + fmt(p.myr); $('r-ap').textContent = fmt(p.ap); if (W.MyPolitikReputasi) { W.MyPolitikReputasi.segar(p); }
    var apAm = $('r-ap-amaran'); if (apAm) { var apN = Number(p.ap) || 0; apAm.hidden = apN > 1; apAm.textContent = apN <= 0 ? '⚠️ AP habis. Tamatkan bulan untuk tambah AP.' : '⚠️ AP hampir habis.'; }   // v13.41: amaran AP rendah (maklum balas thread)
    var stm = ST ? ST.ringkasan(p) : null, mb = $('meter-bar');                               // v5.6: meter Stress dan Kesihatan
    if (mb) {
      mb.hidden = !stm;
      if (stm) {
        var kelas = function (l) { return l === 'Kritikal' ? 'is-kritikal' : l === 'Tinggi' || l === 'Lemah' ? 'is-tinggi' : l === 'Sederhana' ? 'is-sederhana' : ''; };
        $('m-stress').style.width = stm.stress + '%'; $('m-stress').className = kelas(stm.labelStress);
        $('m-stress-teks').textContent = stm.stress + ' · ' + stm.labelStress;
        // v14.49: pecahan beban semua peranan (terbesar penuh, lain 30%), Rehat & Percutian
        $('m-stress-info').innerHTML = stm.penjara ? '<span>Penjara: Stres +' + stm.beban + ' sebulan, kesihatan tidak pulih</span>' :
          (stm.pecahan.length ? stm.pecahan.slice(0, 4).map(function (x) { return x.ikon + ' <span' + (x.peringkat === 'peranan' ? '' : ' data-i18n-skip') + '>' + esc(x.jawatan) + '</span> +' + x.efektif; }).join(' · ') + ' · ' : '') +
          '<span>pulih</span> −' + stm.pulih + ' · <b>' + (stm.bersih > 0 ? '+' : '') + stm.bersih + ' <span>sebulan</span></b>';
        var mc = $('m-cuti'); if (!mc) { mc = W.document.createElement('div'); mc.id = 'm-cuti'; mc.className = 'm-cuti'; $('m-stress-info').parentNode.appendChild(mc); }   // sentiasa dipapar (termasuk telefon)
        mc.innerHTML = stm.penjara ? '' : (stm.rehat.boleh ? '<span>🛌 Rehat bulan ini: tersedia</span>' : '<span>🛌 Rehat bulan ini: sudah diambil</span>') +
          ' <button type="button" class="btn btn--sm" data-act="pf-keluarga">🏝️ <span>Percutian: Profil › Keluarga</span></button>';   // v14.64: dipindah ke subtab Keluarga
        var kl = stm.labelKesihatan === 'Kritikal' ? 'is-kritikal' : stm.labelKesihatan === 'Lemah' ? 'is-tinggi' : stm.labelKesihatan === 'Sederhana' ? 'is-sederhana' : '';
        $('m-kes').style.width = stm.kesihatan + '%'; $('m-kes').className = kl;
        $('m-kes-teks').textContent = stm.kesihatan + '% · ' + stm.labelKesihatan + (stm.hadKesihatan < 100 ? ' · had umur ' + stm.hadKesihatan : '');
        $('m-kes-info').textContent = (stm.kadarKesihatan > 0 ? 'Pulih +' : stm.kadarKesihatan < 0 ? 'Merosot ' : 'Stabil ') + (stm.kadarKesihatan ? stm.kadarKesihatan : '') + (stm.kadarKesihatan ? ' sebulan' : '') + (stm.risikoTambahan > 0 ? ' · risiko tamat +' + Math.round(stm.risikoTambahan * 1000) / 10 + '%/tahun' : '');
      }
    }
    $('r-tahun').textContent = labelTahun(p.tahun);
    var seterusnya = E ? E.tahunPemilihanSeterusnya(p.tahun) : p.tahun;
    $('r-tahun-sub').textContent = (tk ? 'Bulan ' + tk.bulan + ' (' + tk.namaBulan + ') · ' : '') + (pem ? 'Pertandingan & kempen dibuka' : 'Perwakilan tahunan dibuka · jawatan ' + seterusnya);
    renderTakwim(p, tk);
    document.title = p.nama + ' | Nusa Politik';
  }

  /* ---------- Takwim bulanan ---------- */
  function renderTakwim(p, tk) {
    var btn = $('btn-tahun');
    if (!K || !tk) { $('tk-strip').innerHTML = ''; $('t-info').textContent = 'Modul takwim (js/calendar.js) tidak dimuatkan.'; btn.disabled = true; return; }
    $('tk-judul').textContent = 'Bulan ' + tk.bulan + ' (' + tk.namaBulan + ') ' + tk.tahun;
    $('tk-fasa').textContent = tk.fasa.tajuk + ': ' + tk.fasa.ringkas;
    $('tk-strip').innerHTML = tk.jadual.map(function (j) {
      var kelas = j.fasa;
      return '<li class="f-' + kelas + (j.semasa ? ' is-semasa' : '') + (j.lepas ? ' is-lepas' : '') + '"' + (j.semasa ? ' aria-current="date"' : '') +
        ' title="' + esc(j.nama + (j.acara.length ? ': ' + j.acara.join(', ') : '')) + '"><b>' + j.bulan + '</b>' + esc(j.pendek) + '</li>';
    }).join('');
    $('t-info').textContent = 'Setiap bulan baharu: AP bertambah ' + K.apTetapan(S.loadPlayer()).bulanan + ' (baki dibawa, had ' + K.apTetapan(S.loadPlayer()).maks + ') dan pendapatan bulanan (kerjaya, tolak kos operasi jawatan) ditambah ke dana.' +
      (tk.bonusAkarUmbi ? ' Bonus +' + Math.round(tk.bonusAkarUmbi * 100) + '% IP dan sokongan bagi tindakan sehingga bulan ' + (tanpaStr(S.loadPlayer()) ? '6' : '3') + '.' : '');
    btn.disabled = false;
    if (W.MyPolitikProfesional && W.MyPolitikProfesional.aktif(S.loadPlayer())) { var tpP = W.MyPolitikProfesional.tempo(S.loadPlayer().pro); btn.innerHTML = '<span>Teruskan ' + tpP.bulan + ' bulan</span> &rarr;'; $('t-info').textContent = tpP.siswa ? 'Satu giliran ialah dua bulan. Anda menerima 6 AP setiap giliran.' : 'Satu giliran ialah tiga bulan. Anda menerima 5 AP setiap giliran.'; return; }   // v16.49
    btn.innerHTML = tk.tahunBaharuSeterusnya
      ? 'Teruskan ke Bulan 1, ' + tk.tahunSeterusnya + ' &rarr;'
      : 'Teruskan ke Bulan ' + tk.bulanSeterusnya + ' (' + K.namaBulan(tk.bulanSeterusnya) + ') &rarr;';
  }

  /* ---------- Sidebar ---------- */
  function bar(label, nilai, bahaya) {
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + nilai + '%</b></div>' +
      '<div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '">' +
      '<div class="progress__bar" style="width:' + clamp(nilai, 0, 100) + '%"></div></div></div>';
  }

  function renderSisi(p) {
    var h = '';
    var pecatS = statusAhli(p).pecat;                                                    // v14.32: bukan ahli: tiada sokongan dalaman parti
    Object.keys(S.KESETIAAN_LABEL).forEach(function (k) {
      if (pecatS && k !== 'akarUmbi' && k !== 'penentang') { return; }
      var v = p.kesetiaan[k];
      var INCz = W.MyPolitikIncumbent, zon = k === 'penentang' && INCz && INCz.zonAtasPagar ? INCz.zonAtasPagar(v) : null;      // v8.9: zon Atas Pagar
      h += bar('Sokongan ' + S.KESETIAAN_LABEL[k] + (zon ? ' · ' + (zon === 'musuh' ? 'Memusuhi' : zon === 'sokong' ? 'Condong sokong' : 'Goyah') : ''), v, (k === 'akarUmbi' && v < 40) || zon === 'musuh');
    });
    h += bar('Reputasi', p.reputasi, false);   // v15.18
    $('s-kesetiaan').innerHTML = h;

    function rmIsu(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
    var isu = (p.isu || []).slice().sort(function (a, b) { return (a && a.selesai ? 1 : 0) - (b && b.selesai ? 1 : 0); });   // v7.54: isu belum selesai dahulu; isu selesai ditanda
    $('s-isu').innerHTML = isu.length
      ? '<ul style="margin:0;padding-left:1.1rem;color:var(--text-muted);font-size:.88rem">' + isu.slice(0, 6).map(function (x) {
          if (x && x.selesai) { return '<li style="opacity:.6;text-decoration:line-through" title="Diselesaikan melalui ' + (x.cara === 'manifesto' ? 'manifesto' : x.cara === 'dana_peribadi' ? 'dana peribadi' : 'usul mesyuarat') + '">&#10003; ' + esc(x.tajuk) + '</li>'; }
          var KWi = W.MyPolitikKawasan, bD = '';   // v13.23: selesai sendiri dengan dana peribadi
          if (KWi && KWi.danaIsu && x && x.kod) { var kI = KWi.kosIsu(x), sI = KWi.statusDana(p, kI); bD = ' <button type="button" class="btn btn--sm btn--ghost' + (sI.boleh ? '' : ' is-off') + '" data-act="isu-dana" data-kod="' + esc(x.kod) + '"' + (sI.boleh ? '' : ' disabled title="' + esc(sI.sebab) + '"') + '>💰 Selesai sendiri (' + esc(rmIsu(KWi.kosDana(p, kI))) + ')</button>'; }
          return '<li style="margin:4px 0">' + esc(x && x.tajuk ? x.tajuk : x) + bD + '</li>'; }).join('') + '</ul>' +
          (W.MyPolitikKawasan && W.MyPolitikKawasan.danaIsu && isu.some(function (x) { return x && !x.selesai; }) ? '<p class="note" style="font-size:.78rem;margin-top:6px">Dana peribadi: isu selesai serta-merta tanpa usul mesyuarat. 1 AP, +10 IP, +2 sokongan akar umbi, Reputasi +1 (pembangkang +1 akar umbi). Had 2 kali sebulan.</p>' : '')
      : '<p class="empty">Belum ada isu. Berbual di warung untuk mengumpul isu tempatan.</p>';

    var log = p.log || [];
    $('s-log').innerHTML = log.length ? log.slice(0, 10).map(function (e) {
      var d = e.perubahan || {}, baik = (d.ip || 0) > 0 || (d.reputasi || 0) > 0, buruk = (d.ip || 0) < 0;
      return '<div class="event-log__item' + (baik ? ' is-good' : buruk ? ' is-bad' : '') + '"><time>' + esc(e.tahun) + ' · ' +
        esc(e.masa ? new Date(e.masa).toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' }) : '') + '</time><span' + (e.tindakan === 'lompat_parti' ? ' data-jenama-skip' : e.pt ? ' data-jenama-parti="' + esc(e.pt) + '"' : '') + '>' + esc(e.nama || e.tindakan) + '</span></div>';   // v14.63: log ikut parti pada masa itu
    }).join('') : '<p class="empty">Tiada peristiwa lagi.</p>';
  }

  /* ---------- Panel: Tindakan Pemain ---------- */
  function fx(t) { return t ? '<span class="badge badge--gold">' + esc(t) + '</span>' : ''; }

  /* ---------- v6.5: Tindakan khas sayap, notis transisi dan Legacy Loyalty ---------- */
  function bannerTransisi(p) {
    var n = SYP && SYP.notisTransisi ? SYP.notisTransisi(p) : null;
    return n ? '<div class="banner banner--warn" role="alert"><strong>' + esc(n.tajuk) + ' (umur ' + n.umur + '/' + n.had + ')</strong>' + esc(n.mesej) + '</div>' : '';
  }
  /* ---------- v6.7: Misi bulanan sayap dan amaran Undi Tidak Percaya ---------- */
  function bannerUndiTP(p) {
    var a = MIS && MIS.amaranUndi ? MIS.amaranUndi(p) : null;
    return a ? '<div class="banner banner--warn" role="alert"><strong>' + (a.tahap === 'kritikal' ? 'Undi Tidak Percaya Menghampiri' : 'Amaran Sokongan Sayap') + '</strong>' + esc(a.mesej) + '</div>' : '';
  }
  function kadMisi(p) {
    var m = MIS && MIS.getMisi ? MIS.getMisi(p) : null;
    if (!m) { return ''; }
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">' + (m.sayap === 'utama' ? 'Misi Bulanan Utama' : 'Misi Bulanan Sayap ' + esc(SYP.INFO[m.sayap].nama)) + '</h2>' +
      '<p class="note">Satu misi baharu setiap bulan. Rentetan <b>' + m.rentetan + '/' + m.sasaranRentetan + '</b> bulan berturut-turut memberi bonus. Bulan terlepas hanya memutuskan rentetan.</p><div class="choice-list">' +
      '<button type="button" class="choice" data-act="misi-sayap" data-id="' + esc(m.id) + '" data-fk="ms:' + esc(m.id) + '"' + (m.boleh ? '' : ' disabled') + '>' +
      '<span class="choice__title">' + esc(m.ikon) + ' ' + esc(m.nama) + (m.selesai ? ' (selesai bulan ini)' : '') + '</span><span class="choice__desc">' + esc(m.penerangan) + '</span>' +
      '<span class="choice__fx">' + fx(m.ringkas) + '</span>' + (m.boleh ? '' : '<span class="choice__desc" style="color:var(--danger)">' + esc(m.sebab) + '</span>') + '</button></div>' +
      (state.mesej.misi ? '<p class="result" style="margin-top:12px">' + esc(state.mesej.misi) + '</p>' : '') + '</section>';
    return h;
  }
  async function misiSayap(id) {
    var r = MIS.jalankanMisi(id);
    state.mesej.misi = r.ok ? r.mesej : '';
    render(); await lapor(r);
    if (r.ok && EV) { await tunjukAcara(EV.selepasAktiviti()); }
  }

  function kadSayap(p) {
    var h = bannerTransisi(p), lw = SYP && SYP.ringkasWarisan ? SYP.ringkasWarisan(p) : null;
    if (lw) {
      h += '<div class="banner banner--gold"><strong>Legacy Loyalty aktif: +' + lw.bonus + ' kekuatan undi</strong>Dibawa dari sayap ' + esc(SYP.INFO[lw.dari].nama) + ' (asal +' + lw.awal + ', susut beransur sehingga tahun ' + lw.tamatTahun + '). Dikira dalam pertandingan Induk: jawatan utama dan perwakilan.</div>';
    }
    var ts = SYP && SYP.senaraiTindakanSayap ? SYP.senaraiTindakanSayap(p) : [];
    if (!ts.length) { return h; }
    h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">Tindakan Khas Sayap ' + esc(SYP.INFO[SYP.kod(p)].nama) + '</h2>' +
      '<p class="note">Kebolehan istimewa sayap anda. Boleh digunakan <b>sekali sebulan</b>.</p><div class="choice-list">';
    ts.forEach(function (t) {
      h += '<button type="button" class="choice" data-act="tindakan-sayap" data-id="' + esc(t.id) + '" data-fk="ts:' + esc(t.id) + '"' + (t.boleh ? '' : ' disabled') + '>' +
        '<span class="choice__title">' + esc(t.ikon) + ' ' + esc(t.nama) + '</span><span class="choice__desc">' + esc(t.penerangan) + '</span>' +
        '<span class="choice__fx">' + fx(t.ringkas) + '</span>' + (t.boleh ? '' : '<span class="choice__desc" style="color:var(--danger)">' + esc(t.sebab) + '</span>') + '</button>';
    });
    return h + '</div>' + (state.mesej.sayap ? '<p class="result" style="margin-top:12px">' + esc(state.mesej.sayap) + '</p>' : '') + '</section>';
  }
  async function tindakanSayap(id) {
    var r = SYP.jalankanTindakanSayap(id);
    state.mesej.sayap = r.ok ? r.mesej : '';
    render(); await lapor(r);
    if (r.ok && EV) { await tunjukAcara(EV.selepasAktiviti()); }
  }

  /* ---------- v6.6: Pengaruh Blok Sayap & tawar-menawar Ketua Bahagian ---------- */
  function kadBlok(p) {
    var r = BLK && BLK.ringkasan ? BLK.ringkasan(p) : null;
    if (!r) { return ''; }
    var m = r.meter;
    var h = '<section class="card blok"><h2 class="card__title" style="margin:0 0 4px">Blok Undi Sayap ' + esc(m.nama) + ' Bahagian</h2>' +
      '<p class="note">Sebagai Ketua Sayap Bahagian, anda mengawal satu blok undi dalam pemilihan Ketua Bahagian. Calon merisik sokongan anda dan boleh dirunding: sokongan ditukar dengan janji kuota tempat bertanding untuk ahli sayap pada pilihan raya akan datang.</p>' +
      '<div class="kv"><span>Meter Pengaruh Blok</span><b>' + m.nilai + '/100 · ' + esc(m.label) + '</b></div>' +
      '<div class="meter__track" role="progressbar" aria-valuenow="' + m.nilai + '" aria-valuemin="0" aria-valuemax="100"><i class="' + (m.nilai >= 55 ? '' : m.nilai >= 35 ? 'is-sederhana' : 'is-kritikal') + '" style="width:' + m.nilai + '%"></i></div>' +
      '<div class="kv"><span>Saiz blok (anggaran)</span><b>' + fmt(m.blokUndi) + ' undi · ' + m.peratusPemilih + '% pemilih Bahagian</b></div>' +
      '<details class="note" style="margin-top:6px"><summary>Apa yang membina blok?</summary><ul style="margin:6px 0 0;padding-left:18px">' +
      '<li>IP: ' + m.komponen.ip + ' · Sokongan: ' + m.komponen.kesetiaan + ' · Reputasi: ' + m.komponen.reputasi + ' · Ahli sayap: ' + m.komponen.ahli + '</li>' +
      '<li>Wakil G10: +' + m.komponen.g10 + ' · Rekod janji: ' + (m.komponen.laras >= 0 ? '+' : '') + m.komponen.laras + '</li></ul></details>';
    if (r.keputusan) {
      h += '<div class="banner ' + (r.keputusan.disokongMenang ? 'banner--gold' : '') + '" style="margin-top:10px"><strong>Keputusan Ketua Bahagian ' + r.keputusan.tahun + '</strong>' + esc(r.keputusan.mesej || '') + '</div>';
    } else if (r.tutup) {
      h += '<p class="note" style="margin-top:10px">' + esc(r.tutup) + '</p>';
    } else {
      if (r.sokongan) {
        var sk = r.sokongan;
        h += '<div class="banner banner--gold" style="margin-top:10px"><strong>Sokongan diikat: ' + esc(sk.nama) + '</strong>' +
          (sk.mata ? 'Janji kuota ' + (sk.parlimen ? sk.parlimen + ' Parlimen' : '') + (sk.parlimen && sk.dun ? ' + ' : '') + (sk.dun ? sk.dun + ' DUN' : '') + ' (kemungkinan ditunaikan ' + sk.kemungkinan + '%). ' : 'Tanpa syarat. ') +
          'Undi dikira apabila Mesyuarat Perwakilan Bahagian ditutup.</div>';
      } else {
        h += '<p class="note" style="margin-top:10px">Calon datang merisik anda. Setiap pusingan rundingan memakan ' + r.apKos + ' AP. Tuntutan terlalu tinggi akan ditolak. Jika anda tidak berikat dengan sesiapa, blok undi mengikut kehendak sendiri.</p>';
      }
      r.calon.forEach(function (c) {
        h += '<div class="item" style="margin-top:8px"><div class="item__head"><strong>' + esc(c.nama) + '</strong><span class="status-chip' + (c.disokong ? ' is-done' : '') + '">' +
          (c.disokong ? 'Disokong' : c.ditolak ? 'Menolak' : 'Merisik') + '</span></div>' +
          '<p class="item__desc">' + esc(c.gaya) + ' · kekuatan ' + c.kekuatan + '. ' + (c.maksMata >= 4 ? 'Terdesak, sanggup menjanjikan banyak kuota.' : c.maksMata === 3 ? 'Sederhana, boleh berunding.' : 'Yakin dengan sokongan sendiri, kuota dihadkan.') + '</p>';
        if (!r.sokongan && !c.ditolak) {
          h += '<div class="choice-list" style="margin-top:6px">';
          r.menu.forEach(function (t) {
            h += '<button type="button" class="btn btn--sm' + (t.mata ? '' : ' btn--primary') + '" data-act="blok-runding" data-calon="' + esc(c.id) + '" data-tuntut="' + esc(t.id) + '" data-fk="b:' + esc(c.id) + t.id + '">' + esc(t.label) + '</button> ';
          });
          h += '</div>';
        }
        h += '</div>';
      });
    }
    if (r.janji.length) {
      h += '<details class="note" style="margin-top:10px" open><summary>Janji kuota (' + r.kerusiDiperoleh + ' mata diperoleh setakat ini)</summary><ul style="margin:6px 0 0;padding-left:18px">' +
        r.janji.map(function (j) { return '<li>' + esc(j.tahun + ': ' + j.nama + ', ' + (j.parlimen ? j.parlimen + ' Parlimen' : '') + (j.parlimen && j.dun ? ' + ' : '') + (j.dun ? j.dun + ' DUN' : '') + ' — ' + (j.status === 'menunggu' ? 'menunggu Penetapan Calon' : j.status === 'ditepati' ? 'ditunaikan' : 'dimungkiri')); }).join('</li>') + '</li></ul></details>';
    }
    return h + (state.mesej.blok ? '<p class="result" style="margin-top:12px">' + esc(state.mesej.blok) + '</p>' : '') + '</section>';
  }
  async function rundingBlok(calon, tuntut) {
    var r = BLK.runding(calon, tuntut);
    state.mesej.blok = r.ok ? r.mesej : '';
    render(); await lapor(r);
  }

  /* v14.19: tab Tindakan disusun semula (audit 9 peringkat, mockup dipersetujui).
     Jalur ringkas (AP + cip amaran) dan sub-tab ikut peranan: Utama · Kawasan · Kerajaan · Parti · Media & Aset.
     Semua sub-tab dirender (yang tidak aktif disembunyikan) supaya pautan dan ujian sedia ada kekal. */
  var SUB_TINDAKAN = ['utama', 'kawasan', 'kerajaan', 'parti', 'media'];
  function subTindakan(id) { if (id) { simpanLipat('_subTindakan', id); state.subTindakan = id; render(); } return state.subTindakan || (W.NusaSusun && W.NusaSusun.menu() ? 'menu' : bacaLipat()._subTindakan) || 'utama'; }   // v16.35: telefon bermula dengan menu kumpulan
  function fxCip(t) { return t ? String(t).split(/,\s+/).map(function (x) { return '<span class="badge badge--gold' + (/^-\d+ AP$/.test(x) ? ' fx-ap' : '') + '">' + esc(x) + '</span>'; }).join(' ') : ''; }
  /** Tindakan disyorkan: tekanan tinggi = rehat; jika tidak, tindakan yang menaikkan sokongan paling lemah. */
  function syorTindakan(p, senarai) {
    var ok = senarai.filter(function (t) { return t.boleh; }); if (!ok.length) { return null; }
    var s = Number(p.stress);
    if (isFinite(s) && s >= 70) { var r = ok.filter(function (t) { return /Rehat/i.test(t.nama); })[0]; if (r) { return r.id; } }
    var ks = p.kesetiaan || {}, LBL = { akarUmbi: /Akar Umbi/, ajk: /AJK/, perwakilan: /Perwakilan/, penentang: /Atas Pagar|Penentang/, ketuaCawangan: /Ketua Cawangan/ };
    var kunci = Object.keys(LBL).filter(function (k) { return isFinite(Number(ks[k])); }).sort(function (a, b) { return Number(ks[a]) - Number(ks[b]); });
    for (var i = 0; i < kunci.length; i++) { var c = ok.filter(function (t) { var m = String(t.ringkas || '').match(new RegExp('\\+\\d+ (Sokongan )?' + LBL[kunci[i]].source)); return !!m; })[0]; if (c) { return c.id; } }
    return (ok.filter(function (t) { return /\+\d+ IP/.test(t.ringkas || ''); })[0] || ok[0]).id;
  }
  function panelTindakan(p) {
    var peg = pemegang(p), mod = peg ? I : O;
    if (!mod) { return '<div class="card"><p class="empty">Modul tindakan tidak dimuatkan.</p></div>'; }
    var senarai = mod.senaraiTindakan(p), h = '';
    var tkb = K ? K.getTakwim(p) : null;
    var ui = function (n) { return W[n] ? W[n].kad(p) : ''; };
    var PB = W.NusaPRU_UI && W.NusaPRU_UI.bahagianTindakan ? W.NusaPRU_UI.bahagianTindakan(p) : { banner: '', media: '', parti: '', kawasan: '', kerajaan: '' };
    var gKaw = ui('NusaKawasan_UI'), nKel = (gKaw.match(/data-act="kawasan-selesai"/g) || []).length;
    var gAset = ui('NusaKomuniti_UI') + ui('NusaGLC_UI') + ui('NusaSampingan_UI');
    var gMedia = (W.MyPolitikSosialUI ? W.MyPolitikSosialUI.kad(p) : '') + PB.media + ui('NusaMedia_UI') + ui('NusaIntegriti_UI');   // v14.95: Media Sosial
    var gGerak = ui('NusaGerakan_UI');
    var gParti = (W.MyPolitikTukarGabunganUI ? W.MyPolitikTukarGabunganUI.kad(p) : '') + (W.MyPolitikPejuangUI ? W.MyPolitikPejuangUI.kadTindakan(p) : '') + (W.MyPolitikMudaUI ? W.MyPolitikMudaUI.kadTindakan(p) : '') + (W.MyPolitikBersamaUI ? W.MyPolitikBersamaUI.kadTindakan(p) : '') + (W.MyPolitikPartiSendiriUI ? W.MyPolitikPartiSendiriUI.kad(p) : '') + kadMisi(p) + kadSayap(p) + (W.MyPolitikVeteranUI ? W.MyPolitikVeteranUI.kad(p) : '') + (W.MyPolitikBadanUI ? W.MyPolitikBadanUI.kad(p) : '') + PB.parti + (gGerak ? lipat('tn-gerakan', '<span>📣 Gerakan Parti Negeri</span>', gGerak, { buka: true }) : '');
    var gKawasan = gKaw + ui('NusaProjekKawasan_UI') + PB.kawasan, gKerajaan = PB.kerajaan + (W.MyPolitikRizabUI ? W.MyPolitikRizabUI.kad(p) : '');   // v14.92: Dana Rizab
    /* Banner penting (keputusan nasional, musim PRU, disiplin, undi tidak percaya, cabaran) kekal di atas. */
    var sg = PB.segera || ''; h += PB.banner + bannerDisiplin(p) + bannerUndiTP(p) + (W.MyPolitikLaluanUI ? W.MyPolitikLaluanUI.banner(p) : '') + (W.MyPolitikPartiSendiriUI ? W.MyPolitikPartiSendiriUI.kadROS(p) : '') + (sg ? '<div class="tn-segera">' + sg + '</div>' : '');   // v14.84: krisis majoriti   // v14.19: keputusan menunggu (isu semasa, lantikan, FBN, lobi) di atas sub-tab
    var cip = [];
    if (peg) {
      var c = I.getCabaranAktif();
      if (c) {
        h += '<div class="banner banner--warn" role="alert"><strong>Jawatan anda dicabar</strong>' + esc((c.penentang && c.penentang.nama ? c.penentang.nama + ': ' : '') + (c.mesej || 'Seorang penentang mencabar jawatan anda.')) +
          ' Pencabar akan bertanding menentang anda apabila ' + esc(c.jawatanDicabar || 'jawatan ini') + ' dipertahankan (kekuatan lawan +' + (c.tahap === 'kritikal' ? 8 : 5) + '). Pulihkan Sokongan Akar Umbi ke ' + ((I.CONFIG && I.CONFIG.AMBANG_PULIH) || 55) + '% supaya pencabar berundur.</div>';
      } else if (p.kesetiaan.akarUmbi < 40) { cip.push('<span class="tn-cip is-w">⚠️ Akar Umbi ' + p.kesetiaan.akarUmbi + '%: risiko dicabar</span>'); }
    }
    if (nKel) { cip.push('<span class="tn-cip is-w" data-act="tn-sub" data-v="kawasan">⚠️ ' + nKel + ' keluhan kawasan</span>'); }
    if (tkb && tkb.bonusAkarUmbi) { cip.push('<span class="tn-cip is-g">🌱 Musim Akar Umbi: +' + Math.round(tkb.bonusAkarUmbi * 100) + '% IP dan kesetiaan</span>'); }
    var kl = !peg && O ? O.getKelayakanBertanding(p) : null;
    if (kl) { cip.push('<span class="tn-cip is-g">🎯 Kelayakan bertanding: IP ' + fmt(kl.ip) + ' / ' + kl.ipMin + '</span>'); }
    h += '<div class="tn-jalur"><span class="tn-ap">⚡ <b>' + (Number(p.ap) || 0) + ' AP</b></span>' + cip.join('') + '</div>';
    /* Sub-tab mengikut peranan */
    var ada = { utama: true, kawasan: !!gKawasan, kerajaan: !!gKerajaan, parti: !!gParti, media: !!(gMedia || gAset) };
    var LBL = { utama: '⚡ Utama', kawasan: '🏛️ Kawasan', kerajaan: '💼 Kerajaan', parti: '📣 Parti', media: gMedia ? '📡 Media &amp; Aset' : '💼 Aset' };
    var bil = { kawasan: nKel, parti: ((kadMisi(p) + kadSayap(p)).match(/class="choice"[^>]*data-fk="(ms|ts):[^"]*">/g) || []).length };
    var aktif = subTindakan(), menuTel = aktif === 'menu' && !!(W.NusaSusun && W.NusaSusun.menu()); if (!menuTel && !ada[aktif]) { aktif = 'utama'; }
    if (!menuTel) { h += '<button type="button" class="tn-balik" data-act="tn-sub" data-v="menu"><span aria-hidden="true">‹</span> <span>' + LBL[aktif] + '</span></button>'; } else { h += (W.NusaBeritaUI ? W.NusaBeritaUI.kad(p) : '') + '<h2 class="ss-h">Semua tindakan</h2>'; }   // v16.50 (baris 163): akhbar terus kelihatan pada menu telefon
    h += '<div class="tn-seg tn-seg--sub' + (menuTel ? ' is-menu' : '') + '" role="tablist" aria-label="Kategori tindakan">' + SUB_TINDAKAN.filter(function (k) { return ada[k]; }).map(function (k) {
      return '<button type="button" role="tab" class="tn-seg__b' + (k === aktif ? ' is-on' : '') + '" aria-selected="' + (k === aktif) + '" data-act="tn-sub" data-v="' + k + '">' + LBL[k] + (bil[k] ? '<i>' + bil[k] + '</i>' : '') + '</button>';
    }).join('') + '</div>';
    /* Utama: tindakan teras (grid padat) */
    var syor = syorTindakan(p, senarai);
    var u = (W.NusaBeritaUI ? W.NusaBeritaUI.kad(p) : '') + (W.NusaLebihUI ? W.NusaLebihUI.kad(p) : '') + '<section class="card tn-utama"><h2 class="card__title" style="margin:0 0 4px">' + (peg ? 'Tindakan Pemegang Jawatan' : 'Tindakan Akar Umbi') + '</h2>' +
      '<p class="note">' + (peg ? 'Jawatan semasa: <b>' + esc(p.jawatan) + '</b>. Jaga sokongan akar umbi dan perwakilan.' : 'Bina pengaruh di peringkat cawangan untuk membuka kelayakan bertanding.') + '</p><div class="choice-list tn-grid">';
    senarai.forEach(function (t) {
      var apT = t.kos && t.kos.ap ? t.kos.ap + ' AP' : 'Buat';                                // v16.19: butang AP tersendiri pada telefon (css/telefon.css, js/telefon.js)
      u += '<div class="tn-kad' + (t.id === syor ? ' is-syor' : '') + '"><button type="button" class="choice' + (t.id === syor ? ' is-syor' : '') + '" data-act="tindakan" data-id="' + esc(t.id) + '" data-fk="t:' + esc(t.id) + '"' + (t.boleh ? '' : ' disabled') + '>' +
        (t.id === syor ? '<span class="tn-syor">★ disyorkan</span>' : '') + '<span class="choice__title">' + esc(t.nama) + '</span><span class="choice__desc choice__desc--t">' + esc(t.penerangan) + '</span>' +
        '<span class="choice__fx">' + fxCip(t.ringkas) + (t.stres ? ['Stress ' + (t.stres.stress > 0 ? '+' : '') + t.stres.stress].concat(t.stres.kesihatan ? ['Kesihatan +' + t.stres.kesihatan] : []).map(function (x) { return '<span class="badge badge--gold fx-tel">' + x + '</span>'; }).join('') : '') + '</span>' +
        (t.boleh ? '' : '<span class="choice__desc" style="color:var(--danger)">🔒 ' + esc(t.sebab) + '</span>') + '</button><button type="button" class="tn-apc" aria-label="' + esc(t.nama) + ', ' + apT + '"' + (t.boleh ? '' : ' disabled') + '>' + apT + '</button></div>';
    });
    u += '</div>' + (state.mesej.tindakan ? '<p class="result" style="margin-top:12px">' + esc(state.mesej.tindakan) + '</p>' : '') + '</section>';
    var KB = W.MyPolitikKabinet;
    if (gKerajaan && KB && KB.ringkasan) {
      try { var kr = KB.ringkasan(p); if (kr.hasGovernmentRole) { u += '<div class="tn-mini"><div><b>💼 ' + esc(kr.portfolioName || kr.tahapNama || '') + '</b><small>KPI, peruntukan dan Jemaah Menteri di sub-tab Kerajaan.</small></div><button type="button" class="btn btn--sm" data-act="tn-sub" data-v="kerajaan">Buka Kerajaan →</button></div>'; } } catch (eK) { /* abaikan */ }
    }
    if (kl) {
      var peratus = clamp(Math.round(kl.ip / kl.ipMin * 100), 0, 100);
      u += lipat('tn-kelayakan', '<span>🎯 Kelayakan Bertanding</span>', '<p class="note">Capai ' + kl.ipMin + ' IP untuk membuka pertandingan AJK / Sayap Cawangan (tahun pemilihan). Jawatan Bahagian dan Pusat dibuka selepas anda memegang jawatan peringkat lebih rendah (mandat perwakilan tidak diperlukan).</p>' +
        '<div class="progress-wrap"><div class="progress__label"><span>Pengaruh</span><b>' + fmt(kl.ip) + ' / ' + kl.ipMin + '</b></div><div class="progress"><div class="progress__bar" style="width:' + peratus + '%"></div></div></div>' +
        '<div style="margin-top:12px">' + kl.senarai.map(function (e) { return '<div class="kv"><span>' + esc(e.jawatan) + '</span><b>' + (e.terbuka ? 'Terbuka' : 'Terkunci') + '</b></div>'; }).join('') + '</div>' +
        '<div style="margin-top:12px"><button type="button" class="btn btn--primary btn--sm" data-act="ke-tab" data-v="pemilihan">Ke Pemilihan</button></div>', { lencana: peratus >= 100 ? 'Layak' : peratus + '%' });
    }
    var isi = { utama: u, kawasan: gKawasan, kerajaan: gKerajaan, parti: gParti, media: gMedia + (gAset ? lipat('tn-aset', '<span>💼 Jawatan &amp; Aset Luar</span>', gAset, { buka: !gMedia }) : '') };
    SUB_TINDAKAN.forEach(function (k) { if (ada[k] && !menuTel) { h += '<div class="tn-pane" data-sub="' + k + '" role="tabpanel"' + (k === aktif ? '' : ' hidden') + '>' + isi[k] + '</div>'; } });
    return h;
  }

  /* ---------- Panel: Pemilihan & Kempen ---------- */
  function chipPertandingan(e) {
    if (e.selesai) { return '<span class="status-chip is-done">Selesai</span>'; }
    if (e.didaftar) { return '<span class="status-chip is-open">Berdaftar</span>'; }
    return e.terbuka ? '<span class="status-chip is-open">Terbuka</span>' : '<span class="status-chip is-lock">Terkunci</span>';
  }

  /** Kad "Jawatan & Mandat": semua jawatan dipegang (berbilang peringkat) dan mandat perwakilan tahun ini. */
  /** Banner status disiplin: siasatan, gantung, larangan, pecat (Fasal 20). */
  function bannerDisiplin(p) {
    if (!ET) { return ''; }
    var r = ET.ringkasan(p), h = '';
    if (r.status === 'dipecat' && W.MyPolitikPartiSendiri && W.MyPolitikPartiSendiri.menunggu(p)) { /* v16.11: kad ROS di bawah sudah menerangkan status */ }
    else if (r.status === 'dipecat' && dibacaPecat(p, statusAhli(p))) { /* v16.56: notis sudah dibaca */ }
    else if (r.status === 'dipecat' && p.mulaBebas) { /* v16.41: bermula Bebas, tiada pemecatan */ }
    else if (r.status === 'dipecat') {
      h += '<div class="banner banner--warn" role="alert"><strong>Keahlian anda dipecat</strong>' + esc(r.hukuman ? r.hukuman.perkara : '') + '. Semua jawatan hilang dan hak keahlian ditarik (Fasal 20.10d). ' +
        (r.rayuan && r.rayuan.boleh ? '<button type="button" class="btn btn--gold btn--sm" data-act="rayu" style="margin-top:8px">Hantar Rayuan Pemecatan</button>' : esc(r.rayuan ? r.rayuan.sebab : '')) + '</div>';
    } else if (r.status === 'digantung') {
      h += '<div class="banner banner--gantung" role="alert"><strong>Ahli (Digantung)</strong>Semua jawatan dilucutkan. Anda tidak boleh mencalon, mengundi, bertanding, berkempen atau menyertai mesyuarat sehingga bulan ' + esc(r.hukuman ? r.hukuman.tamatBulan + '/' + r.hukuman.tamatTahun : '') + ' (Fasal 20.10b). Anda masih boleh berkhidmat kepada masyarakat untuk membina Modal Sosial.</div>';
    } else if (r.status === 'dilarang') {
      h += '<div class="banner banner--warn" role="alert"><strong>Dilarang bertanding jawatan</strong>Sehingga bulan ' + esc(r.hukuman ? r.hukuman.tamatBulan + '/' + r.hukuman.tamatTahun : '') + ' (Fasal 20.10c). Anda masih boleh menjadi perwakilan dan berkhidmat.</div>';
    }
    if (r.siasatan) {
      h += '<div class="banner banner--warn" role="alert"><strong>Dalam siasatan Jawatankuasa Disiplin</strong>' + esc(r.siasatan.perkara) + '. ' +
        (r.siasatan.fasa === 'aduan' ? 'Aduan telah diterima; pendengaran bulan depan (Fasal 20.5).' : 'Pendengaran sedang dijalankan; keputusan bulan depan.') + '</div>';
    }
    return h;
  }

  function kadEtika(p) {
    if (!ET) { return ''; }
    var r = ET.ringkasan(p), cfg = ET.CONFIG;
    function bar(nilai, kelas, label) { return '<div class="kv"><span>' + label + '</span><b>' + nilai + '%</b></div><div class="meter__track" role="progressbar" aria-valuenow="' + nilai + '" aria-valuemin="0" aria-valuemax="100"><i class="' + (kelas === 'bahaya' ? 'is-kritikal' : kelas === 'amaran' ? 'is-sederhana' : '') + '" style="width:' + nilai + '%"></i></div>'; }
    var h = '<section class="card etika"><h2 class="card__title" style="margin:0 0 4px">Tataetika &amp; Tempoh Keahlian</h2>';
    h += '<p class="note">Kempen bersih membina <b>Modal Sosial</b> (kekuatan undi +' + r.bonusUndi + ') dan menurunkan risiko dilapor. Politik wang, fitnah dan ugutan melanggar Tataetika Ahli UMNO dan boleh dihukum Lembaga Disiplin (Fasal 20.10): amaran, gantung, dilarang bertanding atau dipecat.</p>';
    h += bar(r.modal, 'baik', 'Modal Sosial') + bar(r.risiko, r.risiko >= 45 ? 'bahaya' : r.risiko >= 20 ? 'amaran' : 'baik', 'Risiko Disiplin (' + r.labelRisiko + ')');
    h += '<div class="kv"><span>Tempoh keahlian</span><b class="' + (r.cukup3Tahun ? 'text-gold' : '') + '">' + Math.floor(r.bulanKeahlian / 12) + ' tahun ' + (r.bulanKeahlian % 12) + ' bulan' + (r.cukup3Tahun || tanpaStr(p) ? '' : (esSW(p.parti) || p.parti === 'PAS' || p.parti === 'PKR' || p.parti === 'DAP' || p.parti === 'AMANAH' || p.parti === 'BERSATU' || p.parti === 'BERJASA' || p.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(p.parti) ? ' (perlu 3 tahun untuk Bahagian)' : ' (perlu 3 tahun untuk Bahagian, Fasal 15.5)')) + '</b></div>';
    h += '<div class="kv"><span>Rekod disiplin</span><b>' + r.salah + ' hukuman' + (r.amaran ? ' · ' + r.amaran + ' amaran' : '') + '</b></div>';
    if (r.rekod && r.rekod.length) {
      h += '<details class="note" style="margin-top:6px"><summary>Sejarah disiplin</summary><ul style="margin:6px 0 0;padding-left:18px">' +
        r.rekod.slice(0, 6).map(function (x) { return '<li>' + esc(x.bulan + '/' + x.tahun + ': ' + x.mesej) + '</li>'; }).join('') + '</ul></details>';
    }
    return h + '</section>';
  }

  function kadJawatan(p) {
    if (!J) { return ''; }
    var senarai = J.ringkas(p), pc = J.perwakilanSah(p, 'cawangan'), pb = J.perwakilanSah(p, 'bahagian');
    function mandat(nama, x, peringkat) {
      var teks = x.sah ? 'Sah tahun ' + p.tahun + ' sahaja' : x.exOfficio ? 'Automatik (' + esc(x.sumberExOfficio) + ')' : x.luput ? 'Luput (tahun ' + x.tahun + ')' : 'Belum ada';
      return '<div class="kv"><span>' + esc(nama) + '</span><b class="' + (x.layak ? 'text-gold' : '') + '">' + teks + '</b></div>';
    }
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">Jawatan &amp; Mandat Anda</h2>';
    h += '<p class="note">Anda boleh memegang jawatan di <b>peringkat berbeza</b> serentak (Cawangan + Bahagian + Pusat), tetapi hanya <b>satu jawatan bagi setiap peringkat</b>. Setiap jawatan menambah Stress bulanan; terlalu banyak jawatan mencetus cemburu dan sabotaj akar umbi. ' +
      (J.sayapPemain(p) ? 'Laluan anda: <b>Sayap ' + esc(J.NAMA_SAYAP[J.sayapPemain(p)]) + '</b>.' : 'Laluan anda: <b>Utama / Induk</b>, jadi jawatan sayap tidak dibuka.') + '</p>';
    h += senarai.length ? '<div class="btn-group" style="flex-wrap:wrap;margin-bottom:10px">' + senarai.map(function (j) {
      return '<span class="badge-office badge-office--' + kelasLencana(j.jawatan) + '" title="' + esc(j.label) + '">' + esc(j.jawatan) + ' &middot; ' + esc(j.label) + '</span>'; }).join('') + '</div>'
      : '<p class="empty">Belum memegang sebarang jawatan.</p>';
    h += mandat('Perwakilan Cawangan ke Bahagian', pc) + mandat('Perwakilan Bahagian ke PAU', pb);
    h += '<p class="note" style="margin-top:8px">Mandat perwakilan hanya sah untuk tahun berjalan. Setiap tahun baharu, bertanding semula di Cawangan (bulan 4-5).</p></section>';
    return h;
  }

  /* v3.9: Gaya Kepimpinan (daripada cara bermain) */
  function kadWatak(p) {
    if (!WK) { return ''; }
    var w = WK.tentukan(p);
    return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">Gaya Kepimpinan Anda</h2>' +
      '<p style="margin:0 0 6px"><span class="badge badge--gold">' + esc(w.nama) + '</span></p>' +
      '<p class="note">' + esc(w.huraian) + '</p>' +
      (w.sebab.length ? '<p class="note">' + w.sebab.map(esc).join(' ') + '</p>' : '') +
      '<p class="note">Gaya ini dikira daripada pilihan anda dalam permainan dan boleh berubah.</p></section>';
  }

  /** v14.73: jadual keputusan kolej Bahagian UMNO: calon, Bahagian dimenangi, undi perwakilan (pemenang + 2 terdekat, dan anda). */
  function jadualKolej(kep) {
    var j = (kep.jadual || []).filter(function (x, i) { return i < Math.min(kep.kerusi || 1, 3) + 2 || x.pemain; }), maksU = 0, pU = null;
    j.forEach(function (x) { if (x.undi > maksU) { maksU = x.undi; pU = x; } });
    var t = '<table class="tb-kolej"><thead><tr><th>Calon</th><th>Bahagian</th><th>Undi perwakilan</th></tr></thead><tbody>' + j.map(function (x) {
      return '<tr' + (x.pemain ? ' class="is-anda"' : '') + '><td>' + (x.menang ? '✅ ' : '') + (x.pemain ? 'Anda' : '<span data-i18n-skip>' + esc(x.nama) + '</span>') + '</td><td><b>' + fmt(x.bahagian || 0) + '</b></td><td' + (x === pU ? ' style="font-weight:800"' : '') + '>' + fmt(x.undi) + '</td></tr>'; }).join('') + '</tbody></table>';
    if (pU && !pU.menang) { t += '<p class="note">⚠️ Calon dengan undi perwakilan tertinggi kalah kerana kurang Bahagian. Ini pernah berlaku dalam pemilihan Naib Presiden UMNO 2013.</p>'; }
    return t;
  }
  function barisPertandingan(e) {
    var a = state.anggaran[e.kod], kep = e.keputusan, h = '', cb = state.cabaran;
    var dicabar = !!(cb && e.jenis === 'jawatan' && !e.selesai && (cb.kod ? cb.kod === e.kod : cb.jawatanDicabar === e.jawatan));   // v8.0
    h += '<div class="item"><div class="item__head"><div><div class="item__title">' + esc(e.jawatan) + (e.pertahan ? ' <span class="badge badge--gold">Pertahan</span>' : '') + (dicabar ? ' <span class="badge badge--red" title="Pencabar menguatkan calon lawan">Dicabar: ' + esc(cb.penentang && cb.penentang.nama) + '</span>' : '') + (e.kumpulan === 'sayap' ? ' <span class="badge">Sayap</span>' : '') + '</div>' +
      '<p class="item__desc">' + fmt(e.kerusi) + ' kerusi' + (e.ipPerlu && !e.pertahan ? ' · perlu ' + e.ipPerlu + ' IP' : '') + (e.tetingkap ? ' · pengundian ' + esc(e.tetingkap.label.replace('Bulan', 'bulan')) : '') + (e.sebab && !e.terbuka ? ' · ' + esc(e.sebab) : '') + '</p></div>' + chipPertandingan(e) + '</div>';
    if (kep) {
      h += kep.kolej ? '<p class="result ' + (kep.menang ? 'is-good' : 'is-bad') + '">' + (kep.menang ? 'Menang' : 'Kalah') + ': kedudukan ' + kep.kedudukan + ' daripada ' + kep.jumlahCalon + ' calon, ' + kep.bahagian + ' / ' + kep.kolej + ' Bahagian, ' + fmt(kep.undi) + ' undi perwakilan.</p>' + jadualKolej(kep)   // v14.73: UMNO kolej Bahagian
        : '<p class="result ' + (kep.menang ? 'is-good' : 'is-bad') + '">' + (kep.menang ? 'Menang' : 'Kalah') + ': kedudukan ' + kep.kedudukan + ' daripada ' + kep.jumlahCalon + ' calon, ' + fmt(kep.undi) + ' undi.</p>';
    } else {
      h += '<div class="item__row">';
      if (!e.didaftar) { h += '<button type="button" class="btn btn--primary btn--sm" data-act="daftar" data-kod="' + esc(e.kod) + '" data-fk="d:' + esc(e.kod) + '"' + (e.terbuka ? '' : ' disabled') + '>' + (e.pertahan ? 'Pertahankan Jawatan' : 'Daftar Bertanding') + '</button>'; }
      else {
        h += '<button type="button" class="btn btn--gold btn--sm" data-act="undi" data-kod="' + esc(e.kod) + '" data-fk="u:' + esc(e.kod) + '"' + (e.bolehUndi ? '' : ' disabled') + '>Hari Mengundi' + (e.bolehUndi || !e.tetingkap ? '' : ' (' + esc(e.tetingkap.label.replace('Bulan', 'bulan')) + ')') + '</button>' +
             '<button type="button" class="btn btn--ghost btn--sm" data-act="peluang" data-kod="' + esc(e.kod) + '" data-fk="p:' + esc(e.kod) + '">Anggar Peluang</button>' +
             '<button type="button" class="btn btn--ghost btn--sm" data-act="tarik" data-kod="' + esc(e.kod) + '" data-fk="x:' + esc(e.kod) + '">Tarik Balik</button>';
      }
      h += '</div>';
      if (a) { h += a.ok ? '<div class="result pel-julat"><p style="margin:0"><span class="badge' + (a.label === 'Selesa' ? ' badge--success' : a.label === 'Seimbang' ? ' badge--gold' : ' badge--red') + '">' + esc(a.label) + '</span> <span>Peluang menang</span> <b>' + a.peluangMenang + '%</b> · <span>julat tinjauan ' + a.julat[0] + '-' + a.julat[1] + '%</span></p>' +   // v14.60: julat & label
        '<div class="pel-bar" aria-hidden="true"><i style="left:' + a.julat[0] + '%;width:' + Math.max(1, a.julat[1] - a.julat[0]) + '%"></i><b style="left:' + a.peluangMenang + '%"></b></div>' +
        (a.bahagian ? '<p class="note" style="margin:0"><span>Anggaran Bahagian dimenangi</span> <b>' + a.bahagian.bawah + '–' + a.bahagian.atas + ' / ' + a.bahagian.jumlah + '</b> · <span>dikira Bahagian demi Bahagian (satu Bahagian satu undi)</span></p>' : '') +   // v14.73
        '<p class="note" style="margin:0"><span>Kekuatan anda ' + a.kekuatan + '/100</span> · <span>' + a.jumlahCalon + ' calon</span> · <span>kedudukan purata ' + a.kedudukanPurata + '</span> · <span>ayunan hari mengundi ±' + a.ayunan + '</span></p></div>' : '<p class="result">' + esc(a.ralat) + '</p>'; }
    }
    return h + '</div>';
  }

  var TAJUK_PERINGKAT = {
    cawangan: ['Pemilihan Cawangan', 'Bulan 4-5 · Ketua, Naib Ketua dan AJK Cawangan, serta Perwakilan ke Bahagian (jawatan sayap dipilih dalam Mesyuarat Sayap)'],
    bahagian: ['Pemilihan Bahagian', 'Bulan 6 · Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian, serta Perwakilan ke PAU (jawatan sayap dipilih dalam Mesyuarat Sayap)'],
    sayap_cawangan: ['Pemilihan Sayap Cawangan', 'Bulan 4-5 · Ketua, Naib Ketua dan AJK Sayap Cawangan (tahun pemilihan) dan wakil sayap ke Mesyuarat Perwakilan Sayap Bahagian (laluan sayap sahaja)'],
    sayap_bahagian: ['Pemilihan Sayap Bahagian', 'Bulan 6 · Ketua, Naib Ketua dan AJK Sayap Bahagian (tahun pemilihan), G10 (10 wakil) ke Mesyuarat Perwakilan Bahagian dan G2 (2 wakil) ke Perhimpunan Sayap Pusat'],
    sayap_pau: ['Pemilihan Sayap Pusat', 'Bulan 9 · Ketua, Naib Ketua dan AJK Sayap Pusat, dipilih dalam Perhimpunan Sayap (Pra-PAU), laluan sayap sahaja'],
    pusat: ['Pemilihan Pusat (PAU)', 'Bulan 9 · Presiden, Timbalan Presiden, 3 Naib Presiden dan MKT']
  };
  /* v13.5: UMNO (Perlembagaan 2025): jawatan Pusat diundi dalam Mesyuarat Perwakilan Bahagian (Fasal 9.3, 9.4). */
  var TAJUK_UMNO = {
    sayap_pau: ['Pemilihan Sayap Pusat', 'Bulan 6 · Ketua, Naib Ketua dan AJK Sayap Pusat, diundi dalam Mesyuarat Perwakilan Sayap Bahagian (Fasal 9.4), laluan sayap sahaja'],
    pusat: ['Pemilihan Pusat', 'Bulan 6 · Presiden, Timbalan Presiden, 3 Naib Presiden dan MKT, diundi oleh perwakilan Mesyuarat Perwakilan Bahagian di 191 Bahagian (Fasal 9.3)']
  };
  function tajukPeringkat(p, lv) {
    if (p && p.parti === 'MUDA' && lv === 'bahagian') { return ['Pemilihan Bahagian', 'Bulan 5 · Ketua, Timbalan Ketua dan AJK Bahagian, serta perwakilan ke Perhimpunan Agung MUDA']; }   // v16.16
    if (p && p.parti === 'MUDA' && lv === 'pusat') { return ['Pemilihan Pusat (PAU)', 'Bulan 7 · 25 ahli JKEP. JKEP kemudian memilih Presiden, Timbalan Presiden dan Naib Presiden']; }
    var Um = W.MyPolitikUMNO; if (TAJUK_UMNO[lv] && Um && Um.baharu && Um.baharu(p)) { return TAJUK_UMNO[lv]; }
    if (lv === 'pusat' && W.MyPolitikAmanah && W.MyPolitikAmanah.adalah(p)) { return ['Pemilihan Pusat', 'Bulan ' + W.MyPolitikAmanah.CONFIG.BULAN_PUSAT + ' · 27 Ahli JPN dipilih di Konvensyen Nasional; Presiden, Timbalan Presiden dan Naib Presiden dipilih dalam Mesyuarat JPN (langkah 2)']; }   // v14.69
    if (lv === 'pusat' && W.MyPolitikDAP && W.MyPolitikDAP.adalah(p)) { return ['Pemilihan Pusat', 'Bulan ' + W.MyPolitikDAP.CONFIG.BULAN_PUSAT + ' · 30 Ahli JTP dipilih di Kongres Kebangsaan; Setiausaha Agung, Pengerusi Kebangsaan dan Naib Pengerusi Kebangsaan dipilih dalam Mesyuarat Pertama JTP (langkah 3)']; }   // v14.68
    var St = W.MyPolitikStruktur, mz = function (k) { return St && St.mesyuarat ? St.mesyuarat(p, k) : null; };   // v14.3: tanpa G10 / G2 bagi parti selain UMNO
    if (lv === 'sayap_bahagian' && mz('tanpaG10')) { return ['Pemilihan Sayap Bahagian', 'Bulan 6 · Ketua, Naib Ketua dan AJK Sayap Bahagian (tahun pemilihan)' + (mz('g2Kerusi') ? ' dan ' + mz('g2Kerusi') + ' Perwakilan Sayap Bahagian ke Perhimpunan Sayap Pusat' : '')]; }
    if (lv === 'sayap_bahagian' && mz('g10')) { return ['Pemilihan Sayap Bahagian', 'Bulan 6 · Ketua, Naib Ketua dan AJK Sayap Bahagian (tahun pemilihan) dan ' + mz('g10') + ' Wakil Sayap ke Mesyuarat Perwakilan Bahagian']; }
    if (lv === 'sayap_pau' && mz('g2Kerusi')) { return ['Pemilihan Sayap Pusat', 'Bulan 9 · Ketua, Naib Ketua dan AJK Sayap Pusat, dipilih dalam Perhimpunan Sayap Pusat, laluan sayap sahaja']; }
    return TAJUK_PERINGKAT[lv];
  }

  /* ---------- v8.30: bahagian boleh dilipat (keadaan disimpan dalam pelayar, ikut pemain) ---------- */
  function kunciLipat() { var p = S && S.loadPlayer(); return 'nusa_lipat_' + (p && p.id ? p.id : 'x'); }
  function bacaLipat() {
    var k = kunciLipat();
    if (state.lipatKunci !== k) { state.lipatKunci = k; state.lipat = {}; try { state.lipat = JSON.parse(W.localStorage.getItem(k) || '{}') || {}; } catch (e) { state.lipat = {}; } }
    return state.lipat;
  }
  function simpanLipat(id, buka) {
    bacaLipat()[id] = !!buka;
    try { W.localStorage.setItem(state.lipatKunci, JSON.stringify(state.lipat)); } catch (e) { /* abaikan */ }
  }
  /** Bahagian boleh lipat. tajuk = HTML ringkas (sudah di-escape). o: { buka: lalai, lencana: teks }. Keadaan pilihan pemain mengatasi lalai. */
  function lipat(id, tajuk, isi, o) {
    o = o || {}; if (!isi) { return ''; }
    var st = bacaLipat(), buka = Object.prototype.hasOwnProperty.call(st, id) ? !!st[id] : !!o.buka;
    return '<details class="lipat" data-lipat="' + esc(id) + '"' + (buka ? ' open' : '') + '><summary><span class="lipat__t">' + tajuk + '</span>' +
      (o.lencana ? '<span class="badge badge--gold lipat__l">' + esc(o.lencana) + '</span>' : '') + '</summary><div class="lipat__isi">' + isi + '</div></details>';
  }
  /** Bungkus satu kad sedia ada: tajuk diambil daripada h2 kad (atau o.tajuk), h2 dibuang supaya tidak berganda. */
  function lipatKad(id, html, o) {
    if (!html) { return ''; }
    o = o || {};
    var m = /<h2 class="card__title"[^>]*>([\s\S]*?)<\/h2>/.exec(html), n = (html.match(/<h2 class="card__title"/g) || []).length;
    var tajuk = o.tajuk ? esc(o.tajuk) : (m ? m[1] : '');
    if (m && n === 1 && !o.tajuk) { html = html.replace(m[0], ''); }
    return lipat(id, tajuk, html, o);
  }
  document.addEventListener('toggle', function (ev) {
    var d = ev.target; if (!d || !d.classList || !d.classList.contains('lipat')) { return; }
    var id = d.getAttribute('data-lipat'); simpanLipat(id, d.open);
    if (id === 'pf-pencapaian' && d.open && W.NusaPencapaian_UI && W.NusaPencapaian_UI.bilBaru()) { W.NusaPencapaian_UI.tandaDilihat(); var tp = $('tab-profil'); if (tp) { renderTabs(S.loadPlayer()); } }
  }, true);

  /** v8.30: tab Profil: kad identiti dan keahlian (dahulu dalam Pemilihan), Pencapaian dan Harta. */
  /** v8.33: kad Kerusi DUN anda (PBB): komposisi etnik dan tahap kerusi dalam PRN Sarawak. */
  function kadDUN(p) {
    var SW = W.MyPolitikSarawak, m = SW && SW.maklumat ? SW.maklumat(p) : null; if (!m) { return ''; }
    var kelas = m.tahap === 'sukar' ? 'is-lock' : m.tahap === 'selamat' ? 'is-done' : 'is-open';
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🗳️ Kerusi DUN Anda</h2>' +
      '<div class="kv"><span>DUN (Bahagian)</span><b>' + esc(m.nama) + '</b></div><div class="kv"><span>Parlimen</span><b>' + esc(m.parlimen) + '</b></div>' +
      '<div class="kv"><span>Pemilih (' + m.bil + ' daerah mengundi)</span><b>' + fmt(m.pemilih) + '</b></div>' +
      '<div class="kv"><span>Melayu/Melanau</span><b>' + m.melayu + '%</b></div><div class="kv"><span>Dayak (Iban, Bidayuh, Orang Ulu)</span><b>' + m.dayak + '%</b></div>' +
      '<div class="kv"><span>Cina</span><b>' + m.cina + '%</b></div>' +
      '<div class="kv"><span>Tahap kerusi</span><b><span class="status-chip ' + kelas + '">' + esc(m.tahapNama) + '</span> <span>(' + (m.ofset > 0 ? '+' : '') + m.ofset + ' sokongan asas)</span></b></div>' +
      '<div class="kv"><span>Lawan utama (label simulasi)</span><b data-jenama-skip>' + esc(m.lawan.join(', ')) + '</b></div>' +
      '<p class="note" style="font-size:.78rem">Kekuatan kerusi ialah andaian permainan berdasarkan komposisi etnik pemilih (kerusi majoriti Cina lebih sukar, kerusi Bumiputera lebih selamat), bukan ramalan atau data keputusan sebenar.</p></section>';
    return h;
  }

  /** v9.0: kad Imbangan Bumiputera & Pesaka (PBB). */
  /** v9.4: kad kerusi Parlimen pemain PBB (31 Parlimen Sarawak) dan musim pilihan raya seterusnya. */
  function kadParlimenPBB(p) {
    var SW = W.MyPolitikSarawak, m = SW && SW.maklumatParlimen ? SW.maklumatParlimen(p) : null; if (!m) { return ''; }
    var pr = W.MyPolitikPRU && W.MyPolitikPRU.getPRU ? W.MyPolitikPRU.getPRU(p) : null, kelas = m.tahap === 'sukar' ? 'is-lock' : m.tahap === 'selamat' ? 'is-done' : 'is-open';
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏛️ Kerusi Parlimen Anda</h2>' +
      '<div class="kv"><span>Parlimen</span><b>' + esc(m.nama) + (m.kod ? ' (' + esc(m.kod) + ')' : '') + '</b></div>' +
      '<div class="kv"><span>Bilangan DUN</span><b>' + (m.bilDUN || 1) + '</b></div>' +
      '<div class="kv"><span>Pemilih</span><b>' + fmt(m.pemilih) + '</b></div>' +
      '<div class="kv"><span>Melayu/Melanau</span><b>' + m.melayu + '%</b></div><div class="kv"><span>Dayak (Iban, Bidayuh, Orang Ulu)</span><b>' + m.dayak + '%</b></div>' +
      '<div class="kv"><span>Cina</span><b>' + m.cina + '%</b></div>' +
      '<div class="kv"><span>Tahap kerusi</span><b><span class="status-chip ' + kelas + '">' + esc(m.tahapNama) + '</span> <span>(' + (m.ofset > 0 ? '+' : '') + m.ofset + ' sokongan asas)</span></b></div>' +
      '<div class="kv"><span>Lawan utama (label simulasi)</span><b data-jenama-skip>' + esc(m.lawan.join(', ')) + '</b></div>' +
      (pr ? '<div class="kv"><span>Pilihan raya seterusnya</span><b>' + (pr.jenisPBB === 'PRU' ? '<span>PRU (kerusi Parlimen)</span>' : '<span>PRN Sarawak (kerusi DUN)</span>') + ' · ' + pr.tahunPRU + '</b></div>' : '') +
      '<p class="note" style="font-size:.78rem">PBB bertanding kerusi DUN dalam PRN dan kerusi Parlimen dalam PRU, dua pilihan raya berasingan (andaian jadual: PRN 2027, PRU 2028, kemudian setiap 5 tahun). Kerusi Parlimen anda ialah Parlimen yang mengandungi DUN anda. Kekuatan kerusi ialah andaian permainan, bukan data keputusan sebenar.</p></section>';
    return h;
  }

  function kadBlokPBB(p) {
    var SW = W.MyPolitikSarawak, r = SW && SW.ringkasBlok ? SW.ringkasBlok(p) : null; if (!r) { return ''; }
    function ef(n) { return n === 0 ? 'Sama rata' : n < 0 ? 'Lebih mudah (' + n + ')' : 'Lebih sukar (+' + n + ')'; }
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">⚖️ Imbangan Bumiputera &amp; Pesaka</h2>' +
      '<p class="note" style="font-size:.78rem">Jawatan Pusat dibahagi antara dua blok. Presiden mengikut giliran; Timbalan Presiden, Naib Presiden Kanan, Naib Presiden dan Majlis Tertinggi ditandingi dalam blok sendiri.</p>' +
      '<div class="kv"><span>Blok anda</span><b>' + r.ikon + ' ' + esc(r.nama) + '</b></div>' +
      '<div class="kv"><span>Giliran Presiden (setiap ' + r.giliranTahun + ' tahun)</span><b>' + esc(r.giliranNama) + '</b></div>' +
      '<div class="kv"><span>Presiden</span><b>' + esc(ef(r.ofsetPresiden)) + '</b></div>' +
      '<div class="kv"><span>Timbalan Presiden</span><b>' + esc(ef(r.ofsetTP)) + '</b></div>' +
      '<div class="kv"><span>Naib Presiden dan Ahli MKT</span><b>' + esc(ef(r.ofsetNaib)) + '</b></div>' +
      '<div class="kv"><span>Sokongan antara blok</span><b>' + r.sokongan + '/100</b></div>' +
      '<div class="meter__track" role="progressbar" aria-valuenow="' + r.sokongan + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + r.sokongan + '%"></i></div>' +
      '<p class="note" style="font-size:.78rem">Sokongan antara blok mengurangkan kelemahan blok anda dan memberi sedikit bonus di semua jawatan Pusat. Ia susut 1 sebulan sehingga 30. Angka ialah andaian permainan.</p>' +
      '<button type="button" class="btn btn--primary btn--sm" data-act="blok-dekati" data-fk="blok-dekati"' + (r.sudahBulanIni ? ' disabled' : '') + '>Dekati blok ' + esc(r.blok === 'pesaka' ? 'Bumiputera' : 'Pesaka') + ' (' + SW.BLOK_CFG.DEKATI_AP + ' AP, RM ' + fmt(SW.BLOK_CFG.DEKATI_MYR) + ')</button>' +
      (r.sudahBulanIni ? '<p class="note" style="font-size:.78rem">Sudah dilakukan bulan ini.</p>' : '') + '</section>';
    return h;
  }

  /** v9.3: Rundingan Kerusi GPS (Presiden PBB, 12 bulan sebelum PRN). */
  function kadGPS(p) {
    var SW = W.MyPolitikSarawak, st = SW && SW.statusRunding ? SW.statusRunding(p) : null; if (!st) { return ''; }
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🤝 Rundingan Kerusi GPS</h2>' +
      '<p class="note" style="font-size:.78rem">Sebagai Presiden, anda berunding dengan rakan GPS berapa kerusi PBB bertanding (daripada 82). Lebih banyak kerusi menaikkan bahagian PBB dalam GPS dan peluang menuntut Premier, tetapi boleh menjejaskan hubungan gabungan.</p>';
    if (st.sudah) { return h + '<div class="kv"><span>Keputusan rundingan</span><b>' + esc(SW.RUNDING.PILIHAN[st.sudah.pilihan] ? SW.RUNDING.PILIHAN[st.sudah.pilihan].nama : '') + ' · ' + st.sudah.kerusi + ' kerusi</b></div></section>'; }
    if (!st.dalamTempoh) { return h + '<p class="note">Rundingan dibuka ' + SW.RUNDING.BULAN_AWAL + ' bulan sebelum PRN (' + Math.max(0, st.bakiBulan - SW.RUNDING.BULAN_AWAL) + ' bulan lagi).</p></section>'; }
    var o = SW.RUNDING.PILIHAN;
    h += ['seimbang', 'tegas', 'beralah'].map(function (k) {
      var c = o[k]; return '<button type="button" class="btn btn--sm ' + (k === 'seimbang' ? 'btn--primary' : 'btn--ghost') + '" data-act="gps-runding" data-pil="' + k + '" data-fk="gps-' + k + '"' + (st.boleh ? '' : ' disabled') + '>' + esc(c.nama) + ': ' + c.kerusi + ' kerusi' + (c.hubungan ? ' (hubungan ' + (c.hubungan > 0 ? '+' : '') + c.hubungan + ')' : '') + '</button> ';
    }).join('') + '<p class="note" style="font-size:.78rem">Kos ' + SW.RUNDING.AP + ' AP, sekali setiap PRN. Angka ialah andaian permainan, bukan pembahagian kerusi sebenar.</p></section>';
    return h;
  }

  /** v10.0: kad mod ringan (parti rakan GPS, cth PRS): Pengaruh GPS, kuota kerusi dan rundingan. */
  function kadRingan(p) {
    var SWm = W.MyPolitikSarawak, r = SWm && SWm.ringkasRingan ? SWm.ringkasRingan(p) : null; if (!r) { return ''; }
    if (r.pembangkang) {
      return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">📢 Naratif Pembangkang</h2>' +
        '<p class="note" style="font-size:.78rem">Mod ringan: ' + esc(p.parti) + ' ialah parti pembangkang di luar GPS. Tiada Premier, Menteri, kuota atau rundingan GPS; lawan anda ialah parti GPS.</p>' +
        '<div class="kv"><span>Naratif Pembangkang</span><b>' + r.naratif + '/100 (kesan kerusi ' + (r.ofsetNaratif >= 0 ? '+' : '') + r.ofsetNaratif + ')</b></div>' +
        '<button type="button" class="btn btn--sm btn--ghost" data-act="naratif-kempen" data-fk="naratif-kempen">Kempen Naratif (' + SWm.NARATIF.AP + ' AP, RM ' + SWm.NARATIF.MYR.toLocaleString('en') + ')</button></section>';
    }
    var st = SWm.statusRundingRakan(p), R = SWm.RINGAN;
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🤝 Pengaruh dalam GPS</h2>' +
      '<p class="note" style="font-size:.78rem">Mod ringan: ' + esc(p.parti) + ' ialah parti rakan GPS. Tiada Premier atau imbangan blok; kerusi DUN anda bergantung pada kuota kerusi GPS.</p>' +
      '<div class="kv"><span>Pengaruh GPS</span><b>' + r.pengaruh + '/100</b></div>' +
      '<div class="kv"><span>Kuota kerusi DUN ' + esc(p.parti) + '</span><b>' + r.kuota + ' / ' + r.jumlahGPS + ' (asas ' + r.kuotaAsas + ')</b></div>' +
      '<div class="kv"><span>Kerusi DUN anda</span><b>' + (r.dalamKuota ? '✅ dalam kuota' : '⛔ di luar kuota') + (r.kedudukan ? ' (kedudukan ' + r.kedudukan + ')' : '') + '</b></div>' +
      (r.kaum ? '<div class="kv"><span>Imbangan Kaum Kawasan</span><b>' + r.kaumImbangan + '/100 (kesan kerusi ' + (r.ofsetKaum >= 0 ? '+' : '') + r.ofsetKaum + ')</b></div>' +
        ['melayu', 'dayak', 'cina'].map(function (g) { var kk = SWm.KAUM[g]; return '<div class="kv"><span>' + esc(kk.nama) + ' (' + Math.round(r.kaumSaham[g]) + '% pengundi)</span><b>' + r.kaum[g] + '/100</b></div><button type="button" class="btn btn--sm btn--ghost" data-act="kaum-janji" data-kaum="' + g + '" data-fk="kaum-' + g + '">Janji kepada ' + esc(kk.nama) + ' (' + SWm.KAUM_CFG.AP + ' AP, RM ' + SWm.KAUM_CFG.MYR.toLocaleString('en') + ')</button> '; }).join('') : '') +
      (r.bandar !== null ? '<div class="kv"><span>Sokongan Bandar</span><b>' + r.bandar + '/100 (kesan kerusi ' + (r.ofsetBandar >= 0 ? '+' : '') + r.ofsetBandar + ')</b></div><button type="button" class="btn btn--sm btn--ghost" data-act="bandar-program" data-fk="bandar-program">Program Bandar (' + SWm.BANDAR.AP + ' AP, RM ' + SWm.BANDAR.MYR.toLocaleString('en') + ')</button> ' : '') +
      '<button type="button" class="btn btn--sm btn--ghost" data-act="gps-lobi" data-fk="gps-lobi">Lobi Majlis GPS (' + R.LOBI_AP + ' AP, RM ' + R.LOBI_MYR.toLocaleString('en') + ')</button> ';
    if (st && st.sudah) { h += '<div class="kv"><span>Keputusan rundingan</span><b>' + st.sudah.kerusi + ' kerusi</b></div>'; }
    else if (st && st.dalamTempoh) {
      h += '<p class="note" style="font-size:.78rem">Rundingan kuota dibuka. Tuntut lebih berjaya dengan peluang ' + Math.round(SWm.peluangTuntut(p) * 100) + '%.</p>' +
        ['terima', 'tuntut', 'beralah'].map(function (k) { var nm = k === 'terima' ? 'Terima tawaran' : k === 'tuntut' ? 'Tuntut lebih (+' + R.TUNTUT_TAMBAH + ')' : 'Beralah (-' + R.BERALAH_KURANG + ')'; return '<button type="button" class="btn btn--sm ' + (k === 'terima' ? 'btn--primary' : 'btn--ghost') + '" data-act="gps-rakan" data-pil="' + k + '" data-fk="gps-rakan-' + k + '"' + (st.boleh ? '' : ' disabled') + '>' + esc(nm) + '</button> '; }).join('') +
        '<p class="note" style="font-size:.78rem">Kos ' + R.AP + ' AP, sekali setiap PRN. Angka ialah andaian permainan.</p>';
    } else if (st && !st.bukanPRN) { h += '<p class="note" style="font-size:.78rem">Rundingan kuota dibuka ' + R.BULAN_AWAL + ' bulan sebelum PRN (' + Math.max(0, st.bakiBulan - R.BULAN_AWAL) + ' bulan lagi).</p>'; }
    return h + '</section>';
  }

  /* v14.20: tab Profil disusun semula (audit 9 peringkat + 6 parti, mockup dipersetujui).
     Sub-tab: Ringkasan (jubin identiti) · Jawatan · Parti · Peribadi · Pencapaian · Kerjaya.
     Semua sub-tab dirender (yang tidak aktif disembunyikan) supaya pautan dan ujian sedia ada kekal. */
  var SUB_PROFIL = ['ringkasan', 'jawatan', 'parti', 'peribadi', 'keluarga', 'pencapaian', 'kerjaya'];   // v14.64: sub-tab Keluarga
  function subProfil(id) { if (id) { simpanLipat('_subProfil', id); state.subProfil = id; state.subProfilManual = true; render(); } return state.subProfil || bacaLipat()._subProfil || 'ringkasan'; }
  function buangBalut(html) { return String(html || '').replace(/^\s*<section[^>]*>/, '').replace(/<h2 class="card__title"[^>]*>[\s\S]*?<\/h2>/, '').replace(/<\/section>\s*$/, ''); }
  /** Jawatan & Mandat + Jawatan & Letak Jawatan digabung dalam satu kad. */
  function kadJawatanGabung(p) {
    if (!J) { return ''; }
    var lk = W.MyPolitikLetakUI ? W.MyPolitikLetakUI.kad(p) : '', pc = J.perwakilanSah(p, 'cawangan'), pb = J.perwakilanSah(p, 'bahagian'), senarai = J.ringkas(p);
    function mandat(nama, x) {
      var teks = x.sah ? 'Sah tahun ' + p.tahun + ' sahaja' : x.exOfficio ? 'Automatik (' + esc(x.sumberExOfficio) + ')' : x.luput ? 'Luput (tahun ' + x.tahun + ')' : 'Belum ada';
      return '<div class="kv"><span>' + esc(nama) + '</span><b class="' + (x.layak ? 'text-gold' : '') + '">' + teks + '</b></div>';
    }
    var h = '<section class="card pf-jawatan"><h2 class="card__title" style="margin:0 0 4px">🏛️ Jawatan &amp; Mandat</h2>';
    if (statusAhli(p).pecat) { return h + '<p class="empty">Bukan ahli parti: tiada jawatan atau mandat perwakilan.</p></section>'; }   // v14.32
    if (lk) { h += '<div class="letak-kad">' + buangBalut(lk) + '</div>'; }
    else { h += senarai.length ? '<div class="btn-group" style="flex-wrap:wrap;margin-bottom:10px">' + senarai.map(function (j) { return '<span class="badge-office badge-office--' + kelasLencana(j.jawatan) + '">' + esc(j.jawatan) + ' &middot; ' + esc(j.label) + '</span>'; }).join('') + '</div>' : '<p class="empty">Belum memegang sebarang jawatan.</p>'; }
    if (tanpaStr(p)) { return h + '<p class="note">Pangkat Kancil naik melalui Mata Kancil. Semua ahli boleh hadir Konvensyen dan mengundi; tiada perwakilan.</p></section>'; }   // v16.15
    h += '<h3 class="letak-h">Mandat perwakilan</h3>' + mandat('Perwakilan Cawangan ke Bahagian', pc) + mandat('Perwakilan Bahagian ke PAU', pb);
    h += '<details class="pf-info"><summary>ⓘ Peraturan jawatan</summary><p class="note">Anda boleh memegang jawatan di <b>peringkat berbeza</b> serentak (Cawangan + Bahagian + Pusat), tetapi hanya <b>satu jawatan bagi setiap peringkat</b>. Setiap jawatan menambah Stress bulanan; terlalu banyak jawatan mencetus cemburu dan sabotaj akar umbi. ' +
      (J.sayapPemain(p) ? 'Laluan anda: <b>Sayap ' + esc(J.NAMA_SAYAP[J.sayapPemain(p)]) + '</b>.' : 'Laluan anda: <b>Utama / Induk</b>, jadi jawatan sayap tidak dibuka.') + '</p><p class="note">Mandat perwakilan hanya sah untuk tahun berjalan. Setiap tahun baharu, bertanding semula di Cawangan (bulan 4-5).</p></details>';
    return h + '</section>';
  }
  /** Jubin ringkasan identiti (setiap jubin membuka sub-tab berkaitan). */
  function jubinProfil(p) {
    var t = [];
    function jb(sub, k, b, s, bar, cls) { t.push('<button type="button" class="pf-jubin' + (cls ? ' ' + cls : '') + '" data-act="pf-sub" data-v="' + sub + '"><span class="pf-jubin__k">' + k + '</span><b>' + esc(b) + '</b>' + (s ? '<small>' + esc(s) + '</small>' : '') + (bar != null ? '<span class="pf-jubin__bar"><i style="width:' + clamp(bar, 0, 100) + '%"></i></span>' : '') + '</button>'); }
    try {
      var sen = J ? J.ringkas(p) : [], sy = J && J.sayapPemain(p), saJ = statusAhli(p);
      var praP = !!(W.MyPolitikProfesional && W.MyPolitikProfesional.aktif(p));   // v16.55 (baris 194): belum masuk politik
      if (praP) { jb('ringkasan', 'Jawatan parti', 'Tiada', 'Belum menyertai politik'); }
      else if (saJ.pecat) { jb('kerjaya', 'Jawatan parti', saJ.bebas || p.mulaBebas ? 'Ahli Politik Bebas' : 'Bukan Ahli (Dipecat)', saJ.sejak ? 'Dipecat ' + saJ.sejak : '', null, 'is-w'); }   // v14.32
      else if (saJ.gantung) { jb('jawatan', 'Jawatan parti', 'Ahli Digantung', 'Hingga ' + saJ.hingga, null, 'is-w'); }
      else { jb('jawatan', 'Jawatan parti', p.jawatan || 'Ahli Biasa', sen.length > 1 ? 'Memegang ' + sen.length + ' jawatan' : (sy ? 'Laluan sayap ' + J.NAMA_SAYAP[sy] : 'Laluan Utama / Induk')); }
      var PR = W.MyPolitikPRU, st = PR && PR.semuaStatus ? PR.semuaStatus(p) : [];
      if (st.length) { jb('jawatan', 'Wakil rakyat', st.map(function (s) { return (s.jenis === 'ADUN' ? 'ADUN ' : 'MP ') + (s.kerusi || ''); }).join(' + '), (st[0].kerajaan ? 'kerajaan' : 'pembangkang') + ' · sejak ' + (st[0].sejakTahun || p.tahun)); }
      var KB = W.MyPolitikKabinet, kr = KB && KB.ringkasan ? KB.ringkasan(p) : null;
      if (kr && kr.hasGovernmentRole) { jb('jawatan', 'Kerajaan', kr.portfolioName || kr.tahapNama || '', kr.tahapNama || ''); }
      else if (st.length) { var mb = KB && KB.semakMB ? KB.semakMB(p) : null; jb('jawatan', 'Kerajaan', 'Tiada jawatan', mb && mb.item ? mb.label + ': ' + mb.item.filter(function (x) { return x.ok; }).length + '/' + mb.item.length + ' syarat' : ''); }
      if (ET && !praP) { var r = ET.ringkasan(p); jb('parti', 'Modal Sosial', r.modal + '%', 'Risiko disiplin ' + r.labelRisiko + ' · ' + r.salah + ' hukuman', r.modal); if (saJ.pecat) { p.mulaBebas ? jb('kerjaya', 'Keahlian', 'Tidak berparti', 'Sertai parti di Kerjaya') : jb('parti', 'Keahlian', 'Terlucut', r.rayuan && r.rayuan.boleh ? 'Rayuan boleh dihantar' : 'Rayuan dibuka ' + saJ.hingga, null, 'is-w'); } else { jb('parti', 'Keahlian', Math.floor(r.bulanKeahlian / 12) + ' tahun ' + (r.bulanKeahlian % 12) + ' bulan', E && E.getKitaran ? 'Pemilihan seterusnya ' + E.getKitaran(p.tahun).pemilihanBerikutnya : ''); } }
      var GLj = W.MyPolitikGelaran, gj = GLj ? GLj.ringkasan(p) : null;                       // v16.05 (maklum balas baris 94): gelaran & pingat mudah dijumpai
      if (gj) { var nmG = (gj.tun ? 'Tun' : gj.tansri ? 'Tan Sri' : gj.utamaKini ? gj.utamaKini.nama : gj.dato ? 'Datuk' : ''), nG = (gj.dato ? 1 : 0) + (gj.tansri ? 1 : 0) + (gj.tun ? 1 : 0) + gj.semuaNegeri.length, nP = gj.anugerah.filter(function (x) { return x.diperoleh; }).length;
        t.push('<button type="button" class="pf-jubin" data-act="ke-sub" data-v="tindakan:media" data-gl-ke><span class="pf-jubin__k">Gelaran &amp; pingat</span><b' + (nmG ? ' data-i18n-skip' : '') + '>' + esc(nmG || 'Belum ada') + '</b><small><span>' + nG + ' gelaran</span> · <span>' + nP + ' / ' + gj.anugerah.length + ' pingat</span></small></button>'); }
      var LT = W.MyPolitikLetak, bb = LT && LT.bebanSebulan ? LT.bebanSebulan(p) : 0;
      if (bb) { jb('jawatan', 'Stress jawatan', 'Beban +' + bb + ' sebulan', sen.length + ' jawatan parti, ' + st.length + ' kerusi', bb * 4, 'is-w'); }
      var PD = W.MyPolitikPendidikan, pd = PD && PD.ringkasan ? PD.ringkasan(p) : null;
      if (pd) { jb('peribadi', 'Pendidikan', pd.nama, pd.belajar ? 'Sedang belajar: ' + pd.belajar.nama : (pd.bonusLobi ? 'Lobi portfolio +' + pd.bonusLobi + '%' : '')); }
      var KL = W.MyPolitikKeluarga;
      if (KL && !p.tamat) { var kk = KL.keadaan(p); jb('keluarga', 'Keluarga', kk.pasangan ? 'Berkahwin' : 'Bujang', kk.pasangan ? 'Bilangan anak: ' + kk.anak.length : (kk.kahwin.boleh ? 'Boleh berkahwin' : '')); }
      var HT = W.MyPolitikHarta, hr = HT && HT.ringkasan ? HT.ringkasan(p) : null;
      if (hr) { jb('peribadi', 'Harta bersih', 'RM ' + fmt(hr.bersih), 'Tunai RM ' + fmt(hr.tunai) + ' · aset RM ' + fmt(hr.nilaiAset), null, hr.menunggu ? 'is-w' : ''); }
    } catch (e) { /* abaikan */ }
    var gaya = '';
    try { if (WK) { var w = WK.tentukan(p); gaya = '<button type="button" class="pf-gaya" data-act="pf-sub" data-v="peribadi"><b>🎯 Gaya Kepimpinan: ' + esc(w.nama) + '</b><small>' + esc(w.huraian) + '</small></button>'; } } catch (e2) { /* abaikan */ }
    var pj = ''; try { pj = W.NusaPejabat3D && !(W.MyPolitikProfesional && W.MyPolitikProfesional.aktif(p)) ? W.NusaPejabat3D.kad(p) : ''; } catch (e3) { /* abaikan */ }   // v16.03: Pejabat Anda 3D
    return pj + '<div class="pf-jubin-grid">' + t.join('') + '</div>' + gaya;
  }
  function panelProfil(p) {
    var hm = W.MyPolitikHarta && W.MyPolitikHarta.menunggu(p), nb = W.NusaPencapaian_UI ? W.NusaPencapaian_UI.bilBaru() : 0;
    var sJawatan = lipatKad('pf-jawatan', kadJawatanGabung(p), { buka: true }) + lipatKad('pf-dun', kadDUN(p), { buka: true }) + lipatKad('pf-parlimen', kadParlimenPBB(p)) + lipatKad('pf-blok', kadBlokPBB(p), { buka: true }) + lipatKad('pf-gps', kadGPS(p), { buka: true }) + (W.MyPolitikSenatUI && !statusAhli(p).pecat ? lipatKad('pf-senat', W.MyPolitikSenatUI.kad(p), { buka: true }) : '') +   // v14.21: Senator Dewan Negara
      (W.NusaPRU_UI && W.NusaPRU_UI.kadProfil ? W.NusaPRU_UI.kadProfil(p) : '');
    var sParti = (W.MyPolitikPopularitiUI ? lipatKad('pf-populariti', W.MyPolitikPopularitiUI.kad(p), { buka: true }) : '') + lipatKad('pf-ringan', kadRingan(p), { buka: true }) + (W.MyPolitikMCAUI ? lipatKad('pf-mca', W.MyPolitikMCAUI.kad(p), { buka: true }) : '') + (W.MyPolitikMICUI ? lipatKad('pf-mic', W.MyPolitikMICUI.kad(p), { buka: true }) : '') + (W.MyPolitikSabahBNUI ? lipatKad('pf-sbn', W.MyPolitikSabahBNUI.kad(p), { buka: true }) : '') + (W.MyPolitikPPPUI ? lipatKad('pf-ppp', W.MyPolitikPPPUI.kad(p), { buka: true }) : '') + (W.MyPolitikBERJASAUI ? lipatKad('pf-berjasa', W.MyPolitikBERJASAUI.kad(p), { buka: true }) : '') + (W.MyPolitikPartiSendiriUI ? lipatKad('pf-sendiri', W.MyPolitikPartiSendiriUI.kad(p), { buka: true }) : '') + (W.MyPolitikPejuangUI ? lipatKad('pf-pejuang', W.MyPolitikPejuangUI.kad(p), { buka: true, tajuk: '🛡️ PEJUANG' }) : '') + (W.MyPolitikMudaUI ? lipatKad('pf-muda', W.MyPolitikMudaUI.kad(p), { buka: true, tajuk: '🏛️ MUDA' }) : '') + (W.MyPolitikBersamaUI ? lipatKad('pf-bersama', W.MyPolitikBersamaUI.kad(p), { buka: true, tajuk: '📱 BERSAMA' }) : '') + (W.MyPolitikPSMUI ? lipatKad('pf-psm', W.MyPolitikPSMUI.kad(p), { buka: true }) : '') + (W.MyPolitikGRSUI ? lipatKad('pf-grs', W.MyPolitikGRSUI.kad(p), { buka: true }) : '') + (W.MyPolitikWarisanUI ? lipatKad('pf-warisan', W.MyPolitikWarisanUI.kad(p), { buka: true }) : '') + (W.MyPolitikAmanahUI ? lipatKad('pf-amanah', W.MyPolitikAmanahUI.kad(p), { buka: true }) : '') + (W.MyPolitikBersatuUI ? lipatKad('pf-bersatu', W.MyPolitikBersatuUI.kad(p), { buka: true }) : '') + (W.MyPolitikPBRSUI ? lipatKad('pf-pbrs', W.MyPolitikPBRSUI.kad(p), { buka: true }) : '') + (W.MyPolitikPASUI ? lipatKad('pf-pas', W.MyPolitikPASUI.kad(p), { buka: true }) : '') + (W.MyPolitikDHPPUI ? lipatKad('pf-dhpp', W.MyPolitikDHPPUI.kad(p), { buka: false }) : '') + (W.MyPolitikPKRUI ? lipatKad('pf-pkr', W.MyPolitikPKRUI.kad(p), { buka: true }) : '') + (W.MyPolitikDAPUI ? lipatKad('pf-dap', W.MyPolitikDAPUI.kad(p), { buka: true }) : '') + (W.MyPolitikUMNOUI ? lipatKad('pf-umno', W.MyPolitikUMNOUI.kad(p), { buka: true }) : '') +
      lipatKad('pf-etika', kadEtika(p), { buka: true });
    var saP = statusAhli(p);                                                            // v14.32: bukan ahli / digantung
    if (saP.pecat) { sParti = '<div class="banner banner--pecat pf-bukan-ahli" role="status">' + bannerPecat(p, saP) + '</div>' + lipatKad('pf-etika', kadEtika(p), { buka: true }); }
    else if (saP.gantung) { sParti = '<div class="banner banner--gantung"><strong>⏸️ <span>Keahlian digantung hingga</span> ' + esc(saP.hingga) + '</strong><span>Tindakan parti dikunci sehingga tempoh gantung tamat.</span></div><div class="pf-kunci" inert>' + sParti.replace(lipatKad('pf-etika', kadEtika(p), { buka: true }), '') + '</div>' + lipatKad('pf-etika', kadEtika(p), { buka: true }); }
    var sPeribadi = (W.MyPolitikKerabatUI ? W.MyPolitikKerabatUI.kad(p) : '') + (W.MyPolitikPendidikanUI ? lipatKad('pf-pendidikan', W.MyPolitikPendidikanUI.kad(p), { buka: true }) : '') + 
      (W.NusaHarta_UI ? lipat('pf-harta', '<span>💰 Harta</span>', W.NusaHarta_UI.panel(p), { buka: true, lencana: hm ? '!' : '' }) : '') + lipatKad('pf-gaya', kadWatak(p));
    var sPencapaian = W.NusaPencapaian_UI ? lipat('pf-pencapaian', '<span>🏆 Pencapaian</span>', W.NusaPencapaian_UI.panel(p), { buka: true, lencana: nb ? String(nb) : '' }) : '';
    var kTYT = W.MyPolitikTYTUI ? W.MyPolitikTYTUI.kad(p) : '', kSel = W.MyPolitikSelepasUI ? W.MyPolitikSelepasUI.kad(p) : '';
    var kPc = saP.pecat && !p.mulaBebas && saP.h ? '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🗂️ <span>Sejarah keahlian</span></h2><div class="kv"><span>Dipecat daripada</span><b data-i18n-skip data-jenama-skip>' + esc(namaPartiP(p)) + '</b></div>' + (saP.sejak ? '<div class="kv"><span>Tarikh</span><b data-i18n-skip>' + esc(saP.sejak) + '</b></div>' : '') + (saP.h.perkara ? '<div class="kv"><span>Sebab</span><b><span>' + esc(saP.h.perkara) + '</span></b></div>' : '') + (saP.hingga ? '<div class="kv"><span>Rayuan dibuka</span><b data-i18n-skip>' + esc(saP.hingga) + '</b></div>' : '') + '</section>' : '';
    var sKerjaya = (kTYT ? lipatKad('pf-tyt', kTYT, { buka: true }) : '') + (kSel ? lipatKad('pf-selepas', kSel, { buka: true }) : '') + (W.NusaPindah_UI ? lipatKad('pf-pindah', W.NusaPindah_UI.kad(p), { buka: true }) : '') + (W.MyPolitikLompatUI ? lipatKad('pf-lompat', W.MyPolitikLompatUI.kad(p), { buka: true }) : '') + (W.MyPolitikPartiSendiriUI ? lipatKad('pf-tubuh', W.MyPolitikPartiSendiriUI.kadTubuh(p), { buka: true }) : '') + (kPc ? lipatKad('pf-pecat', kPc) : '');
    var segera = !!(kSel || (p.tyt && p.tyt.tawaran));
    var sKeluarga = W.MyPolitikKeluargaUI ? W.MyPolitikKeluargaUI.kad(p) + (W.NusaKeluargaPilihanUI ? W.NusaKeluargaPilihanUI.kad(p) : '') + lipatKad('pf-dinasti', W.MyPolitikKeluargaUI.pokok(p), { buka: true }) : '';   // v14.64
    if (W.MyPolitikProfesional && W.MyPolitikProfesional.aktif(p)) { sParti = ''; sJawatan = ''; }   // v16.55 (baris 194)
    var isi = { ringkasan: jubinProfil(p), jawatan: sJawatan, parti: sParti, peribadi: sPeribadi, keluarga: sKeluarga, pencapaian: sPencapaian, kerjaya: sKerjaya };
    var PTn = W.MyPolitikParti && W.MyPolitikParti.jenama ? W.MyPolitikParti.jenama(p.parti) : null;
    var LBL = { ringkasan: '👤 Ringkasan', jawatan: '🏛️ Jawatan', parti: saP.pecat ? '⚖️ Keahlian' : '🗳️ ' + esc((PTn && PTn.pendek) || p.parti || 'Parti'), peribadi: '🎓 Peribadi', keluarga: '👪 Keluarga', pencapaian: '🏆 Pencapaian', kerjaya: '🔀 Kerjaya' };
    var klP = W.MyPolitikKeluarga && !p.tamat ? W.MyPolitikKeluarga.keadaan(p).peristiwa : null;   // v14.64
    var bil = { pencapaian: nb ? String(nb) : '', peribadi: hm ? '!' : '', keluarga: klP ? '!' : '', kerjaya: segera ? '!' : '' };
    var aktif = subProfil(); if (segera && !state.subProfilManual) { aktif = 'kerjaya'; } if (!isi[aktif]) { aktif = 'ringkasan'; }
    var h = '<div class="tn-seg" role="tablist" aria-label="Bahagian profil">' + SUB_PROFIL.filter(function (k) { return isi[k]; }).map(function (k) {
      return '<button type="button" role="tab" class="tn-seg__b' + (k === aktif ? ' is-on' : '') + '" aria-selected="' + (k === aktif) + '" data-act="pf-sub" data-v="' + k + '">' + LBL[k] + (bil[k] ? '<i>' + bil[k] + '</i>' : '') + '</button>';
    }).join('') + '</div>';
    SUB_PROFIL.forEach(function (k) { if (isi[k]) { h += '<div class="tn-pane" data-sub="' + k + '" role="tabpanel"' + (k === aktif ? '' : ' hidden') + '>' + isi[k] + '</div>'; } });
    return h;
  }

  function panelPemilihan(p) {
    if (!E) { return '<div class="card"><p class="empty">Modul pemilihan tidak dimuatkan.</p></div>'; }
    var st = E.getStatusModul(p), f = st.fokus, h = '';
    state.cabaran = I && I.getCabaranAktif ? I.getCabaranAktif() : null;          // v8.0: untuk lencana "Dicabar" pada pertandingan
    h += '<div class="banner ' + (f.fasa === 'pemilihan' ? 'banner--gold' : '') + '"><strong>' + esc(p.tahun + ': ' + f.tajuk + (K ? ' · Bulan ' + p.bulan : '')) + '</strong>' + esc(f.fokus.join(' · ')) +
      (f.fasa === 'pemilihan' ? '' : '. Pertandingan jawatan seterusnya pada ' + f.pemilihanBerikutnya + '.') + '</div>';
    h += PUIh(p, 'pemilihan') + (W.MyPolitikDHPPUI ? W.MyPolitikDHPPUI.kadPemilihan(p) : '') + (W.MyPolitikVeteranUI ? W.MyPolitikVeteranUI.kadPemilihan(p) : '') + (W.MyPolitikKerusiPartiUI ? W.MyPolitikKerusiPartiUI.kad(p) : '') + (W.MyPolitikUMNOUI ? W.MyPolitikUMNOUI.banner(p) : '') + bannerDisiplin(p) + bannerUndiTP(p) + bannerTransisi(p) + kadBlok(p) + (window.MyPolitikRival ? window.MyPolitikRival.htmlKad(p) : '') + (window.MyPolitikNegeri ? window.MyPolitikNegeri.htmlKad(p) + window.MyPolitikNegeri.sayap.htmlKad(p) : '');
    if (f.fasa !== 'pemilihan') {
      h += '<div class="banner"><strong>Pertandingan jawatan ditutup</strong>' + (tanpaStr(p) ? 'Tahun pentadbiran: kumpul Mata Kancil di Tindakan › Parti.' : 'Tahun pentadbiran: hanya pemilihan perwakilan tahunan yang dibuka.') + ' Pertandingan jawatan dan kempen dibuka semula pada tahun ' + f.pemilihanBerikutnya + '.</div>';
    }

    var daftar = st.pertandingan.filter(function (e) { return e.didaftar && !e.selesai; });
    if (!daftar.some(function (e) { return e.kod === state.kodSimulasi; })) { state.kodSimulasi = daftar.length ? daftar[0].kod : ''; }

    var bukaSeterusnya = false;
    ['cawangan', 'sayap_cawangan', 'bahagian', 'sayap_bahagian', 'sayap_pau', 'pusat'].forEach(function (lv) {
      var baris = st.pertandingan.filter(function (e) { return e.peringkat === lv; });
      var dapP = lv !== 'pusat' ? null : (W.MyPolitikDAPUI && W.MyPolitikDAPUI.pusat ? W.MyPolitikDAPUI.pusat(p) : null) || (W.MyPolitikAmanahUI && W.MyPolitikAmanahUI.pusat ? W.MyPolitikAmanahUI.pusat(p) : null);   // v14.68: langkah JTP DAP; v14.69: langkah JPN Amanah
      if (!baris.length && !(dapP && dapP.papar)) { return; }   // v14.69: keputusan Mesyuarat JPN (bulan 1) tanpa baris pertandingan
      var cLv = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">' + tajukPeringkat(p, lv)[0] + '</h2><p class="note"><span>' + tajukPeringkat(p, lv)[1] + '</span>' + (tanpaStr(p) ? '<span>. Semua ahli mengundi secara digital.</span></p>' : p.parti === 'MUDA' ? '<span>. Hanya satu jawatan bagi setiap peringkat.</span></p>' : '<span>. Hanya satu jawatan bagi setiap peringkat boleh dipegang (jika kedua-dua jawatan utama dan sayap dimenangi, yang lebih tinggi dikekalkan); perwakilan dipertandingkan bersama.</span></p>');
      if (dapP) { cLv += dapP.atas; }
      baris.forEach(function (e) { cLv += barisPertandingan(e); });
      if (dapP) { cLv += dapP.bawah; }
      cLv += '</section>';
      var aktifLv = baris.some(function (e) { return !e.selesai && (e.didaftar || (e.tetingkap && e.tetingkap.status === 'dibuka')); }) || !!(dapP && dapP.buka);   // v8.30: hanya peringkat aktif dibuka
      if (!aktifLv && !bukaSeterusnya && baris.some(function (e) { return e.terbuka && !e.selesai && (!e.tetingkap || e.tetingkap.status === 'belum_tiba'); })) { aktifLv = true; bukaSeterusnya = true; }   // v14.60: musim seterusnya yang masih boleh didaftar
      var lblLv = baris.filter(function (e) { return e.tetingkap; })[0];
      h += lipatKad('pm-' + lv, cLv, { buka: aktifLv, lencana: dapP && dapP.buka ? (p.parti === 'AMANAH' ? 'Mesyuarat JPN' : 'Mesyuarat JTP') : baris.some(function (e) { return e.didaftar && !e.selesai; }) ? 'Didaftar' : (aktifLv && lblLv ? lblLv.tetingkap.label : '') });
    });
    if (W.MyPolitikSokongUI) { var cSk = W.MyPolitikSokongUI.kad(p); if (cSk) { h += lipatKad('pm-sokong', cSk, { buka: false }); } }   // v14.8: sokong calon pertandingan lain; v14.60: tertutup secara lalai

    var cKm = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">Kempen Pemilihan</h2><p class="note">Mata kempen terkumpul: <b>' + fmt(st.mataKempen) + '</b>. Kempen meningkatkan kekuatan anda dalam pengundian.</p>';
    if (daftar.length) {
      cKm += '<label class="note" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">Untuk simulasi pengundian: <select data-act="pilih-kod" class="item" style="padding:.3rem .6rem">' +
        daftar.map(function (e) { return '<option value="' + esc(e.kod) + '"' + (e.kod === state.kodSimulasi ? ' selected' : '') + '>' + esc(e.jawatan) + '</option>'; }).join('') + '</select></label>';
    }
    cKm += '<div class="choice-list">';
    st.kempen.forEach(function (k) {
      var boleh = k.boleh && (!k.perluKod || !!state.kodSimulasi);
      var sebab = !k.boleh ? k.sebab : (k.perluKod && !state.kodSimulasi ? 'Daftar bertanding dahulu.' : '');
      var tag = k.tahap === 'bersih' ? '<span class="badge badge--bersih">Bersih · +' + k.modalSosial + ' Modal Sosial</span>'
        : k.tahap === 'kotor' ? '<span class="badge badge--kotor">Risiko disiplin ~' + k.peluangLapor + '%</span>'
        : k.tahap === 'kelabu' ? '<span class="badge badge--kelabu">Zon kelabu ~' + k.peluangLapor + '%</span>' : '';
      cKm += '<button type="button" class="choice choice--' + esc(k.tahap || 'neutral') + '" data-act="kempen" data-id="' + esc(k.id) + '" data-fk="k:' + esc(k.id) + '"' + (boleh ? '' : ' disabled') + '>' +
        '<span class="choice__title">' + esc(k.nama) + ' ' + tag + '</span><span class="choice__desc">' + esc(k.penerangan) + '</span>' +
        '<span class="choice__fx">' + fx(k.ringkas) + (k.maksKali ? '<span class="badge">' + k.kali + '/' + k.maksKali + ' kali</span>' : '') + '</span>' +
        (sebab ? '<span class="choice__desc" style="color:var(--danger)">' + esc(sebab) + '</span>' : '') + '</button>';
    });
    cKm += '</div>' + (state.mesej.kempen ? '<p class="result" style="margin-top:12px">' + state.mesej.kempen + '</p>' : '') + '</section>';
    h += lipatKad('pm-kempen', cKm, { buka: daftar.length > 0 });
    return h + (W.NusaPemerintahUI ? W.NusaPemerintahUI.carta(p) : '');   // v16.27 (maklum balas baris 90)
  }

  /* ---------- Panel: Mesyuarat & Usul ---------- */
  var STATUS_MES = { belum_tiba: ['Belum Tiba', 'is-lock'], terlepas: ['Terlepas', 'is-lock'], terkunci: ['Terkunci', 'is-lock'], tidak_layak: ['Tidak Layak', 'is-lock'], boleh_mula: ['Sedia', 'is-open'], sedang: ['Berlangsung', 'is-open'], selesai: ['Selesai', 'is-done'] };

  var NAMA_SOK = { akarUmbi: 'Akar Umbi', ajk: 'AJK', perwakilan: 'Perwakilan', ketuaCawangan: 'Ketua Cawangan' };
  function teksSok(x) { return x ? Object.keys(x).map(function (k) { return ' · <span>' + (NAMA_SOK[k] || k) + '</span> ' + (x[k] > 0 ? '+' : '') + x[k]; }).join('') : ''; }   // v14.61
  function butangPeranan(lvl, u, ap) {
    var pr = M.senaraiPeranan(), h = '<div class="roles" role="group" aria-label="Peranan anda">';
    function b(id, pend, label) {
      var kos = pr.filter(function (x) { return x.id === id; })[0].kosAP;
      var cukup = ap >= kos;
      return '<button type="button" class="btn btn--sm ' + (id === 'pembawa' ? 'btn--primary' : id === 'pembahas' ? 'btn--gold' : 'btn--ghost') + '" data-act="peranan" data-lvl="' + lvl + '" data-u="' + esc(u.id) + '" data-r="' + id + '" data-p="' + pend + '"' +
        ' data-fk="m:' + esc(u.id) + ':' + id + ':' + pend + '"' + (cukup ? '' : ' disabled title="AP tidak mencukupi"') + '>' + label + (kos ? ' (-' + kos + ' AP)' : '') + '</button>';
    }
    if (u.jenis === 'ucapan_dasar' && M.presidenPemain && M.presidenPemain(S.loadPlayer())) {          // v13.22: Presiden menyampaikan Ucapan Dasar sendiri
      var cukupU = ap >= M.UCAPAN.ap;
      return '<div class="roles ucapan-presiden" role="group" aria-label="Tema Ucapan Dasar"><p class="note" style="width:100%;margin:0 0 4px">🎤 Anda Presiden: pilih tema Ucapan Dasar (−' + M.UCAPAN.ap + ' AP). Perwakilan mengundi sokongan selepas ucapan.</p>' +
        M.TEMA_PRESIDEN.map(function (x) { return '<button type="button" class="opsi-ucapan" data-act="ucapan" data-lvl="' + lvl + '" data-u="' + esc(u.id) + '" data-tema="' + x.kod + '"' + (cukupU ? '' : ' disabled title="AP tidak mencukupi"') + '><b>' + x.ikon + ' ' + esc(x.nama) + '</b><small>' + esc(x.ringkas) + '</small></button>'; }).join('') + '</div>';
    }
    if (u.jenis !== 'ucapan_dasar') { h += b('pembawa', 'sokong', 'Bawa Usul'); }
    h += b('pembahas', 'sokong', 'Bahas: Sokong') + b('pembahas', 'bantah', 'Bahas: Bantah') +
         b('undi', 'sokong', 'Undi Sokong') + b('undi', 'bantah', 'Undi Bantah') + b('undi', 'berkecuali', 'Berkecuali');
    return h + '</div>';
  }

  /* ---------- v14.27: Kertas undi dalam mesyuarat (satu jawatan satu halaman) ---------- */
  function nmK(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function kertasHtml(mk, p) {
    var KU = E && E.kertasUndi ? E.kertasUndi(mk, p) : []; if (!KU.length) { return ''; }
    var sdh = E.kertasDihantar(mk, p), anda = KU.filter(function (h) { return h.didaftar; })[0];
    var kepala = '<div class="item ku" style="margin-top:12px;border:2px solid var(--merah,#C8102E)"><div class="item__head"><div class="item__title">🗳️ Pengundian Jawatan</div><span class="status-chip' + (sdh ? ' is-done' : '') + '">' + (sdh ? 'Undi dimasukkan' : 'Belum mengundi') + '</span></div>' +
      '<p class="item__desc"><span>' + KU.length + ' jawatan diundi dalam mesyuarat ini.</span>' + (anda ? ' <span>Anda calon:</span> <span>' + esc(anda.jawatan) + '</span>' : '') + '</p>';
    if (sdh) {
      var n = Object.keys(sdh.undi).filter(function (k) { return sdh.undi[k].length; }).length;
      return kepala + '<p class="item__desc">✅ <span>Kertas undi anda dimasukkan (' + n + '/' + KU.length + ' jawatan).</span> <span>Tutup Mesyuarat untuk mengira keputusan.</span></p></div>';
    }
    var ks = state.kertas && state.kertas[mk];
    if (!ks) { return kepala + '<button type="button" class="btn btn--primary" style="margin-top:8px" data-act="ku-buka" data-lvl="' + mk + '">🗳️ Buka Kertas Undi (0/' + KU.length + ')</button></div>'; }
    var i = ks.i, langkah = '<div class="ku-langkah">' + KU.map(function (h, j) { return '<i class="' + (j === i ? 'is-kini' : ks.undi[h.kod] ? 'is-siap' : '') + '"></i>'; }).join('') + '</div>';
    if (i >= KU.length) {
      var baris = KU.map(function (h) { var u = ks.undi[h.kod]; return '<div class="kv"><span>' + esc(h.jawatan) + '</span><b>' + (!u || !u.length ? 'Berkecuali' : h.kerusi > 1 ? u.length + ' calon dipilih' : nmK(u[0]) + (u[0] === p.nama ? ' <span>(Anda)</span>' : '')) + '</b></div>'; }).join('');
      return kepala + '<h3 style="margin:10px 0 2px;font-size:1rem">Semak Kertas Undi</h3>' + langkah + baris +
        '<div class="ku-nav"><button type="button" class="btn btn--ghost" data-act="ku-nav" data-v="-1" data-lvl="' + mk + '">◀ Ubah</button><button type="button" class="btn btn--primary" data-act="ku-hantar" data-lvl="' + mk + '">✅ Masukkan Undi</button></div></div>';
    }
    var h = KU[i], pil = ks.undi[h.kod] || [];
    var calon = h.calon.map(function (c, j) {
      var on = pil.indexOf(c.nama) >= 0, tag = c.pemain ? ' <span class="badge badge--gold">Anda</span>' : '';
      var ket = c.pemain ? 'Calon' : c.penyandang ? 'Penyandang' : c.pencabar ? 'Pencabar' : 'Calon';
      var ini = c.nama.split(' ').filter(function (x) { return x && !/^(bin|binti|a\/l|a\/p)$/i.test(x); }).slice(0, 2).map(function (x) { return x.charAt(0); }).join('');
      return '<button type="button" class="ku-calon' + (on ? ' is-on' : '') + (c.pemain ? ' is-anda' : '') + '" data-act="ku-pilih" data-lvl="' + mk + '" data-v="' + j + '" aria-pressed="' + on + '">' +
        '<span class="ku-av" aria-hidden="true">' + (c.pemain ? '★' : nmK(ini)) + '</span><span class="ku-nm">' + nmK(c.nama) + tag + '<small>' + ket + '</small></span><span class="ku-tanda' + (h.kerusi > 1 ? ' ku-kotak' : '') + '" aria-hidden="true"></span></button>';
    }).join('');
    return kepala + '<h3 style="margin:10px 0 2px;font-size:1rem">' + esc(h.jawatan) + '</h3><p class="item__desc">' +
      (h.kerusi > 1 ? '<span>Jawatan ' + (i + 1) + ' daripada ' + KU.length + ' · pilih sehingga ' + h.kerusi + ' calon (' + pil.length + ' dipilih)</span>' : '<span>Jawatan ' + (i + 1) + ' daripada ' + KU.length + ' · pilih 1 calon</span>') + '</p>' + langkah + calon +
      '<div class="ku-nav"><button type="button" class="btn btn--ghost" data-act="ku-nav" data-v="-1" data-lvl="' + mk + '"' + (i ? '' : ' disabled') + '>◀ Sebelum</button><button type="button" class="btn btn--primary" data-act="ku-nav" data-v="1" data-lvl="' + mk + '">' + (i === KU.length - 1 ? 'Semak ▶' : 'Seterusnya ▶') + '</button></div>' +
      '<button type="button" class="btn btn--ghost btn--sm" style="margin-top:6px;width:100%" data-act="ku-kecuali" data-lvl="' + mk + '">Berkecuali untuk jawatan ini</button></div>';
  }

  /** v16.41: pemain yang bermula Bebas tiada pemilihan atau mesyuarat parti. */
  function panelTanpaParti(p, tajuk) {
    var pr = W.MyPolitikPRU ? W.MyPolitikPRU.getPRU(p) : null;
    return '<section class="card tanpa-parti"><h2 class="card__title" style="margin:0 0 6px">🧍 <span>' + tajuk + '</span></h2><p class="note">Ini hanya untuk ahli parti. Sebagai Ahli Politik Bebas, anda bertanding terus dalam pilihan raya.</p>' + (pr ? '<div class="kv"><span>Pilihan raya seterusnya</span><b>' + pr.bulanPRU + '/' + pr.tahunPRU + '</b></div>' : '') +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn btn--gold btn--sm" data-act="ke-sub" data-v="tindakan:kawasan">🏠 <span>Pejabat Khidmat</span></button><button type="button" class="btn btn--sm" data-act="ke-sub" data-v="profil:kerjaya">🚩 <span>Sertai parti</span></button></div></section>';
  }
  function panelMesyuarat(p) {
    if (!M) { return '<div class="card"><p class="empty">Modul mesyuarat tidak dimuatkan.</p></div>'; }
    var k = M.getKeadaanMesyuarat(p), h = '';
    if (tanpaStr(p)) { h += '<div class="banner"><strong>Mesyuarat Tahun ' + p.tahun + '</strong>Tiada mesyuarat bagi peringkat lain: semua ahli hadir Konvensyen BERSAMA pada bulan 7. Pilih peranan anda bagi setiap usul: Pembawa, Pembahas atau Pengundi.</div>'; }
    else h += '<div class="banner"><strong>Mesyuarat Tahun ' + p.tahun + '</strong>Mesyuarat berlangsung mengikut urutan: Cawangan, Bahagian, kemudian Perhimpunan Agung (PAU). Jika anda dalam laluan ' + (esSW(p.parti) ? 'Pemuda atau Wanita' : 'Pemuda, Puteri atau Wanita') + ', setiap peringkat didahului mesyuarat sayap anda; mesyuarat utama terkunci sehingga mesyuarat sayap selesai, dan sayap membawa satu usul ke mesyuarat utama. Pilih peranan anda bagi setiap usul: Pembawa, Pembahas atau Pengundi. Setiap pilihan mempengaruhi IP dan Reputasi.</div>';
    var hAtas = h; h = '';                                                                       // v16.43 (baris 155): mesyuarat yang dibuka berada paling atas
    if (W.MyPolitikMesyuarat2UI) { h += W.MyPolitikMesyuarat2UI.atas(p); }   // v14.79: draf usul, AJK bulanan, resolusi, usul tidak percaya, minit
    var sp = M.getStatusPerwakilan(p);
    function kadPerw(nama, st) {
      var w = st.tetingkap, jarak = w ? (w.status === 'dibuka' ? 'Dibuka sekarang' : w.status === 'belum_tiba' ? 'Dibuka bulan ' + w.label.replace('Bulan ', '') + ' (' + w.jarak + ' bulan lagi)' : 'Musim tahun ini tamat') : '';
      return '<div class="item"><div class="item__head"><div class="item__title">' + esc(nama) + '</div><span class="status-chip ' + (st.layak ? 'is-open' : 'is-lock') + '">' + (st.layak ? 'Layak' : 'Belum layak') + '</span></div>' +
        '<p class="item__desc">' + esc(st.layak ? st.sumber + (st.lencana ? ' · status: ' + st.lencana : '') + (jarak ? ' · ' + jarak : '') : st.sebab) + '</p></div>';
    }
    var aktifMes = k.peringkat.some(function (lv) { return lv.status === 'boleh_mula' || lv.status === 'sedang'; });                  // v8.30: hanya mesyuarat aktif dibuka
    var cPerw = '<section class="card perw"><h2 class="card__title" style="margin:0">Kelayakan Perwakilan</h2>' + kadPerw('Mesyuarat Perwakilan Bahagian', sp.bahagian) + kadPerw('Perhimpunan Agung (PAU)', sp.pau) + '</section>';
    if (!(W.MyPolitikBersama && W.MyPolitikBersama.adalah(p))) { h += lipatKad('mes-perw', cPerw, { buka: aktifMes }); }   // v16.15: BERSAMA: semua ahli hadir
    var hLain = '', hBuka = '';
    k.peringkat.forEach(function (lv) {
      var cs = STATUS_MES[lv.status] || [lv.status, ''];
      var hk = '<section class="card"><div class="item__head"><div><h2 class="card__title" style="margin:0">' + esc(lv.nama) + '</h2><p class="item__desc">' + esc(lv.jenisUsul) + (lv.tetingkap ? ' · ' + esc(lv.tetingkap.label) : '') + '</p></div>' +
        '<span class="status-chip ' + cs[1] + '">' + cs[0] + '</span></div>';
      if (lv.status === 'terkunci' || lv.status === 'tidak_layak' || lv.status === 'belum_tiba' || lv.status === 'terlepas') { hk += '<p class="note" style="margin-top:12px">' + esc(lv.sebab) + '</p>'; }
      var pgr = (lv.status === 'boleh_mula' || lv.status === 'terkunci') && M.pengerusi ? M.pengerusi(p, lv.kod) : null;   // v14.61: amaran pengerusi
      if (pgr && lv.tetingkap) { hk += '<div class="banner banner--warn" style="margin-top:10px"><strong>⚠️ Anda Pengerusi</strong><span>Mesyuarat ini mesti dibuka sebelum bulan ' + (W.MyPolitikCalendar.bulanTeks ? W.MyPolitikCalendar.bulanTeks(lv.tetingkap.tamat) : lv.tetingkap.tamat) + ' berakhir. Jika terlepas, Sokongan −5.</span></div>'; }
      if (lv.status === 'boleh_mula') {
        hk += '<div style="margin-top:12px"><button type="button" class="btn btn--primary" data-act="mula" data-lvl="' + lv.kod + '" data-fk="mula:' + lv.kod + '">Mulakan ' + esc(lv.nama) + '</button></div>';
      }
      if (lv.status === 'sedang' && W.NusaMini3D) { hk += W.NusaMini3D.kadPengerusi(p, lv.kod); }   // v16.31
      if (lv.status === 'sedang' || lv.status === 'selesai') {
        (lv.agenda || []).forEach(function (u) {
          hk += '<div class="item" style="margin-top:12px"><div class="item__head"><div class="item__title">' + esc(u.tajuk) + (u.sumber === 'sayap' ? ' <span class="badge badge--gold">Usul Sayap</span>' : '') + '</div>' +
            '<span class="status-chip' + (u.status === 'selesai' ? ' is-done' : '') + '">' + (u.jenis === 'pemilihan' ? 'Pemilihan' : u.jenis === 'ucapan_dasar' ? 'Ucapan Dasar' : u.status === 'selesai' ? 'Diputuskan' : 'Terbuka') + '</span></div>' +
            '<p class="item__desc">' + esc(u.penerangan || '') + '</p>';
          var ksk = lv.status === 'sedang' && u.status !== 'selesai' && M.kesukaran ? M.kesukaran(u, p, lv.kod) : null;   // v14.58: label kesukaran usul; v14.61: IP sebenar, penentang, Sokongan
          if (ksk) { hk += '<p class="item__desc"><span class="badge' + (ksk.label === 'Mudah' ? ' badge--success' : ksk.label === 'Sederhana' ? ' badge--gold' : ' badge--red') + '">Kesukaran: ' + ksk.label + '</span>' +
            (ksk.penentang ? ' <span class="badge' + (ksk.penentang.label === 'Lemah' ? ' badge--success' : ksk.penentang.label === 'Sederhana' ? ' badge--gold' : ' badge--red') + '">Penentang: ' + ksk.penentang.label + '</span>' : '') + '</p>' +
            '<p class="item__desc"><span>Pembawa lulus: +' + ksk.ip + ' IP</span>' + teksSok(ksk.sokongan) + ' · <span>ditolak: ' + ksk.ipDitolak + ' IP</span>' + teksSok(ksk.sokonganDitolak) + '</p>'; }
          if (u.jenis === 'pemilihan') { hk += '<p class="item__desc">Keputusan pemilihan dikira apabila mesyuarat ditutup. Pastikan anda sudah mendaftar bertanding di tab Pemilihan.</p>'; }
          else if (u.status === 'selesai' && u.keputusan) {
            var kp = u.keputusan, pil = u.pilihan;
            if (pil && pil.peranan === 'presiden') { hk += '<p class="result ' + (kp.lulus ? 'is-good' : 'is-bad') + '">' + (kp.lulus ? 'DITERIMA' : 'KURANG SAMBUTAN') + ': ' + kp.sokongan + '% perwakilan menyokong · ' + (kp.ip >= 0 ? '+' : '') + kp.ip + ' IP, ' + (kp.reputasi >= 0 ? '+' : '') + kp.reputasi + ' Reputasi' + (kp.gagalRisiko ? ' · serangan menjadi tular' : '') + '</p>'; }
            else hk += '<p class="result ' + (kp.padan ? 'is-good' : pil ? 'is-bad' : '') + '">' + (kp.lulus ? 'LULUS' : 'DITOLAK') + ': ' + fmt(kp.undiSokong) + ' sokong, ' + fmt(kp.undiBantah) + ' bantah' +
              (pil ? ' · anda: ' + esc(pil.peranan) + ' (' + esc(pil.pendirian) + '): ' + (kp.ip >= 0 ? '+' : '') + kp.ip + ' IP, ' + (kp.reputasi >= 0 ? '+' : '') + kp.reputasi + ' Reputasi' : ' · tiada penyertaan') + '</p>';
          } else if (lv.status === 'sedang') { hk += (W.MyPolitikMesyuarat2UI ? W.MyPolitikMesyuarat2UI.usul(lv.kod, u, p) : '') + butangPeranan(lv.kod, u, p.ap); }   // v14.79: lobi, pindaan, bahas interaktif
          hk += '</div>';
        });
        if (lv.status === 'sedang') {
          hk += kertasHtml(lv.kod, p);
          hk += '<div style="margin-top:12px"><button type="button" class="btn btn--gold" data-act="tutup" data-lvl="' + lv.kod + '" data-fk="tutup:' + lv.kod + '">Tutup Mesyuarat</button></div>';
        }
        if (lv.status === 'selesai' && lv.ringkasan) {
          var r = lv.ringkasan;
          hk += '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn--gold" data-act="ringkasan" data-lvl="' + lv.kod + '">Lihat Ringkasan</button><button type="button" class="btn btn--ghost" data-act="bulan">Teruskan ke Bulan Seterusnya →</button></div>';
          hk += '<p class="note" style="margin-top:12px">Ringkasan: ' + r.lulus + ' lulus, ' + r.ditolak + ' ditolak, ' + r.disertai + ' anda sertai.' +
            (r.pemilihan && r.pemilihan.length ? ' ' + r.pemilihan.map(function (x) { return (x.menang ? 'Menang' : 'Kalah') + ' perwakilan (kedudukan ' + x.kedudukan + ')'; }).join('; ') + '.' : '') + '</p>';
        }
      }
      hk += '</section>';
      if (lv.status === 'boleh_mula' || lv.status === 'sedang') { hBuka += hk; } else { hLain += hk; }
    });
    h = hAtas + hBuka + h;
    h += lipat('mes-jadual', '<span>Jadual tahunan</span>', hLain, { buka: false });

    return h;
  }

  /* ---------- Peta ---------- */
  /** v11.3: data Peta Pengaruh parti Sarawak: Bahagian = DUN, Cawangan = Daerah Mengundi (CSV parti; sandaran js/data-sarawak.js). */
  function skripSW() {
    if (W.MyPolitikDataSarawak) { return Promise.resolve(W.MyPolitikDataSarawak); }
    return new Promise(function (ok) { var sc = document.createElement('script'); sc.src = 'js/data-sarawak.js'; sc.onload = function () { ok(W.MyPolitikDataSarawak || null); }; sc.onerror = function () { ok(null); }; document.head.appendChild(sc); });
  }
  async function dataPetaSW(k) {
    var teks = null, kod = String(k).toLowerCase();
    try { var res = await fetch(W.MyPolitikParti.info(k).data, { cache: 'no-cache' }); if (!res.ok) { throw new Error('HTTP ' + res.status); } teks = await res.text(); }
    catch (eF) { var emb = await skripSW(); if (emb && emb.csv && emb.csv[kod]) { teks = emb.csv[kod]; } else { throw eF; } }
    var h = D.rowsToHierarchy(D.teksKeBaris(teks));
    return { negeri: [{ nama: 'Sarawak', bahagian: h.bahagian }] };
  }
  async function muatPeta(paksa) {
    var pt = state.peta, host = $('peta-host');
    if (pt.status === 'memuat' || (pt.status === 'siap' && !paksa)) { return; }
    if (!MAP || !D) { host.innerHTML = '<div class="banner banner--warn">Modul peta tidak dimuatkan.</div>'; return; }
    pt.status = 'memuat';
    host.innerHTML = '<div class="loading" role="status">Memuatkan data peta...</div>';
    try {
      var pPBB = S && S.loadPlayer();
      if (pPBB && esSW(pPBB.parti) && W.MyPolitikParti) {          // v11.3: parti Sarawak guna Peta Pengaruh penuh (js/map.js, mod Sarawak)
        try {
          if (!pt.data) { pt.data = await dataPetaSW(pPBB.parti); }
          host.innerHTML = '';
          if (pt.instance && pt.instance.destroy) { pt.instance.destroy(); }
          pt.instance = await MAP.mount(host, { data: pt.data, mode: 'bahagian', sarawak: true });
          pt.status = 'siap'; return;
        } catch (eSW) { pt.data = null; if (W.console) { W.console.warn('Peta Pengaruh Sarawak gagal; guna peta ringkas', eSW); } }
      }
      if (pPBB && esSW(pPBB.parti) && W.MyPolitikGeo) {            // v8.32: PBB: peta DUN dan Daerah Mengundi Sarawak (js/geo.js) — sandaran
        var GG = W.MyPolitikGeo;
        await GG.muat(['negeri', 'parlimen', 'dun']); await GG.muatDM('13');
        host.innerHTML = '<div id="krisis-sw"></div><div id="geo-sw"></div>';
        if (pt.instance && pt.instance.destroy) { pt.instance.destroy(); }
        pt.instance = GG.mount($('geo-sw'), { peringkat: 'dun', negeri: '13', warna: 'pemilih', fokus: pPBB });
        renderKrisisSW();
        pt.status = 'siap'; return;
      }
      if (!pt.data && pPBB && (pPBB.parti === 'MCA' || pPBB.parti === 'MIC' || pPBB.parti === 'PPP' || pPBB.parti === 'PBRS' || pPBB.parti === 'PAS' || pPBB.parti === 'PKR' || pPBB.parti === 'DAP' || pPBB.parti === 'AMANAH' || pPBB.parti === 'BERSATU' || pPBB.parti === 'BERJASA' || pPBB.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(pPBB.parti)) && W.MyPolitikParti) {   // v13.1: MCA: data Cawangan (DM) MCA, bukan Sheet UMNO; v13.3: MIC
        var rM = await fetch(W.MyPolitikParti.info(pPBB.parti).data, { cache: 'no-cache' }); if (!rM.ok) { throw new Error('HTTP ' + rM.status); }
        pt.data = D.rowsToHierarchy(D.teksKeBaris(await rM.text()));
      }
      if (!pt.data) { var pp = S && S.loadPlayer(); pt.data = await D.loadSemuaNegeri(pp && pp.negeri, { url: CFG.sheetCsvUrl, appsScriptUrl: CFG.appsScriptUrl }); }
      host.innerHTML = '';
      if (pt.instance) { pt.instance.destroy(); }
      pt.instance = await MAP.mount(host, { data: pt.data, mode: 'negeri' });
      pt.status = 'siap';
    } catch (e) {
      pt.status = 'kosong';
      host.innerHTML = '<div class="banner banner--warn"><strong>Peta tidak dapat dimuatkan</strong>' + esc(e && e.message ? e.message : e) +
        '</div><button type="button" class="btn btn--primary" data-act="ulang-peta">Cuba Lagi</button>';
    }
  }

  /* ---------- v11.2: krisis tempatan untuk parti Sarawak ----------
     Peta Sarawak (js/geo.js) tiada ikon krisis seperti Peta Pengaruh (js/map.js), jadi krisis dahulu tidak kelihatan dan
     terabai secara automatik. Bar krisis dipaparkan di atas peta Sarawak dengan dialog penyelesaian yang sama. */
  function renderKrisisSW() {
    var box = $('krisis-sw'), KP = W.MyPolitikKrisisPeta, p = S && S.loadPlayer();
    if (!box) { return; }
    var a = (KP && p) ? KP.senarai(p) : [];
    box.innerHTML = a.length ? '<div class="krisis-sw" role="group" aria-label="Krisis tempatan"><strong>⚠️ Krisis tempatan (' + a.length + '):</strong>' + a.map(function (k) {
      return '<button type="button" class="krisis-sw__btn" data-krisis-sw="' + esc(k.id) + '"><span aria-hidden="true">' + k.ikon + '</span> <span>' + esc(k.nama) + '</span> · <span>' + esc(k.tempat) + '</span></button>'; }).join('') + '</div>' : '';
  }
  async function urusKrisisSW(kid) {
    var KPm = W.MyPolitikKrisisPeta, U = W.NusaUI; if (!KPm || !U || !U.modal || !S) { return; }
    var p = S.loadPlayer(), k = KPm.senarai(p).filter(function (x) { return x.id === kid; })[0];
    if (!k) { renderKrisisSW(); return; }
    var j = KPm.JENIS.filter(function (x) { return x.id === k.jenis; })[0], ops = KPm.pilihan(p, kid);
    var umur = (p.tahun * 12 + p.bulan) - (k.tahun * 12 + k.bulan), baki = Math.max(0, KPm.CONFIG.LEWAT_BULAN - umur);
    var isi = '<p>' + esc(j.cerita) + '</p><p class="note" style="font-size:.82rem">Lokasi: ' + esc(k.tempat) + '. Belum selesai ' + umur + ' bulan; diabaikan secara automatik dalam ' + baki + ' bulan.</p>' +
      '<p style="margin:8px 0 0;font-size:.82rem">AP anda: ' + p.ap + ' · Dana anda: RM ' + fmt(p.myr) + '</p><ul class="acara__pil">' + ops.map(function (o) {
        return '<li><button type="button" class="acara__opsi' + (o.id === 'turun' ? ' is-utama' : '') + (o.boleh ? '' : ' is-off') + '" data-pilih="' + o.id + '"' + (o.boleh ? '' : ' disabled') + '><b>' + esc(o.label) + '</b>' +
          '<small class="acara__kesan">' + esc(o.ringkas) + '</small>' + (o.boleh ? '' : '<small>' + esc(o.sebab) + '</small>') + '</button></li>'; }).join('') + '</ul>';
    var id = await U.modal({ tajuk: '⚠️ Krisis: ' + j.nama, isi: isi, butang: [] });
    if (!id) { return; }
    var r = KPm.selesai(kid, id);
    U.toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat');
    renderKrisisSW(); if (U.render) { U.render(); }
  }
  document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-krisis-sw]') : null; if (b) { urusKrisisSW(b.getAttribute('data-krisis-sw')); } });

  /* ---------- Render utama ---------- */
  function renderPanel(p) {
    var id = state.tab, el = $('panel-' + id);
    if (id === 'peta') { renderKrisisSW(); return; }
    var fk = document.activeElement && document.activeElement.getAttribute ? document.activeElement.getAttribute('data-fk') : null;
    var PFx = W.NusaProfesional_UI && W.MyPolitikProfesional.aktif(p) && id !== 'profil' ? W.NusaProfesional_UI.panel(p, id) : '';   // v16.49: kehidupan sebelum politik
    if (PFx) { el.innerHTML = PFx; return; }
    el.innerHTML = id === 'tindakan' ? panelTindakan(p) : id === 'pemilihan' && p.mulaBebas ? panelTanpaParti(p, 'Tiada pemilihan parti') : id === 'mesyuarat' && p.mulaBebas ? panelTanpaParti(p, 'Tiada mesyuarat parti') : id === 'pemilihan' ? panelPemilihan(p) : id === 'pilihanraya' ? PUIh(p, 'pilihanraya') : id === 'dewan' ? (W.MyPolitikSenatUI && W.MyPolitikSenat.aktif(p) ? W.MyPolitikSenatUI.panel(p) : W.NusaDewan_UI ? W.NusaDewan_UI.panel(p) : '') : id === 'istana' ? (W.MyPolitikTYTUI ? W.MyPolitikTYTUI.panel(p) : '') : id === 'kedutaan' ? (W.MyPolitikSelepasUI ? W.MyPolitikSelepasUI.panel(p) : '') : id === 'profil' ? panelProfil(p) : panelMesyuarat(p);
    if (W.NusaSusun) { W.NusaSusun.kemas(el, id, p); }                                    // v16.35: kad menjadi baris ringkas
    if (fk) { var f = el.querySelector('[data-fk="' + fk.replace(/"/g, '\\"') + '"]'); if (f && !f.disabled) { f.focus({ preventScroll: true }); } }
  }

  /* v16.07: ikon tab kekal dalam HTML; di sini hanya label dan lencana dikemas kini */
  function setLabel(t, teks) { var x = $('tab-' + t).querySelector('.tab__t'); if (x && x.getAttribute('data-bm') !== teks) { x.setAttribute('data-bm', teks); x.textContent = teks; } }
  function lencanaTab(b, html) { if (!b) { return; } Array.prototype.forEach.call(b.querySelectorAll('.dot,.tab-seru'), function (x) { x.remove(); }); if (html) { b.insertAdjacentHTML('beforeend', html); } }
  function renderTabs(p) {
    var musim = musimPR(p);                                                       // v7.10: tab Pilihan Raya hanya muncul semasa musim pilihan raya (PRU/PRN/PRK)
    if (musim && !state.musimLalu) { state.tab = 'pilihanraya'; }
    if (!musim && state.tab === 'pilihanraya') { state.tab = 'tindakan'; }
    state.musimLalu = musim;
    $('tab-pilihanraya').hidden = !musim; $('nav-pilihanraya').hidden = !musim;
    var dwD = !!(W.MyPolitikDewan && W.MyPolitikDewan.aktif(p)), dwN = !!(W.MyPolitikDUN && W.MyPolitikDUN.aktif(p)), dwS = !!(W.MyPolitikSenat && W.MyPolitikSenat.aktif(p)), dw = dwD || dwN || dwS;   // v14.21: Senator                   // v7.55: tab Dewan Rakyat untuk Ahli Parlimen / Menteri
    if (!dw && state.tab === 'dewan') { state.tab = 'tindakan'; }
    $('tab-dewan').hidden = !dw; $('nav-dewan').hidden = !dw;
    if (dw) { setLabel('dewan', (dwD && dwN) || (dwS && (dwD || dwN)) ? 'Dewan' : dwS ? 'Dewan Negara' : dwN ? 'DUN' : 'Dewan Rakyat'); var nD = $('nav-dewan'), dunS = dwN && !dwD; if (dunS) { nD.setAttribute('data-i18n-skip', ''); } else { nD.removeAttribute('data-i18n-skip'); } nD.lastChild.textContent = dunS ? 'DUN' : 'Dewan'; }   // v16.08: DUN tidak dipanjangkan dalam EN (label navigasi melimpah)
    var ist = !!(W.MyPolitikTYT && W.MyPolitikTYT.aktif(p));                     // v13.52: tab Istana untuk Yang di-Pertua Negeri
    if (ist && !state.istanaLalu) { state.tab = 'istana'; } state.istanaLalu = ist;
    if (!ist && state.tab === 'istana') { state.tab = 'tindakan'; }
    $('tab-istana').hidden = !ist; $('nav-istana').hidden = !ist;
    var dt = !!(W.MyPolitikDuta && W.MyPolitikDuta.aktif(p));                     // v14.6: tab Kedutaan untuk Duta Malaysia
    if (dt && !state.dutaLalu) { state.tab = 'kedutaan'; } state.dutaLalu = dt;
    if (!dt && state.tab === 'kedutaan') { state.tab = 'tindakan'; }
    $('tab-kedutaan').hidden = !dt; $('nav-kedutaan').hidden = !dt;
    if (dt && W.MyPolitikDuta.pejabat) { var pj = W.MyPolitikDuta.pejabat(p), tk = $('tab-kedutaan'), nk = $('nav-kedutaan');   // v14.17: Suruhanjaya Tinggi bagi negara Komanwel
      if (tk && tk.getAttribute('data-label') !== pj) { tk.setAttribute('data-label', pj); setLabel('kedutaan', pj); if (nk && nk.lastChild) { nk.lastChild.textContent = pj; } } }
    var dl = document.querySelector('.dashboard-layout'); if (dl) { dl.classList.toggle('is-peta', state.tab === 'peta'); }   // v14.9: tab Peta lebar penuh (kad sisi disembunyikan)
    TABS.forEach(function (t) {
      var b = $('tab-' + t), a = t === state.tab;
      b.setAttribute('aria-selected', String(a)); b.tabIndex = a ? 0 : -1;
      $('panel-' + t).hidden = !a;
      if (a && t === 'pilihanraya' && b.scrollIntoView && !b.hidden) { try { b.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { /* abaikan */ } }
    });
    Array.prototype.forEach.call($('bottom-nav').querySelectorAll('button'), function (b) { b.classList.toggle('is-active', b.getAttribute('data-tab') === state.tab); });
    var tp = $('tab-pemilihan'), seruD = !!(W.MyPolitikDAP && W.MyPolitikDAP.perluSasaran && W.MyPolitikDAP.perluSasaran(p)) || !!(W.MyPolitikAmanah && W.MyPolitikAmanah.perluSasaran && W.MyPolitikAmanah.perluSasaran(p));   // v14.69: Amanah   // v14.68: "!" Mesyuarat Pertama JTP menunggu sasaran
    lencanaTab(tp, seruD ? '<b class="tab-seru" title="Mesyuarat parti: pilih jawatan sasaran">!</b>' : adalahTahunPemilihan(p.tahun) ? '<span class="dot" title="Tahun pemilihan"></span>' : '');
    var tm = $('tab-mesyuarat'), sedia = M && M.getKeadaanMesyuarat(p).peringkat.some(function (x) { return x.status === 'boleh_mula' || x.status === 'sedang'; });
    var nb = W.NusaPencapaian_UI ? W.NusaPencapaian_UI.bilBaru() : 0, hm = W.MyPolitikHarta && W.MyPolitikHarta.menunggu(S.loadPlayer());   // v8.30: lencana Profil (trofi baharu, pengisytiharan harta)
    var tpf = $('tab-profil'); if (tpf) { lencanaTab(tpf, nb || hm ? '<span class="dot" title="Ada perkara baharu di Profil"></span>' : ''); }
    lencanaTab(tm, sedia ? '<span class="dot" title="Mesyuarat tersedia"></span>' : '');
    ingatMesyuarat(p);
  }

  /** v16.43 (baris 155): peringatan mesyuarat dan pendaftaran jawatan yang sedang dibuka, di atas setiap tab. */
  function ingatMesyuarat(p) {
    var e = $('ingat-mes'); if (!e) { return; } var o = [], bt = function (n) { return 'bulan ' + (K && K.bulanTeks ? K.bulanTeks(n) : n); };
    try {
      if (p && !p.tamat && state.tab !== 'mesyuarat' && M) {
        var ms = M.getKeadaanMesyuarat(p).peringkat.filter(function (x) { return x.status === 'boleh_mula' || x.status === 'sedang'; })[0];
        if (ms) { o.push('<div><span aria-hidden="true">🏛️</span><p><b>' + esc(ms.nama) + '</b><small><span>' + (ms.status === 'sedang' ? 'Sedang berlangsung' : 'Sudah dibuka') + '</span>' + (ms.tetingkap && ms.tetingkap.tamat ? ' · <span>tamat ' + bt(ms.tetingkap.tamat) + '</span>' : '') + '</small></p><button type="button" class="btn btn--sm btn--gold" data-ingat="mesyuarat">Buka</button></div>'); }
      }
      if (p && !p.tamat && state.tab !== 'dewan') {                                                              // v16.51 (baris 164): usul, undi percaya atau soalan di Dewan
        [['MyPolitikDewan', 'Dewan Rakyat'], ['MyPolitikDUN', 'Dewan Undangan Negeri']].forEach(function (z) {
          var DW = W[z[0]]; if (!DW || !DW.aktif(p)) { return; } var tj = DW.tpSemasa(p) ? 'Usul undi percaya menunggu anda' : DW.undiSemasa(p) ? 'Rang undang-undang sedang dibahas' : DW.soalanSemasa(p) ? 'Soalan menunggu jawapan anda' : (DW.CONFIG.SESI || []).indexOf(parseInt(p.bulan, 10)) >= 0 ? 'Sidang dibuka bulan ini' : '';
          if (tj) { o.push('<div><span aria-hidden="true">🏛️</span><p><b>' + z[1] + '</b><small><span>' + tj + '</span></small></p><button type="button" class="btn btn--sm btn--gold" data-ingat="dewan">Pergi</button></div>'); }
        });
      }
      if (p && !p.tamat && state.tab !== 'pemilihan' && E && adalahTahunPemilihan(p.tahun)) {
        var pt = E.getStatusModul(p).pertandingan, ada = {}; pt.forEach(function (x) { if (x.didaftar || x.selesai) { ada[x.peringkat] = 1; } });
        var bk = pt.filter(function (x) { return x.jenis === 'jawatan' && x.terbuka && !x.selesai && !ada[x.peringkat] && x.tetingkap && x.tetingkap.status === 'dibuka'; })[0];
        if (bk) { o.push('<div><span aria-hidden="true">🗳️</span><p><b>Pendaftaran calon dibuka</b><small><span>' + tajukPeringkat(p, bk.peringkat)[0] + '</span>' + (bk.tetingkap.tamat ? ' · <span>tamat ' + bt(bk.tetingkap.tamat) + '</span>' : '') + '</small></p><button type="button" class="btn btn--sm btn--gold" data-ingat="pemilihan">Daftar</button></div>'); }
      }
    } catch (x) { o = []; }
    e.innerHTML = o.join(''); e.hidden = !o.length;
  }
  document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-ingat]') : null; if (b) { W.NusaUI.gotoTab(b.getAttribute('data-ingat')); W.scrollTo(0, 0); } });

  function render() {                                                   // v14.86: loadPlayer dikongsi sepanjang satu render (Profil lambat / lag)
    try { if (W.MyPolitikParti && W.MyPolitikParti.logoBebas) { W.MyPolitikParti.logoBebas(); } } catch (eLB) { /* abai */ }   // v15.18: jenama Bebas di bar atas
    if (S.snapshot) { S.snapshot(true); }
    try { return renderAsal.apply(this, arguments); } finally { if (S.snapshot) { S.snapshot(false); } }
  }
  function renderAsal() {
    state.renderTerjadual = false;
    if (J && J.selaraskan) { var pj = S.loadPlayer(), tj = pj && !pj.tamat ? J.selaraskan(pj) : null; if (tj) { S.applyEffects({}, { kiraTindakan: false, patch: tj }); } }     // v5.7: satu jawatan bagi setiap peringkat (simpanan lama)
    if (ET && ET.kuatkuasaGantung) { ET.kuatkuasaGantung(); }          // v4.6: lucut jawatan jika digantung
    if (HY) { HY.kemaskiniJawatanTertinggi(); }                         // v5.0: rekod jawatan tertinggi untuk Legacy Summary
    var p = S.loadPlayer();
    if (S.diPulihkan && S.diPulihkan()) { toast('Simpanan rosak dikesan. Permainan dipulihkan daripada sandaran terakhir.', 'ralat'); }      // v7.25
    if (!p) { W.location.replace(INDEX_URL); return; }
    if (p.tamat) { paparLegasi(p); return; }                            // v5.0: kerjaya tamat
    renderHeader(p); renderSisi(p); renderTabs(p); renderPanel(p);
    if (window.NusaPaparan) { window.NusaPaparan.render(p); }   // v7.26
    var bt = $('acara-tunggu'); if (bt) { bt.hidden = !(EV && EV.getTertunggak()); }
    kemaskiniUndo();                                                    // v8.15
  }
  /** v5.0: Legacy Summary apabila kerjaya tamat (meninggal, bersara paksa atau had umur). */
  function paparLegasi(p) {
    var t = p.tamat, k = $('kandungan'), l = $('legasi');
    if (!l) { return; }
    if (k) { k.hidden = true; }
    var DISIPLIN = { baik: 'Baik (tiada sekatan)', digantung: 'Digantung', dilarang: 'Dilarang bertanding', dipecat: 'Dipecat' };
    var gel = (t.gelarList && t.gelarList.length) ? t.gelarList : [{ ikon: '\uD83D\uDEA9', nama: t.gelaran, huraian: '' }];
    var baris = [['Umur terakhir', t.umur + ' tahun'], ['Tempoh berkhidmat', t.tahunBerkhidmat + ' tahun (' + t.tahunMula + '\u2013' + t.tahun + ')'],
      ['Jawatan tertinggi', t.jawatanTertinggi, t.jawatanTertinggiParti], ['Jawatan terakhir', t.jawatanAkhir],
      ['Sokongan akar umbi (akhir)', (t.kesetiaanAkarUmbi === undefined ? '\u2013' : t.kesetiaanAkarUmbi + '%')],
      ['Status disiplin', (DISIPLIN[t.statusDisiplin] || 'Baik') + (t.hukumanDisiplin ? ' \u00B7 ' + t.hukumanDisiplin + ' hukuman' : '')],
      ['Gaya kepimpinan', t.gaya || '\u2013'], ['Pengaruh (IP)', fmt(t.ip)], ['Reputasi', t.reputasi + '%']];
    try {                                                                     // v13.13: gelaran kurniaan & pendidikan
      var gk = W.MyPolitikGelaran ? W.MyPolitikGelaran.ringkasan(p) : null, sen = [];
      if (gk) { if (gk.tun) { sen.push('Tun'); } if (gk.tansri) { sen.push('Tan Sri'); } if (gk.dato) { sen.push('Datuk'); } gk.negeri.forEach(function (x) { if (x.diperoleh) { sen.push(x.nama + ' (' + gk.negeriNama + ')'); } }); }
      if (sen.length) { baris.push(['Gelaran kurniaan', sen.join('; ')]); }
      var pdk = W.MyPolitikPendidikan ? W.MyPolitikPendidikan.ringkasan(p) : null;
      if (pdk) { baris.push(['Pendidikan', pdk.nama + (pdk.kehormat ? '; Doktor Kehormat' : '')]); }
    } catch (eG) { /* abaikan */ }
    var pr = t.pilihanRaya;                                                   // v7.11: rekod pilihan raya & jawatan kerajaan
    if (pr) {
      baris.push(['Rekod pilihan raya', pr.bertanding ? pr.bertanding + ' kali bertanding \u00B7 ' + pr.menang + ' menang \u00B7 ' + pr.kalah + ' kalah' + (pr.prkBertanding ? ' (termasuk ' + pr.prkBertanding + ' PRK)' : '') : 'Tidak pernah bertanding']);
      if (pr.kerusi.length) { baris.push(['Kerusi dimenangi', pr.kerusi.join('; ')]); }
      if (pr.statusSemasa) { baris.push(['Kerusi semasa', pr.statusSemasa]); }
      if (pr.jawatanKerajaan.length || pr.kabinetSemasa) { baris.push(['Jawatan kerajaan', (pr.jawatanKerajaan.length ? pr.jawatanKerajaan : [pr.kabinetSemasa]).join('; ')]); }
    }
    l.setAttribute('role', 'dialog'); l.setAttribute('aria-modal', 'true'); l.setAttribute('aria-label', 'Rumusan Kerjaya');
    var RW = t.riwayat;                                                       // v14.41: riwayat penuh (cerita, puncak, garis masa)
    if (RW) {
      var sk = function (x) { return '<span data-i18n-skip>' + esc(x) + '</span>'; };
      var jen = function (pt) { return pt === 'skip' ? ' data-jenama-skip' : pt ? ' data-jenama-parti="' + esc(pt) + '"' : ''; };   // v14.63: rekod ikut parti pada masa itu
      var item = function (g) { return '<li class="lg-tl--' + esc(g.k) + '"' + jen(g.jenama) + '><b class="lg-tl__y">' + g.tahun + '</b>' + (g.ik ? g.ik + ' ' : '') + '<span>' + esc(g.x) + '</span>' + (g.s ? ' ' + sk(g.s) : '') + (g.m ? ' <small>(<span>' + esc(g.m) + '</span>)</small>' : '') + '</li>'; };
      var pk = RW.puncakParti, gk = RW.puncakKerajaan, prw = RW.pilihanRaya, prx = [];
      if (prw.PRU) { prx.push('PRU ' + prw.PRU); } if (prw.PRN) { prx.push('PRN ' + prw.PRN); } if (prw.PRK) { prx.push('PRK ' + prw.PRK); }
      var kad = function (lbl, n, sub) { return '<div class="lg-puncak__k"><small>' + lbl + '</small><b>' + n + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'; };
      var WARNA = ['#C8102E', '#1E7F4F', '#5B5BD6', '#E07A00', '#0E7490', '#7C3AED'], jumT = RW.parti.reduce(function (x, y) { return x + Math.max(y.tahun, 0.5); }, 0) || 1;
      var stat = [['Tempoh aktif', RW.tahunAktif + ' tahun (' + RW.mula + '\u2013' + RW.akhir + ')'], ['Umur terakhir', t.umur + ' tahun']];
      if (RW.tempohKerajaan.length) { stat.push(['Tempoh jawatan kerajaan', RW.tempohKerajaan.map(function (x) { return x.n + ': ' + x.tahun + ' thn'; }).join(' \u00B7 ')]); }
      if (prw.kerusi.length) { stat.push(['Kerusi dimenangi', prw.kerusi.join('; ')]); }
      try { var HR = W.MyPolitikHarta ? W.MyPolitikHarta.ringkasan(p) : null; if (HR) { stat.push(['Kekayaan bersih akhir', 'RM ' + fmt(HR.bersih)]); } } catch (eH) { /* abaikan */ }
      stat.push(['Integriti', (RW.sprm.dakwa ? RW.sprm.dakwa + ' kes SPRM' + (RW.sprm.penjara ? ' \u00B7 dipenjara' : RW.sprm.bebas ? ' \u00B7 dibebaskan' : '') : 'Tiada kes SPRM') + ' \u00B7 Hukuman disiplin ' + (t.hukumanDisiplin || 0) + (RW.pecat ? ' \u00B7 pernah dipecat' : '')]);
      baris.filter(function (b) { return /^(Gelaran kurniaan|Pendidikan|Gaya kepimpinan|Sokongan akar umbi)/.test(b[0]); }).forEach(function (b) { stat.push(b); });
      l.innerHTML = '<div class="legasi__kepala"><p class="legasi__kecil">Rumusan Kerjaya \u00B7 ' + esc(t.tajuk) + ' \u00B7 ' + RW.mula + '\u2013' + RW.akhir + '</p><h1>' + esc((W.MyPolitikGelaran && W.MyPolitikGelaran.awalan ? W.MyPolitikGelaran.awalan(p) : '') + p.nama) + '</h1><p class="legasi__gelaran">' + esc(gel[0].nama) + '</p></div>' +
        '<div class="lg-cerita">' + RW.ceritaAyat.map(function (x, n) { return '<span' + jen((RW.ceritaJenama || [])[n]) + '>' + esc(x) + '</span>'; }).join(' ') + '</div>' +
        '<div class="lg-puncak">' + kad('Puncak parti', pk ? '<span' + jen(pk.pt) + '>' + esc(pk.n) + '</span>' : '\u2013', pk ? pk.l + ' \u00B7 ' + pk.tahun + ' thn' : '') + kad('Puncak kerajaan', gk ? esc(gk.n) : '\u2013', gk ? gk.l + ' \u00B7 ' + gk.tahun + ' thn' : '') +
          kad('Pilihan raya', prw.jumlah ? prw.menang + ' / ' + prw.jumlah + ' <span>menang</span>' : '<span>Tidak pernah bertanding</span>', prx.join(' \u00B7 ')) + '</div>' +
        (W.NusaPencapaian_UI && W.NusaPencapaian_UI.ringkas ? W.NusaPencapaian_UI.ringkas(S.loadPlayer()) : '') +   // v14.48: trofi kerjaya
        '<h2 class="legasi__sub">\u23F3 Garis Masa</h2><ul class="lg-tl">' + RW.garisMasa.map(item).join('') + '</ul>' +
        (RW.penuh.length > RW.garisMasa.length ? '<details class="lg-penuh"><summary><span>Garis masa penuh</span> (' + RW.penuh.length + ')</summary><ul class="lg-tl">' + RW.penuh.map(item).join('') + '</ul></details>' : '') +
        '<h2 class="legasi__sub">\uD83C\uDFF3\uFE0F Parti</h2><div class="lg-parti" data-jenama-skip>' + RW.parti.map(function (x, n) { return '<span style="flex:' + Math.max(x.tahun, 0.5) / jumT + ';background:' + WARNA[n % WARNA.length] + '" title="' + esc(x.n) + '">' + sk(x.n) + ' ' + esc(x.l) + '</span>'; }).join('') + '</div>' +
        '<h2 class="legasi__sub">Gelaran Politik</h2><ul class="legasi__gelar">' + gel.map(function (g) { return '<li><span aria-hidden="true">' + g.ikon + '</span><div><b>' + esc(g.nama) + '</b><small>' + esc(g.huraian) + '</small></div></li>'; }).join('') + '</ul>' +
        '<h2 class="legasi__sub">Statistik Kerjaya</h2><div class="legasi__jadual">' + stat.map(function (b) { return '<div class="kv"><span>' + esc(b[0]) + '</span><b>' + esc(b[1]) + '</b></div>'; }).join('') + '</div>' +
        (W.NusaLegasiPM_UI ? W.NusaLegasiPM_UI.rumusan(S.loadPlayer()) : '') +   // v16.44
        (t.gayaHuraian ? '<p class="note" style="margin-top:12px">' + esc(t.gayaHuraian) + '</p>' : '') +
        '<div class="legasi__butang"><button type="button" class="btn btn--gold" data-act="legasi-baharu">Main Semula (mula umur 18)</button> <a class="btn btn--ghost" href="' + INDEX_URL + '">Menu Utama</a></div>' +
        '<p class="legasi__nota">Simulasi permainan. Umur dan risiko kesihatan ialah angka permainan, bukan ramalan sebenar.</p>';
    } else
    l.innerHTML = '<div class="legasi__kepala"><p class="legasi__kecil">Rumusan Kerjaya \u00B7 ' + esc(t.tajuk) + '</p><h1>' + esc((W.MyPolitikGelaran && W.MyPolitikGelaran.awalan ? W.MyPolitikGelaran.awalan(p) : '') + p.nama) + '</h1><p class="legasi__gelaran">' + esc(gel[0].nama) + '</p></div>' +
      '<p class="legasi__mesej">' + esc(t.mesej) + '</p>' +
      '<h2 class="legasi__sub">Gelaran Politik</h2><ul class="legasi__gelar">' + gel.map(function (g) { return '<li><span aria-hidden="true">' + g.ikon + '</span><div><b>' + esc(g.nama) + '</b><small>' + esc(g.huraian) + '</small></div></li>'; }).join('') + '</ul>' +
      '<h2 class="legasi__sub">Statistik Kerjaya</h2><div class="legasi__jadual">' + baris.map(function (b) { return '<div class="kv"><span>' + esc(b[0]) + '</span><b' + (b[2] ? ' data-jenama-parti="' + esc(b[2]) + '"' : '') + '>' + esc(b[1]) + '</b></div>'; }).join('') + '</div>' +   // v14.63
      (t.gayaHuraian ? '<p class="note" style="margin-top:12px">' + esc(t.gayaHuraian) + '</p>' : '') +
      '<div class="legasi__butang"><button type="button" class="btn btn--gold" data-act="legasi-baharu">Main Semula (mula umur 18)</button> <a class="btn btn--ghost" href="' + INDEX_URL + '">Menu Utama</a></div>' +
      '<p class="legasi__nota">Simulasi permainan. Umur dan risiko kesihatan ialah angka permainan, bukan ramalan sebenar.</p>';
    if (W.MyPolitikKeluargaUI) { W.MyPolitikKeluargaUI.pasangLegasi(l, p); }   // v14.18: Teruskan Dinasti
    l.hidden = false;
    try { if (W.MyPolitikParti && W.MyPolitikParti.terapkan) { W.MyPolitikParti.terapkan(); } } catch (eJ) { /* abaikan */ }   // v14.70: jenama rekod ikut parti pada masa itu walaupun kerjaya tamat semasa bermain (pemerhati DOM terlepas)
    if (LAT && LAT.aktif()) { var mb = l.querySelector('[data-act="legasi-baharu"]'); if (mb) { mb.hidden = true; } LAT.pasangLegasi(l); }   // v7.13
    var h = l.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); }
  }
  function jadualRender() {
    if (state.renderTerjadual) { return; }
    state.renderTerjadual = true;
    (W.requestAnimationFrame || setTimeout)(render);
  }

  function setTab(t, fokus) {
    if (TAB_LAMA[t]) { t = TAB_LAMA[t]; }
    if (TABS.indexOf(t) < 0) { return; }
    state.tab = t;
    try { W.history.replaceState(null, '', '#' + t); } catch (e) { /* abaikan */ }
    render();
    if (t === 'peta') { muatPeta(); }
    if (fokus) { $('tab-' + t).focus(); }
  }

  /* ---------- Tindakan pengguna ---------- */
  async function tindakan(id) {
    var p = S.loadPlayer(), r = (pemegang(p) ? I : O).jalankanTindakan(id);
    state.mesej.tindakan = r.ok ? r.mesej : '';
    render(); await lapor(r);
    if (r.ok && EV) { await tunjukAcara(EV.selepasAktiviti()); }              // acara rawak selepas aktiviti
  }

  /** v7.34: pop-up keputusan Badan Perhubungan Negeri (pemain sebagai Presiden memilih Pengerusi / sebagai Pengerusi melantik AJK). */
  function nginst(t) { var N = W.MyPolitikNegeri; return t && t.getAttribute('data-b') === 'sayap' ? N.sayap : N; }
  async function urusNegeri(NG) {
    NG = NG || W.MyPolitikNegeri; if (!NG) { return; }
    var slN = NG.senaraiLantikan ? NG.senaraiLantikan(S.loadPlayer()) : null;      // v14.30: tiada pop-up berantai: senarai dalam kad (tab Pemilihan)
    if (slN) { toast(NG.tr(slN.jenis === 'ajk' ? '🏛️ Lantikan AJK Badan Perhubungan menunggu: sahkan dalam kad Badan Perhubungan (tab Pemilihan).' : '🏛️ Lantikan Pengerusi Badan Perhubungan menunggu: sahkan dalam kad Badan Perhubungan (tab Pemilihan).'), 'info'); return; }
    for (var g = 0; g < 20; g++) {
      var m = NG.menunggu(S.loadPlayer()); if (!m) { return; }
      var lain = m.jenis === 'pilih_negeri_lain', tajuk = lain ? NG.tr('Lantik Pengerusi Badan Perhubungan') + ' ' + m.negeriNama + ' (' + m.baki + ' negeri)' : m.jenis === 'pilih_pengerusi' ? NG.tr('Lantik Pengerusi Badan Perhubungan') : 'Lantik ' + (m.tajukJawatan || m.jawatan);
      var senarai = m.calon.map(function (c) { return '<li><button type="button" class="acara__opsi" data-pilih="' + esc(c.id) + '"><b>' + esc(c.nama) + '</b><br><small>' + esc(c.bahagian) + (c.ringkas ? ' &middot; ' + esc(c.ringkas) : (c.skor ? ' &middot; skor ' + c.skor : '')) + '</small></button></li>'; }).join('');
      var nota = lain ? NG.tr('Sebagai Presiden, anda melantik Pengerusi bagi setiap negeri. Pilih Ketua Bahagian negeri ini. Setiap lantikan menambah sedikit sokongan Perwakilan.') : m.jenis === 'pilih_pengerusi' ? NG.tr('Pilih Ketua Bahagian yang akan menjadi Pengerusi.')
        : (m.sumber === 'luar' ? NG.tr('Lantikan <b>luar</b>: Ketua Sayap, Tokoh/ADUN atau Naib Ketua Bahagian. Setiap kategori memberi kesan berbeza.' + (m.wajibKecil ? ' Semua Ketua Bahagian sudah menjadi ahli wajib negeri ini.' : ''))
          : NG.tr('Pilih Ketua Bahagian untuk jawatan ini. Setiap lantikan menambah sedikit sokongan Perwakilan.'));
      var btn = [{ label: 'Kemudian', nilai: null }];
      if (m.pilihan) { btn.push({ label: 'Langkau jawatan ini', nilai: '__langkau' }); }
      if (m.jenis === 'lantik_ajk') { btn.push({ label: 'Lantik semua secara automatik', nilai: '__auto', kelas: 'btn--gold' }); }
      if (lain) { btn.push({ label: 'Lantik semua negeri secara automatik', nilai: '__auto', kelas: 'btn--gold' }); }
      var v = await modal({ tajuk: tajuk, isi: '<p>' + nota + '</p><ul class="acara__senarai" style="list-style:none;padding:0;margin:.4rem 0">' + senarai + '</ul>', butang: btn });
      if (v === null || v === undefined) { return; }
      var r = lain ? (v === '__auto' ? NG.lantikSemuaLain() : NG.pilihPengerusi(v)) : m.jenis === 'pilih_pengerusi' ? NG.pilihPengerusi(v) : (v === '__auto' ? NG.lantikAjk() : NG.lantikAjk(m.jawatan, v));
      if (!r.ok) { toast(r.ralat, 'ralat'); return; }
      toast(r.mesej, 'ok');
    }
  }

  /** v7.34: pop-up lobi Presiden selepas keputusan pemilihan Bahagian (hanya Ketua Bahagian). paksa = dibuka dari kad. */
  async function tawarkanLobi(NG) {
    NG = NG || W.MyPolitikNegeri; if (!NG) { return; }
    var of = NG.tawaranLobi(S.loadPlayer()); if (!of) { return; }
    var butang = [{ label: 'Lobi Presiden', nilai: 'lobi', kelas: 'btn--gold' }, { label: 'Tidak melobi', nilai: 'tidak' }];
    var a = await modal({ tajuk: of.tajuk,
      isi: '<p>' + of.teks + '</p>' +
        '<div class="kv"><span>' + NG.tr('Kedekatan dengan Presiden') + ' ' + esc(of.presiden) + '</span><b>' + of.dekat + '%</b></div>' +
        '<p class="note">' + NG.tr('Jika tidak melobi, Reputasi +1 (dilihat tidak gila kuasa). Anda masih boleh menggunakan Dekati Presiden kemudian.') + '</p>', butang: butang.map(function (x) { return x.nilai === 'lobi' ? { label: NG.tr('Lobi Presiden'), nilai: 'lobi', kelas: 'btn--gold' } : x; }) });
    if (a === null || a === undefined) { return; }                                // ditutup: tawaran kekal sehingga bulan 9
    var jenis = 'tidak';
    if (a === 'lobi') {
      var senarai = of.pilihan.map(function (c) { var off = c.boleh === false; return '<li><button type="button" class="acara__opsi' + (off ? ' is-off' : '') + '" data-pilih="' + esc(c.id) + '"' + (off ? ' disabled' : '') + '><b>' + esc(c.label) + '</b><br><small>' + esc(c.huraian) + '</small>' + (off ? '<small>' + esc(c.sebab) + '</small>' : '') + '</button></li>'; }).join('');   // v8.0: pilihan tidak mampu dinyahaktifkan
      var v = await modal({ tajuk: NG.tr('Melobi Presiden') + ' ' + esc(of.presiden), isi: '<p>' + NG.tr('Bagaimana anda mahu mendekati Presiden?') + '</p><ul class="acara__senarai" style="list-style:none;padding:0;margin:.4rem 0">' + senarai + '</ul>', butang: [{ label: 'Batal', nilai: null }] });
      if (v === null || v === undefined) { return; }
      jenis = v;
    }
    var r = NG.lobi(jenis);
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    var babak = (r.babak || []).map(function (b) { return '<p><b>' + esc(b.siapa) + ':</b> ' + esc(b.teks) + '</p>'; }).join('');
    await modal({ tajuk: jenis === 'tidak' ? 'Fokus pada Bahagian' : 'Hasil Lobi', isi: babak + '<p class="note">' + esc(r.mesej) + '</p>' });
    render();
  }

  async function operasiPemilihan(fn, kunciMesej) {
    var r = fn(); if (kunciMesej) { state.mesej[kunciMesej] = r.ok ? esc(r.mesej) : ''; }
    render(); await lapor(r);
  }


  /* ---------- Acara rawak (js/events.js) ---------- */
  var acaraSibuk = false;
  /** Papar pop-up acara & minta keputusan. Pulang selepas dijawab, atau jika ditutup acara kekal tertunggak. */
  async function tunjukAcara(acara) {
    if (!EV || !acara || acaraSibuk) { return; }
    acaraSibuk = true;
    try {
      var p = S.loadPlayer(), ps = EV.getTertunggak() || acara, abjad = ['A', 'B', 'C'];
      var senarai = ps.pilihan.map(function (c, i) {
        // v5.7: seluruh kad pilihan ialah butang; klik terus memilih (tiada butang berasingan di bawah)
        return '<li><button type="button" class="acara__opsi' + (i === 0 ? ' is-utama' : '') + (c.boleh ? '' : ' is-off') + '" data-pilih="' + esc(c.id) + '"' + (c.boleh ? '' : ' disabled') + '><b>' + abjad[i] + '. ' + esc(c.label) + '</b>' +
          '<small>' + esc(c.huraian) + (c.berisiko ? ' (berisiko)' : '') + '</small>' +
          '<small class="acara__kesan">' + esc(c.ringkas) + (c.pengganda ? ' <span class="pn-chip">×' + c.pengganda + '</span>' : '') + '</small>' +
          (c.boleh ? '' : '<small>' + esc(c.sebab) + '</small>') + '</button></li>';
      }).join('');
      var id = await modal({
        tajuk: (ps.krisis ? '\u26A0\uFE0F KRISIS: ' : '') + ps.tajuk,
        isi: (ps.krisis ? '<p class="acara__tag">Krisis Politik · Keputusan anda akan membawa akibat</p>' : '') + '<p class="acara__ikon" aria-hidden="true">' + esc(ps.ikon) + '</p><p>' + esc(ps.huraian) + '</p>' +
          '<p style="margin:8px 0 0;font-size:.82rem">AP: <b>' + p.ap + '</b> · Dana: <b>RM ' + fmt(p.myr) + '</b></p>' + (ps.pengganda && ps.pengganda !== 1 && ps.pilihan.some(function (c) { return c.pengganda; }) ? '<p class="acara__skala"><span class="pn-chip">×' + ps.pengganda + '</span> <span>Kos dan ganjaran Dana ikut peringkat jawatan anda.</span></p>' : '') + '<ul class="acara__pil">' + senarai + '</ul>',
        butang: []
      });
      if (!id) { toast('Acara masih menunggu keputusan anda.'); render(); return; }
      var r = EV.pilih(id);
      if (!r.ok) { toast(r.ralat, 'ralat'); render(); return; }
      render();
      await modal({
        tajuk: (ps.krisis ? 'Krisis: ' : '') + r.acara.tajuk + ' — Keputusan',
        isi: '<p>' + esc(r.mesej) + '</p><p class="acara__kesan">' + esc(r.ringkas) + '</p>'
      });
    } finally { acaraSibuk = false; render(); }
  }
  async function bukaAcaraTertunggak() { var a = EV && EV.getTertunggak(); if (a) { await tunjukAcara(a); } }


  /* ---------- Ringkasan mesyuarat & aliran bulan (Fasa 4) ---------- */
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '-' : '') + fmt(Math.abs(n)); }
  function sel(label, d, baki, awalan) {
    return '<div><span>' + label + '</span><b class="' + (d > 0 ? 'ring__naik' : d < 0 ? 'ring__turun' : '') + '">' + (awalan || '') + tanda(d) + '</b>baki ' + (awalan || '') + fmt(baki) + '</div>';
  }
  function htmlRingkasan(r) {
    var h = '<div class="ring">';
    h += '<h3>Status Usul (' + r.lulus + ' lulus, ' + r.ditolak + ' ditolak, ' + r.disertai + ' anda sertai)</h3><ul class="ring__usul">';
    (r.usul || []).forEach(function (u) {
      h += '<li><span class="ring__tag ring__tag--' + (u.lulus ? 'ya' : 'tidak') + '">' + (u.lulus ? 'LULUS' : 'DITOLAK') + '</span><b>' + esc(u.tajuk) + '</b>' +
        '<small>' + fmt(u.undiSokong) + ' sokong, ' + fmt(u.undiBantah) + ' bantah · ' +
        (u.pilihan ? 'anda: ' + esc(u.pilihan.peranan) + ' (' + esc(u.pilihan.pendirian) + ') → ' + tanda(u.ip) + ' IP' + (u.ipAsas > u.ip ? ' (asas ' + tanda(u.ipAsas) + ')' : '') + ', ' + tanda(u.reputasi) + ' Reputasi' : 'tiada penyertaan') + '</small></li>';
    });
    h += '</ul>';
    if (r.pemilihan && r.pemilihan.length) {
      h += '<h3>Keputusan Pemilihan</h3><ul class="ring__usul">';
      r.pemilihan.forEach(function (x) {
        h += '<li><span class="ring__tag ring__tag--' + (x.menang ? 'ya' : 'tidak') + '">' + (x.menang ? 'MENANG' : 'KALAH') + '</span><b>' + esc(x.jawatan) + '</b>' +
          '<small>Kedudukan ' + x.kedudukan + ' daripada ' + x.jumlahCalon + ' calon (' + x.kerusi + ' kerusi, ' + (x.kolej ? x.bahagian + ' / ' + x.kolej + ' Bahagian, ' + fmt(x.undi) + ' undi perwakilan' : fmt(x.undi) + ' undi') + ') · ' + tanda(x.ip) + ' IP</small></li>';   // v14.73
      });
      h += '</ul>';
    }
    if (r.kertas && r.kertas.length) {                                       // v14.27: keputusan kertas undi anda
      h += '<h3>🗳️ Undi Anda</h3><ul class="ring__usul">';
      r.kertas.forEach(function (x) {
        var kena = x.pilihan.filter(function (n) { return x.pemenang.indexOf(n) >= 0; }).length, tg = !x.pilihan.length ? ['', 'BERKECUALI'] : kena ? ['ya', 'PILIHAN MENANG'] : ['tidak', 'PILIHAN KALAH'];
        h += '<li><span class="ring__tag' + (tg[0] ? ' ring__tag--' + tg[0] : '') + '">' + tg[1] + '</span><b>' + esc(x.jawatan) + '</b><small>' +
          (x.kerusi > 1 ? '<span>Pilihan anda menang: ' + kena + '/' + x.pilihan.length + '.</span>' : (x.pilihan.length ? '<span>Undi anda:</span> ' + nmK(x.pilihan[0]) + ' · ' : '') + '<span>Pemenang:</span> ' + nmK(x.pemenang[0] || '-')) + '</small></li>';
      });
      h += '</ul>';
    }
    if (r.tidakDidaftar && r.tidakDidaftar.length) { h += '<p class="note">Anda tidak bertanding untuk: ' + r.tidakDidaftar.map(esc).join(', ') + '.</p>'; }
    (r.peristiwa || []).forEach(function (m) { h += '<p class="note"><b>' + esc(m) + '</b></p>'; });
    var d = r.perubahan || {}, b = r.baki || {};
    h += '<h3>Perubahan Sumber</h3><div class="ring__sumber">' + sel('Pengaruh (IP)', d.ip || 0, b.ip || 0) + sel('Dana (MYR)', d.myr || 0, b.myr || 0, 'RM ') +
      sel('AP', d.ap || 0, b.ap || 0) + sel('Reputasi', d.reputasi || 0, b.reputasi || 0) + '</div>';
    if ((r.usul || []).some(function (u) { return u.ipAsas > u.ip; })) { h += '<p class="note">ℹ️ Redaman IP: makin tinggi IP anda, makin kecil tambahan yang diterima. Nilai di atas ialah IP sebenar yang diterima.</p>'; }   // v13.43 (baris 33)
    var sp = r.perwakilanStatus;
    if (r.usulDibawa) { h += '<div class="banner"><strong>Usul dibawa ke ' + esc(r.usulDibawa.ke) + '</strong>' + esc(r.usulDibawa.tajuk) + '</div>'; }
    else if (r.usulDibawa === null && r.peringkat && r.peringkat.indexOf('sayap_') === 0) { h += '<div class="banner banner--warn"><strong>Tiada usul dibawa</strong>Tiada usul sayap yang diluluskan, jadi sayap anda tidak membawa usul ke mesyuarat utama.</div>'; }
    if (sp && r.peringkat !== 'pau' && r.peringkat.indexOf('sayap_') !== 0) {
      var st = r.peringkat === 'cawangan' ? sp.bahagian : sp.pau, nama = r.peringkat === 'cawangan' ? 'Perwakilan Bahagian' : 'Perwakilan PAU';
      h += '<div class="banner' + (st.layak ? '' : ' banner--warn') + '"><strong>' + (st.layak ? '✔ ' + esc(st.lencana || nama) : 'Belum menjadi ' + esc(nama)) + '</strong>' +
        esc(st.layak ? st.sumber : st.sebab) + '</div>';
    }
    h += '<h3>Langkah Seterusnya</h3><ul class="ring__langkah">' + (r.langkah || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    return h;
  }
  /** Papar skrin ringkasan. Pilihan "Teruskan ke Bulan Seterusnya" terus melancarkan peralihan bulan. */
  /** v16.40 (baris 140): selepas mesyuarat sayap ditutup, mesyuarat utama musim yang sama disambung terus (tidak lagi terlangkau). */
  function mesyuaratSambung(lvl) {
    if (!M || !/^sayap_/.test(lvl || '')) { return null; } var u = lvl.slice(6); return M.getKeadaanMesyuarat(S.loadPlayer()).peringkat.filter(function (x) { return x.kod === u && x.status === 'boleh_mula'; })[0] || null;
  }
  async function tunjukRingkasan(r, lvl) {
    if (!r) { return; }
    var smb = mesyuaratSambung(lvl);
    if (smb) {
      await modal({ tajuk: 'Ringkasan ' + r.nama + ' ' + r.tahun, isi: htmlRingkasan(r) + '<div class="banner"><strong>Mesyuarat seterusnya bermula sekarang</strong><span>' + esc(smb.nama) + '</span></div>', butang: [{ label: 'Terus ke mesyuarat utama →', nilai: true, kelas: 'btn--gold' }] });
      var mu = M.mulaMesyuarat(smb.kod); if (!mu.ok) { toast(mu.ralat, 'ralat'); } render(); return;
    }
    var tk = K ? K.getTakwim(S.loadPlayer()) : null;
    var pilih = await modal({
      tajuk: 'Ringkasan ' + r.nama + ' ' + r.tahun,
      isi: htmlRingkasan(r),
      butang: [{ label: 'Kekal di Bulan Ini', nilai: false }].concat(tk && !r.tiadaLanjut ? [{ label: 'Teruskan ke Bulan ' + tk.bulanSeterusnya + ' →', nilai: 'bulan', kelas: 'btn--gold' }] : [])
    });
    render();
    if (pilih === 'bulan') { await lanjutBulan(); }
  }
  /** v16.31: Malam Kira Undi 3D bagi keputusan jawatan Bahagian / Pusat yang baharu (animasi sahaja). */
  async function malamKira(lama) {
    var MG = W.MyPolitikMini, M3 = W.NusaMini3D; if (!MG || !M3 || !M3.guna()) { return; }
    try { var k = MG.keputusanBaharu(S.loadPlayer(), lama || []); if (k) { await M3.kira(k); } } catch (e) { /* animasi tidak kritikal */ }
  }
  async function kempenMini(id) {
    var M3 = W.NusaMini3D, d = E.senaraiKempen().filter(function (k) { return k.id === id; })[0], v = null; if (!d || !d.boleh) { toast(d ? d.sebab : 'Tindakan gagal.', 'ralat'); return; }
    if (M3 && M3.guna()) { v = d.mini === 'pidato' ? await M3.pidato() : await M3.baris(d.kali); if (v === undefined) { return; } }
    var r = E.jalankanKempen(id, v == null ? {} : { skor: v }); state.mesej.kempen = r.ok ? esc(r.mesej) : ''; if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } render(); lapor(r);
  }
  async function tutupDanRingkas(lvl) {
    var lamaK = W.MyPolitikMini ? W.MyPolitikMini.kunciKeputusan(S.loadPlayer()) : [], r = M.tutupMesyuarat(lvl);
    render();
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    await malamKira(lamaK);
    await tunjukRingkasan(r.ringkasan, lvl);
    if (/bahagian/.test(lvl) && W.MyPolitikNegeri) { await tawarkanLobi(W.MyPolitikNegeri); await tawarkanLobi(W.MyPolitikNegeri.sayap); }                  // v7.34: lobi Presiden selepas keputusan Bahagian
  }

  /** v14.75: notis ketidakhadiran aktif (MCA Perkara 157 / MIC Perkara 37.4, 85). */
  function notisAbsen(p) {
    var ms = [W.MyPolitikMCA, W.MyPolitikMIC];
    for (var i = 0; i < ms.length; i++) { try { var n = ms[i] && ms[i].notisAbsen && ms[i].notisAbsen(p); if (n) { n.mod = ms[i]; return n; } } catch (e) { /* abaikan */ } }
    return null;
  }
  async function lanjutBulan() {
    if (!K) { toast('Modul takwim (js/calendar.js) tidak dimuatkan.', 'ralat'); return; }
    if (W.NusaProfesional_UI && W.MyPolitikProfesional.aktif(S.loadPlayer())) { await W.NusaProfesional_UI.maju(); return; }   // v16.49: giliran 3 bulan
    var nA0 = notisAbsen(S.loadPlayer());   // v14.75: pengesahan sebelum bulan berganti semasa notis ketidakhadiran aktif
    if (nA0) {
      var pA = await modal({ tajuk: '⚠️ Notis Perkara ' + nA0.fasal + ' belum dijawab', isi: '<p>Jika anda teruskan ke bulan seterusnya tanpa merayu, anda <b>hilang kerusi ' + esc(nA0.jawatan) + '</b>.</p>',
        butang: [{ label: 'Kembali', nilai: false }, { label: 'Teruskan (terima kehilangan)', nilai: 'teruskan' }, { label: nA0.label + ' sekarang (' + nA0.ap + ' AP, peluang ' + nA0.peluang + '%)', nilai: 'rayu', kelas: 'btn--gold', nonaktif: (Number(S.loadPlayer().ap) || 0) < nA0.ap }] });
      if (pA === 'rayu') { var rA = nA0.mod.rayuan(); toast(rA.mesej || rA.ralat, rA.ok && rA.jaya ? 'ok' : 'ralat'); render(); return; }
      if (pA !== 'teruskan') { return; }
    }
    if (W.NusaHarta_UI && W.MyPolitikHarta && W.MyPolitikHarta.menunggu(S.loadPlayer())) { await W.NusaHarta_UI.isytihar(); if (W.MyPolitikHarta.menunggu(S.loadPlayer())) { return; } }   // v8.13: pengisytiharan wajib sebelum bulan dimajukan
    var pv = K.pratonton();
    if (!pv) { return; }
    var rg = pv.regenerasi, p0 = S.loadPlayer();
    var KJ8 = W.MyPolitikKerjaya, ek8 = KJ8 && KJ8.elaunKabinet ? KJ8.elaunKabinet(p0) : null, butir8 = rg.butiran.slice(), jum8 = rg.myr;   // v8.14: elaun kabinet turut dipaparkan
    if (ek8) { butir8.push({ nama: 'Elaun jawatan kerajaan', jumlah: ek8.bersih }); jum8 += ek8.bersih; }
    var HT8 = W.MyPolitikHarta, ps8 = HT8 && HT8.ringkasan ? HT8.ringkasan(p0).pasif : null;   // v8.22: sewa hartanah & penyelenggaraan dalam pratonton
    if (ps8 && ps8.sewa) { butir8.push({ nama: 'Sewa hartanah', jumlah: ps8.sewa }); jum8 += ps8.sewa; }
    if (ps8 && ps8.kos) { butir8.push({ nama: 'Penyelenggaraan aset', jumlah: -ps8.kos }); jum8 -= ps8.kos; }
    var KM8 = W.MyPolitikKomuniti, km8 = KM8 && KM8.jangkaanBulanan ? KM8.jangkaanBulanan(p0) : 0;   // v13.28 (maklum balas pemain): elaun komuniti & gaji GLC dalam pratonton
    if (km8) { butir8.push({ nama: 'Elaun jawatan komuniti', jumlah: km8 }); jum8 += km8; }
    var GL8 = W.MyPolitikGLC, gl8 = GL8 && GL8.jangkaanBulanan ? GL8.jangkaanBulanan(p0) : 0;
    if (gl8) { butir8.push({ nama: 'Gaji jawatan GLC', jumlah: gl8 }); jum8 += gl8; }
    var ipj = W.MyPolitikIPJawatan ? W.MyPolitikIPJawatan.ringkas(p0) : null;   // v16.62
    var henti8 = KJ8 && KJ8.faktorKerjaya && KJ8.faktorKerjaya(p0) === 0;
    var pn8 = W.MyPolitikPendapatan && W.NusaKewangan_UI && W.NusaKewangan_UI.penyata ? W.NusaKewangan_UI.penyata(p0, { tanpaKotak: true }) : '';   // v14.42: penyata penuh (semua sumber: bank, saham, royalti, caruman, elaun lain)
    if (pn8) { jum8 = W.MyPolitikPendapatan.penyata(p0).bersih; }
    var kepala = pv.tahunBaharu ? 'Teruskan ke Bulan 1, ' + pv.ke.tahun + '?' : 'Teruskan ke Bulan ' + pv.ke.bulan + ' (' + K.namaBulan(pv.ke.bulan) + ')?';
    var ya = await modal({
      tajuk: kepala,
      isi: '<div class="kv"><span>Bulan</span><b>' + pv.dari.bulan + '/' + pv.dari.tahun + ' &rarr; ' + pv.ke.bulan + '/' + pv.ke.tahun + '</b></div>' +
        '<div class="kv"><span>Fasa takwim</span><b>' + esc(pv.fasaBaharu.ringkas) + '</b></div>' +
        '<div class="kv"><span>AP (terkumpul, had ' + rg.apTetapan.maks + ')</span><b>' + p0.ap + ' &rarr; ' + rg.apBaharu + '</b></div>' +
        (rg.apTetapan.bonus ? '<div class="kv"><span>AP sebulan</span><b>' + rg.apTetapan.asas + ' + ' + rg.apTetapan.bonus + ' (bonus jawatan)</b></div>' : '') +
        (rg.apTetapan.banyak ? '<div class="kv"><span>AP banyak jawatan</span><b>+' + rg.apTetapan.banyak + '</b></div>' : '') +
        (W.MyPolitikPegawai && W.MyPolitikPegawai.apBulan(p0) ? '<div class="kv"><span>🧑‍💼 Pembantu Peribadi</span><b>+' + W.MyPolitikPegawai.apBulan(p0) + ' AP</b></div>' : '') +
        (ipj && ipj.jumlah ? '<details class="pg-det"><summary><span>IP daripada jawatan</span> <b data-i18n-skip>+' + ipj.jumlah + '</b></summary>' + ipj.senarai.map(function (x) { return '<div class="kv"><span>' + esc(x.nama) + '</span><b>+' + x.ip + '</b></div>'; }).join('') + (ipj.had ? '<p class="note">Had 45 IP sebulan untuk semua jawatan.</p>' : '') + '</details>' : '') +
        (pn8 ? (W.NusaKewangan_UI.kotakDana ? W.NusaKewangan_UI.kotakDana(p0, { modal: true }) : '') + '<details class="pn-modal" open><summary>🧾 <span>Penyata pendapatan</span></summary>' + pn8 + '</details>' :
        '<div class="kv"><span>Pendapatan bulanan</span><b>' + (jum8 < 0 ? '-' : '+') + 'RM ' + fmt(Math.abs(jum8)) + '</b></div>' +
        (butir8.length > 1 ? '<ul style="margin:6px 0 0;padding-left:18px;font-size:.8rem">' + butir8.map(function (b) { return '<li>' + esc(b.nama) + ' ' + (b.jumlah < 0 ? '-' : '+') + 'RM ' + fmt(Math.abs(b.jumlah)) + '</li>'; }).join('') + '</ul>' : '')) +
        (pv.tahunBaharu ? '<p style="margin-top:12px">Tahun bertukar dan kitaran pemilihan 3 tahun dikemas kini.</p>' : '') +
        (henti8 ? '<p class="note" style="margin:8px 0 0">Pendapatan kerjaya dihentikan kerana jawatan kerajaan sepenuh masa.</p>' : '') +
        (pv.amaran.length ? '<ul style="margin-top:12px">' + pv.amaran.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        '<p style="margin-top:12px">Anda tidak boleh kembali ke bulan sebelumnya.</p>',
      butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }]
    });
    if (!ya) { return; }
    var r = K.majuBulan();
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    state.anggaran = {}; state.mesej = {};
    if (r.tahunBaharu) { state.kodSimulasi = ''; }
    render();
    if (r.profil && r.profil.tamat) { return; }                       // v5.0: kerjaya tamat, Legacy Summary dipaparkan
    var pD = S.loadPlayer(), dD = Math.round((Number(pD.myr) || 0) - (Number(p0.myr) || 0));   // v15.02 (baris 83): perubahan dana sebenar semasa bulan dimajukan
    toast(r.mesej + ' Dana ' + (dD < 0 ? '−' : '+') + 'RM ' + fmt(Math.abs(dD)) + ' (RM ' + fmt(p0.myr) + ' → RM ' + fmt(pD.myr) + ').', 'ok');
    if (ET) { var dis = ET.prosesBulan(); r.peristiwa = (r.peristiwa || []).concat(dis.peristiwa || []); if (dis.berubah) { render(); } }
    var pBaru = S.loadPlayer();
    if (I && pemegang(pBaru)) {                                    // semakan sokongan bulanan
      var a = I.semakAmaranKesetiaan();
      if (a && a.cabaranTamat) { r.peristiwa = (r.peristiwa || []).concat([a.cabaranTamat]); }                    // v8.0
      if (a && a.amaran && a.cabaranBaru) { r.peristiwa = (r.peristiwa || []).concat([{ jenis: 'cabaran_jawatan', mesej: a.cabaranBaru.mesej }]); }
      else if (a && a.amaran) { toast(a.mesej, 'ralat'); }
    }
    await urusPeristiwa(r.peristiwa);
    if (W.MyPolitikNegeri) { await tawarkanLobi(W.MyPolitikNegeri); await tawarkanLobi(W.MyPolitikNegeri.sayap); await urusNegeri(W.MyPolitikNegeri); await urusNegeri(W.MyPolitikNegeri.sayap); }   // v7.34/36: lobi & lantikan (induk dan sayap)
    //                                            // v7.34: Presiden/Pengerusi membuat lantikan
    var modal0 = bilModal;                                                     // v14.43: tetingkap wajib selepas ini dikira
    if (W.NusaPRU_UI && W.NusaPRU_UI.selepasBulan) { await W.NusaPRU_UI.selepasBulan(r.peristiwa); }     // v7.3: PRU/PRN & Kabinet
    if (W.MyPolitikKeluargaUI && W.MyPolitikKeluargaUI.selepasBulan) { await W.MyPolitikKeluargaUI.selepasBulan(); } if (W.NusaKeluargaPolitikUI) { await W.NusaKeluargaPolitikUI.selepasBulan(); }   // v16.58 (baris 193): notis kelahiran
    if (W.NusaSaudaraUI) { await W.NusaSaudaraUI.selepasBulan(); }   // v16.65 (baris 205)
    if (W.NusaPentasDunia) { await W.NusaPentasDunia.selepasBulan(); }   // v16.63 (baris 196): perasmian projek yang baru siap
    if (W.MyPolitikBebasUI && W.MyPolitikBebasUI.selepasBulan) { await W.MyPolitikBebasUI.selepasBulan(r.peristiwa); }     // v15.17: wakil Bebas pilih kedudukan
    if (W.NusaHarta_UI && W.NusaHarta_UI.selepasBulan) { await W.NusaHarta_UI.selepasBulan(r.peristiwa); }     // v8.13: Pengisytiharan Harta SPRM (wajib)
    if (W.NusaIntegriti_UI && W.NusaIntegriti_UI.selepasBulan) { await W.NusaIntegriti_UI.selepasBulan(r.peristiwa); }     // v7.58: Whip & Audit SPRM
    if (W.NusaMedia_UI && W.NusaMedia_UI.selepasBulan) { await W.NusaMedia_UI.selepasBulan(r.peristiwa); }     // v7.59: sidang media rawak
    if (W.NusaDewan_UI && W.NusaDewan_UI.selepasBulan) { await W.NusaDewan_UI.selepasBulan(r.peristiwa); }     // v7.55: undi tidak percaya & soalan lisan
    if (W.MyPolitikLaluanUI && W.MyPolitikLaluanUI.selepasBulan) { await W.MyPolitikLaluanUI.selepasBulan(r.peristiwa); }     // v14.84: krisis majoriti (Akuan Berkanun)
    if (EV && bilModal - modal0 < 2) { await tunjukAcara(EV.janaAcara({ pencetus: 'bulan' })); }       // acara rawak pergantian bulan; v14.43: dilangkau jika sudah 2+ tetingkap wajib
  }

  async function reset() {
    var ya = await modal({
      tajuk: 'Reset Permainan?',
      isi: '<p>Semua kemajuan akan dipadam daripada pelayar ini (profil, sumber, pemilihan, mesyuarat dan peta). Anda akan kembali ke halaman pendaftaran.</p><p><b>Tindakan ini tidak boleh dibatalkan.</b></p>',
      butang: [{ label: 'Batal', nilai: false }, { label: 'Padam & Mula Semula', nilai: true, kelas: 'btn--danger' }]
    });
    if (!ya) { return; }
    S.clearPlayer(); if (EV) { EV.reset(); } if (TUT) { TUT.reset(); }
    W.location.assign(INDEX_URL);
  }

  /* v6.0: Struktur organisasi (Induk dan Sayap) */
  function paparStruktur() {
    var OG = W.MyPolitikOrganisasi, p = S.loadPlayer();
    if (!OG || !p) { return; }
    var st = OG.getStruktur(p), tab = st.laluan === 'utama' ? 'induk' : st.laluan;
    function baris(x) { return '<div class="org-baris' + (x.pemain ? ' is-anda' : '') + '"><span>' + esc(x.jawatan) + '</span><span>' + esc(x.nama) + (x.pemain ? ' <span>(anda)</span>' : x.hub ? ' <span>(' + ({ anak: 'anak anda' }[x.hub] || x.hub) + ')</span>' : '') + (!x.pemain && !x.hub && x.tag ? (x.tag.baru ? ' <span class="tag org-baru">🆕 ' + x.tag.baru + '</span>' : ' <small class="org-sejak">· sejak ' + x.tag.sejak + '</small>') : '') + '</span></div>'; }   // v14.94: putaran sayap   // v14.86
    function blok(o) {
      if (o.senarai) {                                              // v10.6: struktur Pusat PBB (Majlis Tertinggi, Wanita, Pemuda)
        var hs = '<div class="org-peringkat"><h3>' + esc(o.label) + '</h3>';
        o.senarai.forEach(function (g) {
          if (g.bil <= 3) { g.orang.forEach(function (x, i) { hs += '<div class="org-baris' + (x.pemain ? ' is-anda' : '') + '"><span>' + esc(g.jawatan) + (g.bil > 1 ? ' ' + (i + 1) : '') + '</span><span>' + esc(x.nama) + (x.pemain ? ' <span>(anda)</span>' : '') + '</span></div>'; }); }
          else { hs += '<details class="org-ajk"><summary>' + esc(g.jawatan) + ' (' + g.bil + ' orang)</summary>' + g.orang.map(function (x, i) { return '<div class="org-baris' + (x.pemain ? ' is-anda' : '') + '"><span>' + (i + 1) + '</span><span>' + esc(x.nama) + (x.pemain ? ' <span>(anda)</span>' : '') + '</span></div>'; }).join('') + '</details>'; }
        });
        return hs + '</div>';
      }
      var h = '<div class="org-peringkat"><h3>' + esc(o.label) + '</h3>' + baris(o.ketua) + (o.timbalan ? baris(o.timbalan) : '') + baris(o.naib);
      o.tambahan.forEach(function (x) { h += baris(x); });
      h += '<details class="org-ajk"><summary>' + esc(o.ajk[0].jawatan.replace(/ 1$/, '')) + ' (' + o.bilAjk + ' orang)</summary>' + o.ajk.map(baris).join('') + '</details>' + (o.lantikan ? '<p class="note">' + esc(o.lantikan.jawatan) + ': ' + o.lantikan.bil + ' orang</p>' : '') + '</div>';      // v13.4: AJK lantikan (NPC)
      return h;
    }
    function isi() {
      if (tanpaStr(p)) { return '<p class="note">Semua ahli berada terus di bawah Pusat dan mengundi secara digital. Tiada jawatankuasa peringkat lain.</p>' + blok(st.induk.pusat) + '<p class="note">Nama pemimpin lain ialah watak simulasi (bukan individu sebenar).</p>'; }   // v16.15
      if (p.parti === 'MUDA') { return '<p class="note" data-jenama-skip>Ahli berada terus dalam Bahagian. Tiada cawangan atau sayap. JKEP memilih Presiden.</p>' + blok(st.induk.bahagian) + (W.MyPolitikNegeri ? W.MyPolitikNegeri.htmlStruktur(p) : '') + blok(st.induk.pusat) + '<p class="note">Nama pemimpin lain ialah watak simulasi (bukan individu sebenar).</p>'; }   // v16.16
      var h = '<div class="org-tabs" role="tablist">' + [['induk', 'Induk'], ['pemuda', 'Pemuda'], ['puteri', 'Puteri'], ['wanita', 'Wanita'], ['putera', 'Putera']].filter(function (t) { return !(tanpaPuteri(p.parti) && t[0] === 'puteri') && !(t[0] === 'putera' && p.parti !== 'MIC' && p.parti !== 'PPP'); }).map(function (t) {
        return '<button type="button" class="org-tab" role="tab" data-org="' + t[0] + '" aria-selected="' + (tab === t[0]) + '">' + t[1] + (st.laluan === t[0] || (t[0] === 'induk' && st.laluan === 'utama') ? ' ★' : '') + '</button>'; }).join('') + '</div>';
      if (tab === 'induk') {
        h += '<p class="note">Struktur Induk: Ketua, Naib Ketua dan AJK di setiap peringkat. Sayap meniru struktur ini.</p>' + OG.PERINGKAT.map(function (k) { return blok(st.induk[k]) + (k === 'pusat' && W.MyPolitikNegeri && !esSW(p.parti) ? W.MyPolitikNegeri.htmlPusat(p) : ''); }).join('');
      } else {
        var s = st.sayap[tab];
        h += '<p class="note"><strong>' + esc(s.nama) + '</strong>: <span>' + esc(s.penerangan) + '</span> <span>Isu yang diperjuangkan:</span></p><ul class="org-isu">' + s.isu.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
          OG.PERINGKAT.map(function (k) { return blok(s.peringkat[k]) + (k === 'pusat' && W.MyPolitikNegeri && !esSW(p.parti) && W.MyPolitikNegeri.sayap.aktif(p) && p.sayap === tab ? W.MyPolitikNegeri.sayap.htmlPusat(p) : ''); }).join('');
      }
      var NGs = esSW(p.parti) ? null : W.MyPolitikNegeri;      // v10.6: parti Sarawak tiada Badan Perhubungan negeri
      if (NGs) { h += tab === 'induk' ? NGs.htmlStruktur(p) : (NGs.sayap.aktif(p) && p.sayap === tab ? NGs.sayap.htmlStruktur(p) : ''); }
      if (tab === 'induk' && W.MyPolitikDHPP) { h += W.MyPolitikDHPP.htmlStruktur(p); }   // v14.91: struktur DHPP (PAS)
      if (tab === 'induk' && W.MyPolitikVeteran) { h += W.MyPolitikVeteran.htmlStruktur(p); }   // v15.03: Veteran UMNO
      if (tab === 'induk' && W.MyPolitikBadan) { h += W.MyPolitikBadan.htmlStruktur(p); }   // v15.04: Jemaah Penasihat, Majlis & Sekretariat
      if (st.ahli) {
        var ag = [['Induk (lelaki atas 40)', st.ahli.induk], ['Pemuda (lelaki bawah 40)', st.ahli.pemuda]].concat(tanpaPuteri(p.parti) ? [['Wanita (semua perempuan)', st.ahli.wanita + st.ahli.puteri]] : [['Puteri (perempuan bawah 40)', st.ahli.puteri], ['Wanita (perempuan atas 40)', st.ahli.wanita]]);   // v16.17: setiap kumpulan nod berasingan (terjemahan EN)
        h += '<p class="note"><b>Ahli Cawangan anda mengikut kumpulan:</b> ' + ag.map(function (z) { return '<span>' + z[0] + '</span> <span data-i18n-skip>' + fmt(z[1]) + '</span>'; }).join(' · ') + (st.ahli.langsung ? '' : '. <span>Angka ini anggaran daripada data jantina dan umur (andaian kedua-duanya tidak bersandar).</span>') + '</p>';
      }
      return h + '<p class="note">Nama pemimpin lain ialah watak simulasi (bukan individu sebenar). Hanya jawatan Ketua sayap boleh dipegang oleh pemain.</p>';
    }
    var pr = modal({ tajuk: 'Struktur Organisasi', isi: isi() });
    $('modal-isi').addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-org]');
      if (b) { tab = b.getAttribute('data-org'); $('modal-isi').innerHTML = isi(); }
    });
    return pr;
  }

  async function bersaraAwal() {
    var p0 = S.loadPlayer();
    if (!p0 || p0.tamat || !HY) { return; }
    if (W.MyPolitikSelepasUI) { await W.MyPolitikSelepasUI.bersara(); return; }   // v14.6: Pilihan Selepas Politik (TYT / Duta / bersara)
    var ya = await modal({
      tajuk: 'Bersara Awal?',
      isi: '<p>Anda akan menamatkan kerjaya politik anda sekarang pada usia <b>' + HY.umurSemasa(p0) + ' tahun</b> dan melihat rumusan kerjaya serta gelaran anda.</p><p><b>Permainan ini tidak boleh diteruskan selepas bersara.</b> Anda boleh memulakan kerjaya baharu dari umur 18.</p>',
      butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, Bersara', nilai: true, kelas: 'btn--gold' }]
    });
    if (!ya) { return; }
    var r = HY.bersaraAwal();
    if (!r.ok) { toast(r.ralat || 'Gagal bersara.', 'ralat'); return; }
    render();
  }

  function simpan() {
    var p = S.loadPlayer();
    if (!p) { toast('Tiada profil untuk disimpan.', 'ralat'); return; }
    var h = S.savePlayer(p);
    if (!h.ok) { toast(h.ralat || 'Gagal menyimpan.', 'ralat'); return; }
    toast('Permainan disimpan pada ' + new Date().toLocaleTimeString('ms-MY') + '. (Kemajuan juga disimpan automatik.)', 'ok');
  }

  /* ---------- Acara ---------- */
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-act],[data-tab]') : null;
    if (!t) { return; }
    var act = t.getAttribute('data-act');
    if (act && act !== 'ulang-peta' && ((ev.composedPath && ev.composedPath().some(function (n) { return n && n.id === 'peta-host'; })) || (t.closest && t.closest('#peta-host')))) { return; }   // composedPath: panel peta mungkin sudah dilukis semula (butang tercabut) sebelum klik sampai ke sini      // v11.4: butang peta (cth. "Turun Padang (Ziarah)" data-act="tindakan") diurus oleh js/map.js; dahulu turut dicetuskan di sini: "Tindakan tidak dikenali: null"
    if (!act) { var tb = t.getAttribute('data-tab'); if (tb) { setTab(tb); } return; }
    var kod = t.getAttribute('data-kod'), lvl = t.getAttribute('data-lvl');
    var UB = W.MyPolitikUndo, uMula = !!(UB && UNDO_ACT[act] && !(LAT && LAT.aktif()) && UB.mula((t.getAttribute('data-nama') || (t.querySelector && t.querySelector('.choice__title') || t).textContent || act).replace(/\s+/g, ' ').trim()));   // v8.15
    if (act === 'legasi-baharu') { try { W.sessionStorage.setItem('myPolitik_umurMula', '18'); } catch (e) { /* abaikan */ } S.clearPlayer(); if (EV) { EV.reset(); } if (TUT) { TUT.reset(); } W.location.assign(INDEX_URL + '#daftar'); return; }    // v5.0
    if (act === 'ringkasan') { tunjukRingkasan(M.getRingkasan(lvl)); return; }
    if (act === 'bulan') { lanjutBulan(); return; }
    if (act === 'percutian') { var cu = W.MyPolitikStres && W.MyPolitikStres.percutian ? W.MyPolitikStres.percutian() : null; if (cu) { toast(cu.ok ? cu.mesej : cu.ralat, cu.ok ? 'ok' : 'ralat'); render(); } return; }   // v14.49
    if (act === 'acara-buka') { bukaAcaraTertunggak(); return; }
    if (act === 'misi-sayap') { misiSayap(t.getAttribute('data-id')); }
    else if (act === 'blok-runding') { rundingBlok(t.getAttribute('data-calon'), t.getAttribute('data-tuntut')); }
    else if (act === 'tindakan-sayap') { tindakanSayap(t.getAttribute('data-id')); }
    else if (act === 'tindakan') { tindakan(t.getAttribute('data-id')); }
    else if (act === 'dekati-presiden') { var dk = nginst(t).dekatiPresiden(); render(); if (dk.ok) { toast(dk.mesej, 'ok'); } else { toast(dk.ralat, 'ralat'); } }
    else if (act === 'urus-negeri') { urusNegeri(nginst(t)).then(render); }
    else if (act === 'negeri-sahkan') {                                               // v14.30
      var kadN = t.closest('.pp-negeri'), pilN = {};
      if (kadN) { Array.prototype.forEach.call(kadN.querySelectorAll('select[data-ngp]'), function (x) { pilN[x.getAttribute('data-ngp')] = x.value; }); }
      var rN = nginst(t).sahkanLantikan(pilN); toast(rN.ok ? rN.mesej : rN.ralat, rN.ok ? 'ok' : 'ralat'); render();
    }
    else if (act === 'lobi-presiden') { tawarkanLobi(nginst(t)); }
    else if (act === 'negeri-tindak' && t.getAttribute('data-id') === 'runding' && W.NusaRundingUI && W.MyPolitikRunding && W.MyPolitikPRU && (function () { var pN = S.loadPlayer(), kq = W.MyPolitikPRU.kelayakan(pN).PARLIMEN, rq = W.MyPolitikRunding.ringkasan(pN); return rq.aktif || (kq.sebab.some(W.MyPolitikRunding.sebabKuota) && W.MyPolitikRunding.semak(pN, 'negeri', 'PARLIMEN').kx.rakan); })()) {   // v15.22: kerusi anda di luar kuota -> mini game
      var ngI = nginst(t); W.NusaRundingUI.main('negeri', 'PARLIMEN').then(function (hs) { if (hs) { var nm = ngI.tindakan('runding', hs); if (nm.ok) { toast(nm.mesej, 'ok'); } } render(); });
    }
    else if (act === 'negeri-tindak') { var nt = nginst(t).tindakan(t.getAttribute('data-id')); render(); if (nt.ok) { toast(nt.mesej, 'ok'); } else { toast(nt.ralat, 'ralat'); } }
    else if (act === 'glc-syarikat' || act === 'glc-kembali') { if (W.NusaGLC_UI) { W.NusaGLC_UI.pilih(act === 'glc-syarikat' ? t.getAttribute('data-id') : null); } render(); }
    else if (act === 'pindah-mula') { if (W.NusaPindah_UI) { W.NusaPindah_UI.mula(); } }   // v8.28
    else if (act === 'kom-sukan') { if (W.NusaKomuniti_UI) { W.NusaKomuniti_UI.sukan(t.getAttribute('data-id')); } render(); }   // v8.29
    else if (act === 'kom-jenis' || act === 'kom-kembali') { if (W.NusaKomuniti_UI) { W.NusaKomuniti_UI.pilih(act === 'kom-jenis' ? t.getAttribute('data-id') : null); } render(); }   // v8.23
    else if (act === 'kom-lobi' || act === 'kom-baharui' || act === 'kom-letak') { var kmI = t.getAttribute('data-id'), kmR = act === 'kom-lobi' ? W.MyPolitikKomuniti.lobi(kmI) : act === 'kom-baharui' ? W.MyPolitikKomuniti.baharui(kmI) : W.MyPolitikKomuniti.letak(kmI); if (W.MyPolitikUndo && W.MyPolitikUndo.kunci) { W.MyPolitikUndo.kunci(); } render(); toast(kmR.ok ? kmR.mesej : kmR.ralat, kmR.ok ? (kmR.dilantik === false ? 'ralat' : 'ok') : 'ralat'); }
    else if (act === 'glc-lobi' || act === 'glc-baharui') { var gl = act === 'glc-lobi' ? W.MyPolitikGLC.lobi(t.getAttribute('data-id')) : W.MyPolitikGLC.baharui(); if (W.MyPolitikUndo && W.MyPolitikUndo.kunci) { W.MyPolitikUndo.kunci(); } render(); toast(gl.ok ? gl.mesej : gl.ralat, gl.ok ? (gl.dilantik === false ? 'ralat' : 'ok') : 'ralat'); }
    else if (act === 'naratif-kempen') { var nk = W.MyPolitikSarawak.kempenNaratif(); render(); toast(nk.ok ? nk.mesej : nk.ralat, nk.ok ? 'ok' : 'ralat'); }
    else if (act === 'kaum-janji') { var kj = W.MyPolitikSarawak.janjiKaum(t.getAttribute('data-kaum')); render(); toast(kj.ok ? kj.mesej : kj.ralat, kj.ok ? 'ok' : 'ralat'); }
    else if (act === 'bandar-program') { var bp = W.MyPolitikSarawak.programBandar(); render(); toast(bp.ok ? bp.mesej : bp.ralat, bp.ok ? 'ok' : 'ralat'); }
    else if (act === 'gps-lobi') { var gl = W.MyPolitikSarawak.lobiGPS(); render(); toast(gl.ok ? gl.mesej : gl.ralat, gl.ok ? 'ok' : 'ralat'); }
    else if (act === 'gps-rakan') { var gk = W.MyPolitikSarawak.rundingRakan(t.getAttribute('data-pil')); render(); toast(gk.ok ? gk.mesej : gk.ralat, gk.ok ? 'ok' : 'ralat'); }
    else if (act === 'gps-runding') { var gr = W.MyPolitikSarawak.runding(t.getAttribute('data-pil')); render(); toast(gr.ok ? gr.mesej : gr.ralat, gr.ok ? 'ok' : 'ralat'); }
    else if (act === 'blok-dekati') { var bd = W.MyPolitikSarawak.dekati(); render(); toast(bd.ok ? bd.mesej : bd.ralat, bd.ok ? 'ok' : 'ralat'); }
    else if (act === 'isu-dana') { var di = W.MyPolitikKawasan.danaIsu(t.getAttribute('data-kod')); render(); toast(di.ok ? di.mesej : di.ralat, di.ok ? 'ok' : 'ralat'); }
    else if (act.indexOf('kawasan-') === 0) { var KWm = W.MyPolitikKawasan, kid = t.getAttribute('data-id'); var kp = act.indexOf('kawasan-projek:') === 0 ? W.NusaProjekKawasan_UI.tindak(act, kid) : act === 'kawasan-selesai' ? KWm.selesaikan(kid) : act === 'kawasan-dana' ? KWm.danaKeluhan(kid) : act === 'kawasan-usul' ? KWm.usul(kid) : act === 'kawasan-abai' ? KWm.abai(kid) : KWm.aktiviti(kid); render(); if (kp.mesej || kp.ralat) { toast(kp.ok ? kp.mesej : kp.ralat, kp.ok ? 'ok' : 'ralat'); }; }
    else if (act.indexOf('harta-') === 0) { if (W.NusaHarta_UI) { W.NusaHarta_UI.aksi(act, t); } }
    else if (act === 'ke-tab') { setTab(t.getAttribute('data-v')); }
    else if (act === 'ke-sub') { var ks = (t.getAttribute('data-v') || '').split(':'); setTab(ks[0]); if (ks[0] === 'profil') { subProfil(ks[1]); } else if (ks[0] === 'tindakan') { subTindakan(ks[1]); } }   // v14.32
    else if (act === 'tn-sub') { subTindakan(t.getAttribute('data-v')); }
    else if (act === 'prk-bebas' || act === 'prk-tidak') { var rPk = W.MyPolitikLompat.pilihPRK(act === 'prk-bebas' ? 'bebas' : 'tidak'); toast(rPk.ok ? rPk.mesej : rPk.ralat, rPk.ok ? 'ok' : 'ralat'); render(); }   // v14.66
    else if (act === 'lebih-masa') { if (W.NusaLebihUI) { W.NusaLebihUI.buka(); } }   // v16.19
    else if (act === 'pf-keluarga') { setTab('profil'); subProfil('keluarga'); }   // v14.64: Percutian dipindah ke Keluarga
    else if (act === 'pecat-dibaca') { S.applyEffects({}, { kiraTindakan: false, patch: { notisPecat: kunciPecat(statusAhli(S.loadPlayer())) } }); render(); }   // v16.56
    else if (act === 'pf-sub') { subProfil(t.getAttribute('data-v')); }   // v14.20: sub-tab Profil   // v14.19: sub-tab Tindakan
    else if (act === 'ulang-peta') { muatPeta(true); }
    else if (act === 'daftar') { operasiPemilihan(function () { return E.daftarBertanding(kod); }); }
    else if (act === 'tarik') { operasiPemilihan(function () { return E.tarikBalik(kod); }); }
    else if (act === 'peluang') { state.anggaran[kod] = E.anggarkanPeluang(kod); render(); }
    else if (act === 'undi') {
      modal({ tajuk: 'Hari Mengundi', isi: '<p>Jalankan pengundian sekarang? Keputusan tidak boleh diubah, dan kemenangan atau kekalahan mempengaruhi jawatan anda.</p>',
        butang: [{ label: 'Belum', nilai: false }, { label: 'Undi Sekarang', nilai: true, kelas: 'btn--gold' }] })
        .then(async function (ya) { if (!ya) { return; } var lama = W.MyPolitikMini ? W.MyPolitikMini.kunciKeputusan(S.loadPlayer()) : [], hs = E.jalankanPemilihan(kod); if (hs.ok) { await malamKira(lama); } operasiPemilihan(function () { return hs; }); });
    }
    else if (act === 'kempen' && /^(pidato_calon|santuni_perwakilan)$/.test(t.getAttribute('data-id'))) { kempenMini(t.getAttribute('data-id')); }   // v16.31
    else if (act === 'kempen') {
      var r = E.jalankanKempen(t.getAttribute('data-id'), { kod: state.kodSimulasi || undefined });
      state.mesej.kempen = r.ok ? esc(r.mesej) : ''; render();
      if (r.ok && r.dilapor) { r.peristiwa = [{ jenis: 'disiplin', mesej: r.mesej }]; r.mesej = null; toast('Aduan disiplin dibuat terhadap anda.', 'ralat'); }
      lapor(r, r.dilapor);
    }
    else if (act === 'rayu') {
      var ry = ET.rayuPemecatan(); render();
      if (!ry.ok) { toast(ry.ralat, 'ralat'); } else { modal({ tajuk: 'Rayuan Diterima', isi: '<p>' + esc(ry.mesej) + '</p>' }); }
    }
    else if (act === 'mula') { var m = M.mulaMesyuarat(lvl); if (!m.ok) { toast(m.ralat, 'ralat'); } else { toast('Mesyuarat dimulakan.', 'ok'); } render(); }
    else if (act === 'ucapan') { var uc = M.ucapanPresiden(lvl, t.getAttribute('data-u'), t.getAttribute('data-tema')); render(); lapor(uc); }   // v13.22
    else if (act === 'peranan') {
      var pr = M.pilihPeranan(lvl, t.getAttribute('data-u'), t.getAttribute('data-r'), t.getAttribute('data-p'));
      render(); lapor(pr);
    }
    else if (act === 'ku-buka' || act === 'ku-nav' || act === 'ku-pilih' || act === 'ku-kecuali' || act === 'ku-hantar') {     // v14.27: kertas undi
      var KUx = E.kertasUndi(lvl); state.kertas = state.kertas || {};
      var ksx = state.kertas[lvl] || (state.kertas[lvl] = { i: 0, undi: {} });
      if (act === 'ku-nav') { ksx.i = Math.max(0, Math.min(KUx.length, ksx.i + (parseInt(t.getAttribute('data-v'), 10) || 0))); }
      else if (act === 'ku-pilih') {
        var hx = KUx[ksx.i], cx = hx && hx.calon[parseInt(t.getAttribute('data-v'), 10)];
        if (cx) { var ux = ksx.undi[hx.kod] || []; var ix = ux.indexOf(cx.nama);
          if (hx.kerusi > 1) { if (ix >= 0) { ux.splice(ix, 1); } else if (ux.length < hx.kerusi) { ux.push(cx.nama); } else { toast('Had ' + hx.kerusi + ' calon untuk jawatan ini.', 'ralat'); } }
          else { ux = ix >= 0 ? [] : [cx.nama]; }
          ksx.undi[hx.kod] = ux; }
      }
      else if (act === 'ku-kecuali') { var hk2 = KUx[ksx.i]; if (hk2) { ksx.undi[hk2.kod] = []; } ksx.i = Math.min(KUx.length, ksx.i + 1); }
      else if (act === 'ku-hantar') { var rh = E.hantarUndi(lvl, ksx.undi); if (rh.ok) { delete state.kertas[lvl]; toast(rh.mesej, 'ok'); } else { toast(rh.ralat, 'ralat'); } }
      render(); return;
    }
    else if (act === 'tutup') {
      var kuBelum = E && E.kertasUndi && E.kertasUndi(lvl).length && !E.kertasDihantar(lvl);
      modal({ tajuk: 'Tutup Mesyuarat?', isi: '<p>Usul yang belum anda sertai akan diputuskan tanpa kesan kepada anda' + ', dan pencalonan yang telah anda daftar pada peringkat ini akan diundi' + '.</p>' + (kuBelum ? '<p>🗳️ Kertas undi anda belum dimasukkan: undi anda dikira berkecuali.</p>' : ''),
        butang: [{ label: 'Batal', nilai: false }, { label: 'Tutup Mesyuarat', nilai: true, kelas: 'btn--gold' }] })
        .then(function (ya) { if (ya) { tutupDanRingkas(lvl); } });
    }
    if (uMula) { UB.tamat(); kemaskiniUndo(); }                       // v8.15: simpan gambar undo jika keadaan berubah
  });

  document.addEventListener('change', function (ev) {
    var t = ev.target;
    if (t.getAttribute && t.getAttribute('data-act') === 'pilih-kod') { state.kodSimulasi = t.value; render(); }
  });

  $('tab-peta').parentNode.addEventListener('keydown', function (ev) {                    // navigasi papan kekunci tab
    var t = ev.target; if (!t.getAttribute || t.getAttribute('role') !== 'tab') { return; }
    var TN = TABS.filter(function (x) { return !$('tab-' + x).hidden; });                 // langkau tab yang disembunyikan
    var i = TN.indexOf(t.getAttribute('data-tab')), n = -1;
    if (ev.key === 'ArrowRight') { n = (i + 1) % TN.length; } else if (ev.key === 'ArrowLeft') { n = (i + TN.length - 1) % TN.length; }
    else if (ev.key === 'Home') { n = 0; } else if (ev.key === 'End') { n = TN.length - 1; }
    if (n >= 0) { ev.preventDefault(); setTab(TN[n], true); }
  });

  $('btn-tahun').addEventListener('click', lanjutBulan);
  $('btn-reset').addEventListener('click', reset);
  /* ----- v7.16: tetingkap Menu (rupa, struktur, perlembagaan, simpan, tukar watak tanpa ke menu utama) ----- */
  var SLT = W.MyPolitikSlot;
  function renderSlotMenu() {
    var h = $('menu-slot'); if (!h) { return; }
    if (LAT && LAT.aktif()) { h.innerHTML = '<p class="note">Latihan Amir sedang berjalan. Tamatkan atau keluar latihan dahulu untuk menukar watak.</p>'; return; }
    if (!SLT) { h.innerHTML = '<p class="note">Simpanan berbilang tidak tersedia.</p>'; return; }
    h.innerHTML = SLT.senarai().map(function (x) {
      var r = x.ringkas;
      if (!r) { return '<div class="menu-baris"><div class="menu-baris__teks"><b>Slot ' + x.no + '</b><small>(kosong)</small></div><button type="button" class="btn btn--ghost btn--sm" data-slot-baharu="' + x.no + '">Watak baharu</button></div>'; }
      return '<div class="menu-baris' + (x.aktif ? ' is-aktif' : '') + '"><div class="menu-baris__teks"><b>' + esc(r.nama) + (r.tamat ? ' (tamat)' : '') + '</b><small>' + esc(r.jawatan) + ' · ' + esc(r.cawangan) + ' · ' + r.tahun + ' B' + r.bulan + '</small></div>' +
        (x.aktif ? '<span class="note">Dimainkan</span>' : '<button type="button" class="btn btn--gold btn--sm" data-slot-main="' + x.no + '">Main</button>') + '</div>';
    }).join('');
  }
  function bukaMenu() { var o = $('menu-win'); if (!o) { return; } renderSlotMenu(); var ms = $('menu-simpan'), td = S.terakhirDisimpan && S.terakhirDisimpan(); if (ms) { ms.textContent = td ? 'Disimpan automatik ' + ('0' + td.getHours()).slice(-2) + ':' + ('0' + td.getMinutes()).slice(-2) : 'Simpanan automatik aktif.'; } o.classList.add('is-open'); o.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open'); var b = $('menu-tutup'); if (b) { b.focus(); } }
  function tutupMenu() { var o = $('menu-win'); if (!o || !o.classList.contains('is-open')) { return; } o.classList.remove('is-open'); o.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); var b = $('btn-menu'); if (b) { b.focus(); } }
  if ($('btn-menu')) {
    $('btn-menu').addEventListener('click', bukaMenu);
    $('menu-tutup').addEventListener('click', tutupMenu);
    $('menu-win').addEventListener('click', function (ev) {
      if (ev.target === $('menu-win')) { tutupMenu(); return; }
      var t = ev.target.closest ? ev.target.closest('button') : null; if (!t) { return; }
      if (t.id === 'btn-menu-utama') { W.location.assign(INDEX_URL); return; }
      if (t.hasAttribute('data-slot-main')) { var r = SLT.aktifkan(parseInt(t.getAttribute('data-slot-main'), 10)); if (r.ok) { W.location.reload(); } else { toast(r.ralat || 'Gagal menukar watak.', 'ralat'); } return; }
      if (t.hasAttribute('data-slot-baharu')) { var r2 = SLT.aktifkan(parseInt(t.getAttribute('data-slot-baharu'), 10)); if (r2.ok) { W.location.assign(INDEX_URL + '#daftar'); } else { toast(r2.ralat || 'Gagal membuka slot.', 'ralat'); } return; }
    });
    $('menu-win').addEventListener('click', function (ev) {       // fasa tangkap: butang tema menghentikan perambatan klik
      var t = ev.target.closest ? ev.target.closest('button') : null;
      if (t && (t.id === 'btn-tema' || t.id === 'btn-struktur' || t.id === 'btn-simpan' || t.hasAttribute('data-perlembagaan'))) { setTimeout(tutupMenu, 0); }   // panel/modal masing-masing dibuka selepas tetingkap ditutup
    }, true);
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { tutupMenu(); } });
  }
  /* ----- v7.68: Pindah career (eksport/import kod atau fail JSON; tanpa akaun) ----- */
  (function pindahCareer() {
    var win = $('menu-win'); if (!win || !SLT || !SLT.eksport) { return; }
    var data = null;
    function sahaja(id) { return $(id); }
    function semak(teks) {
      var r = SLT.urai(teks), sm = sahaja('pindah-semak'), bi = sahaja('pindah-btn-import'), bg = win.querySelector('[data-pindah="ganti"]'), gl = sahaja('pindah-ganti');
      data = r.ok ? r.data : null; if (gl) { gl.hidden = true; }
      if (!String(teks || '').trim()) { sm.textContent = ''; bi.disabled = true; bg.disabled = true; return; }
      if (!r.ok) { sm.textContent = '⚠️ ' + r.ralat; bi.disabled = true; bg.disabled = true; return; }
      var k = r.ringkas, kosong = 0, a = SLT.aktif(), n = 0, i;
      if (!SLT.ringkasan(a)) { n = a; } else { for (i = 1; i <= SLT.MAKS; i++) { if (!SLT.ringkasan(i)) { n = i; break; } } }
      sm.textContent = '✔ ' + k.nama + ' · ' + k.jawatan + ' · ' + k.tahun + ' B' + k.bulan + (k.versi ? ' · versi simpanan ' + k.versi : '') + '. ' +
        (n ? 'Akan dimuat ke Slot ' + n + ' (kosong). Watak sedia ada tidak diganti.' : 'Semua slot penuh. Pilih slot untuk diganti.');
      bi.disabled = !n; bg.disabled = false;
    }
    function salinTeks(t) {
      var nav = W.navigator;
      if (nav && nav.clipboard && nav.clipboard.writeText) { return nav.clipboard.writeText(t); }
      return new Promise(function (res, rej) {
        try { var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); document.body.removeChild(ta); ok ? res() : rej(new Error('salin')); } catch (e) { rej(e); }
      });
    }
    function eks() { var o = SLT.eksport(); if (!o) { toast('Tiada watak untuk dieksport.', 'ralat'); } else { try { localStorage.setItem('nusa_sandaran_ts', String(Date.now())); if (SLT.tandaSandaran) { SLT.tandaSandaran(o.player); } } catch (e) { /* abaikan */ } setTimeout(kemasKesihatan, 0); } return o; }   // v8.14 / v14.52: ingat masa sandaran terakhir (setiap watak)
    function salinSekarang() { var o = eks(); if (o) { salinTeks(SLT.kod(o)).then(function () { toast('Kod simpanan disalin. Tampal di peranti lain.', 'ok'); }, function () { toast('Tidak dapat menyalin. Guna Muat Turun Fail.', 'ralat'); }); } }
    function muatTurun() {
      var o2 = eks(); if (!o2) { return; }
      var nama = String(o2.player.nama || 'watak').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'watak';
      var b = new W.Blob([SLT.teksFail(o2)], { type: 'application/json' }), u = W.URL.createObjectURL(b), a = document.createElement('a');
      a.href = u; a.download = 'nusa-politik-' + nama + '-' + o2.player.tahun + 'B' + o2.player.bulan + '.json'; document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { W.URL.revokeObjectURL(u); }, 1000); toast('Fail simpanan dimuat turun.', 'ok');
    }
    /* v14.52: Kesihatan Simpanan (kad di Menu, titik pada butang Menu, modal selepas PRU, jalur amaran gagal simpan) */
    function dalamApp() { return /Instagram|FBAN|FBAV|FB_IAB|Threads|Barcelona|TikTok|Snapchat|MicroMessenger|; wv\)/i.test(W.navigator.userAgent || ''); }
    var kekal = null;
    try { var NSk = W.navigator && W.navigator.storage; if (NSk && NSk.persisted) { NSk.persisted().then(function (x) { kekal = !!x; kemasKesihatan(); }).catch(function () { /* abaikan */ }); } } catch (eK) { /* abaikan */ }
    function kemasTitik(h) {
      var t = sahaja('titik-simpan'); if (!t) { return; }
      var w = h && h.status !== 'hijau' ? h.status : '';
      t.hidden = !w; t.className = 'titik-simpan' + (w ? ' titik-simpan--' + w : ''); t.title = w ? 'Simpanan perlu sandaran' : '';
    }
    function kemasKesihatan() {
      var p = S.loadPlayer(), el = sahaja('pindah-kesihatan');
      if (!p || !SLT.kesihatan) { kemasTitik(null); if (el) { el.hidden = true; } return null; }
      var h = SLT.kesihatan(p, { dalamApp: dalamApp() });
      kemasTitik(h);
      if (!el) { return h; }
      el.hidden = false;
      var st = { hijau: ['ok', '🟢 Selamat'], oren: ['wr', '🟠 Perlu sandaran'], merah: ['bad', '🔴 Berisiko'] }[h.status];
      var baris = function (l, v, k) { return '<div class="ks__baris"><span>' + l + '</span><b' + (k ? ' class="' + k + '"' : '') + '>' + v + '</b></div>'; };
      var kb = Math.max(1, Math.round((h.saiz || 0) * 2 / 1024)), pct = Math.min(100, Math.max(1, Math.round(kb / 5120 * 100)));
      el.innerHTML = '<b>🛡️ Kesihatan Simpanan</b>' +
        baris('Status keseluruhan', st[1], st[0]) +
        baris('Sandaran luar terakhir', h.ts == null ? 'Belum pernah' : h.hari === 0 ? 'Hari ini' : h.hari + ' hari lalu', h.ts == null ? 'bad' : h.hari >= 14 ? 'wr' : 'ok') +
        (h.tahun ? baris('Masa permainan sandaran', h.tahun + ' B' + h.bulan, '') : '') +
        baris('Storan kekal pelayar', kekal === true ? '✓ Diberi' : kekal === false ? '✗ Tidak diberi' : 'Tidak diketahui', kekal === true ? 'ok' : kekal === false ? 'wr' : '') +
        baris('Sandaran dalaman', h.bak ? '✓ Ada' : '✗ Tiada', h.bak ? 'ok' : '') +
        baris('Pelayar', dalamApp() ? 'Dalam-aplikasi' : '✓ Biasa', dalamApp() ? 'bad' : 'ok') +
        baris('Pingat dalam sandaran', String(h.pingat), '') +
        '<div class="ks__bar"><i style="width:' + pct + '%"></i></div>' +
        '<p class="note" style="margin:0">' + kb + ' KB / 5 MB</p>';
      return h;
    }
    if (sahaja('btn-menu')) { sahaja('btn-menu').addEventListener('click', function () { kemasKesihatan(); }); }   // selepas bukaMenu
    var dipapar = false, cubaLagi = 0;
    function semakPeringatan() {
      var p = S.loadPlayer(), L = W.MyPolitikLatihan;
      if (!p || !SLT.kesihatan || dipapar || (L && L.aktif && L.aktif())) { return; }
      var h = SLT.kesihatan(p, { ringan: true, dalamApp: dalamApp() }); kemasTitik(h);
      if (!h.perluPeringatan) { return; }
      if (document.querySelector('#modal.is-open') || document.querySelector('.tut-lubang')) { if (cubaLagi++ < 20) { setTimeout(semakPeringatan, 3000); } return; }   // v14.54: tunggu modal / tutorial ditutup
      dipapar = true;
      modal({ tajuk: h.sebab === 'minggu' ? '💾 Simpan kod sandaran' : '🗳️ Penggal baharu bermula', isi: h.sebab === 'minggu' ? '<p>Simpanan hanya ada dalam pelayar ini. Telefon boleh memadamnya jika permainan lama tidak dibuka.</p><p>Salin kod dan simpan dalam WhatsApp atau nota anda.</p>' : '<p>' + esc('Sebuah PRU telah berlalu sejak sandaran terakhir watak ini. Simpan sandaran supaya watak tidak hilang jika data pelayar dipadam.') + '</p>',
        butang: [{ label: 'Nanti', nilai: 'nanti' }, { label: '⬇️ Muat turun', nilai: 'fail' }, { label: '📋 Salin kod', nilai: 'salin', kelas: 'btn--gold' }] }).then(function (v) {
        dipapar = false;
        if (v === 'salin') { salinSekarang(); } else if (v === 'fail') { muatTurun(); } else { SLT.tundaPeringatan(S.loadPlayer() || p); kemasTitik(SLT.kesihatan(p, { ringan: true, dalamApp: dalamApp() })); }
      });
    }
    var tPer = null;
    if (S.subscribe) { S.subscribe(function () { clearTimeout(tPer); tPer = setTimeout(semakPeringatan, 900); }); }
    setTimeout(semakPeringatan, 1500);
    function jalurGagal(gagal) {
      var j = sahaja('jalur-gagal'), k = sahaja('kandungan');
      if (!gagal) { if (j) { j.remove(); } return; }
      if (j || !k) { return; }
      j = document.createElement('div'); j.id = 'jalur-gagal'; j.className = 'jalur-gagal'; j.setAttribute('role', 'alert');
      j.innerHTML = '<span><b>⚠️ Kemajuan tidak dapat disimpan.</b> Storan pelayar penuh atau disekat. Eksport sandaran sekarang.</span><button type="button" class="btn btn--gold btn--sm" data-jalur-salin>📋 Salin kod</button>';
      j.querySelector('[data-jalur-salin]').addEventListener('click', salinSekarang);
      k.insertBefore(j, k.firstChild);
    }
    W.addEventListener('nusa:gagal-simpan', function (ev) { jalurGagal(!!(ev.detail && ev.detail.gagal)); });
    if (S.gagalSimpan && S.gagalSimpan()) { jalurGagal(true); }
    function mainSlot(n) {
      var r = SLT.aktifkan(n); if (!r.ok) { toast(r.ralat || 'Gagal menukar watak.', 'ralat'); return; }
      W.location.reload();
    }
    function selesai(r) {
      if (!r.ok) { toast(r.ralat || 'Import gagal.', 'ralat'); return; }
      toast('Watak dimuat ke Slot ' + r.slot + '.', 'ok'); mainSlot(r.slot);
    }
    function paparGanti() {
      var gl = sahaja('pindah-ganti'); if (!gl || !data) { return; }
      gl.innerHTML = SLT.senarai().map(function (x) {
        var r = x.ringkas;
        return '<div class="menu-baris"><div class="menu-baris__teks"><b>Slot ' + x.no + '</b><small>' + (r ? esc(r.nama) + ' · ' + esc(r.jawatan) + ' · ' + r.tahun + ' B' + r.bulan : '(kosong)') + '</small></div><button type="button" class="btn btn--ghost btn--sm" data-pindah-slot="' + x.no + '">' + (r ? 'Ganti' : 'Guna') + '</button></div>';
      }).join('');
      gl.hidden = false;
    }
    win.addEventListener('click', function (ev) {
      var t = ev.target.closest ? ev.target.closest('[data-pindah],[data-pindah-slot]') : null; if (!t) { return; }
      var j = t.getAttribute('data-pindah');
      if (j === 'salin') { salinSekarang(); return; }
      if (j === 'fail') { muatTurun(); return; }
      if (j === 'buka') { var bx = sahaja('pindah-import'); bx.hidden = !bx.hidden; if (!bx.hidden) { sahaja('pindah-teks').focus(); } return; }
      if (j === 'pilih') { sahaja('pindah-fail').click(); return; }
      if (j === 'import') { if (data) { selesai(SLT.pasangPantas(data)); } return; }
      if (j === 'ganti') { paparGanti(); return; }
      var sl = t.getAttribute('data-pindah-slot');
      if (sl && data) {
        var no = parseInt(sl, 10), ada = SLT.ringkasan(no), baru = data.player.nama;
        if (!ada) { selesai(SLT.pasang(no, data)); return; }
        modal({ tajuk: 'Ganti watak?', isi: '<p>' + esc('Ganti watak ' + ada.nama + ' di Slot ' + no + ' dengan ' + baru + '? Sandaran watak lama disimpan sekali sahaja.') + '</p>',
          butang: [{ label: 'Batal', nilai: false }, { label: 'Ganti', nilai: true, kelas: 'btn--gold' }] }).then(function (v) { if (v === true) { selesai(SLT.pasang(no, data)); } });
      }
    });
    var ta = sahaja('pindah-teks'), fi = sahaja('pindah-fail');
    if (ta) { ta.addEventListener('input', function () { semak(ta.value); }); }
    if (fi) {
      fi.addEventListener('change', function () {
        var f = fi.files && fi.files[0]; if (!f) { return; }
        var rd = new W.FileReader(); rd.onload = function () { ta.value = String(rd.result || ''); semak(ta.value); }; rd.onerror = function () { toast('Gagal membaca fail.', 'ralat'); }; rd.readAsText(f); fi.value = '';
      });
    }
  })();
  if ($('btn-struktur')) { $('btn-struktur').addEventListener('click', paparStruktur); }
  if ($('btn-bersara')) { $('btn-bersara').addEventListener('click', bersaraAwal); }
  if ($('btn-menu-bersara')) { $('btn-menu-bersara').addEventListener('click', function () { tutupMenu(); bersaraAwal(); }); }   // v14.86 (maklum balas pemain): butang header tersembunyi di telefon (header boleh tatal)
  $('btn-simpan').addEventListener('click', simpan);

  /* ---------- Mula ---------- */
  /** Sumber nama bahagian (Parlimen) bagi negeri pemain; Wilayah Persekutuan (KL, Putrajaya, Labuan) dikira satu negeri. */
  function sediaNamaBahagian() {
    var G = W.MyPolitikGeo, NGs = W.MyPolitikNegeri; if (!G || !NGs || !NGs.setSumberBahagian) { return; }
    var nz = function (x) { return String(x || '').toLowerCase().replace(/[^a-z0-9]/g, ''); };
    G.muat(['negeri', 'parlimen']).then(function () {
      var fs = G.getFitur('parlimen'), cache = {};
      NGs.setSumberBahagian(function (p, negeriLain) {
        if (negeriLain) {                                            // v7.43: nama bahagian bagi negeri lain (Presiden)
          var nk = 'N|' + nz(negeriLain); if (cache[nk]) { return cache[nk]; }
          var WPK2 = ['14', '15', '16'], kodN = null;
          if (/persekutuan/i.test(negeriLain)) { kodN = '14'; } else { var nf = G.getFitur('negeri').filter(function (f) { return nz(f.nama) === nz(negeriLain); })[0]; kodN = nf ? nf.id : null; }
          var ls = fs.filter(function (f) { return kodN && (WPK2.indexOf(kodN) >= 0 ? WPK2.indexOf(f.negeri) >= 0 : f.negeri === kodN); }).map(function (f) { return f.nama; });
          if (ls.length) { cache[nk] = ls; }
          return ls;
        }
        var k = nz(p.negeri) + '|' + nz(p.bahagian); if (cache[k]) { return cache[k]; }
        var wp = /kuala lumpur|putrajaya|labuan|wilayah/i.test(p.negeri || ''), kod = null;
        var sendiri = fs.filter(function (f) { return nz(f.nama).indexOf(nz(p.bahagian)) >= 0 || (nz(p.bahagian) && nz(p.bahagian).indexOf(nz(f.nama)) >= 0); })[0];
        if (sendiri) { kod = sendiri.negeri; }
        var WPK = ['14', '15', '16'];
        var senarai = fs.filter(function (f) { return kod ? (WPK.indexOf(kod) >= 0 ? WPK.indexOf(f.negeri) >= 0 : f.negeri === kod) : (wp && WPK.indexOf(f.negeri) >= 0); }).map(function (f) { return f.nama; });
        if (senarai.length) { cache[k] = senarai; }
        return senarai;
      });
      render();
    }).catch(function () { /* jatuh ke 'Bahagian N' */ });
  }

  function mula() {
    var p = S && S.loadPlayer();
    if (!p) { W.location.replace(INDEX_URL); return; }
    var I18 = W.MyPolitikI18n;                                       // v14.56: pemain EN: papar selepas kamus EN siap
    if (I18 && I18.sedia) { I18.sedia().then(function () { $('kandungan').hidden = false; }, function () { $('kandungan').hidden = false; }); } else { $('kandungan').hidden = false; }
    var h = (W.location.hash || '').replace('#', '');
    if (TAB_LAMA[h]) { h = TAB_LAMA[h]; }
    if (TABS.indexOf(h) >= 0) { state.tab = h; }
    render();
    if (state.tab === 'peta') { muatPeta(); }
    S.subscribe(jadualRender);
    sediaNamaBahagian();                                             // nama bahagian sebenar untuk NPC Badan Perhubungan
    if (LAT && LAT.aktif()) { LAT.init(); }                          // v7.13: mod Latihan Amir (simpanan berasingan)
    else if (TUT) {                                                  // butang (?) + tutorial kali pertama
      var mulaTut = function () { TUT.init({ profil: p }); };
      if (!(LAT && !TUT.sudahSelesai(p) && LAT.tawar({ profil: p, lepas: mulaTut }))) { mulaTut(); }
    }
    try { var ut = W.sessionStorage.getItem('nusa_undo_toast'); if (ut) { W.sessionStorage.removeItem('nusa_undo_toast'); toast(ut, 'ok'); } } catch (e) { /* abaikan */ }   // v8.15
    try { if (W.MyPolitikPRU && W.MyPolitikPRU.baikiStatusSarawak && W.MyPolitikPRU.baikiStatusSarawak()) { toast('Status anda dibetulkan: GPS membentuk kerajaan negeri, jadi anda ADUN kerajaan. Lobi Portfolio dibuka di tab Pemilihan.', 'ok'); render(); } } catch (eB) { /* abaikan */ }   // v12.6
    try { if (W.MyPolitikPRU && W.MyPolitikPRU.baikiStatusKerajaan && W.MyPolitikPRU.baikiStatusKerajaan()) { toast('Status anda dibetulkan: parti anda membentuk kerajaan mengikut kad kerusi. Lobi Portfolio dibuka di tab Pemilihan.', 'ok'); render(); } } catch (eK) { /* abaikan */ }   // v13.29
    if (p.notisPSB) { toast('PSB telah dibubarkan. Keahlian anda dipindahkan ke PDP.', 'ok'); p.notisPSB = false; try { S.savePlayer(p); } catch (eP) { /* abaikan */ } }      // v11.0
    peringatanSimpanan(p);                                           // v8.14: amaran pelayar dalam-aplikasi / sandaran
    if (W.NusaHarta_UI && W.MyPolitikHarta && W.MyPolitikHarta.menunggu(p)) { W.NusaHarta_UI.isytihar(); }      // v8.13: pengisytiharan yang belum dijawab sebelum muat semula
    if (EV && EV.getTertunggak()) { tunjukAcara(EV.getTertunggak()); }          // acara yang belum dijawab sebelum muat semula                                      // kemas kini masa nyata (juga antara tab pelayar)
  }
  /* ----- v8.15: butang Undo (js/undo.js). Tindakan yang boleh di-undo: aktiviti bulanan, tindakan sayap/negeri, misi sayap, beli/jual aset. ----- */
  var UNDO_ACT = { 'blok-dekati': 1, 'gps-runding': 1, 'gps-lobi': 1, 'bandar-program': 1, 'kaum-janji': 1, 'naratif-kempen': 1, 'gps-rakan': 1, 'tindakan': 1, 'tindakan-sayap': 1, 'misi-sayap': 1, 'dekati-presiden': 1, 'negeri-tindak': 1, 'harta-beli': 1, 'harta-jual': 1, 'harta-naik': 1, 'kawasan-selesai': 1, 'kawasan-usul': 1, 'kawasan-abai': 1, 'kawasan-aktiviti': 1, 'kawasan-dana': 1, 'isu-dana': 1 };
  function kemaskiniUndo() {
    var b = $('btn-undo'), U = W.MyPolitikUndo; if (!b || !U) { return; }
    var k = U.keadaan(S.loadPlayer());
    b.hidden = !!((LAT && LAT.aktif()) || k.hardcore);
    b.disabled = !k.boleh;
    b.innerHTML = '<span class="tf-l" data-i18n-skip>↩️ ' + k.baki + '</span><span class="ud-p">↩️ Undo (' + k.baki + '/' + k.had + ')</span>';
    b.title = k.boleh ? 'Batalkan: ' + k.label : k.sebab;
    b.setAttribute('aria-label', b.title);
  }
  async function butangUndo() {
    var U = W.MyPolitikUndo, k = U && U.keadaan(S.loadPlayer());
    if (!k || !k.boleh) { toast(k ? k.sebab : 'Undo tidak tersedia.', 'ralat'); return; }
    var d = U.ringkasBeza() || { ip: 0, myr: 0, ap: 0 };
    var baris = [];
    if (d.ip) { baris.push('IP ' + (d.ip > 0 ? '-' : '+') + Math.abs(d.ip) + ' dipulangkan'); }
    if (d.myr) { baris.push('Dana ' + (d.myr > 0 ? '-RM ' : '+RM ') + fmt(Math.abs(d.myr)) + ' dipulangkan'); }
    if (d.ap) { baris.push('AP ' + (d.ap > 0 ? '-' : '+') + Math.abs(d.ap) + ' dipulangkan'); }
    var ya = await modal({ tajuk: 'Batalkan "' + k.label + '"?',
      isi: (baris.length ? '<ul>' + baris.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + '<p>Baki undo tahun ini selepas ini: ' + (k.baki - 1) + '.</p>',
      butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, undo', nilai: true, kelas: 'btn--gold' }] });
    if (!ya) { return; }
    var r = U.undo();
    if (!r.ok) { toast(r.ralat, 'ralat'); kemaskiniUndo(); return; }
    try { W.sessionStorage.setItem('nusa_undo_toast', r.mesej); } catch (e) { /* abaikan */ }
    W.location.reload();                                              // muat semula supaya semua modul membaca keadaan yang dipulihkan
  }
  (function () { var b = $('btn-undo'); if (b) { b.addEventListener('click', butangUndo); } })();

  /* v8.14: simpanan hanya dalam pelayar. Amaran sekali setiap sesi: pelayar dalam-aplikasi (Instagram, Threads dll.) atau tiada sandaran dalam 14 hari. */
  function peringatanSimpanan(p) {
    try {                                                                              // v14.33 (maklum balas baris 53, 59): minta storan kekal supaya pelayar tidak memadam simpanan secara automatik
      var NS = W.navigator && W.navigator.storage;
      if (p && NS && NS.persist && NS.persisted) { NS.persisted().then(function (x) { if (!x) { return NS.persist(); } }).catch(function () { /* abaikan */ }); }
    } catch (eP) { /* abaikan */ }
    try {
      if (!p || sessionStorage.getItem('nusa_ingat_simpan')) { return; }
      var dalamApp = /Instagram|FBAN|FBAV|FB_IAB|Threads|Barcelona|TikTok|Snapchat|MicroMessenger|; wv\)/i.test(W.navigator.userAgent || '');
      var ts = Number(localStorage.getItem('nusa_sandaran_ts')) || 0, lama = !ts || (Date.now() - ts) > 14 * 86400000;
      if (dalamApp) { sessionStorage.setItem('nusa_ingat_simpan', '1'); toast('Anda membuka permainan dalam pelayar dalam-aplikasi. Simpanan mungkin hilang apabila ditutup. Buka di Chrome atau Safari, atau eksport sandaran di Menu.', 'ralat'); }
      else if (lama && (Number(p.bulan) || 1) >= 3) { sessionStorage.setItem('nusa_ingat_simpan', '1'); toast('Simpanan hanya dalam pelayar ini. Eksport sandaran di Menu, bahagian Pindah Career.', 'ok'); }
    } catch (e) { /* abaikan */ }
  }
  /* v15.07: skrin sentuh tiada 'hover', jadi sebab butang dilumpuhkan (atribut title) tidak pernah kelihatan.
     Ketik butang lumpuh yang bertitle -> toast sebabnya (butang lumpuh dijadikan pointer-events:none supaya ketikan sampai ke induk). */
  (function () {
    try {
      var st = document.createElement('style'); st.textContent = '@media (hover:none){button[disabled][title]{pointer-events:none}}'; document.head.appendChild(st);
      var akhir = 0;
      document.addEventListener('click', function (ev) {
        if (!(window.matchMedia && window.matchMedia('(hover:none)').matches) || ev.target.closest && ev.target.closest('button:not([disabled]),a,input,select,textarea')) { return; }
        var x = ev.clientX, y = ev.clientY, bs = document.querySelectorAll('button[disabled][title]'), i, r, t;
        for (i = 0; i < bs.length; i++) {
          r = bs[i].getBoundingClientRect(); if (!r.width || x < r.left || x > r.right || y < r.top || y > r.bottom) { continue; }
          t = bs[i].getAttribute('title'); if (t && Date.now() - akhir > 600) { akhir = Date.now(); toast('🔒 ' + t); } return;
        }
      }, true);
    } catch (e) { /* abai */ }
  })();
  W.NusaUI = { modal: modal, toast: toast, render: render, esc: esc, fmt: fmt, lapor: urusPeristiwa, gotoTab: setTab, subTindakan: function (id) { return subTindakan(id); }, subProfil: function (id, kekal) { var r = subProfil(id); if (!kekal && state.tab !== 'profil') { setTab('profil'); } return r; }, subTindakan: function (id, kekal) { var r = subTindakan(id); if (!kekal && state.tab !== 'tindakan') { setTab('tindakan'); } return r; } };   // v14.19   // v7.3: dikongsi dengan js/pru-ui.js
  mula();
})();
