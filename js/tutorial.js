/* ==========================================================================
   Nusa Politik — js/tutorial.js
   Mod Tutorial untuk pemain baharu.

   1. Tutorial interaktif pertama kali (Quick Onboarding)
        Overlay "spotlight" yang menerangkan AP, Dana, Pengaruh (IP), Masa Bulanan,
        butang bulan seterusnya, Tindakan dan Peranan Sayap. Ada butang
        "Skip Tutorial". Langkah bertanda interaktif menunggu pemain menekan
        elemen yang disorot (cth. tab Tindakan). Muncul sekali sahaja.
   2. Menu Bantuan / Codex (?)
        Butang (?) di penjuru skrin. Panel penerangan mendalam: mekanik bulanan,
        peranan sayap, strategi pemilihan, mesyuarat & perwakilan, acara rawak.
        Ada carian dan tutorial boleh diulang.

   Modul berdiri sendiri (CSS disuntik sendiri; tiada kebergantungan wajib).
   Jika js/save.js ada, teks disesuaikan dengan profil pemain.

   API (window.MyPolitikTutorial):
     init({ profil })            pasang butang (?) dan mulakan tutorial jika kali pertama
     mula(opts)                  mulakan tutorial (opts.paksa = ulang walaupun sudah selesai)
     skip()                      langkau & tandakan selesai
     bukaBantuan(topik) / tutupBantuan()
     sudahSelesai() / reset()
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikTutorial = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var KEY = 'myPolitik_tutorial';
  var SAYAP = {
    pemuda: { nama: 'Pemuda', jawatan: 'Ketua Pemuda Cawangan', huraian: 'lelaki berumur 18–40 tahun' },
    puteri: { nama: 'Puteri', jawatan: 'Ketua Puteri Cawangan', huraian: 'perempuan berumur 18–35 tahun' },
    wanita: { nama: 'Wanita', jawatan: 'Ketua Wanita Cawangan', huraian: 'perempuan berumur 36–59 tahun' },
    biasa: { nama: 'Biasa', jawatan: null, huraian: 'lelaki berumur 41–59 tahun' },
    veteran: { nama: 'Veteran', jawatan: null, huraian: 'lelaki atau perempuan berumur 60 tahun ke atas' }
  };


  /* ------------------------------------------------------------------------
     STORAN
     ------------------------------------------------------------------------ */
  var memori = null;
  function storan() { try { return root.localStorage || null; } catch (e) { return null; } }
  function muat() {
    var s = storan(), d = null;
    if (s) { try { d = JSON.parse(s.getItem(KEY)); } catch (e) { d = null; } } else { d = memori; }
    return d && typeof d === 'object' ? d : { selesai: false, pemilik: '' };
  }
  function simpan(d) {
    memori = d;
    var s = storan();
    if (s) { try { s.setItem(KEY, JSON.stringify(d)); } catch (e) { /* abaikan */ } }
  }
  function pemilikDari(p) { return p ? String(p.nama || '') + '|' + String(p.cawangan || '') : ''; }
  function sudahSelesai(p) {
    var d = muat();
    return !!d.selesai && (!p || d.pemilik === pemilikDari(p));
  }
  function reset() { memori = null; var s = storan(); if (s) { try { s.removeItem(KEY); } catch (e) { /* abaikan */ } } }
  function tanda(p) { var d = muat(), sama = d.pemilik === pemilikDari(p); simpan({ selesai: true, pemilik: pemilikDari(p), masa: new Date().toISOString(), petua: sama ? d.petua : undefined, petuaMati: sama ? d.petuaMati : undefined }); }   // v14.53: kekalkan rekod petua

  /* ------------------------------------------------------------------------
     PEMBANTU DOM
     ------------------------------------------------------------------------ */
  function doc() { return root.document || null; }
  /* v7.62: Tutorial/Codex dwibahasa. Hanya aktif apabila bahasa EN dan js/tutorial-en.js dimuat; selain itu teks BM asal. */
  function modEN() { var I = root.MyPolitikI18n, E = root.MyPolitikTutorialEN; return (I && I.getLanguage && I.getLanguage() === 'EN' && E) ? E : null; }
  function tj(s) { var E = modEN(); return E ? E.judul(s) : s; }
  function th(h) { var E = modEN(); return E ? E.html(h) : h; }
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function el(tag, kelas, html) {
    var e = doc().createElement(tag);
    if (kelas) { e.className = kelas; }
    if (html != null) { e.innerHTML = html; }
    return e;
  }
  function profilSemasa() {
    var S = root.MyPolitikSave;
    try { return S && S.loadPlayer ? S.loadPlayer() : null; } catch (e) { return null; }
  }

  var CSS = [
    '.tut-blok{position:fixed;z-index:300;background:transparent}',
    '.tut-lubang{position:fixed;z-index:301;border-radius:12px;box-shadow:0 0 0 9999px rgba(5,6,9,.78),0 0 0 3px var(--gold,#F2B705);pointer-events:none;transition:all .25s ease}',
    '.tut-kad{position:fixed;z-index:302;width:min(360px,calc(100vw - 24px));background:var(--bg-elev-2,#1D2028);color:var(--text,#F4F5F7);border:1px solid var(--gold-dark,#C99700);border-radius:14px;padding:16px 16px 12px;box-shadow:0 12px 40px rgba(0,0,0,.55);font-size:.92rem;line-height:1.5}',
    '.tut-kad h2{margin:0 0 6px;font-size:1.05rem;color:var(--gold,#F2B705)}',
    '.tut-kad p{margin:0 0 8px}',
    '.tut-kad .tut-petua{font-size:.82rem;color:var(--text-muted,#A3A9B8)}',
    '.tut-kad .tut-tunggu{font-size:.82rem;font-weight:700;color:var(--gold-light,#FFD84D)}',
    '.tut-bar{display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap}',
    '.tut-bar .tut-gap{flex:1}',
    '.tut-titik{display:flex;gap:4px;margin-bottom:8px}',
    '.tut-titik i{width:7px;height:7px;border-radius:50%;background:var(--border,#2E333F)}',
    '.tut-titik i.is-on{background:var(--gold,#F2B705)}',
    '.tut-btn{font:inherit;cursor:pointer;border-radius:8px;border:1px solid var(--border,#2E333F);background:transparent;color:inherit;padding:6px 12px}',
    '.tut-btn--emas{background:var(--gold,#F2B705);border-color:var(--gold,#F2B705);color:#17130A;font-weight:700}',
    '.tut-btn--skip{border-color:transparent;color:var(--text-muted,#A3A9B8);text-decoration:underline;padding-left:0}',
    '.tut-btn:focus-visible{outline:2px solid var(--gold-light,#FFD84D);outline-offset:2px}',
    '.tut-btn[disabled]{opacity:.45;cursor:default}',
    '@media (max-width:560px){.tut-kad{left:12px!important;right:12px;bottom:12px;top:auto!important;width:auto}}',
    /* v14.53: petua kontekstual (kad kecil, tidak menyekat) */
    '.tut-kad.tut-petua-kad{left:auto;right:16px;top:auto;bottom:calc(var(--bottom-nav-h,0px) + 70px + env(safe-area-inset-bottom,0px));z-index:240;max-height:55vh;overflow:auto;font-size:.9rem}',
    '.tut-petua-kad .tut-label{font-size:.75rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text-muted,#A3A9B8);margin:0 0 2px}',
    '@media (max-width:560px){.tut-kad.tut-petua-kad{left:12px!important;right:12px;bottom:calc(var(--bottom-nav-h,0px) + 64px + env(safe-area-inset-bottom,0px))!important}}',
    /* butang (?) dan codex */
    '.tut-fab{position:fixed;left:16px;bottom:calc(var(--bottom-nav-h,0px) + 12px + env(safe-area-inset-bottom,0px));z-index:60;width:44px;height:44px;border-radius:50%;border:2px solid var(--gold,#F2B705);background:var(--bg-elev-2,#1D2028);color:var(--gold,#F2B705);font:700 1.25rem/1 inherit;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45)}',
    '.tut-fab:hover{background:var(--gold,#F2B705);color:#17130A}',
    '.tut-fab:focus-visible{outline:3px solid var(--gold-light,#FFD84D);outline-offset:2px}',
    '.tut-kodeks{position:fixed;inset:0;z-index:250;display:none;background:rgba(5,6,9,.72)}',
    '.tut-kodeks.is-open{display:flex;align-items:stretch;justify-content:center}',
    '.tut-panel{margin:auto;width:min(860px,100%);height:min(640px,100%);display:grid;grid-template-columns:210px 1fr;grid-template-rows:auto 1fr;background:var(--bg-elev-1,#16181E);color:var(--text,#F4F5F7);border:1px solid var(--border,#2E333F);border-radius:14px;overflow:hidden}',
    '.tut-panel header{grid-column:1/3;display:flex;gap:10px;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border,#2E333F)}',
    '.tut-panel header h2{margin:0;font-size:1.05rem;flex:1;color:var(--gold,#F2B705)}',
    '.tut-cari{font:inherit;padding:6px 10px;border-radius:8px;border:1px solid var(--border,#2E333F);background:var(--bg,#0E0F13);color:inherit;width:170px;max-width:40vw}',
    '.tut-nav{overflow:auto;border-right:1px solid var(--border,#2E333F);padding:8px;display:flex;flex-direction:column;gap:4px}',
    '.tut-nav button{font:inherit;text-align:left;cursor:pointer;color:inherit;background:transparent;border:1px solid transparent;border-radius:8px;padding:8px 10px}',
    '.tut-nav button.is-on{background:var(--bg-elev-3,#262A34);border-color:var(--gold-dark,#C99700);color:var(--gold-light,#FFD84D)}',
    '.tut-isi{overflow:auto;padding:14px 18px 22px;font-size:.92rem;line-height:1.6}',
    '.tut-isi h3{margin:0 0 8px;font-size:1.1rem}',
    '.tut-isi h4{margin:16px 0 4px;font-size:.95rem;color:var(--gold-light,#FFD84D)}',
    '.tut-isi ul{margin:4px 0 8px;padding-left:20px}',
    '.tut-isi table{border-collapse:collapse;width:100%;margin:6px 0;font-size:.86rem}',
    '.tut-isi th,.tut-isi td{border:1px solid var(--border,#2E333F);padding:5px 8px;text-align:left}',
    '.tut-isi .tut-kotak{border:1px solid var(--gold-dark,#C99700);background:rgba(242,183,5,.08);border-radius:10px;padding:8px 12px;margin:10px 0}',
    '.tut-kosong{opacity:.75}',
    '@media (max-width:640px){.tut-panel{grid-template-columns:1fr;grid-template-rows:auto auto 1fr;height:100%;border-radius:0}.tut-panel header{grid-column:1}.tut-nav{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--border,#2E333F)}.tut-nav button{white-space:nowrap}}'
  ].join('\n');

  function suntikCSS() {
    var d = doc();
    if (!d || d.getElementById('tut-css')) { return; }
    var s = d.createElement('style'); s.id = 'tut-css'; s.textContent = CSS; d.head.appendChild(s);
  }

  /* ------------------------------------------------------------------------
     1. LANGKAH TUTORIAL
     sasaran : pemilih CSS (kosong = tengah skrin)
     bekas   : pemilih elemen yang disorot (jika berbeza daripada sasaran)
     klik    : true -> pemain mesti menekan elemen yang disorot untuk menyambung
     ------------------------------------------------------------------------ */
  function langkah(p) {
    var kod = p && (SAYAP[p.sayap] ? p.sayap : (p.avatar || (p.demografik && p.demografik.kategoriKod))) || null, sy = (p && p.sayap === 'utama') ? { nama: 'Utama / Induk', huraian: 'laluan jawatan utama, tiada jawatan sayap', jawatan: null } : (SAYAP[kod] || null);
    var sayapTeks = sy
      ? (sy.jawatan
          ? 'Anda dalam kategori <b>' + esc(sy.nama) + '</b> (' + esc(sy.huraian) + '). Selepas mencapai <b>50 IP</b>, anda boleh bertanding <b>' + esc(sy.jawatan) + '</b> pada tab ini.'
          : 'Anda dalam kategori <b>' + esc(sy.nama) + '</b>. Kategori ini tiada pertandingan Ketua Sayap, tetapi anda masih boleh bertanding AJK Cawangan dan Perwakilan.')
      : 'Pemuda, Puteri dan Wanita mempunyai Ketua Sayap Cawangan masing-masing. Kategori anda ditentukan oleh jantina dan umur, dan bertukar secara automatik apabila masuk tahun baharu dan umur anda melepasi had kategori.';
    return [
      { id: 'mula', tajuk: 'Selamat datang ke Nusa Politik', isi: 'Anda bermula sebagai <b>Ahli Biasa</b> di cawangan anda. Matlamat: bina pengaruh, menang pemilihan, dan naik hingga ke Perhimpunan Agung. Tutorial ringkas ini mengambil kira-kira dua minit. Untuk panduan lengkap (contoh perjalanan watak Amir), tekan butang <b>?</b> dan pilih <b>Mula Di Sini</b>.' },
      { id: 'ip', sasaran: '#r-ip', bekas: '.stat', tajuk: 'Pengaruh (IP)', isi: 'IP ialah kekuatan politik anda. IP menentukan kelayakan bertanding (AJK dan Sayap Cawangan perlu <b>50 IP</b>; jawatan lebih tinggi perlu lebih banyak, sehingga <b>420 IP</b> untuk Presiden) dan menjadi faktor utama kemenangan. Makin tinggi IP anda, makin <b>perlahan</b> ia bertambah.', petua: 'Cara paling mudah menambah IP: Ziarah Kasih (+10 IP pada permulaan).' },
      { id: 'myr', sasaran: '#r-myr', bekas: '.stat', tajuk: 'Dana (MYR)', isi: 'Dana digunakan untuk kempen, jamuan dan menyumbang kepada program. Dana <b>terkumpul</b> dan <b>tidak</b> ditetapkan semula; setiap bulan anda menerima elaun (RM 150 asas, ditambah elaun jawatan).' },
      { id: 'ap', sasaran: '#r-ap', bekas: '.stat', tajuk: 'Mata Tindakan (AP)', isi: 'Setiap tindakan menggunakan AP. AP <b>bertambah 6</b> pada permulaan setiap bulan (Mudah 7, Hardcore 5; ADUN/MP +1, Menteri ke atas +2) dan <b>baki dibawa</b> ke bulan berikutnya, sehingga had <b>25 AP</b> (Hardcore 18).', petua: 'AP melebihi had akan terbuang, jadi gunakan sebahagiannya sebelum menekan Teruskan ke Bulan Seterusnya.' },
      { id: 'umur', sasaran: '#p-umur', bekas: 'li', tajuk: 'Umur & Kesihatan', isi: 'Umur anda sentiasa dipaparkan di sini dan bertambah <b>1 tahun</b> setiap kali tahun bertukar (selepas Bulan 12). Selepas <b>45 tahun</b> risiko kesihatan mula meningkat, terutama melebihi <b>60 tahun</b>. Jika kesihatan merosot, anda boleh bersara paksa atau meninggal dunia dan permainan tamat dengan <b>Legacy Summary</b>. Usia maksimum ialah <b>100 tahun</b>.', petua: 'Pemain berusia akan mempunyai masa yang lebih singkat untuk mencapai jawatan tertinggi.' },
      { id: 'stress', sasaran: '#m-stress-teks', bekas: '.meter', tajuk: "Meter Stress", isi: "Meter <b>Stress</b> naik apabila anda terlalu banyak bertindak, memegang banyak jawatan atau menghadapi krisis. Stress tinggi mengurangkan kesan tindakan dan menjejaskan kesihatan. Ambil <b>Rehat</b> sekali sebulan dan <b>Percutian</b> sekali setahun (butang di bawah meter ini) supaya meter tidak melebihi had selamat." },
      { id: 'bulan', sasaran: '.takwim', tajuk: 'Masa Bulanan', isi: 'Permainan bergerak <b>bulan demi bulan</b> (Bulan 1–12). <b>Bulan 1–3</b>: kerja akar umbi, bonus +25% IP. <b>Bulan 4–5</b>: Mesyuarat dan Pemilihan Cawangan &amp; Sayap. <b>Bulan 6</b>: Mesyuarat dan Pemilihan Bahagian &amp; Sayap, termasuk undi jawatan Pusat dalam tahun pemilihan. <b>Bulan 9</b>: Perhimpunan Agung (PAU). <b>Bulan 10–12</b>: Pasca-PAU dan khidmat masyarakat.' },
      { id: 'lanjut', sasaran: '#btn-tahun', tajuk: 'Teruskan ke Bulan Seterusnya', isi: 'Tekan butang ini bila anda selesai dengan bulan semasa. Anda akan melihat pratonton: AP bertambah (baki dibawa sehingga had), elaun masuk, dan sokongan akar umbi, AJK dan perwakilan <b>susut sedikit</b> jika tidak dijaga. Anda tidak boleh kembali ke bulan sebelumnya.' },
      { id: 'tindakan', sasaran: '#tab-tindakan', tajuk: 'Cuba: Tab Tindakan', isi: 'Di sinilah anda melakukan kerja akar umbi. <b>Tekan tab ini sekarang</b> untuk meneruskan.', klik: true, tunggu: 'Menunggu anda menekan tab ⚡ Tindakan Pemain…' },
      { id: 'sayap', sasaran: '#tab-pemilihan', tajuk: 'Peranan Sayap & Pemilihan', isi: sayapTeks + ' <b>Tekan tab ini</b> untuk meneruskan.', klik: true, tunggu: 'Menunggu anda menekan tab 🗳️ Pemilihan…' },
      { id: 'pilihanraya', tajuk: 'Tab Khas: Pilihan Raya', isi: 'Tab <b>📣 Pilihan Raya</b> tidak kelihatan sekarang. Ia <b>muncul sendiri</b> semasa musim PRU/PRN (mulai 2031, setiap 5 tahun) atau PRK, dan hilang selepas selesai. Di situ anda dicalonkan, berkempen dan melihat keputusan.' },
      { id: 'matlamat', tajuk: "Matlamat Politikus", isi: "Matlamat anda ialah menaiki tangga kerjaya: <b>Cawangan</b> (AJK, Ketua) → <b>Bahagian</b> → <b>Calon PRU/PRN</b> (dicalonkan oleh parti) → <b>Ahli Parlimen / ADUN / EXCO</b> → <b>Menteri</b> atau jawatan tertinggi. Setiap peringkat memerlukan IP, pengalaman dan sokongan yang lebih besar. Jejak kemajuan anda sebagai trofi di tab <b>👤 Profil</b>, bahagian <b>🏆 Pencapaian</b>." },
      { id: 'etika', tajuk: 'Tataetika & Disiplin', isi: 'Kempen <b>bersih</b> (Ziarah Kasih, Khidmat Masyarakat) membina <b>Modal Sosial</b> yang menambah kekuatan undi dan melindungi anda. Politik wang, fitnah dan janji jawatan memberi mata kempen pantas, tetapi boleh diadu kepada <b>Jawatankuasa Disiplin</b> dan dihukum: amaran, gantung, dilarang bertanding atau dipecat (Fasal 20). Jika <b>digantung</b>, semua jawatan anda dilucutkan serta-merta dan anda tidak boleh mencalon, mengundi atau bertanding. Calon AJK Bahagian juga perlu ahli sekurang-kurangnya <b>3 tahun</b> (Fasal 15.5), dan calon MKT perlu satu penggal AJK Bahagian/MKT (Fasal 9.5).' },
      { id: 'perlembagaan', sasaran: '#btn-menu', tajuk: 'Menu & Perlembagaan Parti', isi: 'Butang <b>🏠 Menu</b> membuka tetingkap dengan <b>Rupa/Kecerahan</b>, <b>Struktur</b>, <b>Simpan</b>, <b>Simpanan Permainan</b> (tukar watak tanpa ke menu utama) dan <b>📜 Perlembagaan</b>, yang membuka ringkasan fasal utama Perlembagaan UMNO (Fasal 3, 6, 8, 14, 17 dan 20) dalam kotak boleh lipat. Rujuk di sini bila anda ragu tentang kuota perwakilan, hak ahli atau hukuman disiplin. Butang yang sama ada pada menu utama.' },
      { id: 'peta-krisis', tajuk: 'Krisis Tempatan & Lapisan Peta', isi: 'Di tab <b>Peta</b>, tekan mana-mana kawasan untuk melihat demografi, isu tempatan dan sokongan parti, kemudian pilih <b>Turun Padang (Ziarah)</b> atau <b>Salur Peruntukan Projek</b> (CDF, hanya untuk jawatan kerajaan). Tukar <b>Lapisan peta</b> kepada Sentimen Undi (kubu atau swing), Kawasan Sayap atau Kawasan Pemain. Pada peta Negeri atau Bahagian, butang <b>WP (semua) / Kuala Lumpur / Putrajaya / Labuan</b> menapis dan menzum ke satu wilayah Wilayah Persekutuan. Ikon <b>⚠️</b> yang berkedip ialah krisis tempatan: tekan untuk Turun Padang, Bantu atau Abaikan. Krisis yang dibiarkan 3 bulan diabaikan sendiri dan menjejas Sokongan Akar Umbi, tetapi tidak menghalang Bulan Seterusnya.' },
      { id: 'kerusi-lain', tajuk: 'Bertanding Kerusi Lain', isi: 'Semasa pengisytiharan pilihan raya, pilih <b>🗺️ Kerusi lain…</b> untuk bertanding sebagai <b>calon dari luar</b> di Parlimen atau DUN lain (semua negeri kecuali Sarawak). Peluang diluluskan jatuh 15 mata (negeri sama) atau 30 mata (negeri lain). Sokongan awal -10 sehingga anda menang kerusi itu sekali, minimum peruntukan kempen +20%, dan tahap kerusi (selamat, marginal, sukar) mengubah sokongan serta ganjaran IP. Tahap ialah anggaran simulasi. ADUN di negeri lain tidak boleh menjadi Menteri Besar negeri asal.' },
      { id: 'kawasan', tajuk: 'Peruntukan Kawasan', isi: 'Sebagai ADUN, Ahli Parlimen atau Menteri anda menerima <b>Peruntukan Kawasan</b> setiap bulan: ADUN RM 1,500, Ahli Parlimen RM 3,000 dan Menteri (hingga PM) tambahan RM 5,000 untuk projek kementerian. Kerusi pembangkang menerima 40% sahaja. Dana ini <b>berasingan daripada Dana peribadi</b> dan hanya boleh dibelanjakan di tab Tindakan (kumpulan <b>🏛️ Kawasan &amp; Rakyat</b>, dilipat kecuali ada keluhan): kad <b>📮 Keluhan Rakyat</b> (1 hingga 2 keluhan sebulan, ADUN dan Ahli Parlimen) boleh <b>diselesaikan</b> dengan peruntukan (1 AP, +20 IP, +3 sokongan akar umbi), <b>dibawa sebagai usul</b> ke papan Isu Tempatan untuk mesyuarat (1 AP) atau <b>diabaikan</b> (sokongan akar umbi -2); keluhan tidak dijawab 3 bulan dikenakan penalti. Kad <b>🎪 Aktiviti Rakyat</b> (sekali sebulan, 2 AP) menawarkan gotong-royong, program kesihatan, kenduri, tuisyen dan dialog bersama rakyat. Kad <b>🏗️ Projek Kawasan</b> membina kemudahan besar dengan baki peruntukan; setiap projek siap menambah 1% sokongan di kerusi itu. Baki yang tidak dibelanjakan hangus setiap Januari. Angka ialah penyeimbang simulasi.' },
      { id: 'glc', tajuk: 'Jawatan GLC', isi: 'Selepas pilihan raya, jika parti membentuk kerajaan, kad <b>🏢 Jawatan GLC</b> (tab Tindakan) dibuka untuk anda melobi jawatan syarikat berkaitan kerajaan (nama rekaan). Pilih <b>sektor</b> dahulu (Pembiayaan/Kewangan, Pendidikan, Teknologi, Sumber Manusia, Pertanian/Ladang atau Pengangkutan; syarikat rekaan), kemudian jawatan: <b>Pengerusi</b> (IP 220, RM 30,000, gaji RM 9,000 sebulan sebelum potongan), <b>Ahli Lembaga</b> (IP 120, RM 10,000, RM 2,750) atau <b>Pengarah</b> (IP 80, RM 6,000, RM 2,000). Jika anda kalah, anda ditawarkan jawatan Ahli Lembaga atau Pengarah sahaja. Gagal melobi: separuh kos hilang (2 percubaan). Jawatan bertempoh 3 tahun dan boleh diperbaharui dalam 6 bulan terakhir. Setiap bulan Risiko Konflik Kepentingan +2 dan Risiko Audit SPRM +1, dilaras mengikut sektor (cth Kewangan: gaji x1.4 tetapi risiko lebih tinggi; Pertanian/Ladang: gaji x0.8 tetapi akar umbi +2 sebulan; Pendidikan: reputasi +1); risiko tinggi boleh menyebabkan pemecatan dan denda. Boleh bersama jawatan parti dan kerusi ADUN/MP, tetapi tamat jika anda menjadi Menteri atau EXCO. Angka ialah penyeimbang simulasi.' },
      { id: 'komuniti', tajuk: 'Jawatan Komuniti', isi: 'Kad <b>🧭 Jawatan Komuniti</b> (tab Tindakan) membolehkan anda melobi jawatan di luar parti pada bila-bila masa (nama rekaan, berasingan daripada GLC). Pilih <b>jenis</b> dahulu: <b>Masjid &amp; PIBG</b> (Pengerusi Masjid umur 30+, Yang Dipertua PIBG umur 25+, jawatan Cawangan; akar umbi +2 sebulan), <b>Persatuan Sukan</b> (pilih sukan dahulu: Bola Sepak, Badminton, Sepak Takraw, Hoki atau Rugbi, setiap satu dengan kos, ganjaran dan risiko berbeza, cth Bola Sepak paling mahal dan paling disorot, Takraw murah dengan akar umbi +2; Negeri: jawatan Bahagian; Kebangsaan: jawatan Pusat atau kerusi Parlimen), <b>Majlis PBT</b> (jawatan Bahagian dan parti dalam kerajaan; Ahli Majlis, kemudian <b>Ketua Whip</b> yang menggantikan Ahli Majlis dengan ganjaran lebih tinggi), <b>Belia &amp; Mahasiswa</b> (Pengerusi Persatuan Belia dan Majlis Belia Negeri umur 18 hingga 40; Pengerusi Persatuan Mahasiswa umur 18 hingga 30, jawatan Cawangan) dan <b>Agensi Berpendapatan Tinggi</b> (pernah menang kerusi, IP 400+; RM 6,000 sebulan tetapi risiko Konflik dan Audit SPRM tinggi). Kos lobi: IP dan Dana; gagal: separuh kos hilang dan tunggu 6 bulan. Maksimum 3 jawatan serentak, tempoh 3 tahun, boleh diperbaharui dalam 6 bulan terakhir. Jawatan bergaji tinggi (Sukan Kebangsaan, PBT, Agensi) tidak boleh bersama Menteri/EXCO atau GLC. Jawatan Belia dan Mahasiswa tamat apabila umur melebihi had. Angka ialah penyeimbang simulasi.' },
      { id: 'pindah-cawangan', tajuk: 'Pindah Cawangan', isi: 'Kad <b>🏠 Pindah Cawangan</b> (tab Profil, bawah Tataetika) menukar keahlian anda ke cawangan lain: pilih negeri, Parlimen, DUN dan cawangan seperti semasa mendaftar, kemudian semak jadual sebelum dan selepas. <b>Syarat:</b> ahli sekurang-kurangnya 12 bulan di cawangan semasa, bukan Menteri atau EXCO, tiada kerusi ADUN atau MP, tiada hukuman disiplin, tiada pilihan raya berjalan, dan sekali setiap penggal (3 tahun). Tidak boleh ke Sarawak. <b>Kos:</b> RM 2,000, 3 AP dan IP -30%. <b>Kesan:</b> jawatan Cawangan dan Bahagian (termasuk sayap) hilang, jawatan Pusat kekal; sokongan akar umbi dan AJK bermula 25, perwakilan 0; isu tempatan, pencabar dan organisasi NPC dijana semula untuk kawasan baharu. Anda tidak boleh bertanding jawatan parti Cawangan atau Bahagian selama 12 bulan, tetapi boleh dicalonkan PRU atau PRN seperti biasa. Tempoh keahlian parti tidak mula semula. Beza dengan <b>Bertanding Kerusi Lain</b>: itu kekal ahli cawangan asal sebagai calon luar, ini menukar keahlian tanpa penalti calon luar. Tahap kerusi dipaparkan sebagai anggaran simulasi.' },
      { id: 'parti-mca', tajuk: 'Parti MCA (Semenanjung)', isi: 'Pada skrin pendaftaran anda boleh memilih <b>MCA</b>, parti komponen BN untuk rakyat Malaysia keturunan Cina, dalam <b>mod penuh</b>. Strukturnya sama seperti UMNO (Cawangan, Bahagian = kawasan Parlimen, Pusat) tetapi dengan istilah dan peraturan Perlembagaan MCA: <b>Pengerusi</b> Cawangan dan Bahagian, <b>Jawatankuasa Pusat (JKP)</b>, Perhimpunan Cawangan pada <b>bulan 4</b>, Perhimpunan Bahagian pada <b>bulan 6</b> dan Perhimpunan Agung MCA pada <b>bulan 8</b>. Sayap ialah Pemuda dan Wanita sahaja. Kawasan operasi ialah semua 165 kawasan Parlimen Semenanjung; Cawangan ialah Daerah Mengundi sebenar. Hanya 40 kerusi Parlimen yang paling ramai pengundi Cina dalam kuota kerusi MCA. <b>Pemilihan parti diadakan selepas setiap PRU</b> (paling lewat 6 bulan selepas PRU atau 36 bulan selepas pemilihan lalu), bukan setiap 3 tahun. Semua pertandingan jawatan dan PRU/PRN memerlukan <b>3 tahun keahlian</b>. Kad <b>⭐ MCA: Parti &amp; Pusat</b> (tab Profil) menunjukkan kuota kerusi BN (40 Parlimen, 90 DUN), <b>Jelajah Bahagian</b> untuk meraih sokongan perwakilan Bahagian yang memilih pimpinan Pusat, dan <b>lantikan Presiden</b> (Setiausaha Agung dan lain-lain). Presiden dihadkan 9 tahun; tidak hadir 3 mesyuarat (3 bulan tanpa tindakan) boleh menyebabkan anda hilang kerusi jawatankuasa. Semua angka ialah andaian permainan.' },                // v13.1
      { id: 'parti-mic', tajuk: 'Parti MIC (Semenanjung)', isi: 'Pada skrin pendaftaran anda boleh memilih <b>MIC</b>, parti komponen BN untuk rakyat Malaysia keturunan India, dalam <b>mod penuh</b>. Strukturnya sama seperti UMNO (Cawangan, Bahagian = kawasan Parlimen, Pusat) dengan istilah dan peraturan Perlembagaan MIC: <b>Pengerusi</b> Cawangan dan Bahagian, <b>Jawatankuasa Kerja Pusat (CWC)</b>, Mesyuarat Agung Tahunan Cawangan pada <b>bulan 3</b>, Persidangan Perwakilan Bahagian pada <b>bulan 5</b>, Kongres Negeri pada <b>bulan 7 (Julai)</b> dan Perhimpunan Agung MIC pada <b>bulan 9</b>. Pemilihan parti diadakan <b>setiap 3 tahun bermula 2027</b>. Ada empat sayap: Pemuda, Wanita, Puteri dan <b>Putera</b> (lelaki bawah 30). Peraturan terpenting: <b>semua jawatan tinggi mensyaratkan anda sedang menjadi Pengerusi Cawangan</b>, dengan syarat tempoh keahlian (5 tahun untuk Bahagian dan CWC, 10 tahun untuk Timbalan Presiden dan Presiden). Presiden dipilih oleh pegawai Cawangan seluruh negara dan perlu 250 penamaan. Kad <b>🟢 MIC: Parti &amp; Pusat</b> (tab Profil) menunjukkan kuota kerusi BN (10 Parlimen, 20 DUN), lantikan pegawai Cawangan, <b>Rangkaian Pengerusi Cawangan</b>, Kongres Negeri dan lantikan Presiden. Pengerusi Bahagian dihadkan 3 penggal berturut-turut dan Presiden 3 penggal; tidak hadir 3 mesyuarat Bahagian (3 bulan tanpa tindakan) menyebabkan anda dianggap meletak jawatan Pengerusi Cawangan. Semua angka ialah andaian permainan.' },                // v13.3
      { id: 'parti-ppp', tajuk: 'Parti PPP (Semenanjung)', isi: 'Pada skrin pendaftaran anda boleh memilih <b>PPP</b> (Parti Progresif Penduduk), parti komponen BN berbilang kaum, dalam <b>mod ringan</b>. Perlembagaan PPP tidak tersedia, jadi strukturnya sama seperti MIC (Cawangan, Bahagian = kawasan Parlimen, Pusat) tanpa peraturan perlembagaan khas. Kawasan operasi ialah <b>39 kawasan Parlimen campuran</b> di Semenanjung, termasuk 10 di Perak. Ada empat sayap: Pemuda, Wanita, Puteri dan <b>Putera</b>. PPP <b>tiada kerusi tetap</b> dalam BN: bina <b>Pengaruh dalam BN</b> melalui lobi pimpinan BN dan jentera untuk calon BN, kemudian rundingan 12 bulan sebelum PRU menentukan sama ada BN memberi PPP satu kerusi Parlimen atau DUN. Dalam tahun pemilihan, <b>krisis kepimpinan</b> boleh berlaku: pilih untuk menyokong Presiden, menyokong pencabar atau berkecuali, dan berhati-hati kerana ROS boleh membekukan parti selama 6 bulan. Semua angka ialah andaian permainan.' },                // v13.8
      { id: 'parti-pbrs', tajuk: 'Parti PBRS (Sabah)', isi: 'Pada skrin pendaftaran anda boleh memilih <b>PBRS</b> (Parti Bersatu Rakyat Sabah), parti komponen BN di pedalaman Sabah, dalam <b>mod ringan</b>. Kawasan operasi ialah <b>7 kawasan Parlimen pedalaman</b> (20 DUN), dengan sayap Pemuda dan Wanita. Di Sabah, kerusi DUN dipertandingkan dalam <b>PRN Sabah</b> (November 2030, kemudian setiap 5 tahun) dan kerusi Parlimen dalam PRU; peraturan ini juga terpakai kepada pemain UMNO di Sabah. Kuota asas BN untuk PBRS ialah Parlimen Pensiangan serta DUN Sook dan Bingkor. Ciri teras ialah <b>Dua Gabungan: BN &amp; GRS</b>: Kesetiaan BN menaikkan atau menurunkan kuota DUN dalam rundingan 12 bulan sebelum PRN, manakala Muhibah GRS menentukan sama ada GRS bertembung dengan PBRS (pertandingan 3 penjuru). Semua angka ialah andaian permainan.' },                // v13.9
      { id: 'parti-pbb', tajuk: 'Parti PBB (Sarawak)', isi: 'Pada skrin pendaftaran anda boleh memilih parti. Selain parti Semenanjung dan Sabah, anda boleh bermain sebagai ahli <b>PBB</b> (Parti Pesaka Bumiputera Bersatu, parti regional Sarawak dalam GPS). Untuk PBB, struktur parti ialah <b>Pusat/Negeri, Bahagian (= DUN) dan Cawangan (= Daerah Mengundi)</b>, dengan 82 Bahagian dan 887 Cawangan daripada data Sarawak. Sayap PBB ialah <b>Pemuda dan Wanita sahaja</b> (tiada Puteri; perempuan 18 hingga 35 tahun masuk sayap Wanita). Logo dan nama parti dalam paparan bertukar kepada PBB (badan tertinggi parti dipanggil <b>Majlis Tertinggi (MT)</b> dan perhimpunan pusat dipanggil <b>Perhimpunan Agung PBB (PA)</b>; paparan permainan menukar nama badan yang sama dalam parti lain secara automatik), dan tab Peta memaparkan peta DUN dan Daerah Mengundi Sarawak. Bilangan ahli setiap cawangan ialah anggaran permainan, bukan data rasmi PBB. PRN Sarawak pertama berlaku pada tahun 2027 (bulan ditetapkan mengikut pemain), kemudian setiap 5 tahun. PBB bertanding kerusi DUN dalam PRN, dan kerusi Parlimen dalam <b>PRU</b> yang berasingan (andaian: PRU pertama 2028, selepas itu setiap 5 tahun). Kerusi Parlimen anda ialah Parlimen yang mengandungi DUN anda (31 Parlimen Sarawak); kad <b>🏛️ Kerusi Parlimen Anda</b> menunjukkan komposisi etnik dan tahap kerusinya. Jawatan Premier/Menteri negeri tidak tamat semasa PRU, dan kerusi ADUN kekal apabila anda bertanding Parlimen. Kad <b>🗳️ Kerusi DUN Anda</b> (tab Profil) menunjukkan komposisi etnik dan tahap kerusi: kerusi majoriti Cina lebih sukar, kerusi Bumiputera tinggi lebih selamat, dan parti lawan berbeza mengikut kawasan. Semua angka ialah andaian permainan, bukan ramalan. Kad <b>⚖️ Imbangan Bumiputera &amp; Pesaka</b> menunjukkan blok anda, giliran Presiden (setiap 5 tahun, andaian), dan sokongan antara blok yang boleh ditambah dengan tindakan Dekati blok. Selepas PRN, ADUN parti GPS yang menang terus menjadi ADUN kerajaan kerana GPS dianggar memegang 70 hingga 78 daripada 82 kerusi (andaian). Jika anda ADUN, anda boleh melobi salah satu daripada 8 portfolio menteri Sarawak (cth. Pengangkutan, Utiliti &amp; Telekomunikasi, Kewangan); nama kementerian ialah label simulasi. Di Sarawak, anggota kabinet negeri dipanggil <b>Menteri</b> (bukan EXCO); dalam permainan elaun dan peraturan sama dengan EXCO Negeri. Jika anda <b>Presiden PBB</b>, anda boleh menuntut <b>Premier</b>: kerusi GPS dianggar 70 hingga 78 daripada 82 dan peluang bergantung pada rakan GPS, giliran blok dan sokongan antara blok. Tab DUN memaparkan Dewan Undangan Negeri Sarawak. Dalam masa 12 bulan sebelum PRN, Presiden PBB boleh membuka kad <b>🤝 Rundingan Kerusi GPS</b> (tab Profil): pilih Seimbang (44 kerusi), Tegas (50 kerusi, hubungan gabungan -10) atau Beralah (38 kerusi, hubungan +10). Bilangan kerusi PBB menentukan bahagian PBB dalam GPS dan peluang menuntut Premier (andaian). Jawatan Menteri persekutuan hanya boleh dilobi jika anda belum memegang jawatan kerajaan. Kad <b>🏠 Pindah Cawangan</b> (tab Profil) juga tersedia untuk PBB: pindah antara Bahagian (DUN) dan Cawangan (Daerah Mengundi) di Sarawak sahaja, dengan syarat dan kos yang sama seperti parti lain (RM 2,000, 3 AP, IP -30%); tahap kerusi DUN anda dikira semula untuk kawasan baharu.' },
      { id: 'parti-prs', tajuk: 'Parti PRS (mod ringan)', isi: 'Selain PBB (mod penuh), anda boleh bermain sebagai ahli <b>PRS</b> (parti rakan GPS) dalam <b>mod ringan</b>. Struktur parti sama (Bahagian = DUN, Cawangan = Daerah Mengundi) tetapi hanya DUN Dayak 60% ke atas (kawasan operasi) tersedia. Tiada Premier, imbangan blok atau Majlis Tertinggi penuh. Gantinya, kad <b>🤝 Pengaruh dalam GPS</b> (tab Profil) menunjukkan <b>kuota kerusi</b> PRS dalam GPS (asas 11 daripada 82, mengikut jadual PRN 2021) dan meter <b>Pengaruh GPS</b>: <b>Lobi Majlis GPS</b> menaikkannya. Dalam 12 bulan sebelum PRN, anda boleh berunding kuota: terima, tuntut lebih (+3, peluang bergantung pada Pengaruh GPS) atau beralah (-2, Pengaruh +5). Anda hanya boleh bertanding DUN yang berada dalam kuota. Semua angka ialah andaian permainan.' },
      { id: 'parti-supp', tajuk: 'Parti SUPP (mod ringan)', isi: '<b>SUPP</b> (parti rakan GPS) juga dimainkan dalam <b>mod ringan</b>, dengan kawasan operasi DUN Cina 25% ke atas (bandar dan separa bandar) dan kuota asas 18 daripada 82 kerusi GPS. Kad <b>🤝 Pengaruh dalam GPS</b> (tab Profil) turut memaparkan meter <b>Sokongan Bandar</b> (30 hingga 100, mula 50, susut 1 sebulan): butang <b>Program Bandar</b> menaikkannya (+6). Sokongan di atas 50 menambah kekuatan kerusi DUN dalam PRN, di bawah 50 menguranginya, dan kerusi marginal atau sukar 1.5 kali lebih sensitif. Rundingan kuota dan Lobi Majlis GPS sama seperti PRS. Semua angka ialah andaian permainan.' },
      { id: 'parti-pdp', tajuk: 'Parti PDP (mod ringan)', isi: '<b>PDP</b> (parti rakan GPS) dimainkan dalam <b>mod ringan</b>, dengan kawasan operasi DUN campuran (tiada kumpulan terbesar melebihi 55%; 15 DUN) dan kuota asas 5 daripada 82 kerusi GPS. Kad <b>🤝 Pengaruh dalam GPS</b> (tab Profil) memaparkan <b>Imbangan Kaum Kawasan</b>: sokongan Melayu/Melanau, Dayak dan Cina (20 hingga 100, mula 50, menghampiri 50 sebanyak 1 sebulan). <b>Janji kepada</b> satu kumpulan menaikkan sokongannya (+10) tetapi menurunkan dua yang lain (-4). Kekuatan kerusi DUN mengikut purata sokongan yang diwajarkan dengan saiz setiap kumpulan dalam DUN anda, jadi janji kepada kumpulan kecil boleh merugikan. Kerusi marginal atau sukar 1.5 kali lebih sensitif. Rundingan kuota dan Lobi Majlis GPS sama seperti PRS. Semua angka ialah andaian permainan.' },
      { id: 'kejutan-parti', tajuk: 'Kejutan Kempen Khusus Parti', isi: 'Parti Sarawak mod ringan (PRS, SUPP dan PDP) mempunyai <b>kejutan kempen khusus parti</b>: dalam setiap slot kejutan kempen 14 hari terdapat peluang 40% untuk satu kejutan yang sepadan dengan latar parti anda (cth jalan pedalaman terputus untuk PRS, banjir kilat bandar untuk SUPP, isu antara komuniti untuk PDP). Setiap kejutan ada tiga pilihan seperti kejutan biasa (kos dana, peluang rawak dan kesan pada sokongan). Peristiwa ialah rekaan permainan dan semua angka ialah andaian.' },
      { id: 'lobi-kabinet', tajuk: 'Lobi Portfolio Kerajaan', isi: 'Lobi portfolio dibuka <b>sekali</b> selepas pilihan raya, hanya jika anda menang kerusi dan <b>parti membentuk kerajaan</b> (peluang rawak, bergantung pada populariti parti). Jika Dana belum cukup, pilih <b>Tangguh</b>: lobi kekal terbuka sehingga pilihan raya akan datang dan boleh dibuka semula dari tab <b>Pemilihan</b>. Jika parti tidak membentuk kerajaan, tab Pemilihan menerangkan sebabnya.' },
      { id: 'undo', tajuk: 'Undo & Paparan Gelap/Cerah', isi: 'Butang <b>↩️ Undo</b> di sebelah Bulan Seterusnya membatalkan <b>satu tindakan terakhir</b> (aktiviti, tindakan sayap atau negeri, misi sayap, beli/jual/naik taraf aset, keluhan dan aktiviti rakyat) dan memulangkan IP, Dana dan AP. Anda ada <b>3 undo setahun</b> dan ia percuma. Undo <b>dikunci</b> selepas Bulan Seterusnya, acara atau keputusan rawak (PRU, audit SPRM, pengisytiharan), atau tindakan lain, dan <b>dimatikan dalam mod Hardcore</b>. Butang <b>🌙/☀️</b> di header menukar paparan gelap dan cerah dengan satu ketukan (Auto kekal dalam menu 🎨).' },
      { id: 'harta', tajuk: 'Harta, Cukai & Pengisytiharan SPRM', isi: 'Tab <b>💰 Harta</b> membolehkan anda membeli aset daripada lebihan Dana: <b>Hartanah</b> (IP pasif sebulan), <b>Agensi Penerangan / Syarikat Media</b> (mengurangkan peluang krisis politik bulanan) dan <b>Kenderaan Mewah / Jet</b> (mengurangkan Stress sebulan). Setiap aset ada kos penyelenggaraan 0.5% sebulan dan boleh dijual pada 80% harga beli. <b>Hartanah</b> turut memberi <b>sewa 0.9% sebulan</b> yang masuk Dana (dikira dalam kekayaan bersih dan dipaparkan dalam pratonton pendapatan). Rumah teres boleh <b>dinaik taraf</b> kepada Rumah banglo (RM100,000, +4 IP) dan kemudian Kompleks perniagaan (RM250,000, +8 IP): anda bayar beza harga dan aset lama diganti. <b>Cukai</b> dikira atas kekayaan bersih (tunai + aset) ikut kurungan (0%, 1%, 2%, 3%) dan dikumpul 1/12 setiap bulan. Setiap 12 bulan, atau apabila dilantik ke jawatan kerajaan, anda <b>wajib</b> membuat Pengisytiharan Harta SPRM: <b>Telus</b> (bayar cukai, Integriti Parti +15) atau <b>Sembunyi Aset</b> (elak cukai, tetapi Risiko SPRM naik; pada 60 ke atas Audit SPRM menuntut cukai dielak berserta denda). Bulan tidak boleh dimajukan sehingga anda menjawab.' },
      { id: 'kerjaya', tajuk: 'Kerjaya & Pendapatan', isi: 'Tiada lagi elaun parti. Anda memilih <b>latar belakang profesional</b> semasa mendaftar (Profesional/Korporat RM 900, Pengamal Undang-undang RM 850, Peniaga/Kontraktor RM 750 sebulan) dan ia dikunci. Gaji kerjaya naik 3% setiap tahun bekerja (maksimum +60%) dan menerima bonus pendidikan (Diploma +5%, Ijazah +10%, Sarjana +20%, PhD +30%). <b>Jawatan parti</b> menanggung kos operasi bulanan (Cawangan RM 100, Bahagian RM 150, Pusat RM 300; peringkat tertinggi sahaja). <b>Pendapatan rasmi</b> hanya sebagai ADUN (RM 6,000 hingga RM 15,000 ikut negeri) atau Ahli Parlimen (RM 16,000), ditambah gaji jawatan bagi EXCO dan Menteri. Caruman parti, kos pusat khidmat dan cukai pendapatan dipotong setiap bulan. Sumber lain: <b>sewa hartanah</b> (tab Profil, bahagian Harta), ganjaran <b>GLC</b> dan <b>jawatan komuniti</b>; semuanya, termasuk bank, saham, royalti dan caruman parti, dipaparkan dalam Penyata Pendapatan (pratonton Bulan Seterusnya dan Harta › Pendapatan, dengan sejarah 12 bulan). Wakil rakyat dan EXCO mengekalkan 50% pendapatan kerjaya; Menteri, Timbalan Menteri, TPM dan PM 0%. Peniaga/Kontraktor yang memegang jawatan kerajaan menambah risiko konflik kepentingan.' },
      { id: 'ip-sebenar', tajuk: 'IP Sebenar & Redaman', isi: 'Angka <b>IP</b> pada setiap tindakan ialah IP yang <b>benar-benar anda akan dapat</b>, dikira daripada IP anda sekarang. Makin tinggi IP anda, makin kecil tambahannya: kira-kira separuh pada IP 150, dan hanya +1 pada IP 270 ke atas. Kelebihan sayap turut dikira. Bonus Musim Akar Umbi (bulan 1 hingga 3) belum dimasukkan dalam angka ini.' },
      { id: 'atas-pagar', tajuk: 'Meter Atas Pagar', isi: 'Bar <b>Sokongan Atas Pagar</b> di sisi menunjukkan mereka yang belum memihak (Memusuhi di bawah 20, Goyah, Condong sokong dari 50). <b>Terbit Kenyataan Media</b> menurunkannya; naikkannya dengan <b>Kopi O dengan Golongan Atas Pagar</b>, <b>Dengar Aduan Terbuka</b> atau menyelesaikan krisis ⚠️ di peta. Meter ini reput 2 mata sebulan ke arah 30. Jika Sokongan Akar Umbi di bawah 40%, Atas Pagar rendah menambah 10 mata peratus kepada peluang jawatan anda dicabar, dan Atas Pagar tinggi mengurangkannya.' },
      { id: 'peta-dun', tajuk: 'Peta DUN & Garisan DUN', isi: 'Tab <b>Peta DUN</b> memaparkan sempadan setiap DUN bagi satu negeri; pilih <b>Negeri</b> dan (pilihan) <b>Bahagian</b>. Warna mengikut ukuran sedia ada (Sokongan Anda / Kekuatan Parti / Saiz Pemilih); <b>Sokongan DUN</b> dikira daripada purata cawangan dalam DUN itu. DUN tanpa data permainan kelihatan kelabu. Dalam <b>Peta PDM / Lokaliti</b>, garisan DUN kini tebal dan jelas manakala sempadan Daerah Mengundi nipis.' },
      { id: 'negeri-bp', tajuk: 'Badan Perhubungan Negeri', isi: 'Senarai Pengerusi, AJK dan ahli wajib Badan Perhubungan Negeri ada dalam <b>Struktur Organisasi</b>. Selepas PAU, <b>Presiden melantik</b> Pengerusi negeri daripada Ketua-Ketua Bahagian; anda boleh <b>melobi Presiden</b> dan <b>mendekati Presiden</b> untuk menaikkan Kedekatan. Peringkat negeri tiada pengundian. Butiran penuh ada dalam <b>?</b> Bantuan, topik Badan Perhubungan Negeri.' },
      { id: 'paparan', tajuk: 'Kerusi, Sentimen & Log Aktiviti', isi: 'Kad <b>Kerusi Parlimen/DUN</b> menunjukkan <b>anggaran</b> kerusi mengikut gabungan selepas PRU (paparan sahaja): <b>Barisan Nasional</b> (biru diraja, parti anda bersama rakan), <b>Pakatan Harapan</b> (merah), <b>Perikatan Nasional</b> (biru tua) dan Bebas &amp; lain-lain (kelabu). Warna mengikut nama warna rasmi gabungan; kod warna ialah anggaran. Pecahan antara PH dan PN hanyalah anggaran simulasi, dan Sabah/Sarawak guna nama yang sama untuk kesederhanaan. Bar <b>Sentimen</b> bergerak langsung semasa kempen. Setiap tindakan memunculkan <b>toast</b> kanan bawah (IP, Dana, Stress), dengan butang <b>—</b> (kecilkan, mod senyap) dan <b>✕</b> (tutup). Pil <b>🔔 Notifikasi</b> di kiri bawah menunjukkan bilangan notifikasi belum dibaca; ketik untuk senarai ringkas dan <b>Log Aktiviti</b> penuh, atau aktifkan semula pop-up.' },
      { id: 'dewan-tab', tajuk: 'Tab Khas: Dewan Rakyat', isi: 'Tab <b>🏛️ Dewan Rakyat</b> (atau <b>🏛️ DUN</b> bagi ADUN/EXCO) muncul sendiri apabila anda menjadi Ahli Parlimen atau Menteri. Di situ anda melihat kerusi mengikut gabungan, membentang RUU/Bajet, menghadapi usul undi tidak percaya dan menjawab soalan lisan pembangkang.' },
      { id: 'kempen-analisis', tajuk: 'Kaji Selidik & Bilik Gerakan', isi: 'Semasa kempen PRU/PRN, di bawah butang tindakan kempen ada dua panel yang boleh dibuka. <b>📊 Kaji Selidik Pilihan Raya</b> menunjukkan unjuran undi, status kerusi (<b>Selamat</b>, <b>Marginal/Sengit</b> atau <b>Ketinggalan</b>), pengundi atas pagar dan kecenderungan mengikut demografi. Setiap tindakan kempen mengurangkan pengundi atas pagar dan mengecilkan margin ralat, dan anda diberi amaran jika kerusi menjadi sengit. <b>🎯 Bilik Gerakan (War Room)</b> membahagikan kawasan anda kepada 5 zon (Daerah Mengundi atau DUN). Hantar jentera ke sesuatu zon (−12 tenaga jentera, −RM 1,200, maksimum 2 kali sehari) untuk menaikkan sokongan tempatan dan menangkis serangan lawan di zon tentangan tinggi. Jika tenaga jentera habis, <b>keletihan kempen</b> naik dan semua tindakan kempen kurang berkesan; Rehat memulihkannya. Semua angka ialah andaian permainan.' },                // v13.0
      { id: 'tular', tajuk: 'Krisis Tular & Pertahanan Digital', isi: 'Sebagai pemegang jawatan atau wakil rakyat, anda mungkin diserang <b>fitnah tular</b> di media sosial (video disunting, dokumen palsu, akaun palsu dan lain-lain; semuanya rekaan). Popup muncul dengan tiga pilihan: <b>Lancar Kontra-Naratif</b> (mahal, peluang berjaya tinggi, tetapi berisiko didedahkan sebagai kempen berbayar), <b>Sidang Media Terbuka</b> (1 AP, peluang bergantung pada Integriti Parti, berisiko silap cakap) atau <b>Diam</b> (percuma, tetapi Imej Awam dan Sokongan Belia jatuh). Krisis yang tidak dijawab sebelum bulan depan dikira sebagai diam; semasa kempen, ia menjejas sokongan pengundi setiap hari. Hanya <b>satu kitaran berita</b> berlaku sebulan; krisis baharu ditangguh jika sidang media atau krisis lain sudah berlaku. Kad <b>📡 Media &amp; Imej</b> di tab Tindakan menghimpunkan Imej Awam, Sokongan Belia dan Pertahanan Digital (latih pasukan untuk mengurangkan peluang dan kesan krisis).' },                // v13.0
      { id: 'jemaah-isu', tajuk: 'Jemaah Menteri & Isu Semasa', isi: 'Jika anda menjadi <b>Perdana Menteri</b>, kad <b>🏛️ Bentuk Jemaah Menteri</b> di tab Tindakan membolehkan anda memilih menteri bagi portfolio utama sambil mengimbangi kecekapan, kesetiaan, kuota rakan gabungan dan wakil Sabah dan Sarawak; anda boleh merombak kabinet kemudian. Pemain lain dalam kerajaan boleh melihat senarai penuh Jemaah Menteri. Dari semasa ke semasa, satu <b>📰 Isu Semasa</b> muncul (contohnya harga beras atau royalti minyak); nyatakan pendirian anda sebelum bulan depan. Kesan berbeza mengikut sama ada parti anda dalam kerajaan atau pembangkang, dan wartawan mungkin bertanya semula tentang pendirian anda dalam sidang media. Semua nama dan senario ialah rekaan.' },                // v13.0
      { id: 'bantuan', sasaran: '.tut-fab', tajuk: 'Perlukan bantuan?', isi: root.NusaTelefon && root.NusaTelefon.aktif() ? 'Buka <b>☰ Menu</b> dan pilih <b>Bantuan</b> bila-bila masa. Ia menjelaskan mekanik bulanan, peranan sayap, strategi pemilihan dan acara rawak. Anda juga boleh mengulang tutorial ini dari sana. Semoga berjaya!' : 'Butang <b>(?)</b> ini sentiasa ada. Ia menjelaskan mekanik bulanan, peranan sayap, strategi pemilihan dan acara rawak. Anda juga boleh mengulang tutorial ini dari sana. Semoga berjaya!' }
    ].filter(function (st) { return !(st.id === 'perlembagaan' && p && p.parti && p.parti !== 'UMNO' && p.parti !== 'MCA' && p.parti !== 'MIC'); });      // v10.6: tiada Perlembagaan UMNO untuk parti lain
  }

  /* ------------------------------------------------------------------------
     v14.53: tutorial pertama kali hanya LANGKAH TERAS (asas permainan). Langkah lain menjadi
     PETUA KONTEKSTUAL: satu kad kecil sebulan apabila ia berkaitan (cth. menjadi wakil rakyat,
     parti membentuk kerajaan), dan semuanya boleh dibaca dalam topik Codex "Panduan Lanjutan".
     Langkah parti lain (skrin pendaftaran) hanya dalam Codex.
     ------------------------------------------------------------------------ */
  var TERAS = ['mula', 'ip', 'myr', 'ap', 'umur', 'stress', 'bulan', 'lanjut', 'tindakan', 'sayap', 'matlamat', 'etika', 'perlembagaan', 'bantuan'];
  function idxBulan(p) { return (parseInt(p && p.tahun, 10) || 2026) * 12 + (parseInt(p && p.bulan, 10) || 1); }
  function musimPRU(p) { return !!(p && p.pru && p.pru.aktif); }
  function wakil(p) { var Pr = root.MyPolitikPRU; try { return !!(Pr && Pr.pegang && (Pr.pegang(p, 'ADUN') || Pr.pegang(p, 'MP'))); } catch (e) { return false; } }
  function kerajaan(p) { var s = p && p.pru && p.pru.status; return !!(s && s.kerajaan); }
  var SYARAT = {
    'kerusi-lain': musimPRU, 'kempen-analisis': musimPRU,
    'kejutan-parti': function (p) { return musimPRU(p) && ['PRS', 'SUPP', 'PDP'].indexOf(p.parti) >= 0; },
    kawasan: wakil, 'dewan-tab': wakil, tular: wakil, glc: kerajaan,
    'lobi-kabinet': function (p) { return wakil(p) && kerajaan(p); },
    'jemaah-isu': function (p) { return !!(p && p.kabinet && p.kabinet.roleLevel === 'PERDANA_MENTERI'); }
  };
  function codexSahaja(id) { return /^parti-/.test(id); }
  /** Langkah lanjutan (bukan teras). */
  function lanjutan(p) { return langkah(p).filter(function (s) { return TERAS.indexOf(s.id) < 0; }); }
  /** Petua seterusnya yang belum dilihat: petua bersyarat yang kini berkaitan didahulukan, kemudian petua umum mengikut susunan. */
  function petuaSeterusnya(p, dilihat) {
    dilihat = dilihat || {};
    var calon = lanjutan(p).filter(function (s) { return !dilihat[s.id] && !codexSahaja(s.id); });
    return calon.filter(function (s) { return SYARAT[s.id] && SYARAT[s.id](p); })[0] || calon.filter(function (s) { return !SYARAT[s.id]; })[0] || null;
  }
  /** Keputusan sama ada petua patut dipapar bulan ini (fungsi tulen + rekod): pulang langkah atau null. */
  /* v14.82: pelayar automatik (navigator.webdriver, cth. ujian Playwright) tidak memaparkan petua kontekstual supaya kad tidak menutup butang;
     ujian petua sendiri menetapkan window.__UJI_PETUA__ = true. Pemain sebenar tidak terjejas. */
  function petuaDisekatUjian() { try { return !!(root.navigator && root.navigator.webdriver) && !root.__UJI_PETUA__; } catch (e) { return false; } }
  function semakPetua(p) {
    if (!p || !sudahSelesai(p) || petuaDisekatUjian()) { return null; }
    var d = muat(); if (d.petuaMati) { return null; }
    var ps = d.petua && typeof d.petua === 'object' ? d.petua : {}, idx = idxBulan(p);
    ps.dilihat = ps.dilihat || {};
    if (!ps.idx) { ps.idx = idx; d.petua = ps; simpan(d); return null; }           // petua pertama bulan depan (bukan sejurus selepas tutorial)
    if (ps.idx >= idx) { return null; }
    var s = petuaSeterusnya(p, ps.dilihat);
    if (!s) { return null; }
    ps.dilihat[s.id] = 1; ps.idx = idx; d.petua = ps; simpan(d);
    return s;
  }
  function setPetua(hidup) { var d = muat(); d.petuaMati = !hidup; simpan(d); }

  var kadPetua = null;
  function tutupPetua() { if (kadPetua && kadPetua.parentNode) { kadPetua.parentNode.removeChild(kadPetua); } kadPetua = null; }
  function paparPetua(s) {
    var d = doc(); if (!d || !d.body || !s) { return false; }
    suntikCSS(); tutupPetua();
    var k = el('div', 'tut-kad tut-petua-kad'); k.setAttribute('role', 'status'); k.setAttribute('aria-live', 'polite'); k.id = 'tut-petua';
    k.innerHTML = '<p class="tut-label">' + esc(tj('💡 Petua')) + '</p><h2>' + esc(tj(s.tajuk)) + '</h2>' + th('<p>' + s.isi + '</p>') +
      '<div class="tut-bar"><button type="button" class="tut-btn tut-btn--skip" data-petua="mati">' + esc(tj('Matikan petua')) + '</button><span class="tut-gap"></span>' +
      '<button type="button" class="tut-btn" data-petua="codex">' + esc(tj('Panduan Lanjutan')) + '</button><button type="button" class="tut-btn tut-btn--emas" data-petua="ok">' + esc(tj('Faham')) + '</button></div>';
    k.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-petua]') : null; if (!b) { return; }
      var v = b.getAttribute('data-petua');
      tutupPetua();
      if (v === 'mati') { setPetua(false); } else if (v === 'codex') { bukaBantuan('lanjutan'); }
    });
    d.body.appendChild(k); kadPetua = k;
    return true;
  }
  function cubaPetua() {
    var d = doc(), L = root.MyPolitikLatihan;
    if (!d || ov || kadPetua || (kodeks && kodeks.nod.classList.contains('is-open')) || d.querySelector('#modal.is-open')) { return null; }
    if (L && L.aktif && L.aktif()) { return null; }
    var s = semakPetua(profilSemasa());
    if (s) { paparPetua(s); }
    return s;
  }

  var ov = null;   // keadaan overlay aktif

  function elemen(sel) { var d = doc(); if (!sel || !d) { return null; } var NT = root.NusaTelefon, x = NT ? NT.sasar(sel) : null; if (x) { return x; } try { return d.querySelector(sel); } catch (e) { return null; } }
  function nampak(e) { if (!e) { return false; } var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }

  function tutupOverlay() {
    if (!ov) { return; }
    ov.pembersih.forEach(function (f) { try { f(); } catch (e) { /* abaikan */ } });
    ov.nod.forEach(function (n) { if (n.parentNode) { n.parentNode.removeChild(n); } });
    var fokus = ov.fokusAsal; ov = null;
    if (fokus && fokus.focus) { try { fokus.focus(); } catch (e) { /* abaikan */ } }
  }

  function skip() {
    var p = profilSemasa();
    tanda(p); tutupOverlay();
  }

  function mula(opts) {
    opts = opts || {};
    var d = doc();
    if (!d || !d.body) { return false; }
    var p = opts.profil || profilSemasa();
    if (!opts.paksa && sudahSelesai(p)) { return false; }
    if (ov) { return true; }
    suntikCSS();
    tutupBantuan();
    var senarai = langkah(p).filter(function (s) { return opts.penuh || TERAS.indexOf(s.id) >= 0; }), idx = 0;   // v14.53: langkah teras sahaja
    ov = { nod: [], pembersih: [], fokusAsal: d.activeElement };

    var lubang = el('div', 'tut-lubang'), kad = el('div', 'tut-kad');
    kad.setAttribute('role', 'dialog'); kad.setAttribute('aria-modal', 'true'); kad.setAttribute('aria-label', 'Tutorial permainan');
    var blok = [el('div', 'tut-blok'), el('div', 'tut-blok'), el('div', 'tut-blok'), el('div', 'tut-blok'), el('div', 'tut-blok')];
    blok.forEach(function (b) { d.body.appendChild(b); ov.nod.push(b); });
    d.body.appendChild(lubang); d.body.appendChild(kad); ov.nod.push(lubang, kad);

    function letak(b, x, y, l, t) { b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.width = Math.max(0, l) + 'px'; b.style.height = Math.max(0, t) + 'px'; }

    function susun() {
      var s = senarai[idx], t = s.sasaran ? elemen(s.bekas ? null : s.sasaran) : null;
      if (s.sasaran) { t = elemen(s.sasaran); if (t && s.bekas && t.closest) { t = t.closest(s.bekas) || t; } }
      var W = root.innerWidth, H = root.innerHeight, r;
      if (t && nampak(t)) {
        r = t.getBoundingClientRect();
        var pad = 6, x = Math.max(0, r.left - pad), y = Math.max(0, r.top - pad), w = Math.min(W - x, r.width + pad * 2), h = Math.min(H - y, r.height + pad * 2);
        lubang.style.display = 'block';
        lubang.style.left = x + 'px'; lubang.style.top = y + 'px'; lubang.style.width = w + 'px'; lubang.style.height = h + 'px';
        letak(blok[0], 0, 0, W, y); letak(blok[1], 0, y + h, W, H - y - h);
        letak(blok[2], 0, y, x, h); letak(blok[3], x + w, y, W - x - w, h);
        letak(blok[4], x, y, s.klik ? 0 : w, s.klik ? 0 : h);           // penutup lubang (tidak interaktif)
        // kedudukan kad: bawah sasaran jika muat, jika tidak atas
        var kh = kad.offsetHeight || 220, kw = Math.min(360, W - 24);
        var kiri = Math.min(Math.max(12, x + w / 2 - kw / 2), W - kw - 12);
        var bawah = y + h + 12, atas = y - kh - 12;
        var top = bawah + kh <= H - 8 ? bawah : (atas >= 8 ? atas : Math.max(8, H - kh - 8));
        kad.style.left = kiri + 'px'; kad.style.top = top + 'px';
      } else {                                                          // langkah tengah skrin
        lubang.style.display = 'none';
        letak(blok[0], 0, 0, W, H); [1, 2, 3, 4].forEach(function (i) { letak(blok[i], 0, 0, 0, 0); });
        var kh2 = kad.offsetHeight || 220, kw2 = Math.min(360, W - 24);
        kad.style.left = Math.max(12, (W - kw2) / 2) + 'px'; kad.style.top = Math.max(12, (H - kh2) / 2) + 'px';
      }
    }

    var pendengarKlik = null;
    function lepasKlik() { if (pendengarKlik) { pendengarKlik.t.removeEventListener('click', pendengarKlik.f, true); pendengarKlik = null; } }

    function papar() {
      lepasKlik();
      var s = senarai[idx], akhir = idx === senarai.length - 1;
      var t = s.sasaran ? elemen(s.sasaran) : null;
      if (t && t.scrollIntoView && s.sasaran !== '.tut-fab') { try { t.scrollIntoView({ block: 'center', behavior: 'auto' }); } catch (e) { /* abaikan */ } }
      var titik = senarai.map(function (_, i) { return '<i class="' + (i <= idx ? 'is-on' : '') + '"></i>'; }).join('');
      var interaktif = !!(s.klik && t && nampak(t));
      kad.innerHTML = '<div class="tut-titik" aria-hidden="true">' + titik + '</div>' +
        '<h2>' + esc(tj(s.tajuk)) + '</h2>' + th('<p>' + s.isi + '</p>') +
        (s.petua ? '<p class="tut-petua">💡 ' + esc(tj(s.petua)) + '</p>' : '') +
        (interaktif ? '<p class="tut-tunggu">' + esc(tj(s.tunggu) || 'Tekan elemen yang disorot untuk meneruskan.') + '</p>' : '') +
        '<div class="tut-bar"><button type="button" class="tut-btn tut-btn--skip" data-tut="skip">Skip Tutorial</button><span class="tut-gap"></span>' +
        '<span style="font-size:.8rem;opacity:.7">' + (idx + 1) + '/' + senarai.length + '</span>' +
        (idx > 0 ? '<button type="button" class="tut-btn" data-tut="balik">Kembali</button>' : '') +
        '<button type="button" class="tut-btn tut-btn--emas" data-tut="depan">' + (akhir ? 'Selesai' : (interaktif ? 'Langkau Langkah' : 'Seterusnya')) + '</button></div>';
      susun();
      if (interaktif) {
        var f = function () { root.setTimeout(function () { if (ov) { idx = Math.min(senarai.length - 1, idx + 1); papar(); } }, 120); };
        t.addEventListener('click', f, true); pendengarKlik = { t: t, f: f };
      }
      var btn = kad.querySelector('[data-tut=depan]'); if (btn) { btn.focus(); }
    }

    function maju() { if (idx >= senarai.length - 1) { tanda(profilSemasa()); tutupOverlay(); return; } idx += 1; papar(); }
    function undur() { if (idx > 0) { idx -= 1; papar(); } }

    kad.addEventListener('click', function (ev) {
      var a = ev.target.closest ? ev.target.closest('[data-tut]') : null; if (!a) { return; }
      var v = a.getAttribute('data-tut');
      if (v === 'skip') { skip(); } else if (v === 'depan') { maju(); } else if (v === 'balik') { undur(); }
    });
    function kunci(ev) {
      if (!ov) { return; }
      if (ev.key === 'Escape') { ev.preventDefault(); skip(); }
      else if (ev.key === 'ArrowRight') { ev.preventDefault(); maju(); }
      else if (ev.key === 'ArrowLeft') { ev.preventDefault(); undur(); }
      else if (ev.key === 'Tab') {                                       // perangkap fokus dalam kad
        var f = kad.querySelectorAll('button'); if (!f.length) { return; }
        var a = f[0], z = f[f.length - 1];
        if (ev.shiftKey && d.activeElement === a) { ev.preventDefault(); z.focus(); }
        else if (!ev.shiftKey && d.activeElement === z) { ev.preventDefault(); a.focus(); }
        else if (!kad.contains(d.activeElement)) { ev.preventDefault(); a.focus(); }
      }
    }
    var ubahSaiz = function () { if (ov) { susun(); } };
    d.addEventListener('keydown', kunci, true);
    root.addEventListener('resize', ubahSaiz); root.addEventListener('scroll', ubahSaiz, true);
    ov.pembersih.push(function () { d.removeEventListener('keydown', kunci, true); root.removeEventListener('resize', ubahSaiz); root.removeEventListener('scroll', ubahSaiz, true); lepasKlik(); });
    papar();
    return true;
  }

  /* ------------------------------------------------------------------------
     2. CODEX BANTUAN
     ------------------------------------------------------------------------ */
  function jadual(baris) {
    return '<table><thead><tr>' + baris[0].map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      baris.slice(1).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  }

  /** v14.53: semua langkah lanjutan untuk dibaca dalam Codex, dengan suis petua. */
  function panduanLanjutan(p) {
    var mati = !!muat().petuaMati;
    return '<h3>Panduan Lanjutan</h3><p>Tutorial pertama kali hanya menerangkan asas. Panduan di bawah muncul sebagai <b>💡 Petua</b> (satu sebulan) apabila ia berkaitan dengan kerjaya anda.</p>' +
      '<p><button type="button" class="tut-btn tut-btn--emas" data-tut-petua="' + (mati ? '1' : '0') + '">' + (mati ? '💡 Hidupkan petua' : '🔕 Matikan petua') + '</button></p>' +
      lanjutan(p).map(function (s) { return '<h4>' + esc(s.tajuk) + '</h4><p>' + s.isi + '</p>'; }).join('');
  }

  function topikTopik(p) {
    var kod = p && (SAYAP[p.sayap] ? p.sayap : (p.avatar || (p.demografik && p.demografik.kategoriKod))) || null, sy = (p && p.sayap === 'utama') ? { nama: 'Utama / Induk', huraian: 'laluan jawatan utama, tiada jawatan sayap', jawatan: null } : (SAYAP[kod] || null);
    return [
      { id: 'panduan', tajuk: 'Latihan Bersama Amir', html:
        '<h3>Latihan Bersama Amir</h3><p>Cara terbaik belajar ialah dengan bermain. <b>Latihan bersama Amir</b> ialah permainan contoh berpandu (kira-kira 10 minit): daripada ahli biasa cawangan, ke pemilihan, mesyuarat, PRU, Kabinet dan PRK, hingga <b>Rumusan Kerjaya</b>.</p><ul><li>Pemandu menyorot butang yang perlu ditekan. Anda boleh tekan <b>Seterusnya</b> bila-bila masa.</li><li>Kemenangan penting dijamin supaya cerita sampai ke penghujung.</li><li>Simpanan watak anda <b>selamat</b> dan dipulihkan selepas latihan.</li></ul>' +
        (!p || !p.parti || p.parti === 'UMNO' ? '<p><button type="button" class="tut-btn tut-btn--emas" data-lat-mula="1">Mula Latihan Bersama Amir</button></p>'
          : '<p class="note">Latihan Bersama Amir belum tersedia untuk parti Sarawak. Tutorial interaktif (butang ?) sudah disesuaikan untuk parti anda.</p>') +      // v11.2: skrip Amir khusus parti asal
        '<h4>Ringkasan pantas</h4><ol><li><b>Guna AP</b> di tab Tindakan. AP bertambah 6 setiap bulan (Biasa) dan baki dibawa sehingga had 25, jadi jangan biarkan AP penuh.</li><li><b>Semak</b> tab Pemilihan, Mesyuarat dan 📣 Pilihan Raya (muncul sendiri semasa musim pilihan raya).</li><li>Tekan <b>Teruskan ke Bulan Seterusnya</b>; jawab acara, krisis atau dilema yang muncul.</li></ol>' },
      { id: 'asas', tajuk: 'Asas Permainan', html:
        '<h3>Asas Permainan</h3><p>Anda ialah ahli biasa sebuah cawangan UMNO. Tujuan: kumpul <b>Pengaruh (IP)</b>, menang pemilihan, dan mendaki hierarki: Cawangan → Bahagian → Pusat.</p>' +
        '<h4>Tiga sumber utama</h4>' + jadual([['Sumber', 'Fungsi', 'Pembaharuan'],
          ['<b>IP</b> Pengaruh', 'Kelayakan bertanding dan kekuatan undi', 'Kekal; tidak reput, tetapi pertambahan <b>makin perlahan</b> apabila IP tinggi'],
          ['<b>MYR</b> Dana', 'Kempen, jamuan, sumbangan acara', 'Terkumpul; pendapatan bulanan masuk'],
          ['<b>AP</b> Mata Tindakan', 'Kos setiap tindakan, usul dan sebahagian acara', 'Bertambah setiap bulan; baki dibawa sehingga had']]) +
        '<h4>Tab di dashboard</h4><ul><li><b>Peta Pengaruh</b>: lihat kawasan dan peringkat parti.</li><li><b>Tindakan Pemain</b>: kerja akar umbi (Ziarah Kasih, Gotong-Royong, Sembang Warung, Kerja Sampingan), serta kad Keluhan &amp; Aktiviti Rakyat, Jawatan GLC dan Jawatan Komuniti.</li><li><b>Pemilihan</b>: daftar bertanding, kempen, hari mengundi.</li><li><b>Mesyuarat &amp; Usul</b>: bahas usul, tutup mesyuarat, lihat kelayakan perwakilan.</li><li><b>📣 Pilihan Raya</b> (tab khas): hanya muncul semasa musim PRU/PRN atau PRK. Semua pencalonan, kempen dan keputusan diurus di sini; ia hilang selepas pilihan raya selesai.</li></ul>' +
        '<h4>Rujukan</h4><p>Butang <b>📜 Perlembagaan</b> di bahagian atas (dan pada menu utama) memaparkan ringkasan fasal utama Perlembagaan UMNO.</p>' },
      { id: 'bulanan', tajuk: 'Mekanik Bulanan', html:
        '<h3>Mekanik Bulanan</h3><p>Masa bergerak <b>satu bulan setiap kali</b> anda menekan <i>Teruskan ke Bulan Seterusnya</i>. Selepas Bulan 12, tahun bertambah dan Bulan 1 bermula semula.</p>' +
        '<h4>Takwim</h4>' + jadual([['Bulan', 'Fasa', 'Apa yang dibuka'],
          ['1–3', 'Akar Umbi', 'Bonus +25% pada IP dan sokongan positif daripada tindakan'],
          ['4–5', 'Musim Cawangan', 'Persidangan Tahunan Cawangan; Persidangan Tahunan Sayap Cawangan (laluan sayap sahaja; mesti selesai sebelum Persidangan Tahunan Cawangan); pemilihan jawatan Cawangan, Sayap Cawangan dan Perwakilan ke Bahagian'],
          ['6', 'Musim Bahagian', 'Mesyuarat Perwakilan Sayap Bahagian (laluan sayap); Mesyuarat Perwakilan Bahagian (perwakilan tahun ini sahaja); pemilihan jawatan Bahagian, Sayap Bahagian dan Perwakilan ke PAU; undi Presiden, Timbalan Presiden, 3 Naib Presiden, MKT dan Ketua Sayap (tahun pemilihan, Fasal 9.3 dan 9.4)'],
          ['7–8', 'Antara Musim', 'Khidmat masyarakat antara musim mesyuarat'],
          ['9', 'PAU', 'Perhimpunan Sayap Pra-PAU (laluan sayap); Perhimpunan Agung: Ucapan Dasar Presiden dan usul (tiada undi jawatan)'],
          ['10–12', 'Pasca-PAU', 'Kembali ke akar umbi; laksana tanggungjawab jawatan']]) +
        '<h4>Pembaharuan setiap bulan</h4><ul><li><b>AP</b> bertambah 6 (Biasa; Mudah 7, Hardcore 5, ditambah bonus pemegang kerusi); baki dibawa ke bulan berikutnya sehingga had 25 (Hardcore 18).</li><li><b>Dana</b> masuk ikut pendapatan anda: gaji latar belakang profesional, elaun ADUN/MP, sewa hartanah serta ganjaran GLC dan jawatan komuniti, ditolak kos operasi jawatan parti dan penyelenggaraan aset. Pratonton ada pada butang Bulan Seterusnya.</li><li><b>Sokongan susut</b>: Akar Umbi -2, AJK -2 dan Perwakilan -3 setiap bulan (pemegang jawatan menanggung -1 Akar Umbi tambahan). Pulihkan melalui Gotong-Royong, Ziarah dan Khidmat sebelum musim pemilihan.</li></ul>' +
        '<div class="tut-kotak"><b>Tahun pemilihan</b>: setiap 3 tahun bermula 2026 (pertandingan jawatan). Setiap tahun baharu, umur anda bertambah 1 tahun dan semakan kesihatan dijalankan. <b>Perwakilan</b> dipilih semula <b>setiap tahun</b> di Cawangan; mandat tahun lalu luput pada Bulan 1.</div>' +
        '<h4>Jika terlepas musim</h4><p>Mesyuarat yang masih berjalan apabila tetingkapnya tamat <b>ditutup secara automatik</b>. Mesyuarat yang tidak sempat dimulakan ditandakan <i>Terlepas</i>. Pertandingan yang anda daftar akan tetap diundi oleh urus setia.</p>' +
        '<h4>Petua</h4><ul><li>Habiskan AP sebelum menekan bulan seterusnya.</li><li>Rancang tindakan IP besar pada Bulan 1–3 untuk bonus.</li></ul>' },
      { id: 'sayap', tajuk: 'Peranan Sayap', html:
        '<h3>Kategori &amp; Sayap: Pemuda, Puteri, Wanita, Biasa, Veteran</h3><p>Terdapat <b>lima kategori</b> keahlian, ditentukan oleh jantina dan umur. Kategori bertukar secara automatik <b>apabila masuk tahun baharu</b> dan umur anda melepasi had.</p>' +
        jadual([['Kategori', 'Siapa', 'Jawatan sayap cawangan'],
          ['Pemuda', 'Lelaki 18–40', 'Ketua Pemuda Cawangan'], ['Puteri', 'Perempuan 18–35', 'Ketua Puteri Cawangan'],
          ['Wanita', 'Perempuan 36–59', 'Ketua Wanita Cawangan'], ['Biasa', 'Lelaki 41–59', 'Tiada (sayap)'], ['Veteran', 'Lelaki atau perempuan 60+', 'Tiada (sayap)']]) +
        '<h4>Peralihan kategori mengikut umur</h4><ul><li>Lelaki: <b>Pemuda → Biasa → Veteran</b>. Perempuan: <b>Puteri → Wanita → Veteran</b>.</li><li>Di dashboard, avatar <b>Veteran</b> mengikut jantina: lelaki berbaju Melayu dan songkok, perempuan bertudung perak dan berbaju kurung merah.</li><li>Contoh: pemain Pemuda berumur 40 tahun pada 2026 akan berumur 41 tahun pada 2027, lalu menjadi <b>Biasa</b> apabila tahun baharu bermula. Dia menjadi <b>Veteran</b> apabila mencapai 60 tahun.</li><li>Apabila kategori bertukar, avatar mengikut kategori baharu. Jawatan yang anda pegang <b>tidak gugur</b>; ia kekal sehingga pemilihan seterusnya, tetapi anda tidak lagi layak mempertahankan jawatan sayap kategori lama. Pendaftaran pertandingan sayap yang belum selesai dibatalkan.</li><li>Jika anda sengaja memilih avatar yang berbeza daripada kategori semasa mendaftar, avatar dan sayap anda dikekalkan.</li><li>Kategori Biasa dan Veteran tiada jawatan sayap; jawatan utama (AJK Cawangan, Bahagian, MKT dan seterusnya) tetap dibuka.</li></ul>' +
        (sy ? '<div class="tut-kotak"><b>Kategori anda: ' + esc(sy.nama) + '</b> (' + esc(sy.huraian) + ').' + (sy.jawatan ? ' Anda boleh bertanding <b>' + esc(sy.jawatan) + '</b> apabila IP mencapai 50.' : ' Fokus pada AJK Cawangan dan Perwakilan.') + '</div>' : '') +
        '<h4>Pilih laluan sayap semasa pendaftaran</h4><p>Semasa mendaftar anda memilih laluan: <b>Utama / Induk</b>, <b>Pemuda</b>, <b>Puteri</b> atau <b>Wanita</b>. Sayap dicadangkan mengikut jantina dan umur; hanya laluan yang layak boleh dipilih. Lencana laluan dipaparkan pada profil anda. Setiap laluan ada kelebihan:</p>' +
        jadual([['Laluan', 'Kelebihan', 'Harga'], ['Utama / Induk', '+10% Dana masuk', 'Tiada jawatan sayap'], ['Pemuda', '+20% kenaikan IP', 'Beban Stress +10%'], ['Puteri', '+25% sokongan AJK dan Perwakilan, +25% Reputasi', 'Hanya jawatan sayap Puteri'], ['Wanita', 'Kerugian akar umbi -30%, susutan akar umbi pemegang jawatan -1, beban Stress -20%, pulih Stress +1', 'Hanya jawatan sayap Wanita']]) +
        '<ul><li>Jika umur anda melepasi had kategori, laluan sayap bertukar mengikut kategori baharu (Pemuda → Utama, Puteri → Wanita, Wanita → Utama). Laluan <b>Utama</b> tidak berubah sepanjang kerjaya.</li><li>Avatar hanyalah paparan watak; laluan sayap menentukan jawatan sayap dan kelebihan anda.</li></ul>' +
        '<h4>Mengapa sayap penting?</h4><ul><li>Hanya jawatan sayap <b>sayap anda</b> dibuka di setiap peringkat: Cawangan, Bahagian dan Pusat (Ketua Pemuda / Puteri / Wanita).</li><li>Anda mendapat bonus kekuatan dalam pertandingan sayap sendiri. Pemain kategori Biasa dan Veteran tiada jawatan sayap.</li><li>Jawatan sayap Cawangan dan Bahagian dipilih dalam <b>Mesyuarat Sayap</b> (bukan mesyuarat induk); Ketua Sayap Pusat dipilih dalam Perhimpunan Sayap (Pra-PAU).</li><li>Jawatan sayap dan jawatan utama berkongsi <b>satu kerusi bagi setiap peringkat</b>: contohnya Ketua Bahagian dan Ketua Pemuda Bahagian tidak boleh dipegang serentak.</li><li>Ketua Sayap Cawangan tidak lagi hadir Bahagian secara automatik; menangi Perwakilan Cawangan tahun itu.</li></ul>' },
      { id: 'pemilihan', tajuk: 'Strategi Pemilihan', html:
        '<h3>Strategi Pemilihan</h3><h4>Langkah</h4><ol><li>Kumpul IP yang diperlukan: AJK Cawangan <b>50</b>, Timbalan Ketua Cawangan <b>70</b>, Ketua Cawangan <b>95</b>, AJK Bahagian 140, Naib Ketua Bahagian 185, Timbalan Ketua Bahagian 200, Ketua Bahagian 220, Ahli MKT 250, Naib Presiden 300, Timbalan Presiden 350 dan Presiden <b>420</b>. Sayap (AJK / Naib Ketua / Ketua): Cawangan 40 / 45 / 50, Bahagian 120 / 145 / 160, Pusat 230 / 260 / 280.</li><li>Pada tab Pemilihan, <b>daftar</b> sebagai calon sebelum atau semasa tetingkap peringkat itu (Cawangan bulan 4–5, Bahagian dan Pusat bulan 6).</li><li>Jalankan <b>kempen</b> untuk menambah mata kempen.</li><li>Pengundian berlaku apabila anda menekan Hari Mengundi (dalam tetingkap) atau apabila mesyuarat ditutup.</li></ol>' +
        '<h4>Apa yang mempengaruhi undi</h4>' + jadual([['Faktor', 'Pemilihan Cawangan', 'Pemilihan Bahagian'],
          ['IP', '25%', '30%'], ['Sokongan Akar Umbi', '30%', '10%'], ['Sokongan Ketua Cawangan', '15%', '15%'], ['Sokongan AJK', '10%', '–'], ['Sokongan Perwakilan', '–', '25%'], ['Mata kempen', '20%', '20%']]) +
        '<h4>Kempen</h4><ul><li><b>Ziarah Kasih</b> dan <b>Khidmat Masyarakat</b> (bersih): mata sederhana, membina Modal Sosial.</li><li><b>Jamuan Mesyuarat</b> dan <b>Siri Jelajah</b>: tambah mata dan sokongan; jamuan berisiko kecil.</li><li><b>Lobi Ketua Bahagian</b>: tingkatkan sokongan perwakilan.</li><li><b>Simulasi Pengundian</b>: anggaran peluang menang sebelum bertaruh.</li></ul>' +
        '<h4>Jawatan menegak: satu jawatan bagi setiap peringkat</h4><ul><li><b>Tempoh penggal:</b> tiga tahun, dikira dari <b>musim mesyuarat</b> anda dipilih hingga <b>musim mesyuarat pemilihan seterusnya</b> (contoh: menang Ketua Cawangan pada musim Cawangan 2026, penggal anda tamat selepas musim Cawangan 2029). Jawatan yang tidak dipertahankan luput apabila musim mesyuarat peringkat itu tamat (Cawangan bulan 4-5, Bahagian bulan 6, PAU/pusat bulan 9), bukan pada 1 Januari.</li><li><b>Tangga jawatan:</b> pangkat tertinggi anda (induk <i>atau</i> sayap) dikira untuk syarat tangga. Contoh: Ketua Wanita Pusat boleh terus bertanding Ketua Cawangan tanpa perlu AJK Cawangan dahulu. <b>Pemilihan baharu:</b> jawatan yang anda menangi pada penggal lalu dianggap sedang tamat, jadi pada tahun pemilihan anda boleh bertanding jawatan lain di peringkat yang sama (contoh: Ketua Wanita Cawangan boleh bertanding AJK Cawangan induk). Peraturan satu jawatan setiap peringkat terpakai selepas keputusan: jika menang jawatan baharu, jawatan lama diganti; jika tidak mempertahankan jawatan lama, ia luput. </li><li>Anda boleh memegang jawatan di <b>peringkat berbeza</b> serentak, contohnya Ketua Cawangan + AJK Bahagian + Ahli MKT. Semua dipaparkan sebagai lencana pada profil.</li><li>Pada <b>peringkat yang sama</b> (Cawangan, Bahagian atau Pusat) anda hanya boleh memegang <b>satu</b> jawatan, sama ada utama atau sayap. Menang jawatan yang lebih tinggi di peringkat itu menggantikan jawatan lama; jawatan peringkat lain kekal.</li><li><b>Harga pertindihan</b>: setiap jawatan menambah Stress bulanan (lihat tab Stress &amp; Kesihatan) dan terlalu banyak jawatan mencetus cemburu dan sabotaj akar umbi.</li><li>Jawatan Bahagian dan Pusat tidak memerlukan mandat perwakilan: perwakilan hanya untuk hadir dan mengundi dalam mesyuarat. Jika anda bukan perwakilan, pengundian jawatan anda dijalankan oleh urus setia pada akhir musim.</li><li><b>Tangga jawatan</b>: anda tidak boleh melompat. AJK Bahagian → Ketua Bahagian → Ahli MKT → Naib Presiden → Presiden (Timbalan Presiden selepas Ahli MKT). Jika jawatan utama anda digantikan oleh jawatan sayap, pangkat utama terakhir anda masih dikira untuk tangga.</li><li>Pesaing makin kuat pada peringkat lebih tinggi dan kekuatan mereka tetap bagi satu pemilihan.</li></ul>' +
        '<h4>Perwakilan (1 tahun sahaja)</h4><ul><li><b>Ex-officio:</b> <b>Ketua Cawangan</b> yang sedang memegang jawatan hadir Mesyuarat Perwakilan Bahagian tanpa perlu bertanding perwakilan, jadi boleh terus bertanding jawatan Bahagian pada tahun yang sama (syarat tangga jawatan tetap terpakai).</li><li>Cawangan memilih seorang perwakilan bagi setiap <b>50 ahli</b> (minimum 1, maksimum 5; Fasal 14.4.4). Bahagian ke PAU: seorang bagi setiap <b>500 ahli</b> (minimum 1, maksimum 7; Fasal 8.4.3).</li><li>Mandat hanya sah untuk <b>tahun semasa</b>. Setiap tahun baharu anda mesti bertanding semula di Cawangan.</li><li>Pemegang jawatan Bahagian/Pusat hadir secara automatik (ex-officio).</li></ul>' +
        '<div class="tut-kotak"><b>Strategi:</b> menang jawatan +20 IP (Cawangan), +30 (Bahagian), +50 (Pusat) atau +10 IP (perwakilan); kalah -5/-8/-10 atau -3. Ganjaran IP dikurangkan apabila IP anda sudah tinggi. Bina sokongan melalui Gotong-Royong dan Ziarah sebelum Bulan 4.</div>' },
      { id: 'mesyuarat', tajuk: 'Mesyuarat & Usul', html:
        '<h3>Mesyuarat &amp; Usul</h3><p>Setiap mesyuarat mempunyai agenda usul. Untuk setiap usul pilih peranan:</p>' +
        jadual([['Peranan', 'Kos AP', 'Kesan'], ['Pembawa Usul', '2', 'Lulus +12 IP; ditolak -4 IP; kredit Reputasi penuh'], ['Pembahas', '1', 'Sokong/bantah; kredit separuh'], ['Mengundi', '0', 'Kesan kecil dan percuma']]) +
        '<p>Menutup mesyuarat memutuskan baki usul tanpa kesan kepada anda, mengundi pemilihan peringkat itu, lalu memaparkan <b>ringkasan</b> (usul, pemilihan, perubahan IP/Dana) dan langkah seterusnya.</p>' +
        '<h4>Siapa boleh hadir?</h4><ul><li><b>Cawangan</b>: semua.</li><li><b>Bahagian</b> (bulan 6): Perwakilan Cawangan terpilih <b>tahun ini</b>, atau pemegang jawatan Bahagian/Pusat.</li><li><b>PAU</b> (bulan 9): Perwakilan Bahagian terpilih tahun ini, Ketua Bahagian atau pemegang jawatan Pusat.</li></ul>' },
      { id: 'stress', tajuk: 'Stress & Kesihatan', html:
        '<h3>Stress &amp; Kesihatan</h3><p>Dua meter di bawah sumber anda menunjukkan <b>Stress</b> dan <b>Kesihatan</b> (0 hingga 100).</p>' +
        '<h4>Stress bertambah setiap bulan</h4><p>Setiap jawatan parti dan <b>setiap peranan</b> (kerusi ADUN / Ahli Parlimen, jawatan kerajaan, Speaker, Ketua Pembangkang, Senator, Duta, TYT, GLC) menambah beban setiap bulan. Beban <b>terbesar dikira penuh</b>, yang lain <b>30%</b>. Pemulihan semula jadi ialah -3 sebulan.</p>' +
        jadual([['Jawatan (setiap satu)', 'Peringkat', 'Beban sebulan'], ['AJK / Ketua Pemuda Cawangan', 'Cawangan', '+1'], ['Ketua Cawangan', 'Cawangan', '+2'], ['AJK / Ketua Pemuda Bahagian', 'Bahagian', '+3'], ['Naib / Ketua Bahagian', 'Bahagian', '+4'], ['Ahli MKT / Ketua Sayap Pusat', 'Pusat', '+5'], ['Naib / Timbalan Presiden', 'Pusat', '+6'], ['Presiden', 'Pusat', '+7']]) +
        '<p>Contoh: Perdana Menteri (+7) + Presiden (+7 x 30%) + Ahli Parlimen (+3 x 30%) = <b>+10</b> sebulan, bersih +7 selepas pemulihan. Peranan kerajaan: EXCO / Timbalan Menteri +3, Menteri +4, Menteri Besar / TPM +5, PM +7; ADUN +2, Ahli Parlimen +3.</p>' +
        '<h4>Kesan kepada kesihatan</h4><ul><li>Stress 40 ke bawah: kesihatan pulih +1 sebulan.</li><li>Stress 41 hingga 60: kesihatan stabil.</li><li>Stress melebihi 60: kesihatan <b>merosot</b> setiap bulan, makin cepat apabila Stress dan umur meningkat.</li><li>Kesihatan di bawah 50 menambah risiko tamat kerjaya setiap tahun (sehingga +6%). Jika kesihatan sampai 0, kerjaya <b>tamat serta-merta</b>. Had kesihatan ikut umur: 65+ maksimum 90, 75+ maksimum 75, 85+ maksimum 60. Di penjara: Stress +3 sebulan dan kesihatan tidak pulih.</li></ul>' +
        '<h4>Cara mengurangkan Stress</h4><ul><li>Tindakan <b>Rehat &amp; Masa Keluarga</b> (2 AP, sekali sebulan): Stress -15, Kesihatan +4. <b>Percutian keluarga</b> (butang pada meter Stress, sekali setahun, 3 AP, kos ikut jawatan): Stress -30, Kesihatan +8.</li><li>Melepaskan jawatan melalui acara krisis atau pilihan anda.</li></ul>' +
        '<h4>Krisis akar umbi</h4><p>Apabila Stress tinggi (60 ke atas) dan anda memegang jawatan, acara rawak boleh berlaku: ahli akar umbi berasa terpinggir, marah atau melancarkan sabotaj. Anda boleh <b>melepaskan jawatan paling membebankan</b> untuk menurunkan Stress, atau mengambil risiko <b>kejatuhan sokongan akar umbi</b> yang drastik. Pangkat jawatan yang dilepaskan masih dikira untuk tangga jawatan.</p><h4>Cemburu &amp; sabotaj (pertindihan jawatan)</h4><p>Jika anda memegang 2 jawatan atau lebih dan Stress hampir penuh (80 ke atas), pemimpin lain berasa terpinggir dan mencabar kedudukan anda. Jika anda memegang 3 jawatan (Cawangan, Bahagian dan Pusat) dengan Stress 70 ke atas, ahli menuduh kuasa dimonopoli dan menyabotaj. Memilih untuk bertahan boleh menyebabkan <b>salah satu jawatan dilucutkan</b> (jawatan berpangkat terendah) dan sokongan akar umbi jatuh.</p>' },
      { id: 'bahasa', tajuk: 'Bahasa: BM | EN', html:
        '<h3>Tukar Bahasa (BM | EN)</h3><p>Tekan butang <b>BM | EN</b> di pengepala (di halaman utama, butang itu di sudut kanan atas, di sebelah butang rupa) untuk menukar paparan antara Bahasa Melayu dan English tanpa memuat semula. Pilihan disimpan pada peranti anda dan dalam simpanan permainan, jadi ia kekal apabila anda kembali.</p>' +
        '<h4>Istilah</h4><ul><li><b>Kekal:</b> Pemuda, Wanita, Puteri (EN: Pemuda Wing, Wanita Wing, Puteri Wing), Majlis Kerja Tertinggi (MKT), Perhimpunan Agung UMNO (PAU) dan Induk.</li><li><b>Diterjemah:</b> Bahagian = Division, Cawangan = Branch, Ketua Bahagian = Division Chief, Ketua Cawangan = Branch Chief. Persidangan Tahunan Cawangan = Branch Annual Conference; Mesyuarat Perwakilan Bahagian = Division Delegates Meeting.</li><li>IP = Influence Points (IP), AP = Action Points (AP), Dana = Funds (MYR), Akar Umbi = Grassroots, Reputasi = Reputation. Politik Wang = Money Politics, Tataetika = Code of Ethics.</li><li>Aktiviti tempatan kekal BM dengan glos EN, contoh Ziarah Kasih (Compassion Visit).</li><li><b>Liputan:</b> antara muka, acara rawak, usul mesyuarat, kabinet, pemilihan, PRU, Perlembagaan Parti, modul Integriti, Media, Menteri Besar, Sampingan &amp; Gelaran dan tutorial ini. Teks yang belum diterjemah kekal dalam BM.</li></ul>' +
        '<div class="tut-kotak"><b>Anggapan:</b> terjemahan Fasa 1 meliputi antara muka dan istilah teras. Teks yang belum diterjemah (sebahagian acara, usul, dialog dan tutorial) kekal dalam Bahasa Melayu buat sementara.</div>' },
      { id: 'organisasi', tajuk: 'Struktur Organisasi & Mesyuarat Sayap', html:
        '<h3>Struktur Organisasi</h3><p>Setiap peringkat Induk disusun sebagai <b>Ketua</b>, <b>Naib Ketua</b> dan <b>AJK</b> (Bahagian ada <b>Timbalan Ketua</b> juga). Sayap tiada Timbalan: Ketua, Naib Ketua dan AJK. Semua jawatan ini dipertandingkan dalam tahun pemilihan, satu jawatan bagi setiap peringkat. Tekan butang <b>Struktur</b> di atas untuk melihat Induk dan setiap Sayap (Pemuda, Puteri, Wanita). Sayap meniru struktur Induk.</p>' +
        jadual([['Peringkat', 'Induk', 'Sayap'], ['Cawangan', 'Ketua / Naib Ketua / AJK 7', 'Ketua / Naib Ketua / AJK 5'], ['Bahagian', 'Ketua / Timbalan Ketua / Naib Ketua / AJK 15', 'Ketua / Naib Ketua / AJK 10'], ['Pusat', 'Presiden / Timbalan Presiden / 3 Naib Presiden / Ahli MKT 25', 'Ketua / Naib Ketua / AJK 15']]) +
        '<p class="tut-kotak">Andaian simulasi: bilangan Ahli MKT dalam permainan ialah 25 dan Sayap Pusat meniru bilangan itu. Nama pemimpin lain ialah watak simulasi.</p>' +
        '<h4>Ahli mengikut kumpulan</h4><p>Ahli Cawangan dibahagikan silang <b>jantina</b> dan <b>umur 40</b>: <b>Pemuda</b> (lelaki bawah 40), <b>Puteri</b> (perempuan bawah 40), <b>Wanita</b> (perempuan atas 40) dan <b>Induk</b> (lelaki atas 40). Jika Sheet tidak menyediakan angka silang, permainan menganggarnya daripada jumlah lelaki/perempuan dan bawah/atas 40 (andaian kedua-duanya tidak bersandar). Angka ini dipaparkan dalam butang <b>Struktur</b>.</p><h4>Isu setiap sayap</h4><ul><li><b>Pemuda</b> (lelaki muda): pekerjaan, rumah pertama, kos sara hidup, ekonomi gig.</li><li><b>Puteri</b> (perempuan muda): keselamatan, gaji setara, usahawan muda, kesihatan mental.</li><li><b>Wanita</b> (perempuan dewasa dan warga emas): penjagaan keluarga, kos isi rumah, kesihatan wanita, ibu tunggal.</li></ul>' +
        '<h4>Mesyuarat Sayap (Cawangan, Bahagian dan PAU)</h4><p>Pemain laluan Pemuda, Puteri atau Wanita mempunyai <b>mesyuarat sayap di setiap peringkat</b>: Persidangan Tahunan Sayap Cawangan (bulan 4-5), Mesyuarat Perwakilan Sayap Bahagian (bulan 6) dan Perhimpunan Sayap Pra-PAU (bulan 9). Strukturnya sama seperti mesyuarat lain: usul isu golongan anda, peranan <b>Pembawa</b>, <b>Pembahas</b> atau <b>Pengundi</b>, dan kesan pada IP serta Reputasi.</p>' +
        '<h4>Siapa boleh hadir: wakil sayap, G10 dan G2</h4><ul><li><b>Cawangan:</b> semua ahli sayap boleh hadir. Pada tahun pemilihan, <b>Ketua Sayap Cawangan</b> dipilih di sini. Anda juga boleh bertanding menjadi <b>wakil sayap Cawangan</b> ke Mesyuarat Perwakilan Sayap Bahagian: <b>1 wakil setiap 10 ahli sayap, maksimum 3</b>. <b>Ketua Sayap Cawangan</b> layak hadir secara automatik.</li><li><b>Bahagian:</b> hanya wakil sayap Cawangan tahun ini, Ketua Sayap Cawangan dan pemegang jawatan Bahagian/Pusat boleh hadir Mesyuarat Perwakilan Sayap Bahagian. Pada tahun pemilihan, <b>Ketua Sayap Bahagian</b> turut dipilih di sini. Di sini dipilih juga <b>G10</b> (10 wakil yang mewakili sayap ke Mesyuarat Perwakilan Bahagian) dan <b>G2</b> (2 wakil ke Perhimpunan Sayap Pusat).</li><li><b>Pusat:</b> pada tahun pemilihan, <b>Ketua Sayap Pusat</b> dipilih di sini. Hanya G2, <b>Ketua Sayap Bahagian</b> (automatik), Ketua Bahagian dan pemegang jawatan Pusat boleh hadir Perhimpunan Sayap (Pra-PAU).</li></ul><p>Menang G10 juga melayakkan anda hadir Mesyuarat Perwakilan Bahagian. Daftar pencalonan di tab Pemilihan sebelum menutup mesyuarat sayap. Mandat sah untuk tahun itu sahaja.</p><h4>Mesyuarat utama terkunci sehingga sayap selesai</h4><p>Anda <b>tidak boleh memulakan</b> Persidangan Tahunan Cawangan, Bahagian atau PAU selagi mesyuarat sayap peringkat itu belum <b>dimulakan dan ditutup</b>. Jika musim tamat sebelum itu, kedua-duanya terlepas.</p>' +
        '<h4>Tindakan Khas Sayap (Dashboard, tab Tindakan)</h4><p>Setiap sayap ada satu tindakan khas, <b>sekali sebulan</b> (kos 2 AP): <b>Pemuda</b> - Kempen Saraf Digital (IP tinggi, tetapi Stress naik); <b>Wanita</b> - Skuad Sayang / Ziarah Kasih (sokongan akar umbi naik, Stress turun, dan susutan sokongan Cawangan <b>dihentikan 2 bulan</b>); <b>Puteri</b> - Kempen Outreach Belia (kira-kira 8 ahli baharu, +1 kerusi perwakilan Cawangan, maksimum +2 setahun).</p>' +
        '<h4>Misi Bulanan Sayap</h4><p>Pemain laluan sayap mendapat <b>satu misi baharu setiap bulan</b> (tab Tindakan, kos 3 AP, sekali sebulan). <b>Pemuda:</b> Himpunan Belia atau Gerak Gempur Media (IP tinggi, Stress naik, ada risiko kejadian tidak diingini). <b>Wanita:</b> Ziarah Kasih atau Agihan Bakul Makanan (akar umbi naik, Stress turun). <b>Puteri:</b> Outreach Gen-Z atau Sukarelawan Komuniti (ahli baharu dan +1 kerusi perwakilan, had +2 setahun dikongsi dengan Kempen Outreach Belia). Misi <b>3 bulan berturut-turut</b> memberi bonus rentetan; bulan terlepas hanya memutuskan rentetan.</p>' +
        '<h4>Persaingan Cawangan &amp; Undi Tidak Percaya</h4><p>Untuk bertanding <b>Ketua Sayap Bahagian</b>, anda mesti memenangi <b>Ketua Sayap Cawangan</b> dahulu, menentang calon NPC di Cawangan. Jika sokongan akar umbi anda jatuh di bawah 45% anda diberi amaran; di bawah 35% ahli sayap mula mengumpul tandatangan. Jika kekal rendah selama 2 bulan berturut-turut, <b>Undi Tidak Percaya</b> diadakan: kurang 50% sokongan, anda kehilangan jawatan sayap (IP -8, Reputasi -4). Jika selamat, anda kebal 6 bulan.</p>' +
        '<h4>Upacara Graduasi Sayap</h4><p>Pemuda menghampiri umur 40 dan Puteri 35 menerima <b>notis rasmi</b> setiap tahun. Pada pertukaran tahun selepas melepasi had, <b>jawatan sayap dilepaskan</b> dalam upacara graduasi dan anda bertanding jawatan Induk bermula di Cawangan, dengan Legacy Loyalty dibawa bersama.</p>' +
        '<h4>Penggal Jawatan &amp; Satu Jawatan Setiap Peringkat</h4><p>Jawatan yang dimenangi pada tahun pemilihan sah sehingga <b>akhir tahun pemilihan seterusnya</b> (tiga tahun). Jika anda tidak mempertahankannya, jawatan <b>luput</b> pada Januari tahun berikutnya, dan elaun jawatan itu turut berhenti. Jawatan sayap yang tidak lagi sepadan dengan laluan sayap anda juga dibuang. Dalam satu pemilihan, anda hanya boleh memenangi <b>satu jawatan bagi setiap peringkat</b> (contohnya tidak boleh menang Ahli MKT, Timbalan Presiden dan Presiden serentak); jawatan lebih tinggi dibuka pada pemilihan seterusnya.</p>' +
        '<h4>Tetapan Paparan: Cerah, Gelap &amp; Auto</h4><p>Butang <b>🎨</b> di header Dashboard dan di halaman utama membuka panel <b>Paparan</b>. Pilih <b>Cerah</b> (kuning terang), <b>Gelap</b> (hitam pekat dengan garis kuning) atau <b>Auto</b> (mengikut tetapan gelap/cerah peranti anda dan bertukar sendiri). Gayanya sama, iaitu <i>Poster Berani</i> dengan sempadan tebal dan bayang keras. Pilihan disimpan pada peranti ini sahaja dan tidak menjejaskan profil permainan.</p>' +
        '<h4>Blok Undi Sayap &amp; Tawar-Menawar Ketua Bahagian</h4><p>Jika anda memegang <b>Ketua Sayap Bahagian</b> (Pemuda, Puteri atau Wanita), anda mengawal satu <b>blok undi</b>. Tab <b>Pemilihan</b> memaparkan <b>Meter Pengaruh Blok</b> (0-100) daripada IP, kesetiaan, reputasi, ahli sayap, wakil G10 dan rekod janji anda. Meter menentukan saiz blok (anggaran undi daripada pemilih Bahagian).</p><p>Pada tahun pemilihan, tiga calon <b>Ketua Bahagian</b> merisik sokongan anda. Pilih seorang dan <b>tuntut kuota tempat bertanding</b> untuk ahli sayap (1 kerusi DUN = 1 mata, 1 kerusi Parlimen = 2 mata) atau sokong tanpa syarat (reputasi +1). Setiap pusingan rundingan memakan 1 AP. Calon lemah lebih murah hati; tuntutan terlalu tinggi ditolak, dan tuntutan sedikit melebihi had ditawar balas pada jumlah maksimum. Anda hanya boleh mengikat satu sokongan setahun.</p><p>Apabila Mesyuarat Perwakilan Bahagian ditutup, blok anda beralih kepada calon yang disokong dan Ketua Bahagian dipilih. Jika calon anda menang, janji kuota diuji pada <b>Penetapan Calon</b> tahun berikutnya: ditunaikan (IP, reputasi dan sokongan naik, meter naik) atau dimungkiri (sokongan dan meter merosot, Stress naik). Semakin besar janji, semakin tinggi risiko dimungkiri. Jika anda sendiri bertanding Ketua Bahagian, rundingan ditutup. <i>Pilihan raya DUN/Parlimen kini wujud (lihat bahagian Pilihan Raya Umum &amp; DUN); rakan gabungan dalam rundingan kerusi kekal abstrak.</i></p>' +
        '<h4>Fasa Transisi ke Dewan Induk (Legacy Loyalty)</h4><p>Apabila Pemuda menghampiri umur 40 (notis bermula 38) atau Puteri menghampiri 35 (notis bermula 33), satu notis <b>Fasa Transisi Ke Dewan Induk</b> dipaparkan. Pada pertukaran tahun selepas melepasi had, anda berpindah ke Induk (Puteri ke Wanita) dan IP serta sokongan akar umbi yang dipupuk dikira sebagai <b>Legacy Loyalty</b>: bonus kekuatan (maksimum +14) apabila bertanding jawatan Induk, yang <b>susut beransur selama 6 tahun</b>. Bonus ini tidak terpakai pada pertandingan sayap.</p>' +
        '<h4>Sayap membawa satu usul</h4><p>Apabila mesyuarat sayap ditutup, <b>satu usul yang lulus</b> (utamakan usul yang anda bawa, kemudian sokongan tertinggi) dibawa ke mesyuarat utama dan menjadi usul pertama dalam agendanya, bertanda <b>Usul Sayap</b> dengan sokongan permulaan lebih tinggi. Jika tiada usul sayap yang lulus, tiada usul dibawa. Pemain laluan Utama tiada mesyuarat sayap dan tidak terkunci.</p>' },
      { id: 'pru', tajuk: 'PRU/PRN, Kempen & Kabinet', html:
        '<h3>Pilihan Raya Umum (PRU) &amp; Negeri (PRN)</h3><p>Pilihan raya negara bermula <b>2031 (bulan 3)</b> dan berulang setiap <b>5 tahun</b>. Ia juga boleh dicetuskan lebih awal oleh peristiwa <b>Krisis Pembubaran Dewan</b>. Ini berasingan daripada pemilihan dalaman parti (setiap 3 tahun). Semasa pilihan raya berlangsung, butang <b>Teruskan ke bulan seterusnya</b> dikunci sehingga pencalonan, kempen dan keputusan selesai.</p>' +
        '<h4>Pencalonan</h4><ul><li><b>DUN:</b> IP sekurang-kurangnya <b>300</b> dan memegang mana-mana jawatan; peruntukan kempen minimum RM 2,000.</li><li><b>Parlimen:</b> IP sekurang-kurangnya <b>600</b> dan <b>Ketua Bahagian atau lebih tinggi</b> (Pemuda/Wanita/Puteri Bahagian setara); peruntukan minimum RM 5,000.</li><li>Majlis Tertinggi memutuskan pencalonan berdasarkan IP, reputasi dan kedudukan parti. Jika ditolak anda boleh mencuba kerusi lain atau memilih <b>Tidak bertanding</b>.</li></ul>' +
        '<h4>Profil kawasan &amp; rundingan kerusi</h4><p>Setiap kawasan ialah <b>Luar Bandar</b>, <b>Bandar</b> atau <b>Campuran</b> (andaian: ditentukan secara tetap daripada nama kawasan). Luar Bandar lebih menyukai Ceramah dan Ziarah; Bandar lebih menyukai Kempen Digital. Rakan gabungan mungkin turut menuntut kerusi: <b>runding berdepan</b>, <b>tawar kerusi DUN sebagai ganti</b> (bagi Parlimen) atau <b>abai</b>. Jika gagal, berlaku <b>pertandingan 3-penjuru</b> dan undi anda terbahagi. Nama parti lawan ialah label sebenar (PAS, Bersatu, DAP, PKR) sebagai lawan pilihan raya sahaja; permainan tidak mengaitkan salah laku rekaan dengan mereka.</p>' +
        '<h4>Manifesto</h4><p>Pilih <b>tepat 3 janji</b> sekali gus serta peruntukan kempen (diambil daripada Dana anda; baki dipulangkan). Anda mesti memilih sendiri jumlah peruntukan: tiada pilihan lalai, dan butang mula kempen kekal tidak aktif sehingga dipilih. <b>Jika Dana kurang daripada minimum</b>, anda masih boleh bertanding dengan semua dana yang ada, tetapi sokongan awal dan jentera kempen lebih rendah. Atau tekan <b>Tarik Diri</b> (Reputasi -3) supaya kalendar boleh dimajukan semula; bulan tidak boleh dimajukan semasa pilihan raya sedang berlangsung. Janji yang sesuai dengan profil kawasan memberi bonus lebih besar. Jika menang, janji dinilai semula <b>12 bulan kemudian</b> (juga untuk ADUN/MP biasa): ditunaikan menaikkan IP dan reputasi, dimungkiri menjatuhkannya. Anda boleh <b>Majukan</b> janji dengan Dana di dashboard.</p>' +
        '<h4>Kempen 14 hari</h4><p>Setiap tindakan menggunakan <b>1 hari</b> dan <b>tiada AP</b>: <b>Ceramah Perdana</b> (RM 3,000, +5-12%, Stress +5), <b>Ziarah Mesra</b> (RM 800, +3-8%, Stress -3), <b>Kempen Digital</b> (RM 1,500, +4-10%), <b>Rehatkan Jentera</b> dan <b>Kutip Derma</b> (had 3 kali). Hasil didarab dengan profil kawasan dan dihadkan oleh <b>dana kempen</b> serta <b>tenaga jentera</b>. Sokongan pengundi susut sedikit setiap hari kerana lawan turut berkempen. Sepanjang kempen berlaku 3-4 <b>kejutan</b> rawak (sabotaj, isu hangat dan lain-lain) dengan beberapa pilihan jawapan.</p>' +
        '<h4>War Room &amp; Final Push (hari 13-14)</h4><p>Pada dua hari terakhir anda boleh memilih Final Push: <b>Jelajah Kilat</b>, <b>Agihan Bantuan</b> (risiko siasatan SPRM) atau <b>Kempen Media Hitam-Putih</b> (risiko dakwaan fitnah). Boleh digunakan pada kedua-dua hari tetapi <b>risiko bertambah</b> (double jeopardy). Siasatan SPRM selepas menang boleh berakhir dengan petisyen yang membatalkan kerusi.</p>' +
        '<h4>Keputusan (FPTP)</h4><p>Calon dengan undi terbanyak menang. <b>Menang:</b> IP +150 hingga +300 dan status ADUN/Ahli Parlimen. <b>Kalah:</b> IP -100 dan anda kekal dengan jawatan parti. Dalam 3-penjuru, bahagian undi anda dikurangkan kerana rakan gabungan mengambil sebahagian.</p>' +
        '<h4>Kabinet &amp; EXCO Negeri</h4><p>Jika parti membentuk kerajaan, anda boleh <b>melobi satu portfolio</b> (3 percubaan) menggunakan IP dan Dana. Menang DUN: <b>EXCO Negeri</b>; menang Parlimen: <b>Timbalan Menteri</b> atau <b>Menteri Penuh</b> (senarai kementerian sebenar; hanya maksimum <b>5 pilihan</b> dipaparkan, yang IP-nya paling hampir dengan IP anda dan tidak melebihinya; minimum 250 IP). Lobi gagal = separuh kos hilang. Setelah dilantik anda menerima <b>elaun bulanan</b> dan IP, tetapi menghadapi <b>acara kementerian</b> bulanan yang menjejaskan <b>Penarafan Tadbir Urus</b> dan <b>Tekanan Politik</b>. Jika penarafan di bawah 30% selama 2 bulan berturut-turut, <b>rombakan kabinet</b> berlaku dan anda kehilangan jawatan.</p>' +
        '<h4>Presiden Parti: Keputusan Nasional &amp; Perdana Menteri</h4><p>Jika anda <b>Presiden parti</b>, selepas pilihan raya anda melihat <b>keputusan nasional</b>: kerusi Parlimen parti, rakan gabungan dan pembangkang (daripada 222 kerusi; majoriti mudah 112). Jumlah ini anggaran permainan daripada populariti parti, bukan data pilihan raya sebenar.</p><ul><li><b>Majoriti mutlak</b>: anda dilantik <b>Perdana Menteri</b> terus (jika anda menang kerusi Parlimen).</li><li><b>Tiada majoriti mutlak tetapi gabungan cukup 112</b>: runding. Pilih <b>tuntut Perdana Menteri</b> (peluang bergantung pada bahagian kerusi parti dalam gabungan, hubungan gabungan dan reputasi; gagal = hubungan gabungan -10 dan anda jadi Timbalan PM), <b>terima Timbalan PM</b>, <b>pilih portfolio kabinet</b> (lobi biasa) atau <b>jadi pembangkang</b>.</li><li><b>Gabungan kurang 112</b>: parti menjadi pembangkang.</li><li>Hanya <b>Ahli Parlimen yang menang</b> boleh menjadi Perdana Menteri atau menuntutnya.</li></ul><p>Perdana Menteri mendapat elaun lebih tinggi dan menerima gelaran <b>Perdana Menteri</b> dalam Rumusan Kerjaya. Tadbir urus yang buruk atau risiko rombakan boleh menjatuhkan anda seperti jawatan kabinet lain. Jika skrin ini tertutup, tekan <b>Lihat Keputusan Nasional</b> pada sepanduk di dashboard.</p>' +
        '<h4>KPI Portfolio, Dilema &amp; CDF (Kabinet v2.0)</h4><ul><li><b>KPI Portfolio</b> (Penarafan Tadbir Urus) dipapar di dashboard dengan label (Cemerlang/Baik/Sederhana/Lemah/Kritikal) dan arah berbanding bulan lalu. Ia naik/turun mengikut keputusan acara dan penggunaan peruntukan.</li><li><b>Dilema Menteri/EXCO:</b> sebahagian isu bulanan menawarkan <b>Tindakan Tegas</b> (KPI naik, tetapi kadang-kadang menyinggung pemimpin dan menaikkan risiko rombakan) atau <b>Jalan Pintas Politik</b> (selamat jangka pendek, tetapi KPI turun dan ada risiko terbongkar). Ia menjejaskan <b>populariti nasional</b> (bonus/penalti IP bulanan) dan <b>risiko rombakan</b>. Risiko 60% ke atas boleh mencetuskan rombakan bulanan.</li><li><b>Peruntukan Projek (CDF):</b> setiap bulan kementerian menambah baki CDF (EXCO RM 3,000, Timbalan Menteri RM 5,000, Menteri RM 8,000; simpanan maksimum 2 bulan). Salur RM 2,000/5,000/10,000 ke kawasan sendiri untuk IP terus (RM 200 = 1 IP), maksimum 2 kali sebulan. Jumlah kecil (RM 2,000) selamat; jumlah besar menjejaskan KPI dan menaikkan risiko rombakan. Baki penuh yang tidak digunakan menurunkan KPI (tersadai). Anggapan: CDF ialah baki berasingan, bukan Dana peribadi anda.</li></ul>' +
        '<h4>Dua kerusi serentak (Parlimen + DUN)</h4><p>Jika anda layak bagi kedua-dua kerusi, skrin pencalonan menawarkan <b>Kedua-dua: Parlimen + DUN (serentak)</b>. Ia satu kempen 14 hari dengan <b>dua keputusan</b> (seperti PRU dan PRN diadakan serentak). Setiap permohonan dinilai berasingan: jika satu sahaja diluluskan, anda bertanding untuk kerusi itu sahaja. Tumpuan terbahagi: sokongan <b>-3%</b> dan jentera <b>-8</b>. Menang kedua-duanya menjadikan anda <b>Ahli Parlimen dan ADUN serentak</b> dan kedua-dua lencana dipaparkan di dashboard. Kalah satu kerusi hanya dikira separuh kesan. Manifesto dan Kabinet (lobi portfolio) mengikut kerusi pertama yang dimenangi; menang PRK jenis lain juga menjadikannya kerusi kedua. Anggapan: tiada rundingan kerusi gabungan bagi kerusi kedua, dan kos kempen dikongsi.</p>' +
        '<h4>Penggal wakil rakyat</h4><p>Status <b>ADUN / Ahli Parlimen</b> hanya sehingga pilihan raya seterusnya. Jika anda <b>tidak bertanding</b> atau <b>menarik diri</b>, status itu dilucutkan (anda bukan lagi wakil rakyat); jika kalah, status juga hilang. Hanya kemenangan baharu memberi status semula.</p>' +
        '<h4>Pilihan Raya Kecil (PRK)</h4><ul><li><b>Kekosongan:</b> pertengahan penggal, kerusi DUN atau Parlimen kawasan anda boleh kosong kerana penyandang <b>meninggal dunia</b> atau <b>meletakkan jawatan</b> (kira-kira 2% sebulan; tidak berlaku 12 bulan selepas PRU atau 6 bulan sebelum PRU berikutnya, dan tidak pada kerusi yang anda pegang). Bulan dikunci sehingga PRK selesai.</li><li><b>Pencalonan:</b> syarat IP dan jawatan sama seperti PRU; peruntukan minimum RM 4,000 (DUN) atau RM 8,000 (Parlimen). Calon PRK lebih mudah diluluskan (+10%). Anda boleh memilih tidak bertanding tanpa penalti.</li><li><b>Kempen Kilat 7 hari:</b> setiap tindakan = 1 hari, tanpa AP. Kos lebih tinggi daripada PRU, kesan lebih besar, dan <b>Stress naik pantas</b> (+2 sehari selain kos tindakan). Stress 70+ melemahkan kesan kempen. Bar <b>Anda x% / lawan y%</b> dipaparkan semasa kempen sebagai anggaran undi semasa (termasuk sentimen nasional; faktor rawak hari mengundi belum dikira, jadi keputusan akhir boleh berbeza sedikit). Rehat sentiasa boleh digunakan jika dana habis.</li><li><b>Sentimen nasional</b> (-20 hingga +20) dikira daripada reputasi anda, prestasi/populariti kerajaan jika anda memegang jawatan menteri/EXCO, dan hanyutan rawak bulanan. Ia mengayun undi PRK; PRK lebih tidak menentu daripada PRU.</li><li><b>Menang:</b> IP +250/+350 (DUN/Parlimen) ke atas, bonus tambahan jika merampas kerusi lawan, reputasi +4, akar umbi dan AJK naik, dan jika anda menteri/EXCO: KPI +10%, risiko rombakan -15, populariti nasional +5. <b>Tewas:</b> IP -180/-250 (&times;1.3 jika kerusi dipertahankan parti), reputasi -4, akar umbi dan AJK merosot, Stress +10, dan KPI -12%, risiko rombakan +20 bagi menteri/EXCO.</li></ul>' +
        '<div class="tut-kotak"><b>Anggapan:</b> semua angka (kos, peluang, kadar) ialah penyeimbang simulasi, bukan data sebenar. Permainan ini simulasi dan tidak mewakili mana-mana parti atau individu sebenar.</div>' },
      { id: 'dewan', tajuk: 'Dewan Rakyat & Usul Parlimen', html:
        '<h3>Dewan Rakyat</h3><p>Tab <b>🏛️ Dewan Rakyat</b> muncul sendiri apabila anda menjadi <b>Ahli Parlimen</b> atau <b>Menteri/Timbalan Menteri</b>. Ia menunjukkan kerusi mengikut gabungan (BN, PH, PN, Bebas) dengan garis <b>majoriti 112 daripada 222</b>, serta bar <b>Kestabilan gabungan</b> dan Penarafan Tadbir Urus.</p>' +
        '<h4>Membentang RUU &amp; Bajet Negara</h4><ul><li>Hanya <b>Menteri Penuh, Timbalan PM atau PM</b> dalam kerajaan BN boleh membentang. Anda boleh membentang <b>satu RUU setiap sidang Dewan</b> (bulan 3, 7 dan 10) daripada kategori yang sepadan dengan portfolio anda (Perdana Menteri/Timbalan: semua kategori). <b>Bajet Negara</b> dibentang bulan 10, sekali setahun.</li><li>Sebelum undian, <b>lobi MP</b> (maks 6 kali, 1 AP setiap satu): lobi MP atas pagar (RM 6,000), tawar projek CDF (40 IP, 20% risiko dilihat berpolitik), atau runding dengan pembangkang (RM 10,000, peluang 35%).</li><li>Lulus (112 ke atas): <b>IP +200</b>, Tadbir Urus <b>+15%</b>, kestabilan gabungan naik. Gagal: Tadbir Urus jatuh teruk dan kestabilan gabungan merosot (Bajet gagal lebih teruk).</li></ul>' +
        '<h4>Usul Undi Tidak Percaya</h4><p>Jika <b>kestabilan gabungan</b> atau <b>Penarafan Tadbir Urus</b> jatuh di bawah <b>30%</b>, pembangkang mengemukakan usul (paling kerap sekali setahun). Anda ada <b>3 hari</b> untuk mengumpul <b>112 kerusi</b>: pujuk MP goyah (RM 12,000), janji jawatan (60 IP, risiko rombakan naik), rayu rakan gabungan, tunggu, atau nasihatkan pembubaran. Jika gagal, <b>kerajaan tumbang</b> dan <b>Pilihan Raya Mengejut</b> diisytiharkan.</p>' +
        '<h4>Waktu Pertanyaan Menteri</h4><p>Setiap bulan, Menteri mungkin disoal pembangkang. Jawab <b>Diplomatik</b> (Stress +3, IP +10, Tadbir Urus +4%), <b>Defensif</b> (peluang 50%: berjaya atau dibidas balas) atau <b>Agresif</b> (Stress +9, IP +30, Reputasi -3, kestabilan gabungan -3%). Soalan tidak dijawab dikira mengelak dan menjejaskan Tadbir Urus.</p>' +
        '<div class="tut-kotak"><b>Anggapan:</b> kerusi mengikut gabungan ialah anggaran simulasi; semua angka undian, kos dan peluang ialah penyeimbang permainan, bukan data Parlimen sebenar. Untuk ADUN/EXCO Negeri, lihat topik di bawah.</div>' },
      { id: 'dun', tajuk: 'Sidang DUN (ADUN & EXCO Negeri)', html:
        '<h3>Sidang Dewan Undangan Negeri</h3><p>Jika anda <b>ADUN</b> atau <b>EXCO Negeri</b>, tab <b>🏛️ DUN</b> muncul. Jika anda memegang <b>dua kerusi</b> (Ahli Parlimen + ADUN), tab menjadi <b>🏛️ Dewan</b> dengan butang <b>Dewan Rakyat | DUN</b> untuk bertukar; soalan atau usul yang menunggu dipaparkan secara automatik. Tab DUN memaparkan kerusi DUN negeri anda mengikut gabungan. Majoriti ialah <b>separuh tambah satu</b> (cth 29 daripada 56 kerusi).</p><ul><li><b>Enakmen &amp; Bajet Negeri:</b> hanya EXCO dalam kerajaan negeri BN boleh membentang. Satu Enakmen setiap sidang (bulan 4 dan 9), dipadankan dengan portfolio EXCO anda; <b>Bajet Negeri</b> bulan 11. Lobi ADUN (RM 3,000), projek DUN (25 IP) atau runding pembangkang (RM 5,000), kemudian undi. Lulus: <b>IP +120</b>, Tadbir Urus <b>+12%</b>. Gagal: Tadbir Urus dan kestabilan gabungan merosot.</li><li><b>Undi Tidak Percaya terhadap Menteri Besar:</b> bila kestabilan atau Tadbir Urus di bawah 30%, anda ada <b>3 hari</b> untuk mengumpul majoriti. Gagal: kerajaan negeri tumbang, DUN dibubar dan <b>PRN Mengejut</b> diisytiharkan.</li><li><b>Soal Jawab Lisan</b> bulanan kepada EXCO: jawapan Diplomatik, Defensif atau Agresif seperti di Dewan Rakyat.</li><li><b>Menteri Besar / Ketua Menteri:</b> jika parti membentuk kerajaan negeri selepas PRN, anda ADUN dan Pengerusi Badan Perhubungan Negeri, anda boleh menjadi <b>Menteri Besar</b> (Ketua Menteri bagi Melaka, Pulau Pinang dan Sabah; tidak untuk Sarawak). Majoriti sendiri: angkat sumpah terus. Dalam gabungan: <b>tuntut</b> (2 AP, peluang bergantung bahagian kerusi parti, hubungan gabungan dan Reputasi), <b>terima EXCO Kanan</b> atau lobi portfolio biasa. Tuntutan gagal: hubungan gabungan -10 dan anda ditawarkan EXCO Kanan. Elaun lebih tinggi daripada EXCO dan Stress lebih berat.</li></ul><div class="tut-kotak"><b>Anggapan:</b> kerusi DUN, kos dan peluang ialah anggaran simulasi, termasuk bahagian kerusi rakan gabungan (10%-30% kerusi BN; rakan kekal generik tanpa nama parti). Jumlah undi lobi diskalakan mengikut saiz DUN.</div>' },
      { id: 'sampingan', tajuk: 'Sampingan, Anugerah & Gelaran', html:
        '<h3>Aktiviti Sampingan</h3><p>Panel <b>🏢 Aktiviti Sampingan</b> di tab Tindakan membolehkan anda melabur modal dalam <b>Syarikat Kecil</b> (Modal Asas RM 5,000 atau Sederhana RM 15,000) atau <b>NGO Komuniti</b> (Asas RM 2,000 atau Besar RM 6,000). Satu aktiviti sebulan (2 AP) dan jumlah modal aktif dihadkan RM 20,000. Pulangan bermula selepas 3 bulan.</p>' +
        '<ul><li><b>Syarikat:</b> pulangan bulanan lebih tinggi (kira-kira 3.5% daripada modal), tetapi ada risiko rugi dan <b>Risiko Konflik Kepentingan</b> yang naik, lebih cepat jika anda memegang jawatan kerajaan. Pada 70% ke atas, Integriti Parti dan Reputasi merosot (dan Risiko Tadbir Urus naik jika anda memegang jawatan kerajaan).</li><li><b>NGO:</b> pulangan kecil (kira-kira 1.5%), tetapi membina <b>Reputasi Komuniti</b>, Modal Sosial dan sokongan akar umbi (lebih besar jika modal NGO lebih besar).</li></ul>' +
        '<h3>Anugerah &amp; Gelaran Kurniaan</h3><p>Anugerah ialah ganjaran prestasi (tidak boleh dibeli): <b>Pingat Khidmat Cemerlang</b>, <b>Darjah Setia Nusa</b> dan <b>Darjah Kebesaran Nusa</b>. Gelaran kurniaan ialah awalan nama: <b>Dato\'</b> (Ketua Sayap Pusat atau Menteri, 36 bulan layak) dan <b>Tan Sri</b> (Naib Presiden ke atas atau Timbalan PM/PM, Integriti 70 ke atas, 36 bulan layak). Setiap anugerah menambah Reputasi +2. Digantung: gelaran ditahan; dipecat: ditarik balik. Pemimpin NPC mengikut peraturan sama: Cawangan tiada gelaran, Bahagian sebahagian Dato\', Pusat Dato\' atau Tan Sri. NPC perempuan boleh bergelar sendiri atau menggunakan gelaran isteri (Datin, Datin Paduka, Puan Sri).</p>' +
        '<div class="tut-kotak"><b>Anggapan:</b> semua nama, angka dan syarat ialah rekaan simulasi. Gelaran sebenar dikurniakan oleh Sultan atau Yang di-Pertua Negeri, bukan parti atau kerajaan.</div>' },
      { id: 'aset', tajuk: 'Aset, Peruntukan & Jawatan Luar Parti', html:
        '<h3>Aset, Peruntukan &amp; Jawatan Luar Parti</h3><h4>Aset dan sewa</h4><p>Hartanah di tab <b>👤 Profil</b>, bahagian <b>💰 Harta</b> memberi <b>sewa 0.9% daripada harga sebulan</b> ke Dana peribadi, ditolak penyelenggaraan 0.5% sebulan. Sewa dikira dalam kekayaan bersih (kena cukai kurungan) dan dipaparkan dalam pratonton Bulan Seterusnya. Media dan kenderaan tidak memberi sewa.</p>' +
        '<ul><li><b>Rumah teres</b> RM 40,000: sewa RM 360, +2 IP.</li><li><b>Rumah banglo</b> RM 100,000 (hanya melalui naik taraf): sewa RM 900, +4 IP.</li><li><b>Kompleks perniagaan</b> RM 250,000 (hanya melalui naik taraf): sewa RM 2,250, +8 IP.</li><li><b>Wisma Pejabat</b> RM 120,000: sewa RM 1,080, +6 IP (berasingan daripada rantai naik taraf).</li></ul>' +
        '<p>Naik taraf: anda bayar beza harga dan aset lama diganti (tiada jualan 80%). Naik taraf boleh dibatalkan dengan Undo.</p><h4>Peruntukan Kawasan</h4><p>ADUN, Ahli Parlimen dan Menteri menerima peruntukan bulanan yang berasingan daripada Dana peribadi. Belanjakan di tab Tindakan melalui <b>📮 Keluhan Rakyat</b> (selesaikan, bawa sebagai usul atau abaikan) dan <b>🎪 Aktiviti Rakyat</b>. Baki hangus setiap Januari.</p><h4>Jawatan GLC</h4><p>Selepas pilihan raya, kad <b>🏢 Jawatan GLC</b> dibuka untuk melobi jawatan syarikat berkaitan kerajaan (nama rekaan): pilih syarikat, kemudian jawatan (Pengerusi, Ahli Lembaga, Pengarah). Ganjaran bulanan dalam Dana dan IP, tetapi Risiko Konflik Kepentingan dan Audit SPRM naik setiap bulan dan boleh menyebabkan pemecatan. Tamat jika anda menjadi Menteri atau EXCO.</p><h4>Jawatan Komuniti</h4><p>Kad <b>🧭 Jawatan Komuniti</b> boleh dilobi pada bila-bila masa: Masjid &amp; PIBG, Persatuan Sukan, Majlis PBT, Belia &amp; Mahasiswa dan Agensi Berpendapatan Tinggi. Setiap jawatan ada syarat peringkat parti, umur atau kerusi. Maksimum 3 jawatan serentak, tempoh 3 tahun. Jawatan bergaji tinggi (Sukan Kebangsaan, PBT, Agensi) tidak boleh bersama Menteri/EXCO atau GLC.</p>' +
        '<div class="tut-kotak"><b>Anggapan:</b> semua angka dan nama ialah rekaan simulasi, bukan organisasi atau peraturan sebenar.</div>' },
      { id: 'negeri-bp', tajuk: 'Badan Perhubungan Negeri', html:
        '<h3>Badan Perhubungan Negeri</h3>' +
        '<h4>Paparan dan struktur</h4>' +
        '<p>Senarai Pengerusi, AJK dan ahli wajib dipaparkan dalam <b>Struktur Organisasi</b> (tab Induk atau sayap anda); nama bahagian pemimpin NPC diambil secara rawak daripada bahagian sebenar dalam negeri anda (Wilayah Persekutuan dikira satu negeri). Peringkat negeri <b>tiada pengundian</b>. Blok negeri hanya memaparkan Pengerusi (Ketua sayap negeri) dan AJK; jika anda Presiden atau Ketua sayap pusat, senarai <b>semua negeri</b> berada di bawah <b>Peringkat Pusat</b>.</p>' +
        '<p>UMNO <b>tiada cawangan di Sarawak</b>, jadi tiada lantikan bagi negeri itu.</p>' +
        '<h4>Pelantikan Pengerusi</h4>' +
        '<p>Selepas PAU (bulan 9 tahun pemilihan), <b>Presiden melantik</b> Pengerusi Badan Perhubungan negeri daripada Ketua-Ketua Bahagian; hanya <b>Ketua Bahagian</b> layak.</p>' +
        '<p>Selepas keputusan pemilihan Bahagian, satu pop-up menawarkan <b>Lobi Presiden</b> (Mengadap, Lobi MKT, Sumbangan, atau Laporan Prestasi: kos dan risiko berbeza) untuk menaikkan <b>Kedekatan</b>. Anda juga boleh guna <b>Dekati Presiden</b> (2 AP, RM1,500, maks 2 kali sebulan).</p>' +
        '<p>Jika anda <b>Presiden</b>, anda melantik Pengerusi bagi <b>semua negeri</b> (bulan 9 tahun pemilihan): pilih calon dalam setiap negeri atau tekan <b>Lantik semua negeri secara automatik</b>; senarai penuh ada dalam Struktur.</p>' +
        '<p>Jika dilantik, anda menjadi <b>ahli MKT ex-officio</b>, melantik AJK, dapat bonus bulanan serta tindakan <b>Lawatan Negeri, Kenyataan Media, Syor Calon dan Runding Kerusi BN</b>.</p>' +
        '<h4>Negeri kecil dan Wilayah Persekutuan</h4>' +
        '<p><b>Negeri kecil</b> (6 bahagian atau kurang, cth Perlis, Melaka): semua Ketua Bahagian menjadi ahli wajib dan anda melantik Setiausaha, Bendahari, Ketua Penerangan dan AJK dari luar (Ketua Sayap, Tokoh, Naib Ketua Bahagian).</p>' +
        '<p>Kuala Lumpur, Putrajaya dan Labuan digabung sebagai <b>Wilayah Persekutuan</b>.</p>' +
        '<h4>Pemecatan dan sayap</h4>' +
        '<p>Anda boleh digugurkan jika sokongan Perwakilan jatuh di bawah 25% atau kalah pilihan raya. Jika anda Presiden, anda memilih Pengerusi negeri anda.</p>' +
        '<p><b>Sayap</b> (Pemuda, Puteri, Wanita) mengikut mekanik yang sama: <b>Ketua Sayap Pusat</b> melantik <b>Ketua Sayap Negeri</b> daripada Ketua Sayap Bahagian, dengan lobi, AJK, negeri kecil dan kuasa yang serupa (ex-officio dikira pangkat 6). Lihat kad di tab Pemilihan.</p>' },
      { id: 'media', tajuk: 'Media Digital & Sidang Media', html:
        '<h3>Penerangan &amp; Media Digital</h3><p>Pemegang jawatan parti, wakil rakyat dan pemegang jawatan kerajaan mempunyai kad <b>📡 Media &amp; Imej</b> di tab Tindakan: <b>Imej Awam</b> (makin tinggi makin baik), <b>Sokongan Belia</b>, <b>Pertahanan Digital</b> dan <b>Kesedaran Manifesto</b>. Semasa kempen PRU / PRK, Imej Awam menambah atau menolak sokongan permulaan sehingga 3 mata, dan Sokongan Belia sehingga 3 mata di kerusi bandar (2 di kerusi campuran).</p>' +
        '<h4>Skuad Penerangan Digital</h4><p>Peruntukkan Dana pada tiga peringkat: <b>Asas</b> (RM 1,000, kesan ×0.6), <b>Sederhana</b> (RM 2,500, ×1) atau <b>Besar</b> (RM 5,000, ×1.6). Kesan juga bergantung pada kredibiliti kenyataan anda (mengikut Integriti Parti, ×0.6 hingga ×1.2). Setiap tugas perlu berehat beberapa bulan selepas digunakan.</p><ul><li><b>Persetujuan Naratif / Penjelasan Isu</b>: kenyataan media berfakta untuk menurunkan persepsi negatif (rehat 2 bulan).</li><li><b>Kempen Infografik &amp; Pencapaian Parti</b>: menaikkan sokongan pengundi muda (rehat 2 bulan).</li><li><b>Gelombang Komuniti Digital</b>: hanya semasa musim pilihan raya; menaikkan kesedaran manifesto dan, semasa kempen, sokongan pengundi di kawasan anda (rehat 1 bulan).</li></ul>' +
        '<p>Imej Awam pulih perlahan setiap bulan tetapi jatuh jika rekod disiplin buruk, Integriti Parti rendah atau Risiko SPRM tinggi. Pada 30 ke bawah, akar umbi dan reputasi mula merosot. Hanya satu kitaran berita berlaku sebulan (sidang media, krisis tular atau acara media).</p>' +
        '<h4>Sidang Media &amp; Temu Bual</h4><p>Sidang Media Rasmi, Temu Bual TV atau Siaran Langsung Dalam Talian muncul secara rawak (lebih kerap jika persepsi negatif tinggi atau musim pilihan raya). Anda menjawab 3 soalan wartawan:</p><ul><li><b>Berfakta &amp; Diplomatis</b>: IP dan Integriti Parti naik; paling berkesan untuk soalan teknikal/dasar.</li><li><b>Populis &amp; Lantang</b>: IP dan akar umbi naik drastik tetapi Stress +4 dan berisiko <b>perdebatan terbuka</b> (persepsi negatif +12%, Integriti Parti -4, reputasi -2); paling berkesan untuk soalan emosi/kontroversi.</li></ul><p>Sidang yang diabaikan menaikkan persepsi negatif dan menurunkan Integriti Parti.</p>' +
        '<div class="tut-kotak"><b>Anggapan:</b> \'Dana\' ialah dana pemain; semua angka ialah penyeimbang simulasi, bukan data sebenar.</div>' },
      { id: 'v12', tajuk: 'Kempen, Krisis Tular & Kabinet', html:                // v13.0
        '<h3>Kaji Selidik &amp; Bilik Gerakan</h3><p>Semasa kempen PRU/PRN, di bawah butang tindakan kempen ada dua panel yang boleh dibuka. <b>📊 Kaji Selidik Pilihan Raya</b> menunjukkan unjuran undi, status kerusi (<b>Selamat</b>, <b>Marginal/Sengit</b> atau <b>Ketinggalan</b>), pengundi atas pagar dan kecenderungan mengikut demografi. Setiap tindakan kempen mengurangkan pengundi atas pagar dan mengecilkan margin ralat, dan anda diberi amaran jika kerusi menjadi sengit. <b>🎯 Bilik Gerakan (War Room)</b> membahagikan kawasan anda kepada 5 zon (Daerah Mengundi atau DUN). Hantar jentera ke sesuatu zon (−12 tenaga jentera, −RM 1,200, maksimum 2 kali sehari) untuk menaikkan sokongan tempatan dan menangkis serangan lawan di zon tentangan tinggi. Jika tenaga jentera habis, <b>keletihan kempen</b> naik dan semua tindakan kempen kurang berkesan; Rehat memulihkannya. Semua angka ialah andaian permainan.</p><h3>Krisis Tular &amp; Pertahanan Digital</h3><p>Sebagai pemegang jawatan atau wakil rakyat, anda mungkin diserang <b>fitnah tular</b> di media sosial (video disunting, dokumen palsu, akaun palsu dan lain-lain; semuanya rekaan). Popup muncul dengan tiga pilihan: <b>Lancar Kontra-Naratif</b> (mahal, peluang berjaya tinggi, tetapi berisiko didedahkan sebagai kempen berbayar), <b>Sidang Media Terbuka</b> (1 AP, peluang bergantung pada Integriti Parti, berisiko silap cakap) atau <b>Diam</b> (percuma, tetapi Imej Awam dan Sokongan Belia jatuh). Krisis yang tidak dijawab sebelum bulan depan dikira sebagai diam; semasa kempen, ia menjejas sokongan pengundi setiap hari. Hanya <b>satu kitaran berita</b> berlaku sebulan; krisis baharu ditangguh jika sidang media atau krisis lain sudah berlaku. Kad <b>📡 Media &amp; Imej</b> di tab Tindakan menghimpunkan Imej Awam, Sokongan Belia dan Pertahanan Digital (latih pasukan untuk mengurangkan peluang dan kesan krisis).</p><h3>Jemaah Menteri &amp; Isu Semasa</h3><p>Jika anda menjadi <b>Perdana Menteri</b>, kad <b>🏛️ Bentuk Jemaah Menteri</b> di tab Tindakan membolehkan anda memilih menteri bagi portfolio utama sambil mengimbangi kecekapan, kesetiaan, kuota rakan gabungan dan wakil Sabah dan Sarawak; anda boleh merombak kabinet kemudian. Pemain lain dalam kerajaan boleh melihat senarai penuh Jemaah Menteri. Dari semasa ke semasa, satu <b>📰 Isu Semasa</b> muncul (contohnya harga beras atau royalti minyak); nyatakan pendirian anda sebelum bulan depan. Kesan berbeza mengikut sama ada parti anda dalam kerajaan atau pembangkang, dan wartawan mungkin bertanya semula tentang pendirian anda dalam sidang media. Semua nama dan senario ialah rekaan.</p>' },
      { id: 'integriti', tajuk: 'Integriti, Whip & Audit SPRM', html:
        '<h3>Integriti &amp; Disiplin Parti</h3><p>Wakil rakyat dan pemegang jawatan kerajaan mempunyai kad <b>⚖️ Integriti &amp; Disiplin Parti</b> di tab Tindakan dengan dua meter: <b>Integriti Parti</b> dan <b>Kepatuhan Whip</b>. Integriti di atas 80% menambah sokongan akar umbi sedikit setiap bulan; di bawah 30% ia menyusutkannya. Semua meter integriti dikumpul di tab <b>Harta › ⚖️ Integriti</b>.</p>' +
        '<h4>Arahan Parti (Whip)</h4><ul><li>Pada bulan sidang Dewan (3, 7, 10), parti mengarahkan anda menyokong sesuatu dasar. <b>Patuh</b>: Whip, Integriti dan akar umbi naik (dasar yang memakmurkan rakyat memberi ganjaran lebih besar; dasar kontroversi menurunkan akar umbi sedikit).</li><li><b>Tentang</b>: Lembaga Disiplin mengeluarkan <b>amaran rasmi</b> (dicatat dalam rekod disiplin). Anda boleh <b>Patuh &amp; Terima Teguran</b> (Integriti, Whip, sokongan pimpinan dan reputasi pulih) atau <b>Ingkar Arahan Parti</b>: berisiko <b>digantung</b> atau <b>dipecat</b> (kira-kira 45%).</li><li>Jika <b>dipecat</b> semasa memegang kerusi, anda menjadi <b>Ahli Politik Bebas</b>: kerusi Ahli Parlimen/ADUN <b>kekal sehingga PRU</b> (Perkara 49A), tetapi jawatan Kabinet/EXCO hilang. Rayuan mengikut peraturan sedia ada.</li></ul>' +
        '<h4>Risiko SPRM &amp; Audit SPRM</h4><p>Semua salah laku kerajaan dan kewangan dikumpul dalam satu meter <b>Risiko SPRM</b> (0-100) dengan pecahan sumber: rasuah, aset disembunyikan, jalan pintas kerajaan, konflik GLC / sampingan. Risiko susut 1 mata sebulan. Lembaga Disiplin parti hanya mengendalikan salah laku dalam parti (politik wang pemilihan, fitnah, ingkar whip).</p><ul><li><b>40+</b>: surat permintaan maklumat (sekali setahun). Beri kerjasama (1 AP, Risiko -10) atau lewatkan (Risiko +5).</li><li><b>60+</b>: satu <b>Audit SPRM</b>: bayar cukai dielak + denda dan yuran audit ikut jawatan. Kerjasama penuh: Risiko -25, Integriti Parti +8, tiada audit baharu selama 12 bulan. Enggan atau tidak menjawab: Risiko +15, Reputasi -5.</li><li><b>75+ atau ada bukti rasuah</b>: siasatan, reman, didakwa, bicara dan keputusan. Parti ikut mahkamah: didakwa = keahlian digantung, bersalah = dipecat, bebas = dipulihkan.</li></ul>' +
        '<div class="tut-kotak"><b>Anggapan:</b> semua angka ialah penyeimbang simulasi, bukan data sebenar. Sistem ini disambung kepada Tataetika dan Lembaga Disiplin sedia ada.</div>' },
      { id: 'krisis', tajuk: 'Krisis & Dilema Kepimpinan', html:
        '<h3>Krisis &amp; Dilema Kepimpinan</h3><p>Pemegang jawatan kerap menghadapi <b>krisis politik</b>. Setiap kali bulan bertukar (selepas sekurang-kurangnya 2 bulan sejak krisis terakhir) ada <b>35%</b> peluang satu pop-up krisis muncul. Ahli Biasa tidak menghadapi krisis jenis ini.</p>' +
        jadual([['Krisis', 'Lebih kerap jika'], ['Pemberontakan Akar Umbi', 'Sokongan akar umbi rendah atau Stress tinggi'], ['Isu Kebocoran Dana', 'Dana anda banyak'], ['Sabotaj Musuh Politik', 'IP tinggi'], ['Kontroversi Kenyataan Media', 'IP tinggi'], ['Skandal Orang Kanan', 'Sama rata']]) +
        '<h4>Peristiwa khas sayap</h4><p>Pemain laluan <b>Pemuda</b>, <b>Puteri</b> atau <b>Wanita</b> mendapat peristiwa rawak yang khusus kepada isu sayap masing-masing (contoh: siswazah menganggur dan pekerja gig untuk Pemuda; aduan gangguan, geran usahawan dan kesihatan mental untuk Puteri; penjagaan warga emas, harga barang dapur dan saringan kesihatan untuk Wanita). <b>Ketua Sayap</b> pada mana-mana peringkat turut berdepan <b>krisis khas sayap</b>: himpunan belia hampir tidak terkawal (Pemuda), tuntutan kuota calon dan ancaman boikot (Puteri), dan ahli senior yang kecewa (Wanita). Pemain laluan Utama tidak menerimanya.</p><h4>Pilihan &amp; akibat</h4><ul><li>Setiap krisis ada 2 hingga 3 pilihan. Klik terus pada kad pilihan.</li><li>Kesan: <b>IP</b>, <b>Dana</b>, <b>AP</b>, <b>Reputasi</b>, <b>Stress</b> dan <b>sokongan akar umbi / AJK / Ketua Cawangan / Perwakilan</b>.</li><li>Pilihan bertanda <i>(berisiko)</i> menentukan hasil secara rawak. Ada pilihan tanpa kos, tetapi biasanya mahal dari segi sokongan.</li><li>Sesetengah pilihan menjejaskan <b>Modal Sosial</b> atau menambah risiko aduan Tataetika.</li><li>Jika anda tutup pop-up tanpa memilih, krisis kekal menunggu keputusan anda.</li></ul>' +
        '<div class="tut-kotak"><b>Petua:</b> jaga Stress dan sokongan akar umbi supaya krisis tidak berganda. Krisis akar umbi, cemburu dan sabotaj akibat Stress tinggi (lihat tab Stress &amp; Kesihatan) juga dikira sebagai krisis.</div>' },
      { id: 'hayat', tajuk: 'Umur & Kesihatan', html:
        '<h3>Umur &amp; Penamat Kerjaya</h3><p>Anda memilih umur permulaan semasa pendaftaran (18 hingga 60 tahun). Umur dipaparkan pada profil dan bertambah <b>1 tahun</b> setiap kali Bulan 12 selesai dan tahun bertukar.</p>' +
        '<h4>Risiko kesihatan</h4><p>Pada setiap pertukaran tahun, permainan menyemak kesihatan anda. Risiko meningkat <b>beransur-ansur</b> mengikut usia:</p>' +
        jadual([['Usia', 'Risiko tamat kerjaya setahun (anggaran)'], ['Bawah 45', 'Tiada'], ['50', 'kira-kira 0.5%'], ['60', 'kira-kira 1.3%'], ['70', 'kira-kira 3.2%'], ['80', 'kira-kira 8%'], ['90', 'kira-kira 20%'], ['100', 'Tamat pasti']]) +
        '<p>Jika berlaku, kerjaya tamat sama ada kerana <b>meninggal dunia</b> atau <b>bersara paksa atas nasihat doktor</b>.</p>' +
        '<h4>Legacy Summary</h4><p>Apabila kerjaya tamat, skrin rumusan memaparkan umur terakhir, tempoh berkhidmat, jawatan tertinggi, sokongan akar umbi terakhir, status disiplin, gaya kepimpinan, IP dan reputasi. Ia juga memaparkan <b>rekod pilihan raya</b> (berapa kali bertanding, menang dan kalah, termasuk PRK), kerusi ADUN/Ahli Parlimen yang pernah dimenangi, kerusi semasa dan jawatan kerajaan (Menteri/EXCO). Rekod bersandarkan 10 pertandingan terakhir.</p><h4>Gelaran Politik</h4><p>Anda dianugerahkan sehingga empat gelaran secara automatik berdasarkan prestasi, contohnya <b>Presiden Parti</b>, <b>Menteri / EXCO</b> (pernah memegang portfolio kerajaan), <b>Tokoh Pusat</b>, <b>Wakil Rakyat</b> (pernah menang kerusi ADUN atau Parlimen), <b>Pemimpin Bahagian</b>, <b>Tokoh Veteran</b> (65 tahun ke atas dan berkhidmat sekurang-kurangnya 10 tahun), <b>Pemimpin Akar Umbi</b> (sokongan akar umbi 70% ke atas), <b>Pemimpin Berintegriti</b>, <b>Politikus Kontroversial</b> (banyak hukuman disiplin atau digantung/dilarang/dipecat), <b>Penyatu Parti</b> dan <b>Pejuang Gigih</b>.</p><p>Anda juga boleh menamatkan kerjaya lebih awal dengan butang <b>Bersara</b> di bahagian atas dashboard. Rumusan dan gelaran dipaparkan seperti biasa. Berbeza daripada <b>Reset</b>, yang memadam semuanya tanpa rumusan.</p><p>Tekan <b>Main Semula</b> untuk memulakan kerjaya politik baharu bermula umur 18 tahun.</p>' +
        '<div class="tut-kotak">Selepas 60 tahun, anda menerima <b>pemeriksaan kesihatan tahunan</b> yang memaparkan tahap risiko tahun depan. Pemain yang bermula pada usia lebih tinggi mempunyai masa lebih singkat untuk mencapai jawatan Pusat. Angka ini ialah angka permainan, bukan statistik perubatan.</div>' },
      { id: 'disiplin', tajuk: 'Tataetika & Disiplin', html:
        '<h3>Tataetika &amp; Disiplin</h3><p>Setiap kempen bersih, kelabu atau kotor. Kempen bersih membina <b>Modal Sosial</b> (menambah kekuatan undi); kempen kotor memberi mata pantas tetapi menaikkan <b>risiko dilaporkan</b>.</p>' +
        '<h4>Proses</h4><ol><li>Aduan kepada Jawatankuasa Disiplin (Fasal 20.5).</li><li>Pendengaran: anda memilih pembelaan, akur atau membawa ke mahkamah.</li><li>Keputusan: amaran, gantung, dilarang bertanding atau dipecat (Fasal 20.10).</li></ol>' +
        jadual([['Hukuman', 'Kesan dalam permainan'],
          ['Amaran', 'Dicatat dalam rekod; kesalahan seterusnya lebih berat'],
          ['<b>Gantung</b>', 'Status <b>Ahli (Digantung)</b>. <b>Semua jawatan dilucutkan serta-merta</b> dan tidak dipulangkan. Tidak boleh mencalon, mengundi, bertanding atau berkempen, dan tidak boleh guna AP untuk tugas rasmi jawatan. Tamat selepas 12 bulan (angka permainan)'],
          ['Dilarang bertanding', 'Tidak boleh bertanding jawatan selama 36 bulan; masih boleh berkhidmat dan menjadi perwakilan'],
          ['Dipecat', 'Semua jawatan hilang; rayuan selepas 3 tahun (Fasal 20.12.2)']]) +
        '<div class="tut-kotak">Ahli yang hanya <b>dalam siasatan</b> masih mempunyai hak penuh (Fasal 6.2.4). Hak hanya terjejas selepas hukuman dikenakan (Fasal 6.3.4).</div>' },
      { id: 'kepimpinan', tajuk: 'Gaya Kepimpinan', html:
        '<h3>Gaya Kepimpinan</h3><p>Kad <b>Gaya Kepimpinan Anda</b> (tab Pemilihan) menilai cara anda bermain: jawatan dipegang, kesetiaan, Modal Sosial dan rekod disiplin. Ia berubah mengikut tindakan anda.</p>' },
      { id: 'acara', tajuk: 'Acara Rawak', html:
        '<h3>Pengurusan Acara Rawak</h3><p>Pop-up acara muncul <b>kira-kira 70%</b> pada pergantian bulan, dan <b>15%</b> selepas tindakan akar umbi (maksimum 2 sebulan). Hanya satu acara pada satu masa.</p>' +
        '<h4>Jenis acara</h4><ul><li><b>Isu cawangan</b>: dana program kering, keahlian tertunggak, pertikaian AJK.</li><li><b>Projek</b>: program kebajikan, Sukaneka Pemuda, Konvensyen Puteri, Kursus Kepimpinan.</li><li><b>Isu tempatan</b>: banjir (lebih kerap Nov–Feb), kebakaran, jalan berlubang.</li><li><b>Politik</b>: fitnah media sosial, tawaran penaja, temu bual.</li></ul>' +
        '<h4>Cara memilih</h4><ul><li><b>Pilihan Dana</b>: mahal tetapi kesan besar dan pasti.</li><li><b>Pilihan AP</b>: murah, kesan sederhana.</li><li><b>Abaikan</b>: percuma, tetapi sering mengurangkan IP atau kesetiaan.</li><li>Pilihan bertanda <i>berisiko</i> mempunyai hasil rawak.</li></ul>' +
        '<div class="tut-kotak"><b>Petua:</b> simpan sedikit Dana untuk acara banjir pada hujung tahun. Jika anda menutup pop-up tanpa memilih, acara kekal menunggu dalam bar di dashboard dan boleh dibuka semula.</div>' },
      { id: 'rival', tajuk: 'Pencabar & Lawan', html:                          // v14.53 (sistem v14.50)
        '<h3>Pencabar Utama</h3><p>Kad <b>Pencabar Utama</b> di tab Pemilihan menunjukkan lawan bagi setiap peringkat jawatan anda (Cawangan, Sayap, Bahagian, Pusat). Kekuatan pencabar naik menjelang musim pemilihan peringkat itu dan bergantung pada kesetiaan utama peringkat tersebut (contohnya akar umbi di Cawangan, AJK dan perwakilan di Bahagian).</p>' +
        '<h4>Personaliti pencabar</h4><ul><li><b>🧩 Penyusun</b>: melobi AJK dan perwakilan.</li><li><b>📢 Populis</b>: menjalankan program akar umbi.</li><li><b>🐍 Pemfitnah</b>: menyebar cerita buruk tentang anda.</li></ul>' +
        '<h4>Tindak balas (sekali sebulan bagi setiap pencabar)</h4><ul><li><b>🤝 Rangkul</b>: 3 AP dan RM 2,000; kekuatan pencabar -10 dan peluang kecil dia berundur.</li><li><b>🗂️ Dedah rekod</b>: 2 AP; kekuatan -8 tetapi Risiko Etika +5.</li><li><b>🎯 Lawan di lapangan</b>: 2 AP; kekuatan -3 dan kesetiaan utama peringkat itu +4.</li></ul>' +
        '<div class="tut-kotak"><p><b>Anggapan:</b> semua angka ialah penyeimbang simulasi. Pencabar baharu dijana selepas tahun pemilihan.</p></div>' },
      { id: 'simpanan', tajuk: 'Simpanan & Sandaran', html:                     // v14.53 (sistem v14.52)
        '<h3>Simpanan &amp; Sandaran</h3><p>Permainan disimpan automatik dalam pelayar ini selepas setiap tindakan. Data pelayar boleh dipadam (mod peribadi, pembersihan data, pelayar dalam aplikasi seperti Instagram), jadi satu-satunya perlindungan sebenar ialah <b>sandaran di luar pelayar</b>.</p>' +
        '<ul><li><b>🛡️ Kesihatan Simpanan</b> (Menu, bahagian Pindah Career): status 🟢 / 🟠 / 🔴, sandaran terakhir, storan kekal, sandaran dalaman dan saiz storan. Titik 🟠 / 🔴 pada butang Menu bermaksud anda perlu membuat sandaran.</li>' +
        '<li><b>📋 Salin Kod Simpanan</b> atau <b>⬇️ Muat Turun Fail</b>: kod dan fail membawa watak, acara, tutorial dan pingat watak ini.</li>' +
        '<li>Selepas setiap PRU, jika tiada sandaran dalam penggal itu, permainan mengingatkan anda sekali.</li>' +
        '<li>Jika simpanan gagal (storan penuh atau disekat), jalur merah muncul di atas papan pemuka. Eksport sandaran segera.</li></ul>' },
      { id: 'lanjutan', tajuk: 'Panduan Lanjutan', html: panduanLanjutan(p) },     // v14.53: langkah tutorial lanjutan (petua)
      { id: 'soalan', tajuk: 'Soalan Lazim', html:
        '<h3>Soalan Lazim</h3><h4>Mengapa saya tidak boleh mula Mesyuarat Perwakilan Bahagian?</h4><p>Anda mesti menjadi perwakilan atau pemegang jawatan yang layak, dan bulan semasa mesti 7. Mandat perwakilan tahun lalu sudah luput. Semak kad Kelayakan Perwakilan di tab Mesyuarat.</p>' +
        '<h4>Bagaimana AP bertambah?</h4><p>Setiap bulan baharu AP bertambah mengikut kesukaran: Mudah 7, Biasa 6, Hardcore 5. Pemegang kerusi mendapat bonus: ADUN, MP dan EXCO Negeri +1, Menteri ke atas +2. Baki yang tidak digunakan dibawa ke bulan berikutnya sehingga had 25 AP (Hardcore 18). Jika AP sudah penuh, tambahan bulan itu hilang, jadi gunakan AP sebelum mencapai had.</p>' +
        '<h4>Jawatan saya dicabar. Apa perlu dibuat?</h4><p>Cabaran muncul apabila Sokongan Akar Umbi pemegang jawatan jatuh di bawah 40%. Pencabar akan bertanding menentang anda apabila jawatan itu dipertahankan dalam pemilihan, dan menguatkan calon lawan (+5, atau +8 jika sokongan di bawah 25%). Pertandingan itu ditanda <b>Dicabar</b> di tab Pemilihan. Cabaran tamat jika anda menang mempertahankan jawatan, jika anda kalah, jika jawatan itu luput, atau jika Sokongan Akar Umbi pulih ke 55% sehingga pencabar berundur.</p>' +
        '<h4>Mengapa IP saya naik makin perlahan?</h4><p>Pertambahan IP dikurangkan apabila IP anda sudah tinggi. Ini menjadikan jawatan Pusat benar-benar sukar dicapai.</p>' +
        '<h4>Isu Tempatan: cara menyelesaikannya</h4><p>Isu dicatat melalui <b>Sembang Warung</b> dan dipaparkan di panel Isu Tempatan dashboard. Ada dua cara menyelesaikannya: (1) bawa isu itu sebagai <b>usul dalam Persidangan Tahunan Cawangan</b> dan usul itu <b>lulus</b> (Akar Umbi +3); (2) <b>majukan janji manifesto</b> yang berkaitan hingga 60% (jalan raya &amp; air untuk isu jalan, air, longkang, lampu jalan dan dewan; biasiswa &amp; kerja belia; klinik &amp; warga emas untuk bantuan kebajikan; kawal harga barang). Isu yang selesai ditanda ✓ dan dicoret. Jika usul ditolak, isu kekal dan boleh dibawa semula pada mesyuarat berikutnya.</p>' +
        '<h4>Mengapa saya tidak boleh melobi jawatan komuniti atau GLC?</h4><p>Semak sebab di bawah butang yang dikunci: peringkat jawatan parti, umur, kerusi, IP atau Dana tidak cukup, had 3 jawatan komuniti, atau lobi gagal baru-baru ini (tunggu 6 bulan). Jawatan bergaji tinggi tidak boleh bersama Menteri/EXCO atau GLC.</p>' +
        '<h4>Bagaimana cara berpindah ke cawangan lain?</h4><p>Buka tab Profil, cari kad <b>🏠 Pindah Cawangan</b> dan tekan butang. Jika butang dikunci, semak senarai syarat di kad itu. Kos RM 2,000, 3 AP dan IP -30%; jawatan Cawangan dan Bahagian hilang.</p>' +
        '<h4>Dari mana pendapatan sewa saya datang?</h4><p>Daripada hartanah di tab Profil, bahagian Harta (Rumah teres, Rumah banglo, Kompleks perniagaan, Wisma Pejabat). Sewa 0.9% sebulan masuk Dana peribadi dan dipaparkan dalam pratonton Bulan Seterusnya.</p>' +
        '<h4>Mengapa nama pemimpin ada Datin, Datin Paduka atau Puan Sri?</h4><p>Pemimpin NPC perempuan boleh menggunakan gelaran isteri penerima kurniaan, selain Dato\' atau Tan Sri sendiri. Gelaran ikut tahap jawatan dan ialah rekaan simulasi.</p>' +
        '<h4>Kemas kini permainan</h4><p>Permainan mengambil versi terkini secara automatik setiap kali dibuka. Jika anda membiarkannya terbuka lama (terutama di telefon), bar <b>Versi baharu tersedia</b> muncul di bawah skrin; tekan <b>Muat semula</b>. Kemajuan anda disimpan dalam pelayar dan tidak hilang.</p>' +
        '<h4>Boleh saya main beberapa watak?</h4><p>Boleh. Menu utama mempunyai <b>Simpanan permainan</b> dengan 5 slot. Setiap slot menyimpan satu watak lengkap (profil, acara dan tutorial). Pilih <b>Main</b> untuk meneruskan sesuatu watak, <b>Watak baharu</b> pada slot kosong, atau <b>Padam</b> untuk mengosongkan slot. Simpanan disimpan dalam pelayar dan peranti ini sahaja.</p>' +
        '<h4>Boleh pindah career dari fon ke laptop?</h4><p>Boleh, tanpa akaun. Buka <b>Menu</b>, bahagian <b>Pindah Career ke Peranti Lain</b>. Di peranti asal tekan <b>Salin Kod Simpanan</b> (atau <b>Muat Turun Fail</b>). Di peranti baharu tekan <b>Import Simpanan…</b>, tampal kod atau pilih fail, kemudian <b>Import &amp; Main</b>. Watak dimuat ke slot kosong dan watak sedia ada tidak diganti; jika semua slot penuh, pilih slot untuk diganti. Pemindahan ini manual: jika anda bermain lagi di satu peranti, eksport semula untuk peranti lain. Kod mengandungi seluruh career anda, jadi jangan kongsi dengan orang yang tidak dipercayai.</p>' +
        '<h4>Di mana saya boleh semak kesan tindakan lama?</h4><p>Ketik pil <b>🔔 Notifikasi</b> di kiri bawah, kemudian <b>Lihat semua</b> untuk Log Aktiviti: 50 tindakan terakhir dengan tapis IP, Dana, Pilihan raya dan Kabinet.</p>' +
        '<h4>Mengapa permainan saya tamat?</h4><p>Kerjaya tamat jika kesihatan merosot pada usia lanjut (meninggal atau bersara paksa), atau apabila anda mencapai usia 100 tahun. Lihat topik Umur &amp; Kesihatan.</p>' +
        '<h4>Apa itu tahap kesukaran dan pencabar?</h4><p>Dipilih semasa daftar dan <b>dikunci</b>. <b>Mudah</b>: stress &minus;25%, perbelanjaan &minus;20%, pencabar pasif. <b>Biasa</b>: seimbang, pencabar berkempen menjelang musim pemilihan. <b>Hardcore</b>: stress +40%, perbelanjaan +20%, pencabar melobi, memfitnah dan mengagih dana politik untuk memotong sokongan anda. Kos yang tertera pada butang sudah termasuk pelarasan tahap kesukaran. Peruntukan dana kempen pilihan raya ialah pindahan dana, jadi tidak dikenakan pelarasan ini, dan bakinya dipulangkan sepenuhnya. Kad <b>Pencabar Utama</b> di tab Pemilihan menunjukkan meter sokongan pencabar Cawangan, Sayap dan Bahagian, dikemas kini setiap bulan. Pencabar yang kuat menguatkan calon lawan dalam pemilihan. Pemain yang kukuh melambatkan pencabar.</p>' +
        '<h4>Mengapa jawatan saya hilang?</h4><p>Jika anda <b>digantung</b> atau dipecat oleh Jawatankuasa Disiplin, semua jawatan dilucutkan serta-merta. Jika <b>dipecat</b>, lencana anda menjadi <b>Dipecat (Bukan Ahli)</b> dan laluan sayap disembunyikan, kerana anda bukan lagi ahli parti sehingga rayuan diluluskan. Jawatan kerajaan (Menteri, EXCO dan lain-lain) turut dilucutkan. Lihat topik Tataetika &amp; Disiplin.</p>' +
        '<h4>Di mana saya boleh baca Perlembagaan?</h4><p>Tekan butang <b>📜 Perlembagaan</b> di bahagian atas dashboard atau pada menu utama.</p>' +
        '<h4>Bolehkah saya kembali ke bulan sebelumnya?</h4><p>Tidak. Pastikan anda sudah berpuas hati sebelum menekan butang bulan seterusnya.</p>' +
        '<h4>Kemajuan saya hilang?</h4><p>Kemajuan disimpan dalam pelayar ini sahaja dan boleh hilang jika data pelayar dipadam. Semak kad <b>🛡️ Kesihatan Simpanan</b> di Menu dan eksport sandaran (kod atau fail) dengan kerap. Butang Reset memadam semuanya.</p>' +
        '<p style="margin-top:14px"><button type="button" class="tut-btn tut-btn--emas" data-tut-ulang="1">▶ Ulang Tutorial Interaktif</button></p>' }
    ];
  }

  var kodeks = null;
  function teksBiasa(html) { var t = doc().createElement('div'); t.innerHTML = html; return (t.textContent || '').toLowerCase(); }

  function bukaBantuan(topikId) {
    var d = doc();
    if (!d || !d.body) { return false; }
    suntikCSS();
    if (!kodeks) { binaKodeks(); }
    kodeks.fokusAsal = d.activeElement;
    kodeks.nod.classList.add('is-open');
    kodeks.nod.setAttribute('aria-hidden', 'false');
    kodeks.topik = topikTopik(profilSemasa());
    kodeks.cari.value = '';
    pilihTopik(topikId || kodeks.semasa || 'panduan');
    kodeks.cari.focus();
    return true;
  }

  function tutupBantuan() {
    if (!kodeks || !kodeks.nod.classList.contains('is-open')) { return; }
    kodeks.nod.classList.remove('is-open'); kodeks.nod.setAttribute('aria-hidden', 'true');
    var f = kodeks.fokusAsal; if (f && f.focus) { try { f.focus(); } catch (e) { /* abaikan */ } }
  }

  function pilihTopik(id) {
    var k = kodeks, ada = k.topik.filter(function (t) { return t.id === id; })[0] || k.topik[0];
    k.semasa = ada.id;
    Array.prototype.forEach.call(k.nav.children, function (b) { b.classList.toggle('is-on', b.getAttribute('data-topik') === ada.id); b.setAttribute('aria-current', b.getAttribute('data-topik') === ada.id ? 'true' : 'false'); });
    k.isi.innerHTML = th(ada.html); k.isi.scrollTop = 0;
  }

  function cariTeks(q) {
    var k = kodeks; q = String(q || '').trim().toLowerCase();
    if (!q) { pilihTopik(k.semasa); return; }
    var padan = k.topik.filter(function (t) { return teksBiasa(th(t.html)).indexOf(q) >= 0 || tj(t.tajuk).toLowerCase().indexOf(q) >= 0; });
    k.isi.innerHTML = padan.length
      ? '<h3>Hasil carian "' + esc(q) + '"</h3>' + padan.map(function (t) { return '<p><button type="button" class="tut-btn" data-topik="' + t.id + '">' + esc(tj(t.tajuk)) + '</button></p>'; }).join('')
      : '<p class="tut-kosong">Tiada hasil untuk "' + esc(q) + '".</p>';
  }

  function binaKodeks() {
    var d = doc();
    var nod = el('div', 'tut-kodeks'); nod.setAttribute('role', 'dialog'); nod.setAttribute('aria-modal', 'true'); nod.setAttribute('aria-label', 'Bantuan dan Codex'); nod.setAttribute('aria-hidden', 'true');
    var panel = el('div', 'tut-panel');
    var kepala = el('header', null, '<h2>📖 Bantuan &amp; Codex</h2>');
    var cari = el('input', 'tut-cari'); cari.type = 'search'; cari.placeholder = 'Cari…'; cari.setAttribute('aria-label', 'Cari dalam bantuan');
    var tutup = el('button', 'tut-btn', '✕'); tutup.type = 'button'; tutup.setAttribute('aria-label', 'Tutup bantuan');
    kepala.appendChild(cari); kepala.appendChild(tutup);
    var nav = el('nav', 'tut-nav'); nav.setAttribute('aria-label', 'Topik bantuan');
    var isi = el('div', 'tut-isi'); isi.setAttribute('tabindex', '0');
    panel.appendChild(kepala); panel.appendChild(nav); panel.appendChild(isi); nod.appendChild(panel);
    d.body.appendChild(nod);
    kodeks = { nod: nod, nav: nav, isi: isi, cari: cari, topik: topikTopik(profilSemasa()), semasa: 'panduan', fokusAsal: null };
    nav.innerHTML = kodeks.topik.map(function (t) { return '<button type="button" data-topik="' + t.id + '">' + esc(tj(t.tajuk)) + '</button>'; }).join('');
    tutup.addEventListener('click', tutupBantuan);
    nod.addEventListener('click', function (ev) {
      if (ev.target === nod) { tutupBantuan(); return; }
      var b = ev.target.closest ? ev.target.closest('[data-topik]') : null;
      if (b) { cari.value = ''; pilihTopik(b.getAttribute('data-topik')); return; }
      if (ev.target.closest && ev.target.closest('[data-tut-ulang]')) { tutupBantuan(); mula({ paksa: true }); }
      var bp = ev.target.closest ? ev.target.closest('[data-tut-petua]') : null;
      if (bp) { setPetua(bp.getAttribute('data-tut-petua') === '1'); kodeks.topik = topikTopik(profilSemasa()); pilihTopik('lanjutan'); return; }   // v14.53
      if (ev.target.closest && ev.target.closest('[data-lat-mula]')) { var LT = root.MyPolitikLatihan; if (LT && LT.mula()) { root.location.assign('dashboard.html'); } else { tutupBantuan(); } }   // v7.13
    });
    cari.addEventListener('input', function () { cariTeks(cari.value); });
    d.addEventListener('nusa:bahasa', function () {                      // v7.62: paparkan semula nav & topik dalam bahasa baharu
      nav.innerHTML = kodeks.topik.map(function (t) { return '<button type="button" data-topik="' + t.id + '">' + esc(tj(t.tajuk)) + '</button>'; }).join('');
      if (nod.classList.contains('is-open')) { if (cari.value) { cariTeks(cari.value); } else { pilihTopik(kodeks.semasa); } }
    });
    d.addEventListener('keydown', function (ev) {
      if (!nod.classList.contains('is-open')) { return; }
      if (ev.key === 'Escape') { ev.preventDefault(); tutupBantuan(); }
      else if (ev.key === 'Tab') {
        var f = Array.prototype.slice.call(nod.querySelectorAll('button,input,[tabindex="0"]')).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) { return; }
        var a = f[0], z = f[f.length - 1];
        if (ev.shiftKey && d.activeElement === a) { ev.preventDefault(); z.focus(); }
        else if (!ev.shiftKey && d.activeElement === z) { ev.preventDefault(); a.focus(); }
      }
    });
  }

  function pasangButang() {
    var d = doc();
    if (!d || d.getElementById('tut-fab')) { return; }
    suntikCSS();
    var b = el('button', 'tut-fab', '?'); b.id = 'tut-fab'; b.type = 'button';
    b.setAttribute('aria-label', 'Buka Bantuan dan Codex'); b.title = 'Bantuan (?)';
    b.addEventListener('click', function () { bukaBantuan(); });
    d.body.appendChild(b);
    d.addEventListener('keydown', function (ev) {                       // pintasan: ? atau F1 di luar medan input
      var t = ev.target, tag = t && t.tagName ? t.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) { return; }
      if (ev.key === '?' && !ov && !(kodeks && kodeks.nod.classList.contains('is-open'))) { ev.preventDefault(); bukaBantuan(); }
    });
  }

  /** Pasang butang (?) dan mulakan tutorial jika pemain baharu. opts: { profil, tangguh (ms, lalai 600) } */
  function init(opts) {
    opts = opts || {};
    var d = doc();
    if (!d) { return false; }
    function jalan() {
      pasangButang();
      var p = opts.profil || profilSemasa();
      if (p && !sudahSelesai(p)) { root.setTimeout(function () { mula({ profil: p }); }, opts.tangguh == null ? 600 : opts.tangguh); }
      var Sv = root.MyPolitikSave, tP = null;                                       // v14.53: petua kontekstual selepas setiap perubahan profil (maksimum satu sebulan)
      if (Sv && Sv.subscribe) { Sv.subscribe(function () { root.clearTimeout(tP); tP = root.setTimeout(cubaPetua, 1500); }); }
      root.setTimeout(cubaPetua, 3000);
    }
    if (d.body) { jalan(); } else { d.addEventListener('DOMContentLoaded', jalan); }
    return true;
  }

  return {
    KEY: KEY, init: init, mula: mula, skip: skip,
    bukaBantuan: bukaBantuan, tutupBantuan: tutupBantuan,
    sudahSelesai: sudahSelesai, reset: reset,
    langkah: langkah, topik: topikTopik, TERAS: TERAS, lanjutan: lanjutan, petuaSeterusnya: petuaSeterusnya, semakPetua: semakPetua, cubaPetua: cubaPetua, setPetua: setPetua
  };
});
