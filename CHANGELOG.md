# Catatan Perubahan

## v16.66 — Prestasi mod EN (baris 213)

- `js/parti.js`: `kini()` membaca seluruh simpanan bagi setiap nod teks. Kini satu kelompok penukaran teks membaca simpanan sekali sahaja (`bekukan`), digunakan oleh pemerhati jenama dan `js/i18n.js` (`kelompok`).
- `js/translations.js`: templat ayat disaring mengikut huruf pertama sebelum dipadankan.
- Ujian pelayar baharu: ujian-laju-en.js (bilangan `JSON.parse` dalam EN mesti hampir sama dengan BM).

## v16.65 — Hidup adik-beradik dan ibu bapa (baris 204, 205), had IP 45

- `js/saudara.js` + `-ui.js`: keputusan umur 18 (ijazah RM 6,000 setahun, kerja, politik), sarjana dan PhD, tukar kerjaya (25 hingga 50 tahun, dua kali), tangga sayap Cawangan bagi ahli politik bawah 36 tahun.
- Sakit tenat (kadar sakit setahun: bawah 40 tahun 0.6%, 40-an 1.6%, 50-an 3%, 60-an 6%; kira-kira separuh meninggal jika tidak dirawat), takziah, cuti berkabung (kos AP separuh sebulan, `p.berkabung`).
- Kes rasuah keluarga, keputusan mahkamah selepas 3 bulan, penjara 2 hingga 6 tahun, pengampunan selepas separuh hukuman, atau guna pengaruh (PM / Menteri: 45% berjaya, Integriti −15, Risiko SPRM +25, 40% bocor dan siasatan dibuka melalui `bukaSiasat`).
- Keputusan yang tidak dijawab diambil sendiri pada bulan berikutnya. Yang meninggal disimpan dalam `keluarga.arwah`.
- Had IP bulanan jawatan 30 kepada 45. Ujian unit: 421; ujian pelayar baharu: ujian-saudara.js.

## v16.64 — Kewangan Parti: hasil jualan barangan (baris 206)

- Hasil jualan barangan sudah masuk ke dana parti sebelum ini, tetapi direkod dalam bulan lepas, jadi baris "Barangan" menunjukkan RM 0. Kini direkod pada bulan ia diterima.
- "Bersih bulan lepas" boleh dibuka untuk melihat pecahan. Ujian unit: 420.

## v16.63 — Majlis projek 3D, undian dan ucapan di PBB (baris 196)

- `js/pentas-dunia.js` + `-ui.js`: majlis pecah tanah (tiga skala) dan perasmian (siapa memotong reben) bagi projek negara PM dan projek mega negeri; binaan 3D ikut jenis projek.
- Konflik dunia: muncul rawak (10% sebulan, jeda 12 bulan) semasa anda PM atau Menteri Luar Negeri. Pujuk ASEAN, pinda usul, bawa pulang rakyat, kemudian undi dalam 3 bulan. Lulus dengan dua pertiga undi setuju dan bantah; 65% perang tamat jika lulus, 20% jika gagal. Selagi berlarutan: Dagangan −1 dan inflasi +0.1 sebulan.
- Ucapan PM di PBB kini tiga pusingan (mesej, nada, janji) dengan meter tepukan; kesan asal kekal.
- Enjin 3D: `tools/dewan3d/dunia.mjs` (`buatDunia`), `enjin.js?v=12`. Tanpa WebGL, kad yang sama dipaparkan tanpa pentas.
- Semua negara dalam konflik ialah rekaan. Ujian unit: 419; ujian pelayar baharu: ujian-pentas-dunia.js.

## v16.62 — IP bulanan jawatan, had AP 25

- `js/ip-jawatan.js` (baris 199, 201): IP bulanan jawatan parti (Cawangan 1, Bahagian 2, Pusat 4, Presiden 8, sayap sama), ADUN 3 dan MP 4, dibayar tanpa redaman. Had 30 sebulan bersama jawatan lain; IP jawatan lain tidak dikurangkan.
- IP bulanan Ketua Pembangkang, GLC dan pegawai khas kini dibayar penuh (`applyEffects` opts `ipPenuh`). Elaun Kabinet/EXCO sudah dibayar penuh sebelum ini.
- Had simpanan AP (baris 203): 20/20/15 kepada 25/25/18.
- Pratonton bulan menunjukkan pecahan "IP daripada jawatan". Ujian unit: 418.

## v16.61 — Adik-beradik: umur, had ahli politik (baris 204)

- Adik-beradik bawah 18 tahun berstatus "Masih belajar"; kerjaya asal (`hala`) bermula apabila berumur 18 tahun, politik bermula sebagai Ahli.
- Had ahli politik: satu bagi 1 hingga 2 adik-beradik, dua bagi tiga ke atas. Simpanan lama dibetulkan sendiri, kecuali keluarga dinasti dan adik-beradik yang sudah memegang kerusi atau jawatan Bahagian.
- Jawatan parti ikut umur: AJK Cawangan 20, Ketua Cawangan 25, AJK Bahagian 30, Ketua Bahagian 35, Pusat 40. Cabaran sesama keluarga daripada adik-beradik 25 tahun ke atas sahaja.
- Ujian unit: 417.

## v16.60 — AP ikut bilangan jawatan, kerusi wakil rakyat yang dipecat

- AP (baris 199, 201, 202): +1 AP sebulan bagi setiap dua jawatan, maksimum +3; setiap AP tambahan menambah beban Stres +1 sebulan. Dipaparkan dalam pratonton bulan ("AP banyak jawatan").
- Perkara 49A (baris 200): jika seorang wakil rakyat dipecat dan memegang dua kerusi, hanya kerusi yang dimenangi sebagai calon Bebas dikosongkan apabila menyertai atau melancarkan parti. Dahulu kedua-dua kerusi hilang, dan skrin parti sendiri menyatakan semua kerusi hilang.
- Ujian unit: 416.

## v16.59 — Keluarga politik (baris 193, peringkat 2)

- `js/keluarga-politik.js`, `js/keluarga-politik-ui.js`: ibu atau bapa ahli politik (watak baharu, 1 dalam 6), kerjaya politik adik-beradik (parti, jawatan, kerusi, kerajaan, gelaran, pengaruh), haluan parti, runding dengan parti adik-beradik.
- `js/election.js`: adik-beradik sebagai calon lawan (`pencabar`) dan pertandingan dikunci selepas beri laluan (`laluan`).
- Simpanan lama: ibu bapa tidak berubah; adik-beradik yang sudah ahli politik mendapat kerjaya penuh.

## v16.58 — Majlis kahwin 3D dan notis kelahiran (baris 193, peringkat 1)

- `tools/dewan3d/kahwin.mjs`, `js/kahwin-3d.js`: persandingan 3D, enam tema (Melayu, Cina, India, Dayak, Kadazandusun, moden), tiga skala, boleh dipusing dan disimpan sebagai gambar. Pakaian ialah gambaran umum.
- `js/keluarga.js`: `CONFIG.MAJLIS`, `lahirBaru`, `jawabLahir`; kos perkahwinan tidak lagi didarab tahap kesukaran dua kali.

## v16.57 — Umur calon, tugas pembantu dan bendera parti (baris 188, 189, 197)

- `js/keluarga.js`: `setCalonUmur` (20, 30, 40, 50) untuk perkahwinan pertama dan poligami; beza umur lebih 20 tahun: Imej Awam −2.
- `js/pegawai.js`: tugas bulanan PA (kawasan, media, belanja, beban kerja), pengalaman, laporan dan kesilapan. `save.js` pengaliBelanja ×0.95 untuk tugas belanja.
- `js/parti-sendiri.js`: bendera (`bd`), reka atau gambar (240 × 160 JPEG, had 40 KB, disimpan dalam peranti); tukar sekali setahun, 1 AP. Muncul di pentas ceramah dan pejabat 3D.

## v16.56 — Usul Ahli Parlimen, rapor kerajaan dan paparan Bebas (baris 182, 183)

- `js/usul-mp.js`: usul percaya / tidak percaya oleh Ahli Parlimen terhadap PM atau Menteri; Speaker, tiga hari kumpul undi, peluang binomial, undi automatik akhir bulan.
- `js/rapor.js`: rapor setiap penggal untuk semua pemain, prestasi 8 Menteri, pengganti Menteri yang digugurkan.
- `js/usul-rapor-ui.js`: kad di tab Dewan dan Tindakan › Kerajaan.
- `js/bebas.js`: kedudukan ketiga "berkecuali"; `lantikan` / `mohonLantikan`. `js/glc.js`: skop semua / badan / swasta, `bukaBebas`, `tutupBebas`.
- Notis pecat hilang selepas dibaca (`p.notisPecat`); sejarah keahlian di Profil › Kerjaya.
- ANDAIAN: teguran Menteri tidak menjatuhkan kerajaan; semua angka ialah angka permainan.

## v16.55 — Enam pembetulan maklum balas (baris 184, 185, 187, 191, 194, 195)

- 184: `dun.kerusi` Sarawak tanpa status ADUN menganggap GPS pembangkang; kini GPS memerintah. `sarawak.kerusiDewan` mengira perubahan PRK.
- 185: `gelaran.js` khidmat MP, Menteri dan pemimpin pusat dikira bagi negeri kerabat; gelaran negeri lain menunggu gelaran negeri kerabat; Datuk persekutuan mendahului gelaran negeri tahap 1 (kecuali pemain memilih sendiri).
- 187: lencana kerusi Dewan mengira semua perubahan sejak PRU; log 10 → 40.
- 191: `tyt.namaKetua` memakai rekod `pemerintah.js`; gelaran ketua kerajaan negeri ikut negeri.
- 194: Profil sebelum politik: jawatan parti "Tiada", tiada kad pejabat, sub-tab parti dan jawatan.
- 195: `kerusi-semasa.selepasPRKPemain` mengambil kerusi daripada blok lawan terbesar jika blok asal kosong; `dun.sidangADUN` / `berhujah` untuk ADUN bukan EXCO.

## v16.54 — Dua kerusi serentak, kerajaan sementara, akhbar (baris 166, 175, 176, 178-181)

- Pepijat: `pru.pilihDua` mempunyai pemboleh ubah `kodP` yang menutup fungsi `kodP()`; pencalonan Parlimen dan DUN serentak terhenti tanpa mesej.
- `js/pemerintah.js`: `sementara(p)`; rekod PM / MB kekal semasa PRU dan rundingan, sisipan lama dibuang.
- Banner penggantungan memaparkan perkara kesalahan.
- `js/berita.js`: 9 jenis berita PM dan diplomasi, 8 berita negara, 6 berita ringkas.

## v16.53 — Politik kampus, konvokesyen 3D, PRN satu negeri, urusan Istana (baris 165-168, 170, 172-174)

- Modul baharu `js/kampus.js` dan `js/kampus-ui.js`: persatuan, MPP (empat jawatan), wakil mahasiswa kebangsaan, politik luar dengan mata disiplin, 14 peristiwa, empat pencapaian, enam peringkat. Sarjana Muda sahaja.
- `js/profesional.js`: `tempo` (Sarjana Muda: 2 bulan, 3 giliran satu semester, 6 AP). Parti yang disokong semasa belajar diutamakan dalam jemputan.
- Konvokesyen 3D: `NusaGelaran3D.konvo`, `tools/dewan3d/gelaran.mjs` (m.graduan); juga untuk pengajian separuh masa. Enjin ?v=9.
- PRN satu negeri: `pru.prnSatu`, `isytihar('prn')`; Parlimen, status MP dan jadual PRU kekal. `dun.usulKeadaan` / `kemukaUsul` untuk ADUN pembangkang.
- TYT: 14 urusan Istana bulanan; acara rakyat terkandas untuk Duta sahaja. Pehin Sri bersama watikah TYT Sarawak; Ahli Parlimen Sarawak dikira untuk Datuk dan Menteri persekutuan untuk Dato Sri.
- Komputer: panel sisi dilipat, Bersara dan Reset dalam Menu, butang bantuan di kanan.
- ANDAIAN: syarat MPP, mata disiplin dan peluang usul ialah angka permainan.

## v16.52 — Tangga kerjaya sehingga CEO dan jemputan parti (baris 158, peringkat 2)

- `js/profesional.js`: `tangga`, `naikPangkat`, `tukarSyarikat` (lima aras, sektor awam dan swasta), syarikat rekaan, `bersih` (40% bagi RM 10,000 pertama, 20% selebihnya).
- Jemputan parti: `jemputan`, `terimaJemputan('biasa'|'calon')`, `tolakJemputan`; kerjaya hanya tamat selepas borang cawangan dihantar (`lompat.gabung`), tanpa penalti lompat parti.
- Calon terus: pencalonan dijamin dalam pilihan raya pertama (`pru.kelayakan`); kuota kerusi parti masih terpakai.
- `kabinet.peluang`: bonus kerjaya sepadan +12%, bekas CEO +10% bagi portfolio ekonomi.
- ANDAIAN: gaji, syarat dan peluang ialah angka permainan.

## v16.51 — Pencen jawatan awam dan nama parti lawan (baris 160, 164, 169, 171)

- Modul baharu `js/pencen.js`: 36 bulan minimum, umur 50, 1/144 x bulan x gaji terakhir, had 60%, terhenti semasa memegang jawatan awam, pencen terbitan 50% selama 120 bulan kepada waris.
- Kad Pencen dalam Harta > Pendapatan dan baris dalam penyata pendapatan. Simpanan lama: tempoh dianggar daripada rekod pilihan raya.
- Pepijat: penjenamaan automatik menukar "UMNO" sebagai lawan kepada parti pemain. Nama lawan kini `data-jenama-skip`.
- Jalur peringatan sidang Dewan Rakyat dan DUN.

## v16.50 — Akhbar pada menu Tindakan, had penggal Presiden bermula semula (maklum balas baris 162, 163)
### Dibetulkan
- Kad Berita dipaparkan pada menu Tindakan telefon (dahulu hanya dalam sub-tab Utama selepas susun atur v16.35).
- `kawasan_projek_siap` dan `tg_pindah` menjadi berita.
- Parti sendiri: had 3 penggal ialah had berturut-turut (`rehatPenggal`); simpanan lama dibuka terus.

## v16.49 — Pengajian dan kerjaya sebelum politik, peringkat 1 (maklum balas baris 158, mockup v16-pendidikan-kerjaya dipersetujui)
### Ditambah
- `js/profesional.js` dan `-ui.js`: laluan Pelajar dan Profesional, giliran tiga bulan, semester dan PNGK, biasiswa, pinjaman, 13 jenis kerja, prestasi, kenaikan gaji dan pemberhentian.
- `js/pendidikan.js`: enam bidang dan lapan institusi tambahan, juga boleh dipilih dalam kad Pendidikan biasa.
### Diubah
- `js/kerjaya.js`: pendapatan kerjaya ikut gaji sebenar bagi pemain laluan ini. Pencabar AI tidak bergerak sebelum pemain masuk politik.

## v16.48 — Debat calon di TV dan Sidang Kemuncak ASEAN 3D (mockup v16-debat-sidang-3d dipersetujui)
### Ditambah
- `tools/dewan3d/pentas.mjs` (enjin v8): studio debat dengan carta undian langsung dan meja bulat 11 negara.
- `js/mini-game.js`: peraturan `topikTV`, `mataTV`, `sidangMula`, `sidangTawar`, `sidangAras`. `js/mini-3d.js`: `debatTV`, `sidang`.
### Diubah
- `debat` dan `debatPRK` menerima `nilai` 0-1 (julat sokongan asal kekal); `sidang` menerima `aras` 0-2 (1 = separuh kesan).

## v16.47 — Tukar gabungan (maklum balas baris 154, mockup v16-tukar-gabungan dipersetujui)
### Ditambah
- `js/tukar-gabungan.js` dan `-ui.js`: Presiden MUDA, PSM, BERSAMA, PEJUANG, BERJASA, MCA, MIC, PPP, AMANAH dan BERSATU boleh kekal, bersendirian atau menyertai BN, PH atau PN.
- Undian Majlis Tertinggi dengan tiga hujah, tawaran kuota, keputusan selepas tiga bulan, larangan 24 bulan dan had sekali setiap penggal.
### Diubah
- `gabungan-sendiri.js`: `kodP` dan `ahliKecil`; semakan gabungan dalam paparan, PRU, Dewan, PRK, EXCO dan rundingan ikut gabungan semasa.

## v16.46 — Keluhan, usul dan pindaan lebih pelbagai; umur pasangan dan poligami; gaji GLC lama (maklum balas baris 156, 157)
### Ditambah
- 17 keluhan rakyat baharu (`kaw` bandar/luar bandar, `bila` bulan); keluhan tidak berulang dalam empat keluhan terakhir.
- 24 usul mesyuarat baharu (cawangan, bahagian, pusat) dan enam bentuk pindaan (`PINDAAN_JENIS`).
- Tiga calon pasangan: lebih muda, sebaya, lebih tua (minimum 21 tahun).
- Poligami bagi lelaki Islam yang sudah berkahwin: permohonan kepada Mahkamah Syariah, kos, kesan Keharmonian, Reputasi dan Imej Awam.
### Diubah
- Lantikan GLC lama dipindahkan ke kadar gaji baharu.

## v16.45 — Pembetulan sub-tab Tindakan di komputer (maklum balas baris 159)

- `css/susun.css`: grid kad menindih atribut `hidden`, jadi Kawasan, Kerajaan, Parti dan Media muncul serentak di bawah sub-tab yang dipilih.

## v16.44 — Legasi PM dan MB (maklum balas baris 144 hingga 148, mockup v16-legasi-pm dipersetujui)

- `js/legasi-pm.js`, `js/legasi-pm-ui.js`: tiga sub-tab baharu Pejabat PM (Dunia, Projek, Legasi); Rekod dalam kad Prestasi Negeri untuk MB; rekod dalam Rumusan Kerjaya.
- **Dunia (144, 146)**: lawatan rasmi, Sidang Kemuncak ASEAN (bulan 5 dan 10, tiga agenda), PBB (bulan 9), OIC (bulan 11, setiap 3 tahun), tiga tawaran pelabur dengan tiga syarat. Hubungan blok dikongsi dengan Wisma Putra; pelaburan menambah Rizab MOF jika ada.
- **Projek (147)**: lapan projek negara dibayar bulanan daripada Dana pembangunan persekutuan; lima projek negeri tambahan (aliran ringan, jambatan, universiti, bandar pintar, pusat penyelidikan).
- **Kedudukan (145)**: lima ukuran negara, dibandingkan dengan 10 negara ASEAN. ANDAIAN: semua markah ialah simulasi, bukan penilaian sebenar.
- **Rekod penggal (148)**: PM dan MB, skor 0-100 dan gred. Skor semasa mengubah sokongan awal kempen (+4 / +2 / −3) selepas 12 bulan; waris mendapat Reputasi hingga +5.

## v16.43 — Peringatan mesyuarat, senarai ADUN, tempoh Presiden parti sendiri (maklum balas baris 150, 152, 155)

- **Peringatan (155)**: jalur di atas setiap tab apabila mesyuarat boleh dimulakan atau pendaftaran calon dibuka. Dalam tab Mesyuarat, mesyuarat yang dibuka kini paling atas.
- **Senarai ADUN (152)**: `wakilDUN()` dalam `js/wakil.js`; butang di kad Kerusi DUN. Jumlah sama dengan carta; PRK mengubah satu kerusi sahaja. ANDAIAN: ADUN lain watak rekaan.
- **Tempoh Presiden (150)**: parti sendiri baharu bermula dengan 5 tahun (3 tahun masih boleh dipilih); parti sedia ada boleh meminda perlembagaan (Presiden, 2 AP, bukan tahun pemilihan). Parti lain kekal ikut perlembagaan masing-masing.

## v16.42 — Gaji kadar sebenar dan Projek Kawasan (maklum balas baris 138, 149, 153)

- **Gaji (baris 138, jadual dipersetujui)**: `js/gaji.js`. Ahli Parlimen RM 16,000, Senator RM 11,000, ADUN / EXCO / MB ikut negeri, Timbalan Menteri RM 10,848, Menteri RM 14,907, TPM RM 18,168, PM RM 22,827.
- Potongan bulanan: caruman parti 25%, kos pusat khidmat 40% gaji wakil rakyat (60% tanpa parti), cukai pendapatan berperingkat. Caruman DAP dan AMANAH kini dipotong bersama gaji.
- GLC: Pengerusi RM 9,000, Ahli Lembaga RM 2,750, Pengarah RM 2,000 (sebelum mod sektor dan potongan); kos lobi dinaikkan. Lantikan lama kekal pada gaji lama.
- Had pinjaman bank ikut gaji bersih.
- **Projek Kawasan (baris 149)**: enam projek RM 9,000 hingga RM 40,000, dibayar beransur daripada peruntukan, lawatan tapak, +1% sokongan setiap projek di kerusi itu (maks 4%).
- **Pembetulan (baris 153)**: lawan di kerusi lain tidak lagi daripada parti atau gabungan sendiri (cth. PAS lawan PAS di Shah Alam); kempen yang sedang berjalan turut dibetulkan.
- ANDAIAN: ADUN Johor, Kelantan, Negeri Sembilan dan Sabah, MB negeri lain, EXCO negeri lain dan Pengarah GLC ialah anggaran. Speaker, YDP Dewan Negara, Ketua Pembangkang, Duta dan TYT kekal.

## v16.41 — Mula sebagai calon Bebas (maklum balas baris 137, mockup v16-mula-bebas dipersetujui)

- Borang pendaftaran: **Bagaimana anda mahu bermula?** Sertai parti atau Calon Bebas (Wilayah: Semenanjung, Sabah dan Labuan, atau Sarawak).
- **Pejabat Khidmat** (Tindakan › Kawasan): Dikenali, Kepercayaan, Sukarelawan. Empat tindakan, sekali sebulan setiap satu. Turut dibuka kepada pemain yang dipecat parti.
- **Pilihan raya**: undi penyokong yang kekal dengan calon Bebas 75% hingga 97% (dahulu 75% tetap); jentera +1 setiap 3 sukarelawan (maks 65); PRK: Populariti asas 30 hingga 50.
- **Penentu kerajaan**: apabila tiada gabungan mencapai majoriti sendiri: peruntukan kawasan, jawatan (Timbalan Menteri atau EXCO), atau tolak.
- Mechanics Bebas sedia ada kekal: deposit, 1/8, kedudukan di Dewan, Pengerusi GLC, sertai parti, parti sendiri. Menyertai parti kali pertama tidak dikira sebagai lompat parti.
- Dua pencapaian baharu: Tiga Penggal Bebas, Penentu Kerajaan.
- ANDAIAN: pemain Bebas menggunakan data kawasan UMNO (atau PBB di Sarawak) untuk senarai cawangan sahaja.

## v16.40 — Letak jawatan, PAU bersambung, dana parti untuk Gerakan (maklum balas baris 139, 140, 142)

- **Letak jawatan** (139): Duta (Reputasi −3), TYT (−5) dan Senator (−2) boleh meletak jawatan dan kembali ke politik sebagai ahli biasa. Pemain yang menunggu kekosongan TYT boleh menarik balik tanpa kesan.
- **PAU** (140): selepas mesyuarat sayap ditutup, mesyuarat utama musim yang sama bermula terus. Ringkasan mesyuarat sayap tidak lagi menawarkan butang bulan seterusnya. Terpakai untuk Cawangan, Bahagian dan PAU.
- **Dana parti** (142): Presiden boleh membayar Jelajah Negeri, Buka Cawangan dan Program Komuniti dengan dana parti.
- ANDAIAN: kesan Reputasi letak jawatan ialah nilai permainan.

## v16.39 — Waris mengekalkan jawatan (maklum balas baris 136)

- Waris yang sudah menjadi **ADUN**, **MB / Ketua Menteri**, **Menteri** atau **Pengerusi Badan Perhubungan Negeri** kekal dalam jawatan itu. Skrin Legasi menunjukkan jawatan yang dikekalkan.
- Dunia politik diteruskan: kerusi Parlimen dan DUN, jadual PRU, rekod pemerintah, populariti parti, dana parti dan Gerakan Parti Negeri.
- Rekod peribadi bapa (sejarah pilihan raya, jawatan bapa) tidak diwarisi.
- ANDAIAN: waris yang menjadi Menteri tetapi bukan Ahli Parlimen dilantik Senator dengan penggal baharu.

## v16.38 — Tukar kerajaan di tengah penggal (maklum balas baris 130, mockup v16-tukar-kerajaan dipersetujui)

- Kad **Tarik sokongan** (Tindakan › Kerajaan) untuk Presiden parti yang menjadi Ahli Parlimen kerajaan di bawah PM daripada gabungan lain.
- **Syarat**: parti terbesar dalam gabungan sendiri, penggal 12 bulan, tiada pilihan raya dalam 6 bulan, sekali setiap penggal.
- **Rundingan senyap**: tiga pusingan (2 AP, satu blok setiap pusingan). Risiko bocor 15%, 35%, 55%; bocor = dipecat daripada Kabinet, Reputasi −6, Hubungan −25.
- **Istana**: peluang 22% pada 112 akuan, +10% bagi setiap akuan lebihan (maksimum 92%).
- **Berjaya**: PM, Kestabilan Kabinet 45, Populariti −6, Akar Umbi −5, janji dalam 3 bulan, gelaran "kerajaan pintu belakang" 12 bulan, istiadat angkat sumpah.
- **Gagal**: Reputasi −12, Perwakilan −10, jawatan hilang, Hubungan −25; kemudian PM kekal 60%, Parlimen dibubarkan 25%, berdamai 15%.
- ANDAIAN: rundingan yang dibatalkan tetap menggunakan peluang penggal itu; rundingan yang dibiarkan ada risiko bocor 10% sebulan.

## v16.37 — Kewangan Parti (maklum balas baris 125, mockup v16-kewangan-parti dipersetujui)

- Kad **Kewangan Parti** (Tindakan › Parti): Penyata, Sumber, Barangan, Belanja, Bendahari. Presiden mengurus, Naib Presiden ke atas melihat sahaja. Termasuk parti sendiri.
- **Sumber**: yuran seumur hidup / tahunan / percuma (tukar sekali setahun); satu derma sebulan (orang ramai, syarikat diisytihar, tanpa resit Risiko SPRM +15).
- **Barangan**: satu tempahan sebulan, hasil masuk bulan depan ikut Permintaan.
- **Belanja**: satu program sebulan (1 AP); Dana calon sekali setiap PRU (Populariti PRU +3). Bajet tahunan: dalam bajet Perwakilan +1, melebihi −3.
- **Audit Disember**: derma tanpa resit perlu dijawab (dedahkan, sembunyikan 40% terbongkar, salahkan Bendahari). Tidak dijawab dalam sebulan = disembunyikan.
- **Kekuatan parti** (mula 50) mengubah Populariti parti sehingga ±4. Parti sendiri menggunakan Kekuatan sedia ada.
- ANDAIAN: parti sederhana 0.5x dan parti kecil 0.15x jumlah parti besar. Presiden NPC mengurus dana secara seimbang.

## v16.36 — Bubar Parlimen, sejarah pemimpin, TPM untuk PBB (maklum balas baris 132 hingga 135)

- **Laluan anak** (132): Laluan Peniaga dan Laluan Aktivis dipaparkan pada setiap anak.
- **TPM untuk PBB** (133): Naib Presiden Kanan ke atas boleh melobi selepas PRU, atau memohon melalui GPS di Parlimen › Jawatan (300 IP, RM 20,000; separuh hilang jika gagal; sekali setiap 6 bulan). PM tidak lagi dikira daripada PBB.
- **Bubar Parlimen** (134): Pejabat PM › Kuasa. Syarat: 12 bulan selepas PRU, tiada darurat, perkenan Istana. Jika ditolak: Reputasi −2 dan tunggu 6 bulan. Di Sabah dan Sarawak, pembubaran sentiasa memulakan PRU, bukan PRN.
- **Sejarah pemimpin** (135): PM, ketua kerajaan negeri dan Presiden parti. Pertukaran Presiden direkod mulai versi ini; tiga pemimpin sebelum rekod pertama dijana (rekaan).
- ANDAIAN: peluang TPM bagi PBB 15% asas (+15% bagi Timbalan Presiden ke atas); tempoh pemimpin awal 3 hingga 8 tahun.

## v16.35 — Susun atur lebih kemas (maklum balas baris 124, 129, 131, mockup v16-susun-atur dipersetujui)

- **Komputer** (900px ke atas): lajur watak melekat di kiri (butang Butiran untuk maklumat penuh), tab dan kandungan di tengah, status dan "Akan datang" di kanan. Butang notifikasi dan muzik di bar atas.
- **Telefon**: tab Tindakan bermula dengan "Perlu perhatian" dan menu kumpulan. Kad dalam setiap kumpulan menjadi baris yang boleh dibuka; keadaan diingati sepanjang sesi.
- **Gaya**: latar krim tanpa corak, satu gaya kad, tajuk tanpa huruf besar penuh, Ringkasan Profil sebagai senarai. Kod dalam `css/susun.css` dan `js/susun.js`.
- **Dua jawatan ADUN** (129): kerusi DUN lain di Sabah / Sarawak boleh dipohon semasa PRU, lalu status lama kekal di sebelah status baharu. Kini disekat, dan simpanan dengan dua kerusi sejenis dibaiki (kerusi terbaharu dikekalkan).
- **Keluarga dalam Struktur** (131): pasangan, anak dan adik-beradik ditunjukkan pada jawatan mereka. Jawatan adik-beradik dalam carta v16.30 turut dibetulkan (Ketua Cawangan, bukan AJK Bahagian).
- Ujian automatik melihat semua kad terbuka; tingkah laku sebenar diuji dalam `tools/ujian-susun.js` (`__UJI_SUSUN__`).

## v16.34 — Parti GPS di Parlimen (maklum balas baris 110, mockup v16-gps-parlimen dipersetujui)

- Kad **GPS di Parlimen** (Tindakan › Kerajaan) untuk PBB, PRS, SUPP dan PDP: Kuota, Blok, Jawatan.
- **Kuota** (PRU15): PBB 14, SUPP 7, PRS 6, PDP 4. PRS, SUPP dan PDP perlu berunding jika kerusi mereka milik parti GPS lain (12 bulan sebelum PRU, 3 AP). Penyandang tidak terjejas.
- **Blok**: Hubungan dengan PM, Kuasa tawar-menawar, tiga tuntutan (tiga peringkat setiap satu). Satu tindakan sebulan.
- **Jawatan**: Menteri 5 dan Timbalan Menteri 6 dibahagi ikut parti; peluang 20% hingga 70%, mohon sekali setiap 6 bulan.
- **Majlis Tertinggi GPS**: undi berkala untuk Presiden PRS, SUPP dan PDP (kekal, bersyarat, ancam tarik sokongan).
- ANDAIAN: bilangan menteri, peluang dan pilihan kerusi setiap parti dipermudahkan. GPS sentiasa dalam kerajaan persekutuan.

## v16.33 — Krisis Negara (maklum balas baris 106 bahagian 7, mockup v16-krisis-negara dipersetujui)

- Sembilan krisis dalam lima kategori. Fasa: amaran awal, Mesyuarat Kabinet, tindakan bulanan (dua langkah, 2 AP), pemulihan. Kad di tab Tindakan dan sub-tab baharu Pejabat PM › Krisis.
- Tahap 0 hingga 100: naik 10 sebulan (4 selepas tiga bulan), tamat di bawah 15 atau selepas 10 bulan (gred D). Kejutan bertindih 35% sebulan, paling banyak dua setiap krisis. Kritikal tiga bulan: 3 MP goyah.
- Dana kecemasan RM 3.0 bilion setahun; baki daripada rizab MOF jika ada. Tebatan mengurangkan risiko krisis yang sama separuh selama 3 tahun.
- Peranan lain: Menteri berkaitan, MB / KM / Premier, wakil rakyat kerajaan dan pembangkang (sekali sebulan). NPC mengurus krisis jika pemain bukan PM.
- Acara rawak "Krisis nasional" lama (js/pm.js) digantikan. Tahap krisis nasional kini turut dipengaruhi krisis aktif.
- Imbangan disimulasi: kira-kira 4 hingga 5 krisis setiap 10 tahun; pengurusan baik tamat dalam 2 hingga 3 bulan.
- ANDAIAN: semua krisis, kos dan kekerapan ialah rekaan permainan.

## v16.32 — PAS di Sabah, Labuan dan Sarawak (maklum balas pemain di Threads, 24/12)

- **Kawasan operasi PAS**: tambah 25 kawasan Parlimen Sabah, Labuan dan 8 di Sarawak (jumlah 199). Kedudukan dan ID Semenanjung tidak berubah, jadi simpanan lama selamat.
- **Kuota PAS di Borneo**: Sabah 5 DUN dan 2 Parlimen; Sarawak 3 DUN dan 3 Parlimen. Kerusi lain perlu dirunding.
- **Kekuatan kerusi**: Karambunai 0, kerusi kuota -6, kerusi lain -10. DUN dipertandingkan dalam PRN Sabah atau PRN Sarawak, Parlimen dalam PRU.
- Rujukan: PAS menang DUN Karambunai dalam PRN Sabah 29/11/2025 (5 kerusi ditandingi). PAS Sarawak menyasarkan Beting Maro, Samariang dan Sebuyau, kemudian tidak bertanding dalam PRN 2026.
- ANDAIAN: pilihan 8 Kawasan Sarawak, kerusi kuota selain yang disebut di atas, bilangan ahli dan ofset ialah angka permainan.

## v16.31 — Enam mini game 3D untuk tab Pemilihan dan Mesyuarat

- **Pemilihan**: Pidato Calon (2 AP, sekali, 6 hingga 16 mata kempen, langkau 11), Santuni Perwakilan (1 AP, had 3 kali, sokongan 0 hingga 5), Malam kira undi (paparan sahaja; keputusan tidak berubah).
- **Mesyuarat**: Pengerusi (Akar Umbi -4 hingga +4 dan Reputasi), Perbahasan Usul (bonus -10 hingga +15, langkau +3), Pujuk blok perwakilan (6 blok, 3 pujukan, lulus jika lebih 3).
- Peraturan dalam `js/mini-game.js`, paparan dalam `js/mini-3d.js`, babak 3D dalam `tools/dewan3d/mini.mjs`. Tanpa WebGL, permainan masih berjalan tanpa latar 3D. Batal sebelum mula tidak menggunakan AP.
- Imbangan disimulasi: peluang lulus dengan memujuk blok hampir sama dengan cara biasa (sokongan 50: 48% berbanding 51%).
- ANDAIAN: semua angka ialah angka permainan.

## v16.30 — Dana permulaan, sandaran mingguan, halang siasatan (maklum balas baris 84, 99, 112, 125, 126, 127, 128)

- **Pembantu Peribadi** (127): AP +1 dan gaji berkuat kuasa pada bulan diambil (sekali sebulan) dan dipaparkan dalam pratonton bulan.
- **Dana permulaan** (112): Sederhana RM 1,000, Selesa RM 10,000 (Akar Umbi -4), Berada RM 50,000 (Akar Umbi -8). Banglo RM 1.2 juta kepada RM 800,000.
- **Halang siasatan** (99): Musnahkan bukti (40%, 20% nilai rasuah) dan Orang dalam SPRM (30%, 40% nilai rasuah), sekali setiap 6 bulan sebelum didakwa. Gagal: terus ditahan reman, Risiko +25, Reputasi -5, penjara +5 tahun. Setiap percubaan berjaya menambah 2 tahun jika disabitkan kemudian.
- **Sandaran** (84): peringatan salin kod setiap 7 hari sebenar selepas sandaran atau "Nanti" terakhir.
- **Keluarga dalam carta kepimpinan** (126), **Ustaz / Ustazah / Tuan Guru** (128), dan "PAU" kepada "PA" bagi parti yang ditubuhkan pemain (125).
- ANDAIAN: semua angka, dan syarat Tuan Guru (lelaki 50 tahun ke atas, Reputasi 70), ialah angka permainan.

## v16.29 — Lantikan politik, pilihan keluarga, gelaran Sarawak (maklum balas baris 96, 112, 118, 121)

- **Jawatan lantikan politik** (118): Pegawai Khas ADUN, Pegawai Khas MB / KM, Pegawai Khas Menteri, Setiausaha Politik Menteri. Untuk ahli di bawah Naib Presiden yang belum menjadi wakil rakyat. 24 bulan, gaji RM 900 hingga RM 2,400. Tamat apabila kerajaan bertukar atau anda menang kerusi. Pengalaman 12 bulan: lobi portfolio +5%.
- **Pembantu Peribadi** (112): AP +1 sebulan, gaji RM 1,500. Syarat sama dengan Pegawai Khas anak, dan hanya seorang daripada dua.
- **Pilihan keluarga** (112): nama bapa, ibu dan adik-beradik (sekali setiap seorang), bilangan adik-beradik 0 hingga 6 (sekali), perancangan anak (semula jadi 35%, mahu anak 70%, tangguh 0%). Waris dinasti mengekalkan keluarga sebenar.
- **Tolak gelaran** (112): butang dalam kad Gelaran. Gelaran sedia ada kekal.
- **Cadangkan anak** (96): Presiden, sekali setahun: MB / KM (anak ADUN), Menteri, atau Pengerusi Badan Perhubungan Negeri. Reputasi -4 jika berjaya.
- **Sarawak** (121): Menteri Kanan ditukar kepada Timbalan Premier; Dato Sri (PNBS) untuk Menteri 24 bulan; Datuk Amar untuk Timbalan Premier, Premier dan Timbalan PM dari Sarawak (tiga portfolio Timbalan Premier sebelum ini tidak dikira); lima portfolio Timbalan Menteri negeri.
- ANDAIAN: semua angka ialah angka permainan. Timbalan Menteri negeri menerima elaun yang sama dengan Menteri negeri.

## v16.28 — Rundingan kerajaan negeri (maklum balas baris 102, bahagian negeri)

- **DUN tergantung**: Pengerusi Badan Perhubungan Negeri berunding 3 hari apabila gabungan sendiri kurang majoriti dan tiada blok lawan bermajoriti. Tawaran: kerusi EXCO (maks 2 setiap rakan) dan janji negeri; tiada jawatan Timbalan PM. Hanya semenanjung; Sabah dan Sarawak menggunakan anggaran PRN sendiri.
- Berjaya: IP +10 (sebelum redaman), Reputasi +2, ADUN menjadi kerajaan, jawatan MB / KM pasti ditawarkan kepada Pengerusi yang juga ADUN. Rakan yang lebih besar memegang jawatan MB / KM; pemain masih boleh melobi EXCO.
- Kerusi EXCO yang dijanjikan ditambah kepada kuota rakan dalam barisan EXCO. Janji negeri tidak ditunaikan dalam 24 bulan: Reputasi -3, hubungan gabungan -8.
- Banner di tab Tindakan jika rundingan belum selesai. "Siapa memerintah" memaparkan rakan kerajaan negeri.

## v16.27 — Istiadat angkat sumpah 3D, siapa memerintah (maklum balas baris 90, 116, 119, 122, 123)

- **Istiadat angkat sumpah 3D** selepas PRU / PRN, sekali setiap pilihan raya: ketua kerajaan (PM, MB, KM, Premier), beramai-ramai (Timbalan PM, Menteri, EXCO), atau menyaksikan (wakil rakyat kerajaan). Dewan dan panji ikut negeri; singgahsana kosong (tiada watak Agong, Sultan atau Tuan Yang Terutama). Langkau, dan dimatikan bersama animasi istiadat gelaran. Enjin `tools/dewan3d/sumpah.mjs`.
- **Siapa memerintah** (116, 122): kad di Tindakan › Kerajaan untuk semua pemain: PM, MB / KM / Premier, gabungan dan kerusi, kabinet dan EXCO (termasuk apabila anda pembangkang), pemimpin terdahulu. Kad Jemaah Menteri kini dipaparkan kepada semua ahli gabungan kerajaan. Nama menteri mengikut PRU, tidak bertukar apabila pemain dilantik.
- **Kerusi ikut jawatan** (119): PM / MB / Ketua Pembangkang di barisan paling hadapan, kemudian Menteri / EXCO, pemimpin parti, penyokong (2D dan 3D).
- **Carta kepimpinan terkini** (90) dalam tab Pemilihan.
- **IP sebenar** (123): teks "+20 IP" kini menunjukkan IP selepas redaman (30 tempat). Kiraan tidak berubah.
- ANDAIAN: pemimpin NPC diganti selepas dua penggal; sebelum PRU pertama, kerajaan persekutuan ialah Kerajaan Perpaduan.

## v16.26 — Rundingan membentuk kerajaan (maklum balas baris 102, mockup v16-runding-kerajaan dipersetujui)

- **Meja rundingan** (Presiden, gabungan kurang 112 kerusi): 5 hari, sehari satu rakan dan satu tawaran. Persetujuan bermula pada separuh Kesediaan; 70 = setuju. Menggantikan kotak tanda dan lambungan nasib.
- Tawaran: Timbalan PM +25 (perwakilan -6, seorang rakan), Menteri +10 (perwakilan -2, maksimum 3), janji dasar +15, hujah +8 hingga +14 (separuh setiap kali diulang), desak (peluang ikut persetujuan semasa; gagal = rakan keluar). Lawan tradisi: tawaran 60% berkesan. Rakan yang didekati gabungan lawan turun 5 setiap hari.
- **Perjanjian**: PM, Timbalan PM, bilangan Menteri dan janji dasar dipaparkan sebelum disahkan. PM pasti jika parti anda memegang sekurang-kurangnya separuh kerusi gabungan sendiri; parti kecil ikut peluang biasa. PM pemain yang memungkiri janji Timbalan PM: Hubungan Gabungan -15.
- **Wakil runding**: Timbalan / Naib Presiden, 2 hari, sehingga dua rakan. Boleh menyelamatkan kerajaan yang hampir gagal atau menambah majoriti. Berjaya: IP +15, peluang lobi Kabinet +10%.
- **Janji gabungan** (Tindakan › Kerajaan): 3 langkah, 1 AP dan RM 5,000 setiap satu. Tidak ditunaikan dalam 24 bulan: kestabilan gabungan -15, hubungan gabungan -8.
- Restu Majlis Syura (PAS) kekal. Memilih pembangkang tanpa berunding tiada penalti.
- ANDAIAN: semua angka ialah angka permainan. Parlimen sahaja; negeri menyusul.

## v16.25 — Pembetulan pepijat (maklum balas baris 114, 115, 117, 120)

- **Waktu Pertanyaan** (114): label YB pembangkang dahulu dipilih rawak antara PN dan PH. Kini gabungan pemain dan rakan dalam kerajaan dikecualikan (Dewan Rakyat dan DUN); soalan yang sudah tersimpan turut dibetulkan.
- **Gerakan Parti Negeri** (115): kiraan sudah betul, tetapi lajur Kekuatan ialah jumlah dan mengelirukan. Jadual kini Asas, Gerakan, Jumlah, Status.
- **Gelaran keturunan anak** (117): nama anak yang membawa gelaran bapa yang bukan kerabat disamakan dengan adik-beradik lain. Kad Keluarga menerangkan bahawa gelaran ikut bapa (ibu kerabat Perak / Kedah: Megat / Puteri).
- **Hal Ehwal Agama** (120): Menteri, Timbalan Menteri dan EXCO Agama dipegang orang Islam, termasuk pilihan PM dan senarai yang sudah tersimpan.

## v16.24 — Senator ke Kabinet dan tab Dewan Negara baharu (maklum balas baris 111, mockup v16-senator-menteri dipersetujui)

- **Tab Dewan Negara**: sub-tab Sidang, Tugas, Kabinet dan Yang di-Pertua; RUU yang perlu diundi di atas; carta 70 kerusi (2D dan 3D) dengan kerusi pemain ditanda. Senator yang juga Menteri / ADUN mendapat butang tukar dewan, bukan lagi dua panel bertindan.
- **Rombakan Kabinet setiap Julai**: parti dalam kerajaan persekutuan, 6 bulan berkhidmat, Hubungan Kerajaan 70+, Pengaruh Senat 55+. Peluang 8% + 0.5% setiap mata Hubungan melebihi 70 + 0.3% setiap mata Pengaruh melebihi 55 + 8% jawatan tinggi, had 30%. Tolak: Hubungan Kerajaan -5.
- **Lobi portfolio Senator**: sekali setahun (dahulu sekali sepenggal); kesan prestasi Senat -10% hingga +10% (dahulu tetap -10%).
- **Tawaran selepas PRU** (kalah atau tidak bertanding): laluan baharu Pengalaman lama (ahli 15 tahun+, Reputasi 55+, pernah wakil rakyat atau Ketua Bahagian): 25% + 1% setahun, had 40%. Jawatan tinggi kekal 50 / 80 / 100%. Pemain memilih satu daripada tiga portfolio; surat menerangkan sebab dipilih. Syarat dan peluang dipaparkan dalam Profil.
- Timbalan Presiden ke atas ditawarkan Menteri; yang lain Timbalan Menteri. Ketua Sayap Pusat 50% (Ketua Wanita dahulu 80%).
- Dibetulkan: tawaran dikira sekali sahaja bagi setiap PRU; portfolio agama tidak lagi ditawarkan kepada parti yang tidak layak; jawatan Menteri tamat bersama penggal Senator MIC Sabah.
- ANDAIAN: semua peluang dan ambang ialah nilai permainan.

## v16.23 — Tiga projek mega setahun (maklum balas baris 103, mockup v16-projek-mega dipersetujui)

- **Projek Mega**: ketua kerajaan negeri (MB / Ketua Menteri / Premier) mendapat 3 kelulusan setahun dan boleh menjalankan 3 projek serentak. Kelulusan dibuka semula setiap Januari. EXCO kekal satu projek pada satu masa.
- Setiap projek ada tender, kejutan dan audit sendiri. Dana dan kelulusan dipaparkan di atas; projek yang boleh dicadangkan disenaraikan dahulu dengan baki dana selepas diluluskan.
- Kos, tempoh, dana tahunan dan AP tidak berubah. Simulasi 10 tahun: 1.4 kepada 2.5 projek setahun, baki dana RM 157 juta kepada RM 19 juta, indeks 72 kepada 83.
- Simpanan lama: projek yang sedang berjalan diteruskan (`prestasi.proj` menjadi `prestasi.projek[]`) dan tidak mengurangkan kelulusan.
- **Bank Nusa** (baris 113): notifikasi apabila tunai tidak cukup dan ansuran pinjaman diambil daripada akaun simpanan; faedah dan ansuran bulan lepas dipaparkan. Kiraan tidak berubah.

## v16.22 — Apa yang baharu (maklum balas baris 104, mockup v16-apa-baharu dipersetujui)

- **Apa yang baharu**: tetingkap sekali selepas kemas kini, dalam bahasa mudah (BM dan EN). Tiga perkara paling penting dibuka, yang lain dilipat; versi yang terlepas digabungkan. Butang Lihat membawa pemain ke tempatnya. Perkara daripada maklum balas ditanda "Permintaan pemain".
- Menu › Apa yang baharu: senarai semua versi dari v16.00 dengan tapisan Baharu / Dibetulkan. Label merah sehingga dibaca.
- Versi yang hanya mengandungi pembetulan tidak memunculkan tetingkap. Pemain baharu tidak melihatnya. Menunggu acara, tutorial dan tetingkap lain ditutup dahulu. Boleh dimatikan.
- Catatan pemain disimpan dalam `js/kemaskini-data.js`; ujian unit gagal jika versi baharu tiada catatan.
- ANDAIAN: pemain sedia ada tanpa rekod melihat perubahan sejak v16.17.

## v16.21 — Gerakan negeri dan masa bersama anak lebih jelas (maklum balas baris 107 hingga 109)

- **Pembetulan** (Tindakan › Parti › Gerakan Parti Negeri): lajur Kekuatan hanya memaparkan nilai asas, jadi Buka Cawangan Baharu nampak tidak memberi kesan. Kini Kekuatan termasuk Gerakan, dan bonus kekal serta sementara dipaparkan berasingan. Bonus sebenar tidak berubah.
- Kenaikan pada butang program ialah angka sebenar (negeri lemah ×1.5, had +15), dan notifikasi menunjukkan "(Kekuatan +n)".
- **Masa bersama anak** (Profil › Keluarga): setiap fokus kini menerangkan fungsinya, had umur dan bilangan anak yang terkesan sekarang.
- Baris 107 (PhD tidak tamat): punca sama dengan v16.18, tiada perubahan kod baharu.

## v16.20 — Had notifikasi pada telefon

- **Telefon**: paling banyak 2 notifikasi serentak (dahulu sehingga 7), supaya kad tindakan tidak tertutup. Notifikasi terbaharu sentiasa dipaparkan; ralat dibuang paling akhir.
- Mesej yang dibuang awal disimpan dalam loceng (6 terakhir, sehingga halaman dimuat semula) dan dikira dalam angka merah. Perubahan IP, Dana dan AP kekal dalam Log Aktiviti seperti biasa. Komputer tidak berubah.

## v16.19 — Kerja lebih masa dan paparan telefon ringkas (maklum balas 23/12, mockup v16-ap-telefon dipersetujui)

- **Kerja lebih masa** (Tindakan › Utama, semua peranti): +1 AP setiap kali, sehingga 3 kali sebulan. Harga Stress +5, +8, +12 (ikut pengali kesukaran: Mudah ×0.75, Hardcore ×1.4). Kesan ditunjukkan sebelum disahkan. Ditutup jika Stress akan melepasi 80, AP sudah penuh atau pemain dipenjara. AP bulanan asas dan had simpanan tidak berubah. Tidak boleh di-undo.
- **Telefon (≤600px)**: profil menjadi jalur ringkas yang melekat di atas (AP, IP, Dana, Reputasi, Stress); ketik untuk kawasan, umur, kesihatan dan takwim. Butang bulan seterusnya sentiasa di atas navigasi bawah. Tab atas yang berulang disorok.
- **Telefon**: notifikasi dan muzik pindah ke bar atas; bahasa, bantuan (?), Reset, lagu dan kelantangan muzik dalam ☰ Menu.
- **Telefon**: kad tindakan ringkas. Ketik kad untuk penerangan; butang AP melakukan tindakan. Tindakan yang disyorkan di tempat pertama.
- **Telefon**: bar atas kini benar-benar melekat semasa skrol (`overflow-x: hidden` pada body mematikan `position: sticky`).
- Tutorial dan Latihan menyorot butang yang betul pada telefon. Komputer dan tablet: susun atur tidak berubah.
- ANDAIAN: angka 5 / 8 / 12, had 3 kali dan had Stress 80.

## v16.18 — Pembetulan tempoh pengajian

- **Pembetulan** (Profil › Pendidikan): bar pengajian memaparkan tempoh asas (cth. "38 / 36 bulan", 106%) walaupun tempoh sebenar lebih panjang kerana jarak jauh (×1.5), peristiwa pengajian atau viva. Kini tempoh sebenar dipaparkan (cth. "38 / 54 bulan", 70%). Kiraan tamat pengajian tidak berubah.

## v16.17 — Parti PEJUANG (maklum balas baris 88 dan 92, mockup v16-parti-baharu dipersetujui)

- **PEJUANG** (Parti Pejuang Tanah Air) dalam menu PN, mod ringan. Sayap Pejuang Muda, Pejuanita dan Pejuanita Muda. Cawangan bulan 6, Bahagian bulan 8, Perhimpunan Agung November; pemilihan setiap 3 tahun dari 2027.
- **Kuota PN** (Tindakan › Parti): bermula dengan Jerlun dan 1 kerusi belum dipersetujui; tambah satu bagi setiap 20 Kekuatan. **Minta kerusi daripada PN** (2 AP) membuka mini game Rundingan Kerusi untuk kerusi pemain; permulaan rundingan naik ikut Kekuatan.
- **Persidangan Tahunan Negeri** (2 AP: Kekuatan +2, sekali setahun), **Bantu kempen calon PN** (1 AP: Hubungan PN +4; hubungan melebihi 50 susut 1 sebulan).
- **PRU**: kerusi PEJUANG dikira berasingan daripada kerusi PN lain. Jika PN menang: lobi Menteri dan Timbalan dibuka, Perdana Menteri daripada parti utama PN.
- **Pembetulan** (Amanah, BERSATU, PEJUANG): label musim Cawangan memaparkan "Bulan 8" walaupun musimnya bulan 6; kini "Bulan 6 (Jun)".
- **Pembetulan EN**: Struktur Organisasi: penerangan sayap dan bilangan ahli mengikut kumpulan kini diterjemah.
- ANDAIAN: kawasan operasi Semenanjung, 20,000 ahli, Jerlun sebagai kerusi tetap, tahun pemilihan, nama Majlis Pimpinan Tertinggi dan semua angka. Logo parti daripada pengguna.

## v16.16 — Parti MUDA (maklum balas baris 88 dan 92, mockup v16-parti-baharu dipersetujui)

- **MUDA** (Ikatan Demokratik Malaysia) dalam menu Lain-lain. Tiada cawangan atau sayap: ahli terus dalam Bahagian, dan semua ahli hadir Mesyuarat Bahagian.
- **Pemilihan pusat dua peringkat** (2029, setiap 3 tahun): 125 perwakilan memilih 25 ahli JKEP pada bulan 7, kemudian JKEP memilih Presiden (bulan 7 hingga 9, Tindakan › Parti). Perlu 13 undi; paling banyak dua janji kepada Kumpulan Wilayah (6), Selatan (5) atau Utara (4).
- Pemain juga boleh memilih untuk bertanding Timbalan Presiden atau Naib Presiden dalam JKEP (tambahan kepada mockup).
- **Janji** mesti ditunaikan dalam 3 bulan (1 AP setiap satu). Jika tidak: Kekuatan -2, akar umbi -5, dan kumpulan itu menentang pada undian JKEP seterusnya.
- **Tindakan khas**: Sekolah Politik (2 AP: Kekuatan +1, Sokongan Belia +2), Bahagi kerusi Blok Progresif (2 AP: undi +3, sekali setiap PRU), Isi kekosongan AJK Bahagian (2 AP, IP 140; tambahan kepada mockup supaya ahli baharu boleh menjadi calon sebelum 2029).
- PRU solo: Kekuatan bermula 6, bandar sehingga +4, luar bandar sehingga -4, Sokongan Belia sehingga +4.
- Struktur Organisasi: teks "(anda)" kini diterjemah dalam EN.
- ANDAIAN: kawasan operasi Semenanjung, 25,000 ahli, takwim bulan 5 dan 7, tiga kumpulan JKEP dan semua angka. Logo parti daripada pengguna.

## v16.15 — Parti BERSAMA; pembetulan Perdana Menteri (maklum balas baris 88 dan 92, mockup v16-parti-baharu dipersetujui)

- **Pembetulan**: parti kecil dalam kerajaan (bawah 34% kerusi kerajaan) tidak lagi mendapat NPC Perdana Menteri daripada partinya sendiri. PM datang daripada parti rakan dan bilangan menteri parti pemain ikut bilangan kerusi.
- **BERSAMA** (Parti Bersama Malaysia) dalam menu Lain-lain. Tiada cawangan, bahagian, sayap, perwakilan atau Badan Perhubungan.
- **Aplikasi Kancil** (Tindakan › Parti): tiga tugasan sebulan memberi Mata Kancil (+20, +30, +55). Pangkat: Sukarelawan 100, Pasukan Tugas 300 (pilih Data, Dasar atau Kempen: +10 mata bagi tugasan pasukan), Bakal Calon 600.
- **Penilaian calon**: Mata Kancil 40, Integriti 20, pengenalan di kawasan 20, temu duga dasar 20, bawah 50 tahun +5. Lulus 65: pencalonan pasti. 80 ke atas: undi +2.
- **Undi digital semua ahli** pada bulan 7 setiap 3 tahun dari 2029: Majlis Pimpinan (1,000 mata), Naib Presiden, Timbalan Presiden, Presiden.
- PRU solo: bandar sehingga +5, luar bandar sehingga -5, Undi Belia +4, tiada pakatan kerusi. Kekuatan bermula 12.
- ANDAIAN: kawasan operasi Semenanjung, agihan 29,200 ahli, tangga mata, tarikh pemilihan dan semua angka. Logo BERSAMA dan PSM daripada pengguna (lencana huruf PSM diganti).

## v16.14 — Parti sendiri: tubuh gabungan sendiri (Peringkat 2b, mockup v16-gabungan dipersetujui)

- **Tindakan › Parti › Hala tuju PRU › Tubuh gabungan sendiri** (Kekuatan 65, IP 300, RM 40,000, 4 AP): pilih nama, singkatan, warna dan 2 atau 3 parti rakan rekaan (NELAYAN, PROGRES, PEKERJA, ASB). ROS mengambil 3 bulan; pemain menjadi Pengerusi.
- **Perpaduan gabungan** (mula 60, turun 1 sebulan). Parti rakan menuntut sesuatu dari semasa ke semasa: terima (+8, ada kos), tawar (55%: +3, gagal -5) atau tolak (-8). Tidak dijawab dalam 2 bulan: -12. Di bawah 30: satu rakan boleh keluar; tiada rakan lagi: gabungan dibubarkan.
- Majlis Tertinggi gabungan (+6), jemput rakan baharu (3 AP, RM 10,000), bubarkan gabungan (Reputasi -3, Kekuatan -3).
- **PRU**: kerusi PH, BN dan PN dikira sebagai tiga blok. Jika Parlimen tergantung, pemain memilih membentuk kerajaan bersama PH + BN atau PN + BN, atau kekal pembangkang (Reputasi +3, Kekuatan +4). Jawatan PM hanya jika gabungan pemain blok terbesar dalam kerajaan; TPM jika 20% kerusi kerajaan ke atas.
- Hanya Presiden parti boleh mengurus gabungan (termasuk v16.13). Jika pemain kalah jawatan Presiden, NPC mengurusnya dan meter tidak bergerak.
- Kad kerusi, Dewan dan 222 Ahli Parlimen memakai nama gabungan pemain. Tiga tajuk berita baharu.
- ANDAIAN: simulasi PRU: Kekuatan 68 dengan 30 Bahagian ~23 kerusi; Kekuatan 100 dengan 80 Bahagian ~56; 140 Bahagian ~84. Logo gabungan satu simbol tetap. Sarawak belum dibuka.

## v16.13 — Parti sendiri: sertai gabungan (Peringkat 2a, mockup v16-gabungan dipersetujui)

- **Tindakan › Parti › Hala tuju PRU › Sertai gabungan** (Kekuatan 40, 4 AP, RM 15,000): pilih BN, PH atau PN. Peluang = 40% + Kekuatan + pakatan lalu + dasar + pertembungan pengundi + Reputasi. Terima kuota yang ditawarkan (+8%) atau minta 2 kerusi lagi (-10%). Keputusan selepas 3 bulan; ditolak: Kekuatan -3, tunggu 6 bulan.
- **Ahli gabungan**: kerusi pemain sentiasa dalam kuota, undi +8, lobi Menteri apabila gabungan menang. Hubungan turun 1 sebulan; di bawah 25 parti diberi amaran, kemudian boleh disingkirkan.
- Tindakan: Majlis Tertinggi gabungan (hubungan +6), **tuntut kerusi tambahan** (mini game Rundingan Kerusi, sekali setiap PRU), keluar gabungan (Reputasi -5, Kekuatan -5, larangan 24 bulan). Menentang kerajaan gabungan di Dewan: hubungan -8.
- Kad kerusi, Dewan, 222 Ahli Parlimen, PRK dan rundingan kerajaan mengikut gabungan. Jumlah 222 kerusi tidak berubah apabila parti masuk atau keluar.
- Parti yang memegang kurang 20% kerusi kerajaan tidak boleh menuntut jawatan PM atau TPM. Jika Parlimen tergantung, ketua gabungan berunding secara automatik.
- Tiga tajuk berita baharu: sertai, ditolak dan keluar gabungan.
- Pembetulan: parti sendiri tanpa gabungan tidak lagi ditawarkan rundingan kerajaan seolah-olah mengetuai BN.
- ANDAIAN: undi +8 (mockup +10) selepas simulasi; pecahan PH / BN ketika masuk PN ialah 58 / 42. Gabungan sendiri (Kekuatan 65) dan Sarawak belum dibuka.

## v16.12 — Kotak Reputasi (mockup v16-reputasi dipersetujui)

- Kad atas kini ada empat kotak: IP, Dana, AP dan **Reputasi** (2 × 2 di telefon). Tekan untuk butiran: kesan sekarang, cara menaikkan dan lima perubahan terakhir daripada log.
- Kesan ikut status: Ahli Politik Bebas melihat populariti PRU; Presiden parti sendiri tidak melihat peluang pencalonan (sentiasa diterima).
- Nama diseragamkan kepada "Reputasi" (dahulu "Reputasi Parti" dan "Reputasi peribadi" untuk nilai yang sama).
- Paparan sahaja: tiada formula berubah. ANDAIAN: tahap 0-29 Buruk, 30-44 Lemah, 45-59 Biasa, 60-79 Baik, 80-100 Cemerlang.

## v16.11 — Tubuh parti sendiri, Peringkat 1 (mockup v16-parti-sendiri dipersetujui)

- **Profil › Kerjaya › Tubuh Parti Sendiri**: syarat (Reputasi 50, IP 500, Dana RM 50,000), reka nama, singkatan, logo, warna dan dasar, kemudian pilih 4 penaja. Yuran RM 20,000; penaja 40 IP seorang; baki IP dibahagi dua.
- Sebaik memohon, pemain keluar parti dan menjadi Ahli Politik Bebas. Kerusi dikosongkan (Perkara 49A) dan PRK diadakan.
- **ROS mengambil 6 bulan**: satu pertanyaan (pinda atau kekalkan fasal), kemudian keputusan. Ditolak: rayu sekali, atau mohon semula selepas 3 bulan. Nama dan logo tidak hilang.
- **Lancar parti**: pemain menjadi Presiden, penaja menjadi Timbalan dan Naib Presiden. Nama, warna dan logo parti dipakai di seluruh permainan.
- **Kekuatan parti 0-100** (Tindakan › Parti): rekrut ahli, ceramah perdana, buka Bahagian. Had = 25 + 1.5 × bilangan Bahagian. Susut 1 sebulan tanpa usaha. Kekuatan menentukan undi dan kerusi parti dalam PRU.
- **Pakatan kerusi** dengan BN, PH atau PN dibuka 6 bulan sebelum PRU (Kekuatan 20): 1-5 kerusi tanpa pertembungan.
- Pemilihan parti setiap 3 atau 5 tahun, had penggal ikut perlembagaan yang dipilih. Pewaris mewarisi parti.
- Belum dibuka: sertai gabungan (Kekuatan 40), tubuh gabungan sendiri (Kekuatan 65), dan Sarawak.
- ANDAIAN: semua syarat, tempoh dan peluang ROS ialah angka permainan, bukan prosedur sebenar. Satu parti bagi setiap watak; nama tidak boleh ditukar selepas diluluskan. Pencalonan pengasas dalam PRU sentiasa diterima.

## v16.10 — Berita dalam game (maklum balas baris 93, mockup v16-berita dipersetujui)

- Kad **Berita** dalam Tindakan › Utama: setiap bulan ada akhbar tentang bulan yang baru tamat. Tajuk datang daripada kejadian sebenar (pilihan raya, PRK, jawatan, kabinet, undi tidak percaya, krisis tular, SPRM, gelaran, projek mega, RUU, isu kawasan). Bulan yang sunyi: isu kawasan rekaan.
- Tiga akhbar rekaan dengan sudut berbeza: **Suara Nusa** (neutral), **Warta Perdana** (menyokong kerajaan), **Lensa Rakyat** (mengkritik kerajaan). Jika pemain pembangkang, Warta mengkritik pemain dan Lensa menyebelahinya.
- **Keratan akhbar anda**: maksimum 24 muka depan penting. **Simpan gambar**: PNG 1080 px dengan tanda "berita rekaan daripada permainan".
- Paparan sahaja: tiada kesan pada IP, undi, AP atau Imej Awam. Tiada pop-up. Keratan kekal selepas lompat parti.
- ANDAIAN: nama akhbar, petikan dan penduduk rekaan.

## v16.09 — Kerusi menteri dan 222 Ahli Parlimen (maklum balas baris 95, mockup v16-kerusi-menteri dipersetujui)

- Kad **Jemaah Menteri** kini ada tiga paparan: **Senarai** (setiap menteri dan timbalan dengan kerusi, negeri, undi dan majoriti), **Peta kerusi** dan **222 kerusi** (carian, tapisan negeri / parti / kabinet).
- Semua pemain, termasuk pembangkang: butang **Lihat 222 Ahli Parlimen** dalam kad Kerusi Parlimen selepas PRU pertama.
- Jumlah setiap blok sentiasa sama dengan carta Dewan. Kerusi, undi dan majoriti pemain ialah rekod sebenar; PRK semasa penggal menukar kerusi yang terlibat. PRK di kawasan lain kini memilih kerusi yang memang dipegang blok itu.
- Teknokrat, dan pegawai parti apabila parti kehabisan kerusi, ialah Senator. Menteri Sabah/Sarawak memegang kerusi di sana.
- Pembetulan: nama menteri bagi pemain bukan PM dahulu bertukar setiap Januari; kini kekal sepanjang penggal.
- ANDAIAN: pemenang kawasan lain, nama, undi dan majoriti ialah rekaan. Paparan sahaja, tiada kesan permainan. Selepas lompat parti, anggaran kerusi lain disusun semula ikut parti baharu.

## v16.08 — Prestasi Negeri & Projek Mega (maklum balas baris 87, mockup v16-prestasi-negeri dipersetujui)

- Kad **Prestasi Negeri** (tab Tindakan › Kerajaan) untuk EXCO, Menteri Besar / Ketua Menteri / Premier, dan ADUN kerajaan (lihat sahaja): Indeks 0-100 daripada lima petunjuk (KDNK, pengangguran, infrastruktur, perkhidmatan rakyat, alam sekitar), carta 12 bulan dan kedudukan 13 negeri.
- **Projek Mega** (16 projek): cadang (3 AP) → tender → bina → siap. EXCO melihat projek portfolionya sahaja dan peluang lulus ikut KPI (35% + 0.6 × KPI); ketua kerajaan negeri terus lulus dan melihat semua. Tender terbuka: lewat 2 bulan, KPI +3. Rundingan terus: mula segera, kos +15%, 35% kemungkinan laporan audit (KPI -8, Risiko SPRM +20). Tiga jenis kejutan pembinaan; tidak dijawab = pegawai negeri memutuskan.
- Siap: petunjuk naik, IP +20 (selepas redaman), Akar umbi +5. Projek yang sama boleh diulang selepas 5 tahun.
- **Kesan indeks:** ≥ 65: KPI +2 sebulan, undi DUN +4, lobi EXCO +10% · 50-64: +1 / +1 / 0 · 40-49: tiada · < 40: -2 / -4 / -10%. Undi hanya untuk kerusi DUN apabila parti pemain dalam kerajaan negeri.
- Dana pembangunan (RM juta, had 200) diisi setiap Januari ikut kedudukan: 80 / 65 / 50. Tindakan khas EXCO bulanan juga menaikkan satu petunjuk sedikit.
- ANDAIAN: semua angka negeri dijana rawak bagi setiap watak dan dilabel rekaan; ia bukan penilaian negeri sebenar. Simulasi 5 tahun: tanpa projek indeks turun ke ~50, dengan projek ~62.
- Label navigasi "DUN" tidak lagi melimpah dalam EN.

## v16.07 — Ikon tab gaya komik (mockup v16-ikon-tab dipersetujui)

- Sembilan tab utama (Peta, Tindakan, Profil, Pemilihan, Mesyuarat, Dewan, Istana, Kedutaan, Pilihan Raya) memakai ikon SVG sendiri (`js/ikon.js`) dan bukan emoji, jadi rupanya sama pada semua peranti. Versi mod gelap bergaris cerah.
- Tab yang dipilih: kotak kuning dan teks gelap (dahulu teks kuning di atas putih sukar dibaca); sama di navigasi bawah dan tab atas.
- Banner Yang di-Pertua Negeri, Duta dan Yang di-Pertua Dewan Negara kini kuning; Senator merah. Gradien ungu dan biru dibuang.
- Emoji di tempat lain tidak berubah.

## v16.06 — Istiadat kurniaan gelaran 3D (maklum balas baris 98, prototaip v16-gelaran-3d dipersetujui)

- Apabila gelaran dikurniakan (Datuk, Dato', gelaran negeri, Tan Sri, Tun, termasuk Tun ketika dilantik Yang di-Pertua Negeri), istiadat 3D ~6 saat dimainkan: berjalan ke pentas, bintang tersemat, hadirin bertepuk tangan, nama lama bertukar kepada nama bergelar. Boleh dilangkau.
- Bintang dan konfeti ikut aras gelaran. Pakaian dan tudung / songkok ikut watak dan parti. Pingat biasa kekal dengan notis sedia ada.
- Paparan sahaja: peraturan dan kesan gelaran tidak berubah. Togol "Animasi istiadat: hidup / mati" dalam kad Gelaran. Gagal dimuat, tiada WebGL atau dimatikan: notis biasa.
- ANDAIAN: bintang, selempang dan dewan ialah rekaan, bukan darjah sebenar; tiada watak Sultan atau Agong. Enjin 3D v=5.

## v16.05 — Gelaran lebih jelas (maklum balas baris 85, 89, 94, 97)

- **Baris 85** (Dato' Johor tidak dikurnia walaupun 48/48 bulan): apabila tempoh sudah cukup, kad Gelaran kini menyatakan syarat yang belum lulus (Integriti, Reputasi, gelaran tahap Datuk, tahap sebelumnya, disiplin) atau bulan istiadat seterusnya dan peluang. Peraturan tidak berubah. Kerabat diraja: tempoh sebenar (24 / 30 bulan) dipapar.
- **Baris 94**: jubin "Gelaran & pingat" di Profil › Ringkasan membuka kad Gelaran terus.
- **Baris 97**: Gelaran Utama boleh dipilih "Persekutuan sahaja" (Datuk / Tan Sri tanpa gelaran negeri).
- **Baris 89** (Tan Sri + Dato' Seri): bukan pepijat; penerangan ditambah dalam kad.

## v16.04 — Ceramah Perdana 3D (prototaip v16-ceramah-3d dipersetujui, tanpa hujan)

- Kempen PRU: Ceramah Perdana kini dibuka di pentas 3D. Hadirin tiba, anda membuat tiga pilihan ucapan (isu utama, sampukan, penutup), hadirin bertindak balas, kemudian keputusan sebenar dipaparkan.
- Sambutan 0-100 hanya menentukan kedudukan dalam julat sedia ada (5-12 asas). Kos RM3,000, Jentera -20%, Stress +5, pengganda kawasan, ulangan dan keletihan tidak berubah.
- Isu dan kesesuaiannya ikut data janji manifesto (enam isu, tiga dipilih setiap malam, sekurang-kurangnya satu paling sesuai). Empat jenis sampukan dengan jawapan terbaik yang berbeza.
- Latar ikut profil kawasan (kampung, rumah kedai, flat); bilangan hadirin ikut sokongan; warna, pakaian penceramah dan nama kerusi ikut simpanan. Bebas: warna neutral.
- Langkau = rawak seperti biasa. Tutup sebelum naik ke pentas = tiada kos; selepas naik, ceramah dikira ikut sambutan semasa. Nasib ditetapkan ikut hari kempen, jadi memuat semula halaman tidak mengubahnya.
- Togol "Ceramah 3D: hidup / mati" di bawah tindakan kempen. Peranti perlahan: ketajaman turun, kemudian hadirin dikurangkan, akhirnya 3D dimatikan. Gagal dimuat: ceramah biasa.
- Skop: kempen PRU sahaja; Ceramah Kilat PRK dan ceramah khas parti tidak berubah. Kejutan "Hujan lebat malam ceramah" sedia ada kekal sebagai kad biasa.
- Papan nama dan papan tulis Pejabat 3D kini memakai fon permainan. Enjin 3D v=4.

## v16.03 — Pejabat Anda 3D (prototaip v16-pejabat-3d dipersetujui)

- Profil › Ringkasan: kad "Pejabat Anda" membuka bilik 3D (pilihan). Lima tahap ikut jawatan tertinggi semasa: bilik gerakan Cawangan → Bahagian → wakil rakyat → Menteri → Perdana Menteri.
- Isi bilik ikut simpanan: Stress (kertas dan kopi atas meja), bilangan pencapaian (piala), pasangan dan anak (gambar), warna parti (bendera, baju), sokongan parti (papan). Dipecat / Bebas: tiada bendera parti.
- Ketik barang untuk maklumat dan butang pintasan ke bahagian berkaitan. Kerusi plastik dari bilik gerakan pertama dibawa ke setiap pejabat.
- Apabila jawatan mengubah tahap pejabat: kad bertanda "Berpindah"; lawatan seterusnya memainkan babak pindah yang boleh dilangkau. Hilang jawatan = pejabat mengecil semula.
- Tiada kesan pada angka permainan. Tiada WebGL, gagal dimuat atau terlalu perlahan: ditutup dengan notis. Enjin 3D kini v=3.
- ANDAIAN: Menteri Besar, EXCO dan Timbalan Menteri memakai pejabat Menteri; Senator dan jawatan parti peringkat pusat (pangkat 8 ke atas) memakai pejabat wakil rakyat; bendera parti ialah warna sahaja, tanpa logo.

## v16.02 — Malam Pengiraan Undi 3D (prototaip v16-malam-undi-3d dipersetujui)

- Selepas hari mengundi PRU: tawaran "Tonton (3D)" atau "Terus ke keputusan". Peta 222 kawasan Parlimen diumumkan satu demi satu, bar kerusi setiap blok ke garis 112, laju 1× / 3×, langkau bila-bila masa.
- Kerusi pemain (Parlimen, atau DUN dalam Parlimen induknya): kiraan langsung ikut data saluran, undi akhir dan majoriti sebenar permainan; kiraan semula dipapar jika berlaku.
- Jumlah kerusi setiap blok sama dengan carta Dewan / kad Kerusi Parlimen. Pemenang kawasan lain ialah ANGGARAN yang dipadankan dengan jumlah itu (dilabel dalam paparan).
- "Terus ke keputusan" diingat: PRU akan datang terus ke keputusan biasa; butang "📺 Tonton malam undi (3D)" kekal dalam modal keputusan dan menghidupkan semula tawaran.
- Notis MENANG / KALAH disorok sehingga malam undi selesai. Tiada WebGL, gagal dimuat atau bawah 12 fps: keputusan biasa. Tidak ditawarkan bagi PRN Sabah / Sarawak.
- Enjin 3D kini v=2 (Dewan + peta undi dalam satu fail).

## v16.01 — Avatar PKR: baju korporat rasmi (mockup v16.01-avatar-pkr dipersetujui)

- Enam avatar PKR: lelaki berkemeja putih, kolar biru muda berlapik merah, poket berjalur biru; wanita berblaus putih berjalur merah, tudung putih (Veteran: biru cair). Lelaki 41–59 kini bercermin mata.
- Latar wanita: merah → biru. Tompok kulit di atas rambut Wanita tanpa tudung ditutup. Lencana parti sedia ada dikekalkan.

## v16.00 — Dewan 3D (prototaip v16-dewan-3d dipersetujui)

- Tab Dewan: togol "2D | 3D" (Dewan Rakyat, DUN dan sejarah PRU). 2D kekal sebagai lalai; pilihan diingat pada peranti. Data blok, kiraan kerajaan dan kerusi anda (termasuk wakil Bebas) sama dengan carta 2D.
- Tiga sudut pandangan (seluruh dewan, kerusi anda, Speaker); ketik kerusi untuk parti dan bloknya. Leret menegak masih menatal halaman.
- Undian RUU / Bajet dalam mod 3D: belah bahagi dimainkan ikut keputusan yang sudah dikira (peraturan tidak berubah), boleh dilangkau; notis keputusan disorok sehingga selesai.
- Enjin `js/dewan-3d-enjin.js` (three.js, MIT) dimuat hanya apabila 3D dipilih dan dibawa ke cache versi seterusnya (`KEKAL` dalam sw.js) untuk kegunaan luar talian.
- Ketajaman turun sendiri jika bawah 45 fps dan dipulihkan apabila paparan berhenti. Gagal dimuat, tiada WebGL atau bawah 15 fps: kembali ke 2D dengan notis.
- ANDAIAN: kedudukan kerusi dalam blok ialah ilustrasi; siapa yang mengundi silang tidak disimpan oleh permainan, hanya jumlahnya tepat.

## v15.24 — Turutan lencana Profil ikut pangkat (mockup v15.24-lencana dipersetujui)

- Jawatan parti disusun ikut pangkat, tertinggi di atas; Pengerusi Badan Perhubungan (pangkat 8) / Ketua Sayap Negeri (pangkat 6) kini termasuk dalam susunan ini (dahulu ditambah di hujung). Cth. Ketua Angkatan Muda Negeri Perak → Ketua Angkatan Muda Cabang → Ketua Angkatan Muda Ranting.
- Kemudian wakil rakyat & kerajaan (ADUN, Ahli Parlimen, Menteri, Senator, Speaker), kemudian Badan dan Veteran.

## v15.23 — Lencana Ketua Negeri terpotong (tangkapan skrin pemain)

- Lencana Profil "Ketua Angkatan Muda Negeri Perak" dipapar sebagai dua lajur ("Pera k"): label dan nama negeri kini satu blok teks dalam lencana (`.bo-teks`).

## v15.22 — Mini game Rundingan Kerusi (mockup v15.22-runding dipersetujui)

- Modul baharu `js/runding.js` + `js/runding-ui.js`: apabila kerusi anda di luar kuota parti dalam gabungan (cth. PKR dalam PH, kerusi untuk DAP), berunding dengan wakil parti rakan: 2 AP, 3 pusingan, satu kad setiap pusingan.
- Kad: 📊 Hujah data (+12 hingga +20, ikut Reputasi & sentimen), 🔁 Tukar kerusi (+30; satu kerusi parti diserah kepada rakan pada PRU), 💰 Sokong jentera (+15, RM 8,000), 🏛️ Kongsi DUN (+20), 😤 Desak (+25, kesabaran −1, hubungan −5; 2× desak = putus).
- Persetujuan bermula ikut kekuatan tuntutan rakan (komposisi pengundi); sasaran 70. Berjaya: kerusi menjadi kuota parti anda (PRK itu / PRU semasa), IP +5. Gagal: IP −2. Putus: IP −2, hubungan gabungan −10.
- Tempat: modal PRK, modal pencalonan PRU (Parlimen / DUN), dan butang "Runding Kerusi <gabungan> Negeri" (Pengerusi / Ketua Sayap Negeri) jika kerusi anda di luar kuota.
- Modal PRK: "Kerusi dipertahankan oleh parti anda" → "oleh gabungan anda (PH); calon daripada DAP" bagi kerusi rakan.
- Syarat lain pencalonan (IP, jawatan) kekal.

## v15.21 — Ketua Negeri: lencana Profil & kad (tangkapan skrin pemain: Ketua Angkatan Muda PKR Negeri Perak)

- Profil: lencana baharu bagi Pengerusi Badan Perhubungan / Ketua Sayap Negeri (cth. "Ketua Angkatan Muda Negeri Perak"); dahulu tiada.
- "Runding Kerusi BN Negeri" → ikut gabungan parti (PKR/DAP/AMANAH: PH, PAS/BERSATU: PN, …).
- Pengerusi: "Kedudukan anda #1 / 24 Ketua … Cabang" → "Skor prestasi anda" + amaran digugurkan jika skor < 45 (kedekatan menyumbang 45%).

## v15.20 — Keluarga waris & riwayat selepas dipecat (rakaman pemain: Teruskan Dinasti)

- Teruskan Dinasti: ayah / ibu waris kini pemain generasi lalu dan pasangannya (dahulu nama datuk rawak, cth. "bin Tengku Mohd Azhari" walhal bapa "bin Tengku Abdullah"); tahun wafat = tahun kerjaya tamat.
- Adik-beradik waris = anak lain pemain lalu (nama, umur, jantina, kerjaya kekal); dahulu umur dijana semula (cth. Izzati 65 → 75).
- "wafat null" dibaiki (tahun wafat diisi / "telah wafat"); "Allahyarham / mendiang" → Allahyarham, Allahyarhamah atau mendiang ikut keluarga.
- Simpanan waris lama: nama ayah/ibu dibaiki daripada rekod Pokok Dinasti.
- Senarai calon waris: jawatan sayap ikut had umur (bukan "Ketua Puteri Cabang" pada umur 72); "jawatan dikekalkan" bagi jawatan Dewan Induk.
- Riwayat: sertai parti lain selepas dipecat → "Menyertai parti baharu", bukan "Lompat parti" (simpanan lama juga).

## v15.19 — Dewan Rakyat & acara rawak bagi pemain Bebas

- Carta Dewan: titik kerusi pemain dipindah dari blok bekas parti ke "Bebas/lain"; kiraan Kerajaan / Pembangkang ikut sikap (mesra kerajaan / pembangkang).
- Baris atas Dewan: "Bukan kerajaan PH" → "Bebas · pembangkang" / "Bebas · mesra kerajaan".
- Kad pembangkang: "Ahli Parlimen Bebas (pembangkang)", "Kerusi pembangkang N", tidak layak Ketua Pembangkang, bonus kerusi parti tidak terpakai; mesra kerajaan: kad pembangkang disembunyikan.
- Acara rawak: pemain dipecat hanya menerima acara tanpa unsur parti (wakil rakyat, luar negara, kewangan, SPRM, kebakaran rumah, ponteng Dewan, dokumen kerajaan, demonstrasi). Acara cawangan / sayap / AJK / Tataetika parti disekat.

## v15.18 — Unsur parti dibuang bagi pemain Bebas (rakaman pemain: dipecat PKR)

- Bar atas: logo PKR + "PKR" → logo Nusa Politik + "Bebas" semasa pemain dipecat (dipulihkan apabila menyertai parti).
- PRK kempen kilat / keputusan: "Anda (PKR)" (UMNO dijenamakan semula) → "Anda (Bebas)" bagi calon Bebas; juga bar PRU dua penjuru.
- Kad Kerusi Parlimen / DUN: "Pakatan Harapan (★ parti anda)" → "(bekas parti anda)".
- Sentimen Pengundi: tiada "Sokongan AJK" dan "Populariti parti" bagi Bebas (diganti Reputasi peribadi); kad Sokongan & Reputasi: "Reputasi Parti" → "Reputasi peribadi".
- Kad hitam "Anda telah dipecat" (rayuan / sertai parti lain / bertanding Bebas) kekal.

## v15.17 — 🧍 Wakil Bebas: mesra kerajaan atau pembangkang (mockup v15.17)

- Wakil rakyat yang menang PRU / PRK sebagai Bebas memilih kedudukan dalam modal "🧍 Kedudukan anda di Dewan" (bulan selepas menang, dan semula setiap penggal baharu):
  - 🤝 Mesra kerajaan: status kerajaan (peruntukan kawasan penuh, isu / komuniti kerajaan), Imej Awam −3, peluang 12% setiap Januari dilantik Pengerusi GLC rekaan (elaun RM 4,000 + IP 3 sebulan). "Bangkang keras" dalam perbahasan Dewan Rakyat = amaran; kali kedua sokongan ditarik (kembali pembangkang).
  - ⚖️ Pembangkang bebas: Imej Awam +2, bebas mengundi, peruntukan ×0.4.
- Kad "🧍 Wakil Rakyat Bebas" (Profil › Jawatan): tukar kedudukan sekali setahun (2 AP, Imej Awam −2 tambahan). Lencana "Ahli Parlimen (Bebas, mesra kerajaan / pembangkang)".
- Pembetulan status kerajaan automatik (`baikiStatusKerajaan`) tidak lagi menyentuh wakil Bebas. Menyertai parti kekal mengosongkan kerusi (Perkara 49A(1)(b)).
- ⚠️ Penyimpangan daripada mockup: lantikan Timbalan Menteri tidak dilaksana (hanya Pengerusi GLC); kiraan kerusi blok kerajaan Dewan tidak berubah; tiada undian individu usul tidak percaya bagi MP biasa, jadi "wajib sokong" dikuatkuasakan melalui perbahasan.

## v15.16 — PRK: calon Bebas bagi pemain dipecat (laporan pemain)

- PRK Damansara (penyandang meninggal dunia): "Mohon dicalonkan" dilumpuhkan dengan sebab "bertanding sebagai calon Bebas", tetapi tiada butang Bebas, jadi pilihan hanya "Tidak bertanding". Kini pemain yang dipecat mendapat pilihan "🧍 Bertanding sebagai calon Bebas" (tanpa kelulusan parti, tanpa jentera / tokoh parti, populariti parti 30), termasuk PRK yang sudah diisytiharkan dalam simpanan. Menang = wakil Bebas (menyertai parti kemudian mengosongkan kerusi).

## v15.15 — Lompat parti (rakaman pemain: dipecat WARISAN → PKR)

- Modal lompat parti menyatakan serentak "kerusi dikosongkan" (Perkara 49A) dan "kerusi kekal" (dipecat). Bagi Ahli Parlimen yang menang sebagai calon Bebas, menyertai parti mengosongkan kerusi: amaran kini menyebut "Anda menang kerusi itu sebagai calon Bebas: menyertai parti = kerusi dikosongkan", dan nota dipecat hanya menyebut "tiada penalti Reputasi".
- Keluarga yang berjawatan sayap dalam parti lama terus memegang jawatan itu dalam parti baharu (cth. "Ketua Puteri Cabang PKR" sejurus lompat). Kini keluarga berpindah bersama sebagai ahli biasa: jawatan sayap lama tamat (bekas jawatan dikira untuk serah kerusi), sayap dinilai semula ikut parti baharu; baris "Keluarga dalam parti" dalam modal dan berita dalam kad Keluarga.
- Borang pendaftaran lompat parti: "Menjadi ahli … sejak" dikunci kepada "Ahli baharu (<tahun permainan>)" (dahulu "Ahli baharu (2026)" walaupun tahun 2104).

## v15.14 — 🔄 Transisi sayap anak & pasangan

- Sebelum ini hanya pemain melalui transisi; anak / pasangan kekal dalam sayap asal selamanya (cth. Ketua Pemuda Bahagian berumur 60), dan ahli Induk tiada jawatan.
- Kini setiap Januari, anak / pasangan yang melepasi had umur atas sayap (ikut `sayap.js` & parti: Pemuda 40, Puteri 35, Putera MIC 29, Wanita 59, AMK 35 ...) beralih: Puteri → Wanita (jawatan turun satu tahap), Pemuda → Dewan Induk (Ketua Sayap Bahagian → AJK Bahagian, AJK Sayap Bahagian → Ketua Cawangan, AJK / Naib Cawangan → AJK Cawangan), Putera → Pemuda; mesej "🔄 … beralih dari … ke …".
- Dewan Induk kini ada kenaikan jawatan anak / pasangan (AJK Cawangan → Ketua Cawangan → AJK Bahagian) pada tahun pemilihan, dan dipaparkan dalam Struktur.
- Bekas jawatan sayap disimpan ("bekas Ketua Pemuda Bahagian") dan dikira untuk serah kerusi tahap 🟢. Amaran "🔄 beralih ke … dalam N tahun" 2 tahun sebelum had.
- Ahli dalam simpanan lama yang terlalu muda bagi sayapnya (cth. Wanita 31 tahun) tidak dipindahkan.

## v15.13 — Serah kerusi: anak benar-benar menggantikan anda (rakaman pemain)

- Rakaman: pemain Ahli Parlimen + ADUN Bandar Utama, anak sulung juga "ADUN Bandar Utama", dan anak kedua dicalonkan untuk DUN yang sama. Punca: anak yang dicadangkan bertanding "secara berasingan" walaupun anda juga bertanding dan menang DUN itu; selarasan bulanan kemudian menamatkan penggal anak.
- Kini jika anda menang DUN yang diserahkan, anak menggantikan anda sebagai calon parti dan mewarisi kemenangan; status ADUN anda dilepaskan (status Ahli Parlimen kekal). Simpanan lama yang kedua-duanya memegang DUN sama (anak menang pada PRU yang sama) dibetulkan pada bulan seterusnya: anak kekal ADUN.
- DUN yang sudah dipegang seorang anak tidak boleh diserahkan kepada anak lain; pencalonan sedia ada bagi DUN itu dibatalkan dengan mesej.

## v15.12 — 🔁 Serah kerusi kepada anak tanpa jawatan parti (mockup v15.12)

- Syarat "AJK Sayap Bahagian ke atas" dibuang: semua anak 21+ boleh dicadangkan (anda Ahli Parlimen / ADUN). Risiko ikut asas parti anak:
  - AJK Sayap Bahagian ke atas: Reputasi −2, 25% Akar Umbi −3, peluang dipilih seperti sebelum ini.
  - Ahli sayap / AJK Cawangan: Reputasi −3, 45% Akar Umbi −4, peluang dipilih −10%.
  - Ahli biasa / bukan ahli: Reputasi −4, 65% Akar Umbi −5, peluang dipilih −20%, 30% liputan "anak emas" (Imej Awam −2); didaftarkan sebagai ahli biasa.
- Butang serah kerusi memaparkan amaran tahap risiko.

## v15.11 — 🧓 Ibu bapa & adik-beradik (mockup v15.11)

- Ibu bapa bernama: nama ayah diambil daripada nama pemain ("bin Tengku Abdullah" → Tengku Abdullah bin Tengku …; a/l, anak, keturunan dikekalkan), ibu dijana; kerjaya ibu bapa. Nama adik-beradik diselaraskan supaya berkongsi bapa dengan pemain (dan awalan keturunan), tanpa nama berulang.
- Tindakan: 🏡 Ziarah ibu bapa (sebulan sekali), 🤲 Minta restu sebelum PRU (musim kempen), 🎉 Rumah terbuka perayaan ikut kaum (setahun sekali, semua hubungan +10).
- Adik-beradik: label Abang / Kakak / Adik, umur, bar hubungan; ☕ Jumpa; tindakan ikut kerjaya (penjawat: maklumat dalaman; politik: kempen bersama / sokong pencalonan, bonus pemilihan cawangan / bahagian +1 bila AJK Bahagian & hubungan ≥ 50; guru: tuisyen kampung; kontraktor: isytihar jarak).
- Hubungan −2 sebulan jika tidak berjumpa 6 bulan; ahli politik dengan hubungan < 25 boleh menjadi pengkritik. Peristiwa: ibu / ayah uzur (tanggung rawatan: peluang meninggal tahun itu ÷2), pinjaman RM 5,000, penjawat awam disiasat; pertikaian harta pusaka bila ibu bapa meninggal (hubungan < 40).
- ⚠️ Angka kesan, kekerapan dan ambang hubungan ialah penyeimbang simulasi.

## v15.10 — Calon Menteri Besar (laporan pemain)

- "Dato' Hariz bin Badrul · Ketua Wanita Negeri": nama NPC dijana (20% perempuan) sebelum jawatan dipilih. Kini jawatan dipilih dahulu: Ketua Wanita / Puteri Negeri perempuan, Ketua Pemuda Negeri lelaki dan generasi muda.
- Lencana jawatan dua baris (cth. "Timbalan Pengerusi Negeri") tidak lagi berbentuk kapsul herot (bucu 10px).

## v15.09 — Bar Keputusan Pengundian (laporan pemain)

- Peratus dalam bar pecahan undi terpotong: `display:grid` meletakkan peratus pada baris kedua dalam bar setinggi 26px. Kini label + peratus sebaris (flex), label terlalu panjang dipendekkan, segmen < 20% papar peratus sahaja, dan petunjuk warna penuh di bawah bar.
- Calon Bebas bekas PKR di Port Dickson berdepan "Calon PKR" dan "PKR": label lawan diambil daripada kolam lawan berpusat UMNO (MIXED: PKR, PAS) kerana `bertandingBebas` tidak menetapkan lawan. Kini lawan Bebas ikut modul parti asal (cth. PKR → PAS / Bersatu), dan label lawan keputusan tidak boleh sama dengan parti sendiri, parti asal calon Bebas atau rakan blok parti sendiri.

## v15.08 — Nama pasangan keturunan (laporan pemain)

- Pasangan "Sharifah Najwa binti Jamal" dijana generator lama tanpa gelaran bapa. Simpanan sedia ada kini dibetulkan semasa dimuat: Sharifah / Syed → "binti Syed …", Puteri → "binti Megat …" (hanya jika bapa Megat), Dayang → "binti Abang …", Tengku / Raja / Wan / Nik … sama. Pasangan dan menantu; nama yang ditukar sendiri oleh pemain tidak diubah.
- Generator semasa (v15.05 + calon kerabat v14.93) sudah konsisten: 360 bulan calon pasangan diuji, tiada "Sharifah" tanpa "binti Syed".

## v15.07 — Pembaikan daripada rakaman skrin pemain (Keluarga)

- Pemain bernama "Tengku Roslan Redzuan bin Tengku Abdullah" (tanpa status kerabat): anak bernama "Nur Farhana binti Tengku Roslan Redzuan" tanpa "Tengku". Kini awalan keturunan bapa diwarisi (Tengku, Tunku, Raja, Engku, Wan, Nik, Ku, Pengiran; Syed → Sharifah, Megat → Puteri, Abang → Dayang), termasuk anak sedia ada dalam simpanan.
- Pepijat kerabat.js: jantina pemain ("Lelaki" / "Perempuan") dibanding terus dengan 'L', jadi anak lelaki kerabat keturunan tidak pernah mendapat gelaran bapa dan pemain perempuan Perlis mendapat "Syed" (bukan "Sharifah").
- Skrin sentuh: butang lumpuh hanya menyimpan sebab dalam atribut `title` (tooltip hover) yang tidak kelihatan pada telefon, jadi mengetik "Laksana" (Ajak pasangan berkempen) atau butang Masa bersama anak tiada sebarang maklum balas. Kini ketikan memaparkan toast "🔒 <sebab>" (semua kad yang guna corak ini).
- Enjin nama v15.05: buang "Sharifah …" / "Dayang …" daripada kolam nama biasa (mesti "binti Syed …").
- Ujian: unit v15.07 + `tools/ujian-sentuh.js`.

## v15.06 — ⚖️ Lembaga Disiplin sebagai badan bebas (mockup v15.06)

- Laporan pemain: ADUN Menteri Besar Kelantan boleh serentak menjadi Pengerusi Lembaga Disiplin. Dalam UMNO sebenar jawatan ini dipegang veteran / bekas menteri bersara / tokoh undang-undang (Tengku Ahmad Rithauddeen, Mohamed Apandi Ali, Zulhasnan Rafique, Hafarizam Harun), bukan pemegang jawatan politik aktif.
- Syarat tawaran Pengerusi Lembaga Disiplin: tiada jawatan kerajaan (MB / KM / EXCO / Menteri / Timbalan Menteri / PM), bukan Naib Presiden ke atas atau Ketua Sayap Pusat, umur ≥ 55, Integriti Parti ≥ 60. Jawatankuasa Perlembagaan: tiada jawatan kerajaan / bukan Naib Presiden ke atas. Ahli Veteran UMNO, ijazah Undang-undang atau bekas Menteri: peluang tawaran ×2.
- Konflik kepentingan (semakan bulanan): jawatan dilepaskan automatik jika pemain memegang jawatan kerajaan atau jawatan tertinggi parti (termasuk simpanan lama).
- Peristiwa tekanan kes disiplin (bulan 3, 40%): Tangguh ikut arahan / Teruskan pendengaran / Letak jawatan sebagai bantahan; tamat sendiri selepas 3 bulan.
- Pemain Presiden: calon Lembaga Disiplin "Tan Sri Dr." rekaan dengan latar (bekas hakim, bekas Peguam Negara ...); bebas (Integriti +2 setiap PAU) atau setia (kekuatan Presiden +1, Risiko Etika parti +3 setiap PAU).
- ⚠️ Ambang umur, Integriti, peluang dan angka kesan ialah penyeimbang simulasi.

## v15.05 — 🧑‍🤝‍🧑 Generator nama NPC (mockup v15.05)

- Nama Melayu ikut **generasi**: tahun lahir NPC (umur ikut kumpulan: Pemuda / Puteri muda, NPC bergelar / Pusat / Veteran senior) memilih kolam klasik (≤ 1965), pertengahan (1966–1985) atau moden (≥ 1986). Bapa sentiasa generasi lebih tua. Tahun permainan bergerak: menjelang 2060 NPC senior bernama generasi moden.
- Kolam ~350 nama Melayu; bentuk 1–3 perkataan; ejaan pelbagai (Mohd / Mohamad / Md, Abdul / Abd, Yusof / Yusoff ...); "Abdul" sentiasa berpasangan, tiada lagi "bin Mohd" bersendirian.
- Sentuhan klasik: "bin Haji …", keturunan (Wan, Nik, Megat, Syed / Sharifah, Raja, Ku, Pengiran), Che, Dr. / Ir. (senior), Ustaz / Ustazah (Majlis Ulama, PAS). Gaya negeri pemain: Kelantan-Terengganu, Kedah-Perlis, Johor, Sabah.
- Cina: tiada suku kata berulang, nama Inggeris lebih kerap bagi generasi muda, kolam nama keluarga lebih besar. India: kolam ×3 (bapa klasik), ~8% Sikh. Dayak / KDM: kolam lebih besar, bapa bukan nama sendiri.
- Senarai larangan gabungan menyerupai ahli politik sebenar; `opts.elak` mengelak pendua dalam satu senarai (Struktur, calon Blok, calon PRU, Majlis Negeri).
- UMNO kini turut guna enjin ini (negeri.js, rival.js, election.js, incumbent.js); pencabar incumbent tidak lagi "Puan Hajjah … bin …". Keluarga: nama polos, anak / cucu generasi moden.
- `MyPolitikData.panggilan`: nama panggilan mesra (Pak Man, Kak Som, Ah Seng) dalam mesej "rangkul" pencabar.
- ⚠️ Nama NPC yang dijana semula (Struktur, saingan) bertukar sekali selepas kemas kini; nama yang disimpan kekal.

## v15.04 — 🏛️ Badan UMNO (mockup v15.04)

- `js/badan.js` + `js/badan-ui.js`: kad **🏛️ Badan UMNO** (Tindakan › Parti, UMNO sahaja). Semua jawatan dilantik, tiada pemilihan.
- 🎓 **UMNOSiswa**: sedang belajar di IPT dalam negara, umur ≤ 30. Program kampus / kenyataan isu; Pengerusi Kampus (dilantik Pemuda Negeri, bonus pemilihan Pemuda Cawangan +3) → Presiden UMNOSiswa Malaysia (bulan 8, pemerhati PAU).
- ✈️ **Kelab UMNO Luar Negara**: sedang belajar di luar negara. Himpun pelajar, Executive Apprentice (bulan 6–8, peluang lantikan kerajaan), Pengerusi Kelab (bahas PAU). Alumni layak Ketua Sekretariat KULN.
- 🕌 **Majlis Ulama UMNO**: bidang Pengajian Islam / al-Azhar. Halaqah → Panel Muzakarah → Anggota Tertinggi; nasihat (Restu Presiden). Panel ke atas: kempen PRU +1.
- 📜 **Lantikan Presiden** (Ketua Bahagian ke atas): 1–3 tawaran selepas PAU (bulan 10; rombakan pada tahun pemilihan), Terima / Tolak (Restu −3), AP +1 sebulan + kesan jawatan; dilucutkan jika Restu < 20. Restu Presiden dikongsi dengan Veteran UMNO.
- Jika pemain Presiden: lantik barisan NPC rekaan (cekap: kesan jabatan; setia: kekuatan pertandingan Presiden +1 setiap satu, maks 3).
- Integrasi: pru.js (bonus kempen), election.js (bonusUndi), kabinet.js (Executive Apprentice), gelaran.js (Majlis Raja-Raja), Struktur induk, lencana header.
- ⚠️ Penyimpangan daripada mockup: kesan hubungan PAS pada nasihat Majlis Ulama dan tinjauan ramalan kerusi (Jabatan Pilihanraya) tidak dilaksana; Jawatankuasa Perlembagaan = Reputasi +2 di PAU; Lembaga Disiplin = Integriti +5 sekali + Modal Sosial bulanan.
- Ujian: unit v15.04 + `tools/ujian-badan.js` (BM & EN).

## v15.03 — 🎖️ Veteran UMNO (mockup v15.03)

- Kelab, bukan sayap (keputusan MT Disember 2004; Perlembagaan UMNO 2023 tidak menyebut veteran): tiada undi PAU / jawatan Pusat parti.
- Kad "🎖️ Veteran UMNO" (Tindakan › Parti): syarat (umur ≥ 55; pernah Ketua Cawangan+ atau ahli ≥ 25 tahun; tidak digantung / dipecat), Sertai (1 AP), tangga 7 jawatan, Pengaruh veteran, Restu Presiden.
- Aktiviti: 🕌 Khidmat kebajikan (2 AP, maks 2 sebulan), 🧓 Nasihat ahli muda (1 AP, maks 2 sebulan), 🗳️ Turun jentera kempen (musim PRU / PRN, 2 AP + RM 500, maks 3 semusim), 📰 Kenyataan media (sokong / tekan Presiden, sekali sebulan; tekan = risiko disiplin).
- Pemilihan dengan enjin yang sama (`MyPolitikElection.undi`, `labelPeluang`, kitaran tahun pemilihan UMNO): Bahagian bulan 6 (Pengerusi, Timbalan, Setiausaha, 8 AJK), Konvensyen Veteran bulan 9 (Pengerusi Veteran UMNO Malaysia). Daftar calon, kempen, rundingan, tarik balik, anggaran peluang. Pengerusi Veteran Negeri dilantik selepas Konvensyen.
- Ex-officio: Pengerusi Bahagian → AJK UMNO Bahagian; Negeri → Badan Perhubungan; Malaysia → Ahli MKT Dilantik. Pengerusi: AP +1 sebulan (Malaysia: IP +3 sebulan). Had: tidak boleh serentak Ketua Bahagian ke atas.
- Lencana: pin pingat pada avatar (Pengerusi bertepi tebal), lencana "Veteran UMNO" dan lencana jawatan veteran (marun) pada header, 4 pencapaian (Veteran Berjasa, Tangan Kanan Veteran, Pengerusi Veteran, Suara Veteran di MKT).
- Struktur › Induk: Veteran UMNO (NPC rekaan). Bonus kempen PRU: ahli +1, Pengerusi +2.
- ⚠️ Syarat keahlian, bulan pemilihan dan angka kesan ialah andaian permainan (maklumat rasmi tidak dijumpai).

## v15.02 — 💰 Penyata dana lebih jelas (maklum balas baris 83)

- Penyata pendapatan (Harta › Pendapatan): kotak "Dana anda bertambah / berkurang" dengan jumlah bersih di atas, dan baris "Dana: RM sekarang → RM selepas bulan ini".
- Label "Jumlah masuk (kasar)" dan "Jumlah keluar (kos & potongan)".
- Tetingkap "Teruskan ke bulan": "Dana: RM sekarang → RM selepas" dengan pecahan masuk − keluar (ganti baris "Pendapatan bersih (anggaran)").
- Toast selepas bulan dimajukan menyebut perubahan dana sebenar, cth. "Dana +RM 1,000 (RM 48,200 → RM 49,200)".
- Pembetulan: faedah akaun simpanan (masuk ke akaun simpanan, bukan dana) tidak lagi dikira dalam jumlah bersih; jangkaan bersih kini sama dengan perubahan dana sebenar.

## v15.01 — 🧹 Baki audit index

- EN: kad "Cara bermain" dibina semula setiap kali parti ditukar, jadi penjenamaan EN betul (PSM: "PSM National Congress", "Area"; DAP: "DAP National Congress"). Status data DAP: "222 JPKP", bukan "divisions".
- 4 gaya sebaris logo hero (PH, PN, PAS, PKR) ke kelas `.logo-latar-ph`, `.logo-latar-pn`, `.logo-isi`.
- 5 logo PNG dimampat (palet 256 warna, rupa sama): `logo.png` 52 → 11 KB, `logo-pbs` 48 → 7, `logo-upko` 29 → 5, `logo-mic` 25 → 6, `logo-gerakan` 24 → 6 (−143 KB).
- CLS diukur semula selepas fon woff2 dipramuat (v14.99): 0.000 pada 320 / 360px (dahulu 0.142 / 0.078), 0.014 pada 1280px.

## v15.00 — 📐 Susun atur hero & skrin daftar (mockup v15.00)

- A · Hero telefon (≤600px): kertas pilihan (Permainan baharu / Sambung) terus selepas tajuk, dalam skrin pertama 360×740; butang gabungan grid 2 lajur tanpa subtajuk.
- B · Hero desktop: butang gabungan grid 2 lajur sama lebar (3 baris).
- C · Skrin daftar telefon: ilustrasi hero disorok, "Cara bermain" dilipat (`<details>`), avatar 3 lajur dengan keterangan avatar dipilih di bawah grid, sayap terkunci jadi cip 🔒. Halaman 360px: 6,312 → ~4,800px.
- D · Bar pratonton watak melekat di bawah skrin (≤899px): avatar, nama, parti, jawatan, IP / RM / AP; kad "Permulaan anda" disorok.
- E · Medan borang dijajar ke atas: Jantina sebaris dengan Keturunan.

## v14.99 — 🛠️ Pembaikan audit hero & skrin daftar watak

- Hero: subtajuk PN kini "PAS · BERSATU", Lain-lain kini termasuk PSM.
- Hero: logo dalam panel gabungan yang tersorok dimuat malas (`loading="lazy"`); logo GPS dikecilkan (1280px → 256px, 48 → 13 KB), PDP & PBRS dimampat semula.
- Fon Anton & Plus Jakarta Sans dalam format `.woff2` (−13 KB) dan dipramuat (`<link rel="preload">`) untuk mengurangkan anjakan susun atur (CLS).
- Gaya sebaris latar `menara-dato-onn` yang sentiasa diatasi tema dibuang daripada `#menu`.
- Kekunci Escape menutup panel parti gabungan dan memulangkan fokus kepada butangnya.
- Skrin daftar: butang "← Menu" tidak lagi terpotong pada telefon ≤ 430px (nama jenama disorok).
- Skrin daftar: kontras langkah stepper dalam mod Gelap dibetulkan (v14.97 hanya untuk mod Cerah); kelebihan sayap mod Cerah lebih gelap.
- Kad "Cara bermain" dan panel "Takwim setahun" kini ikut takwim parti dipilih (`MyPolitikCalendar.takwimParti`, dimuat malas). Takwim UMNO: Cawangan B4–5, Bahagian B6, PAU B9.
- Stepper: langkah Watak siap selepas jantina dipilih; langkah semasa `aria-current="step"` dan status "Selesai" untuk pembaca skrin.
- Mesej "data contoh" lebih ringkas; sebab teknikal ke konsol.
- 5 lagi gaya sebaris borang ke kelas (`.label-blok`, `.jarak-kanan`, `.field--penuh`, `.nota-cawangan`).

## v14.98 — ⚡ index.html lebih ringan & kemas (audit bahagian 2)

- Prestasi: 14 fail data kawasan parti (`js/*-data.js`, `js/ph-sarawak.js`, ~420 KB) tidak lagi dimuat semasa halaman dibuka; ia dimuat apabila parti dipilih (`muatSkripParti` dalam `js/app.js`). Muatan awal turun daripada ~1.97 MB / 84 permintaan kepada ~1.54 MB / 70 permintaan. Fail kekal dalam cache service worker (main luar talian).
- 34 gaya sebaris ditukar kepada kelas CSS (`.logo-putih`, `.logo-muat`, `.nota-kecil`, `.nota-redup`, `.teks-kecil`, `.blok-2`).
- `<meta name="theme-color">`, tag Open Graph / Twitter untuk pratonton pautan, mesej `<noscript>` (BM / EN).
- GoatCounter dimuat melalui `https://` (bukan `//`).
- Komen CSS sebaris dibetulkan (tema masih fail luar; sunting `css/style.css`, bukan blok sebaris).
- `og:image`, `og:url` dan `<link rel="canonical">` guna URL penuh laman: https://dasuki29.github.io/Nusa-Politik/ .

## v14.97 — 🔍 Audit index.html (pembetulan)

Hasil audit halaman pendaftaran `index.html` (pepijat, aksesibiliti).
- Telefon: butang BM | EN di menu tidak lagi terpotong di kiri (tema poster: `top` / `right` asal `position: fixed` diset semula).
- `.btn[hidden]` kini benar-benar tersorok (butang "← Menu" sebelum ini dipapar dan melimpah ke kanan pada 320–360px).
- CSS sebaris `index.html` dijana semula daripada `css/style.css` (ketinggalan ~350 baris sejak v14.89, termasuk `overflow-x: clip`). 24 baris gaya yang dahulu hanya wujud dalam CSS sebaris (grid sayap, nota parti, sepanduk Lompat) dipindah ke `css/style.css` supaya tidak hilang semasa jana semula.
- EN: `index.html` kini memuat `translations-baharu.js` dan `translations-ui.js` apabila EN digunakan (Keturunan, Kerabat Diraja, PSM, kerjaya); terjemahan baharu untuk nota avatar / sayap, pilihan bahagian & cawangan, notis Google Sheets dan nota data DM.
- Aksesibiliti (axe-core: 0 pelanggaran): kontras butang bahasa, takwim mini dan langkah borang siap; nama aksesibel butang bahasa sepadan dengan teks; tajuk "Cara bermain" h3 → h2.
- Penunjuk langkah borang: `setInterval` 800 ms dibuang (dikemas kini melalui acara input / change / klik).
- `tools/ujian-indeks.js`: semakan baharu (360px, butang tersorok, CSS sebaris, EN tanpa BM bocor).

## v14.96 — ✊ PSM (Parti Sosialis Malaysia)

Maklum balas pemain (baris 82): "tambah PSM". Mockup dipersetujui.
- PSM boleh dimain dalam kumpulan **Lain-lain** (mod ringan, Semenanjung): cip menu, pilihan pendaftaran, Lompat Parti, logo lencana teks (`assets/images/logo-psm.svg`).
- Struktur (⚠️ andaian): Cawangan (kawasan DUN) → Kawasan (Parlimen, 165) → Pusat; Pengerusi Cawangan / Kawasan; Jawatankuasa Pusat; Kongres Nasional bulan 7; pemilihan setiap 2 tahun dari 2027; sayap Pemuda Sosialis dan Wanita Sosialis (tiada Puteri). Keahlian ~3,000 dibahagi ikut pemilih dan peratus pengundi India.
- Kad ✊ PSM: Parti Kecil (enjin seperti BERJASA): Kekuatan Parti (mula 6, undi 1–12%), ✊ Kempen isu rakyat (gaji minimum / perumahan & peneroka bandar / pekerja ladang / alam sekitar), 🩺 Khidmat rakyat percuma (kerusi India ≥ 15%: Kekuatan +1), 🤝 Pakatan PH / PN (Kongres Nasional meluluskan 80% — Demokratik Sentralisme) atau ✊ Kuasa Ketiga (ofset +2), PRU solo (kerusi India ≥ 15%: ofset +3), ⚖️ Penentu kerajaan (Timbalan Menteri Sumber Manusia).
- Agenda mesyuarat dan slogan PSM, kubu peta, avatar.
- Fail baharu: `js/psm.js`, `js/psm-ui.js`, `js/psm-data.js`, `data/psm-semenanjung.csv`, `tools/build-psm.js`, `tools/ujian-psm.js`, `assets/images/logo-psm.svg`.
- ⚠️ Struktur, takwim, keahlian dan semua angka mekanik ialah andaian permainan; watak NPC fiksyen.

## v14.95 — 📱 Media Sosial & 🎖️ gelaran Datuk lebih susah

Maklum balas pemain (baris 78): "Tambah kemudahan seperti media sosial" dan "Susahkan untuk mendapat gelaran exp. dato". Mockup dipersetujui.
- Modul baharu `js/sosial.js` + `js/sosial-ui.js`: kad 📱 Media Sosial (tab Tindakan › Media). Pengikut (mula 500–2,000 ikut reputasi), 2 hantaran sebulan (1 AP): Kerja kawasan / Video santai (tular 15%) / Ulasan isu (kontroversi 10%) / Serang lawan (kontroversi 30%). Pengurus media sosial RM 3,000 sebulan. Tahap Mikro / Pengaruh / Bintang: Sokongan Belia, bonus kempen PRU, IP bulanan. Kontroversi: Padam & mohon maaf / Pertahankan (40% laporan polis, Seksyen 233 AKM 1998). Tiada hantaran: −2% sebulan.
- Gelaran: syarat Datuk 48 bulan (dulu 36), Integriti negeri ≥ 65 (dulu 60), Reputasi ≥ 55. Datuk ke atas tidak lagi automatik: hanya pada bulan istiadat tahunan (Persekutuan bulan 6; negeri ikut jadual), peluang 35% + 10% setiap satu (Reputasi ≥ 70, Integriti ≥ 75, EXCO / Menteri, Hubungan Istana ≥ 60), maks 85%. Kad Gelaran menunjukkan "Dalam senarai calon". Gelaran sedia ada kekal; Tun dan pingat tidak berubah.
- ⚠️ Bulan istiadat setiap negeri anggaran permainan; gelaran negeri lain (kehormat) ikut bulan istiadat Persekutuan.

## v14.94 — 🔄 Putaran pemimpin sayap

Maklum balas pemain (baris 73): "ketua pemuda dan muslimat tu orang sama je dari mula main". Mockup dipersetujui. (Bahagian pertama laporan, nama anak dalam Struktur, sudah dibaiki dalam v14.86.)
- Modul baharu `js/putaran.js`: setiap tahun pemilihan parti, selepas tetingkap pemilihan sayap peringkat itu tamat, slot NPC sayap (Cawangan, Kawasan / Bahagian, Pusat) berputar.
- Ketua kekal: penggal 1 65% · penggal 2 50% · penggal 3+ 35%; Pemuda / Puteri / Putera wajib berundur selepas 3 penggal (had umur). Pengganti: Naib 60% · AJK 25% · muka baharu 15%; kekosongan berantai diisi. Naib kekal 70%.
- Dikecualikan: slot pemain, slot anak, slot yang pemain tandingi tahun itu.
- Struktur: tag "🆕 tahun" bagi penyandang baharu, "· sejak tahun" bagi yang lain. Notifikasi 🔄 bagi pertukaran Ketua.
- ⚠️ Peluang dan had penggal ialah anggaran permainan. Ketua Induk tidak berputar.

## v14.93 — 👑 Kerabat Diraja

Maklum balas pemain (baris 69): gelaran kerabat diraja. Mockup dipersetujui (Megat / Puteri bagi Perak & Kedah sahaja).
- Modul baharu `js/kerabat.js` + `js/kerabat-ui.js`.
- Cipta watak: medan "Keturunan" (Rakyat biasa / 👑 Kerabat Diraja jauh) — watak Melayu di 9 negeri beraja. Gelaran: Tengku (Kelantan, Terengganu, Pahang, Selangor), Tunku (Kedah, Johor, Negeri Sembilan), Raja (Perak), Syed / Sharifah (Perlis).
- Awalan nama: gelaran kurniaan → Dr. → keturunan (cth. "Datuk Tengku Ahmad Faris").
- Mula: Reputasi +5, harta warisan RM 50,000, Akar Umbi −5. Hubungan Istana 60 (≥ 30: gelaran negeri asal selepas 24 bulan khidmat, skor calon MB/KM +5). Skandal (didakwa SPRM / dipecat) −20. 🕌 Majlis Istana (1 AP, RM 2,000, +5, 3 bulan sekali). Sabitan: gelaran kurniaan ditarik, keturunan kekal.
- Keluarga: calon pasangan kerabat (Reputasi ≥ 60, 15%); berkahwin → Reputasi +2, Hubungan Istana 40, gelaran negeri pasangan 30 bulan. Gelaran anak: bapa kerabat → gelaran negeri bapa ("bin Tengku ..."); ibu sahaja kerabat Perak / Kedah → Megat / Puteri.
- Keturunan kekal ketika lompat parti.
- ⚠️ Angka anggaran permainan; kerabat dekat (anak Sultan) tidak dimodelkan.

## v14.92 — 🏦 Dana Rizab Kerajaan

Maklum balas pemain (baris 66): "Watak kalau ada jawatan kerajaan boleh ambil duit rizab negeri atau negara.. kalau bersalah boleh dipenjarakan". Mockup dipersetujui.
- Modul baharu `js/rizab.js` + `js/rizab-ui.js`: kad "🏦 Dana Rizab Kerajaan" di tab Tindakan › 💼 Kerajaan (pemegang jawatan kerajaan sahaja).
- Had ikut jawatan: EXCO RM 300,000 · Timbalan Menteri RM 500,000 · MB/KM RM 2 juta · Menteri RM 3 juta · TPM RM 5 juta · PM RM 20 juta. Persekutuan: Rizab MOF berkurang.
- Cara (sekali setiap 6 bulan): 💼 Pindah terus (Risiko SPRM +30) · 🏗️ Kontrak kroni (60%, Risiko +15, Tadbir Urus −3) · 🎗️ "Yayasan" (dana kempen PRU: sokongan +1 setiap RM 100,000, maks +5; Risiko +20, Akar Umbi +3). 🔙 Pulangkan (bukti + 10%, Risiko −20) sebelum didakwa.
- Setiap pengambilan menjadi bukti (sumber "Dana rizab") dalam kes SPRM sedia ada. Pendedahan: Laporan Ketua Audit Negara (Oktober, 10% + 5% setiap RM 1 juta), pemberi maklumat (3% sebulan).
- Sabit: Pecah Amanah Jenayah oleh penjawat awam (Seksyen 409 Kanun Keseksaan) — penjara 2 + 1 tahun setiap RM 1 juta (maks 20), denda, wang rizab dilucut hak.
- ⚠️ Had, risiko dan peluang ialah anggaran permainan. Sebatan tidak dimodelkan.

## v14.91 — 🤝 DHPP diperluas

Maklum balas pemain (baris 75, "DHPP diperluas"). Dua mockup dipersetujui (kad DHPP + Pemilihan DHPP di tab Pemilihan).
- Modul baharu `js/dhpp.js` + `js/dhpp-ui.js`.
- Keahlian DHPP nasional (mula ~63,000, sasaran 150,000; lebihan atas 60,000 susut 1% sebulan). Bonus undi calon PAS di kerusi bukan Bumiputera ≥ 30%: +0.5% setiap 10,000 ahli melebihi 60,000 (maks +3%).
- Program (Ahli Bersekutu): 🏮 Rumah Terbuka Perayaan (bulan 1, 2, 10–12), 🗣️ Dialog Antara Agama (Ketua Kawasan+, Populariti PAS +0.5), 📣 Jelajah DHPP Negeri (Ketua Negeri+, 3 bulan sekali, Restu +1).
- Pemilihan DHPP dipindah ke tab Pemilihan: garis masa, 2 calon NPC, kempen (Lawatan perwakilan ×3, Manifesto), keputusan ikut bahagian sokongan. Jawatan baharu Timbalan Ketua DHPP Pusat (IP 500, bonus +6 IP sebulan). Kad PAS kini memaut "🗳️ Ke tab Pemilihan".
- Ahli PAS (Islam): kad Pemilihan DHPP dilipat; perwakilan Muktamar boleh menyokong calon Ketua DHPP Pusat (+3%).
- Struktur DHPP (NPC fiksyen) dalam tab Struktur.
- Muktamar (bulan 9): Ketua DHPP Negeri ke atas berucap — Jambatan perpaduan / Sokong dasar Presiden / Tuntut kerusi DHPP.
- Kuota calon PRU DHPP 3 Parlimen / 12 DUN (maks 6 / 24); Ahli Bersekutu perlu Ketua DHPP Kawasan ke atas untuk dicalonkan.
- Peristiwa: pemimpin PAS (NPC) guna istilah "kafir" — Tegur / Majlis Syura / Diam.
- ⚠️ Semua angka ialah anggaran permainan.

## v14.90 — 🤝 DHPP lebih mudah ditemui

Maklum balas pemain (baris 75, EN): "May add in DHPP for PAS". DHPP sudah wujud sejak v13.32 (Ahli Bersekutu bukan Islam, Dewan Himpunan Pendukung, jawatan Ketua Kawasan / Negeri / Pusat), tetapi dinamakan "Supporters' Wing" dalam EN tanpa singkatan, dan tidak kelihatan kepada Ahli PAS biasa.
- Nama kini "Dewan Himpunan Pendukung PAS (DHPP)" / "PAS Supporters' Wing (DHPP)".
- Kad PAS (Ahli PAS biasa): nota DHPP — untuk Ahli Bersekutu (bukan Islam), dipilih semasa mencipta watak (Fasal 10, 60).
- Cipta watak: pilihan "Ahli Bersekutu (bukan Islam) · DHPP" dan nota menyebut DHPP.

## v14.89 — ✏️ Nama keluarga sendiri & 🗳️ Kerusi Parti / Rundingan Kerusi

Maklum balas pemain (baris 80, 72). Mockup dipersetujui.
- **Nama pasangan & anak** (tab Profil › Keluarga, butang ✏️ Nama): tukar nama calon pasangan sebelum berkahwin; nama pasangan sekali selepas berkahwin; nama pertama anak sehingga umur 12 tahun — "bin/binti", "a/l a/p" atau nama keluarga Cina ditambah automatik ikut kaum keluarga. 🎲 Rawak tersedia; 2–40 aksara, huruf sahaja. Notifikasi kelahiran menyebut ✏️ Nama.
- **Kad Kerusi Parti** (tab Pemilihan): pembahagian kerusi Parlimen gabungan BN / PH / PN dijana secara tetap daripada `data/demografi.json` (komposisi kaum): BN — MIC 10, MCA 44, PPP 1, UMNO selebihnya; PH — DAP 47, AMANAH 40, PKR selebihnya; PN — Gerakan 24, PAS 70, BERSATU selebihnya (Sarawak tidak termasuk). Senarai ikut negeri dengan DUN di bawah setiap Parlimen; kerusi anda ⭐.
- **Rundingan Kerusi Gabungan**: Presiden / Timbalan Presiden, 12 hingga 1 bulan sebelum PRU, sekali setiap PRU, 3 AP. 💪 Tegas (+8% kerusi parti, hubungan gabungan −10), ⚖️ Seimbang, 🤲 Beralah (−8%, +10). Kesan dalam `janaNasional`: kerusi parti × (1 ± 0.08), beza bertukar dengan rakan (jumlah gabungan sama) — mempengaruhi status majoriti dan peluang PM.
- ⚠️ Andaian: kuota dan peraturan pembahagian ialah anggaran permainan, bukan pembahagian sebenar; DUN ikut Parlimen induk; pencalonan pemain tidak terjejas oleh pembahagian.

## v14.88 — 📈 Populariti Parti & kerajaan parti tunggal

Maklum balas pemain (baris 70 (2)(3), 68). Mockup dipersetujui.
- **Kerajaan parti tunggal** (parti pemain sendiri memegang ≥ 112 kerusi): usul undi tidak percaya hanya dicetus oleh Tadbir Urus < 30% atau majoriti hilang (bukan "kestabilan gabungan"); Ahli Parlimen goyah 5–12% (whip parti), bukan 15–65%. Kad Dewan: "🛡️ Kerajaan parti tunggal".
- **Meter Populariti Parti** (`js/populariti.js`, tab Profil › Parti): 30–70%, hanyut 5% sebulan ke arah asas 45 + (Reputasi − 50) × 0.15; Tadbir Urus kerajaan (jika parti memerintah) (Tadbir Urus − 50) × 0.02 sebulan; skandal SPRM (risiko > 60) −0.5. Tindakan: 🚶 Turun Padang (semua, 2 AP + RM 3,000, +0.5, sebulan sekali), 📣 Kempen Imej Parti (Ketua Bahagian ke atas, 3 AP + RM 20,000, +1.5), 📺 Ceramah Perdana Nasional (Naib Presiden ke atas, 4 AP + 30 IP, +3, 3 bulan sekali).
- **PRU**: populariti parti = meter + (Reputasi − 50) × 0.15 ± 4 (dahulu 45 + (Reputasi − 50) × 0.3 ± 6). Pemain yang tidak berkempen: purata sama; `tools/sim-imbangan.js` 300 larian — perbezaan kadar menang dalam hingar sampel.
- **Negeri kubu lawan** (baris 68): kad Populariti memaparkan 3 negeri paling lemah dan pautan ke Gerakan Parti Negeri (tab Peta).
- ⚠️ Andaian: semua kesan dan kos ialah anggaran permainan.

## v14.87 — 🎖️ Gelaran kekal walaupun dipecat parti

Maklum balas pemain (baris 70): "gelaran darjah kebesaran kalau keluar parti atau dipecat, gelaran tu still ada". Mockup dipersetujui.
- Darjah kebesaran dikurnia Istana, bukan parti: **digantung atau dipecat parti** tidak lagi menyembunyikan atau menarik balik gelaran (awalan nama, gelaran pasangan dan kad Gelaran kekal). Kurniaan baharu masih ditangguh semasa dipecat / digantung / dipenjara.
- **Sabitan mahkamah** (keputusan bersalah, js/sprm.js): Istana menarik balik semua gelaran (sekali bagi setiap sabitan); senarai dalam kad Gelaran. ⚠️ Rayuan berjaya tidak mengembalikan gelaran. Sabitan sebelum v14.87 tidak dikenakan semula.
- **Simpanan lama**: gelaran yang ditarik balik kerana dipecat (v14.83–v14.86) dipulihkan automatik sekali, dengan notifikasi; gelaran yang sudah diperoleh semula tidak digandakan. Simpanan sebelum v14.83 (`ditarik: true`) hanya menyembunyikan gelaran, jadi kini dipapar semula.

## v14.86 — 🐞 Pembetulan maklum balas pemain (baris 65–81)

- **Baris 67** (PKR, ADUN Chennah ditanda pembangkang): pemain berpangkalan Sarawak yang menang DUN **negeri lain** diproses dengan logik PRN Sarawak (GPS kerajaan negeri). Kini anggaran PRN Sarawak / Sabah hanya bagi kerusi DUN di negeri itu; status kerajaan ikut DUN negeri kerusi. Simpanan lama dibaiki automatik (lobi DUN dibuka semula). Kad DUN: label lawan ikut parti pemain (pemain PH: "BN", bukan "PH 0").
- **Baris 74** (anak ADUN Air Putih): PRK "penyandang meninggal / letak jawatan" tidak lagi berlaku di kerusi DUN anak (bertukar kepada kerusi Parlimen jika ada). Jika pemain memegang kerusi yang sama dengan anak, penggal anak tamat (simpanan lama dibaiki bulan berikutnya).
- **Baris 81 & 76** (Profil lambat, lag selepas lama bermain): satu render memanggil `loadPlayer()` ~150 kali, setiap kali JSON.parse seluruh simpanan (kos meningkat dengan saiz simpanan). Kini hasil dikongsi sepanjang satu render (`S.snapshot`), dan nama Presiden negeri tidak lagi membina seluruh Struktur.
- **Baris 71** (tunai tidak sepadan): pendapatan dalam pratonton ialah anggaran sebelum perbelanjaan / peristiwa bulanan. Notifikasi bulanan baharu "💵 Tunai: awal → akhir (pendapatan · perbelanjaan berlog · lain-lain)".
- **Baris 65** (mod gelap): teks kotak ringkasan Keluarga, tag dan peristiwa kini kelihatan.
- **Baris 77** (Pengerusi Negeri AMANAH tiada dalam Struktur): Pengerusi Negeri yang dipilih Konvensyen Negeri kini Pengerusi dalam Struktur dan dikira untuk syarat MB; kembali kepada NPC apabila penggal tamat.
- **Baris 73** (anak Ketua Muslimat tiada dalam Struktur): jawatan sayap anak menggantikan nama NPC dalam Struktur ("(anak anda)").
- **Baris 79** (butang Bersara hilang): butang 🏁 di header tersorok kerana header boleh ditatal di telefon; kini juga dalam Menu 🏠.

## v14.85 — 🏛️ Presiden parti boleh memilih Menteri Besar

Soalan pemain: "adakah presiden sesebuah parti boleh menjadi MB/KM?" Ya (cth. Presiden PAS ialah MB Terengganu 1999–2004). Mockup dipersetujui.
- Tetingkap rundingan nasional (Presiden) kini ada pilihan **🏛️ Tuntut Menteri Besar / Ketua Menteri [negeri]** jika Presiden juga ADUN di negeri yang dimenangi parti (`PRU.mbPresiden`). Pilihan ini membuka lobi DUN dan terus ke tetingkap MB (Presiden pasti dicalonkan; persetujuan rakan gabungan dan perkenan Istana kekal). Anda kekal Ahli Parlimen penyokong kerajaan tanpa jawatan kabinet.
- **Majoriti sendiri**: sebelum ini Presiden yang Ahli Parlimen terus dilantik PM. Jika juga ADUN di negeri yang dimenangi, kini dipilih: **Angkat sumpah PM** atau **Kekal di negeri** (Timbalan Presiden NPC menjadi PM). Presiden tanpa kerusi ADUN: tiada perubahan.
- Pembangkang di Parlimen tetapi menang di negeri: mesej kini "Parti anda membentuk kerajaan negeri X: tuntut Menteri Besar".
- Parti serantau dan PBB (Sarawak) tidak berubah.

## v14.84 — 👑 Laluan Perdana Menteri & Menteri Besar

Maklum balas pemain (kes sebenar: PM ke-9 dilantik pada 2021 sebagai Naib Presiden parti di tengah penggal selepas akuan sokongan 114 Ahli Dewan Rakyat; MB Negeri Sembilan Ogos 2026 ialah ADUN veteran dan Ketua Penerangan parti negeri, bukan Pengerusi Perhubungan). Mockup dipersetujui. Semua watak NPC fiksyen.
- **Calon Menteri Besar** (`js/laluan.js`, `kabinet.js`): bukan lagi hanya Pengerusi Badan Perhubungan. Presiden parti mencalonkan seorang ADUN parti ikut skor: asas 20, Pengerusi Perhubungan +40 (tetap pasti dicalonkan), jawatan Badan Perhubungan / Ketua Sayap Negeri +15, Ketua Bahagian +10, 5 setiap penggal ADUN (maks. 20), bekas EXCO +10, kedekatan Presiden / Reputasi / Integriti ±15. Peluang = skor² / Σ skor² (2–3 calon NPC berbenih; Pengerusi NPC ialah ADUN 55%). Istana (negeri beraja) tidak memperkenan 50% jika Integriti < 50. **Lobi Presiden**: 2 AP, 10 IP, skor +6, sekali setiap pilihan raya. Tidak dicalonkan / tidak diperkenan: EXCO Kanan tanpa penalti gabungan. Presiden parti, parti serantau dan Sarawak tidak berubah.
- **Krisis Majoriti** (baharu): Ahli Parlimen kerajaan yang Naib Presiden ke atas, atau TPM dengan Pengaruh pewaris ≥ 60 (meter TPM kini berguna). Peluang 1/120 sebulan (×2 jika Hubungan Gabungan < 40), jeda 24 bulan. Kumpul Akuan Berkanun dalam 3 pusingan (2 tindakan sepusingan): runding blok Borneo (2 AP, 60%, +12), pujuk parti rakan (3 AP, 45%, +20), Ahli Parlimen bebas (RM 30,000, +2, Integriti −3), kukuhkan parti (1 AP, elak 0–3 SD beralih). Saingan +2–6 SD setiap pusingan. Menghadap Agong: 1–4 SD ditarik balik; ≥ 112 / 222 = **Perdana Menteri tanpa PRU** (Reputasi +3). Gagal: Reputasi −2, Kepercayaan PM −15 (TPM). Tidak diselesaikan dalam bulan itu: terus menghadap.
- **Calon kompromi PM selepas PRU**: pemain Naib Presiden ke atas yang menang kerusi Parlimen dalam kerajaan; 15% Presiden NPC bukan Ahli Parlimen. Pencalonan ikut skor (Timbalan Presiden +15 / NP Kanan +12 / NP +8, bekas Menteri +10, Reputasi, Hubungan Gabungan); persetujuan gabungan 85% (majoriti sendiri 100%), gagal = TPM. Tidak bagi MCA / MIC / PPP / GERAKAN, parti Sarawak dan serantau.
- Pencapaian baharu **Majoriti Akuan Berkanun** (42 pencapaian). `pru.js` mengeksport `janaNasional`.
- ⚠️ Andaian: semua kebarangkalian dan pemberat ialah anggaran permainan; kos Ahli Parlimen bebas dipermudahkan kepada RM 30,000 (skala dana permainan).

## v14.83 — 🐞 Pembetulan: gelaran ditarik balik menutup gelaran baharu

Pepijat dilaporkan pemain: selepas gelaran ditarik balik (dipecat), gelaran yang dikurniakan kemudian (cth. Datuk negeri lain) turut dipaparkan sebagai "ditarik balik".
- Penarikan balik kini **setiap gelaran**: gelaran persekutuan, negeri, negeri lain dan anugerah yang dimiliki semasa dipecat dilucutkan dan disenaraikan (`d.dilucut`); pembilang khidmat ditetapkan semula. Bendera kekal `ditarik` tidak lagi menyembunyikan semua gelaran.
- Gelaran yang dikurniakan selepas kembali aktif dipaparkan seperti biasa (awalan nama, gelaran pasangan, kad Gelaran). Gelaran yang dilucut boleh diperoleh semula melalui khidmat baharu.
- Kad Gelaran menyenaraikan gelaran yang ditarik balik beserta tahun.
- Simpanan lama (`ditarik: true`) dipindah: hanya gelaran yang dikurniakan pada atau sebelum tarikh penarikan (daripada sejarah) dilucut. ⚠️ Jika rekod penarikan sudah tiada dalam sejarah (10 terakhir), gelaran dikekalkan.

## v14.82 — 🧰 Kestabilan: semakan kamus terjemahan, ujian lebih stabil, pelari ujian

Tiada perubahan gameplay.
- **`tools/semak-terjemahan.js`** (juga dijalankan dalam `tools/ujian.js`): gagal jika ada templat terjemahan lemah BAHARU (bermula dengan pemegang tempat dan < 4 huruf tetap, cth. `{x}: {n}` yang merosakkan 15 skrin dalam v14.79), pemegang tempat BM/EN tidak sepadan, atau kunci BM pendua dengan EN berbeza. Isu lama direkod dalam `tools/terjemahan-asas.json` (11 templat, 38 percanggahan).
- 47 entri pendua dalam blok terjemahan v14.76–v14.81 dibuang (kunci sudah wujud).
- **Petua tutorial** tidak dipaparkan dalam pelayar automatik (`navigator.webdriver`) kecuali `window.__UJI_PETUA__` (kad petua menutup butang dalam ujian). Pemain sebenar tidak terjejas.
- `tools/ujian-rundingan.js`: terima hasil "Talks failed" (punca ujian goyah: hasil rundingan rawak).
- **`tools/jalan-ujian.js`**: pelari semua ujian (unit, terjemahan, pelayar selari), ulang yang gagal sekali dan lapor ujian "goyah" serta yang paling lambat.

## v14.81 — 🧹 Kemas perkara tertunggak (v14.76–v14.79) + PRK dengan ciri pilihan raya baharu

1. **Kiraan semula: ambang 4%** (Peraturan 25(13) Peraturan-Peraturan Pilihan Raya (Penjalanan Pilihan Raya) 1981; sebelum ini 2%).
2. **Pindaan usul** hanya apabila blok penentang "Kuat" (≥ 14); sebelum ini ≥ 7, menyebabkan semua usul 2026 mendapat kotak pindaan.
3. **Pengajian Am**: ijazah yang tidak dipilih pemain (simpanan lama, pendaftaran) kini Pengajian Am di IPTA (am) tanpa kelebihan (sebelum ini Sains Politik / UKM tersembunyi: kempen +2, alumni +1). Ijazah yang ditamatkan melalui Sambung belajar kekal.
4. **Usul tidak percaya berjaya**: momentum Bahagian, kekuatan pemilihan Bahagian +8 selama 3 tahun (election.js).
5. **Amanah keluarga** boleh dikeluarkan sekali setahun dengan penalti 20%.
6. **PRK** kini ada Hari Penamaan, debat calon, tokoh turun padang, hari mengundi (keluar mengundi, gerak / PACA), kiraan langsung, kiraan semula (< 4%), had perbelanjaan dan penyata 31 hari. Pulangan berkurang v14.80 turut terpakai. Tidak dibawa: undi awal, balik mengundi, lawatan kem.
- Ujian: unit v14.81 (302 ujian); tools/ujian-prk81.js. Terjemahan EN.

## v14.80 — ⚖️ Imbangan PRU: pulangan berkurang bagi bonus bertindih

Berdasarkan simulasi `tools/sim-imbangan.js` (~250 kempen DUN setiap konfigurasi): tindakan v14.78 bertindih tanpa had dan menaikkan kadar menang kerusi Marginal kepada 94–100%.
- **Pulangan berkurang** (`CONFIG.V78.KHAS`): bonus khas (Pendidikan, Keluarga, perarakan, tokoh, debat, balik mengundi, gerak keluar mengundi) dikira penuh sehingga 1.5 mata undi; selebihnya 25%.
- **Angka dikurangkan:** tokoh Presiden +4→+3; debat fakta +4→+3, serang +6→+5, bahasa rakyat +3→+2; jentera perarakan +5→+3; lawatan kem +5→+3; gerak keluar mengundi +1.5→+0.75; balik mengundi 1.5/1/0.5→1/0.5/0.5.
- Hasil simulasi: semua bonus +5.6–6.9 → +1.9–3.5 mata undi; kadar menang 96–100% → 79–96%. Reputasi kekal penting.
- Ujian: unit v14.80 (300 ujian).

## v14.79 — 📜 Mesyuarat diperluas: draf usul, lobi, bahas interaktif, resolusi, AJK bulanan, usul tidak percaya

Modul baharu `js/mesyuarat2.js` + `js/mesyuarat2-ui.js` (hook kecil dalam meeting.js, app.js, calendar.js):
- **A. Gubal usul sendiri** (Cawangan / Bahagian / PAU): pilih isu (termasuk Sembang Warung) dan nada (sederhana / tegas / radikal); cari penyokong usul (1 AP, sekali sebulan). Usul masuk agenda jika ada penyokong; Pembawa usul sendiri IP ×1.3.
- **B. Lobi perwakilan** setiap usul: telefon (+3, 1 AP), jamuan (+6, RM 5,000, 10% "politik wang"), pakatan puak (+8; anda mesti menyokong usul lain, mungkir = Kesetiaan Perwakilan −5). Maksimum +15.
- **C. Bahas interaktif**: peranan & pendirian, 2 hujah (fakta / sentimen / serang / kompromi), celahan perwakilan; sorakan dewan menjadi pengaruh tambahan.
- **D. Pindaan usul** (blok penentang ≥ 7): terima (sokongan +8, nilai ×0.7) atau tolak (penentang +3).
- **E. Usul tergempar** di Bahagian / PAU (berbenih, 45%): Pembawa IP ×1.5.
- **F. Resolusi**: usul lulus dijejak 12 bulan (dilaksana / diabaikan); pantau pelaksanaan (1 AP).
- **G. Mesyuarat AJK bulanan** untuk pemegang jawatan (6 jenis agenda); ponteng 3 kali = surat amaran.
- **H. Usul tidak percaya** terhadap Ketua Bahagian (tandatangan ⅓ perwakilan → Mesyuarat Agung Khas); Ketua Bahagian dengan Kesetiaan Perwakilan rendah boleh menjadi sasaran (pujuk / hadapi undian; kalah = hilang jawatan).
- **I. Minit & rekod** usul anda dan statistik Pembawa.
- Terjemahan EN. Ujian: unit v14.79 (299 ujian); tools/ujian-mesyuarat2.js.

## v14.78 — 🗳️ Pilihan raya diperluas: Hari Penamaan, debat, hari mengundi, PACA, malam keputusan, penyata

- **A. Hari Penamaan Calon** (hari 0): bantah kertas lawan (3-penjuru boleh jadi 1-lawan-1; peluang kecil menang tanpa bertanding), perarakan penyokong (risiko pergaduhan) atau penamaan sederhana.
- **B. Had perbelanjaan** (Akta Kesalahan Pilihan Raya 1954: Parlimen RM200,000, DUN RM100,000): bar perbelanjaan kempen; melebihi had = risiko petisyen jika menang. **Penyata perbelanjaan** perlu diserahkan dalam 31 hari (banner Tindakan); gagal = Reputasi −3.
- **C. Debat calon** (hari 5–9, sekali): fakta & dasar, serang rekod lawan, bahasa rakyat, atau tolak ("lari debat"). Peluang ikut Reputasi, bonus debat Pendidikan / Bahasa dan Stres.
- **D. Tokoh turun padang** (sekali): Presiden parti, Ketua Sayap atau pemimpin rakan gabungan (watak rekaan).
- **E. Undi awal** (tentera / polis, 0–8% pengundi, dikunci hari ke-10; lawatan kem) dan kempen **balik mengundi**.
- **F. Hari mengundi**: hari, cuaca dan unjuran keluar mengundi; arahan jentera (gerak keluar mengundi / PACA penuh / biar semula jadi). **G. PACA** menentukan undi rosak dan kiraan semula.
- **H. Malam keputusan**: kiraan langsung saluran demi saluran, undi awal, keluar mengundi, undi rosak; **kiraan semula** automatik jika beza < 2% (PACA melindungi kemenangan tipis); ucapan selepas keputusan (Reputasi +1) atau **petisyen** (RM 20,000; jika berjaya, PRK diadakan).
- Terjemahan EN. Ujian: unit v14.78 (298 ujian); tools/ujian-pilihanraya.js (penamaan, panel, hari mengundi, keputusan, penyata, EN).

## v14.77 — 👪 Keluarga diperluas: menantu & cucu, serah kerusi, keluarga besar, harta & amanah

- **A. Tangga politik anak:** anak kini boleh naik hingga Ketua Sayap Bahagian. Ahli Parlimen / ADUN boleh **serah kerusi**: anak (AJK Sayap Bahagian ke atas) dicadangkan sebagai calon DUN pada PRU akan datang (jawatankuasa memilih, kemudian keputusan kerusi; kritikan "politik dinasti"). Anak "memberontak" boleh mahu menyertai parti lawan.
- **B. Menantu & cucu:** Jodohkan anak 24+ dengan 1 daripada 3 calon (anak tokoh parti = besan politik, anak ahli perniagaan, profesional). Cucu lahir setiap tahun (30%), dipaparkan dalam kad dan boleh menjadi waris generasi ketiga.
- **C. Pasangan:** sertai sayap parti dan naik jawatan sendiri; Yayasan kebajikan (PM / TPM / MB) dengan risiko isu dana.
- **D. Keluarga besar:** ibu bapa (menua, wafat) dan 1–4 adik-beradik (kontraktor, guru, penjawat awam, ahli politik). Guru = sokongan awal kempen PRU; kontraktor boleh meminta projek.
- **E. Harta & amanah:** beli rumah teres / banglo (belanja rumah tangga turun), isytihar harta keluarga (Integriti +3, sekali 5 tahun), amanah keluarga (waris menerima 100%).
- **F. 7 peristiwa baharu** dan **G. media:** wawancara keluarga, kempen digital anak influencer, risiko dikritik bercuti ketika banjir.
- Simpanan lama: ibu bapa dan adik-beradik dijana secara berbenih. Terjemahan EN.
- Ujian: unit v14.77 (297 ujian); tools/ujian-keluarga2.js (kad, calon menantu, serah kerusi, amanah, EN).

## v14.76 — 🎓 Pendidikan diperluas: bidang, institusi bernama, alumni, bahasa, gelaran akademik

- **Sambung belajar:** pilih 6 bidang (Undang-undang, Ekonomi, Sains Politik, Pengajian Islam, Kejuruteraan, Perubatan), 10 institusi bernama (UM, UKM / USM / UPM, UiTM, UIAM, TAR UMT, AIMST, Monash / Taylor's / Sunway, Oxford / Cambridge / LSE, Melbourne / Sydney / NUS, al-Azhar) dan mod (separuh masa / jarak jauh). Yuran, tempoh, AP dan Stres ikut institusi; syarat (UiTM Bumiputera, al-Azhar Pengajian Islam, luar negara perlu Ijazah).
- **Kelebihan:** bidang (debat Dewan, lobi portfolio sepadan, sokongan awal kempen, pencalonan parti Islam); alumni (lantikan / pencalonan, sokongan AJK parti semasa tamat, Reputasi luar negara); bonus kempen PRU (bandar, alumni tempatan / swasta, imej "elit" luar bandar, bahasa di kawasan majmuk, serangan kelayakan akademik jika SPM).
- **Peristiwa pengajian** (bertembung jadual, penyelia minta bantuan politik, tuduhan plagiat) dan **topik tesis** (buku Reputasi +1, viva boleh minta pembetulan atau gagal).
- **⚠️ Ijazah kilang:** pintasan murah dengan risiko terbongkar bulanan (lebih tinggi bagi Menteri / MB ke atas).
- **Kursus:** kepimpinan eksekutif; Bahasa Inggeris / Mandarin / Tamil (3 tahap).
- **Gelaran akademik:** Profesor Adjung, Felo Kehormat, Pro-Canselor. **Biasiswa anak kawasan** (Ahli Parlimen / ADUN). Kad memaparkan pendidikan anak daripada Keluarga.
- Simpanan lama: ijazah sedia ada dikira Sains Politik di IPTA tempatan. Terjemahan EN.
- Ujian: unit v14.76 (296 ujian); tools/ujian-pendidikan.js (kad, modal sambung, peristiwa, topik, kursus, EN).

## v14.75 — ⚠️ Ketidakhadiran MCA / MIC: amaran sebelum hilang jawatan

- **Laporan pemain (MCA, laluan Wanita):** jawatan Ketua Wanita Cawangan, Ketua Wanita Bahagian dan AJK Wanita Pusat hilang satu demi satu selepas beberapa bulan, dan hanya "Ahli Biasa" tinggal selepas permainan dibuka semula. **Bukan masalah simpanan:** peraturan ketidakhadiran (MCA Perkara 157; MIC Perkara 37.4, 85) melucutkan jawatan tertinggi selepas 3 bulan tanpa sebarang tindakan jika tiada rayuan dalam bulan itu, dan kiraan berulang. Notis sebelum ini hanya dipaparkan dalam Profil › MCA / MIC, jadi mudah terlepas.
- **Amaran awal:** notifikasi selepas 2 bulan tanpa tindakan, menamakan jawatan yang terdedah.
- **Banner notis global** (kelihatan dalam semua tab, termasuk Tindakan) dengan butang Rayuan / Beri penjelasan.
- **Pengesahan "Bulan seterusnya"** semasa notis aktif: Rayuan sekarang, Teruskan (terima kehilangan) atau Kembali.
- **Selepas kehilangan:** mesej menyatakan jawatan seterusnya yang akan terjejas jika kiraan berulang.
- Peraturan, AP dan peluang rayuan tidak berubah. Terjemahan EN.
- Ujian: unit v14.75 (295 ujian); tools/ujian-mca.js menyemak banner, pengesahan dan EN.

## v14.74 — 📋 Senarai pencalonan & Jawatankuasa Pemilihan Calon

- **Soalan pemain:** syarat "Perlu Ketua Bahagian" untuk kerusi Parlimen tidak adil; calon dipilih pucuk pimpinan, bukan ditentukan jawatan (cth. Tenggara PRU15: Ketua Bahagian digugurkan, Ketua Pemuda Bahagian menjadi calon; Ketua Bahagian bertanding DUN Pasir Raja dalam PRN Johor 2026).
- **Amalan parti (semua):** peringkat bawah menghantar beberapa nama setiap kerusi, pimpinan memutuskan. UMNO: Bahagian → Badan Perhubungan → "Top 5". PAS: kawasan 2–5 nama → tapisan Majlis Syura Ulama. DAP: jawatankuasa negeri (temuduga) → Jawatankuasa Pemilihan Calon Pusat. PKR: permohonan dalam talian → Jabatan Pilihan Raya Pusat (JPRP). Parti lain: ⚠️ andaian corak sama.
- **Aliran PRU baharu (js/pru.js, js/pru-ui.js):** serahkan nama (DUN, Parlimen, kedua-dua, kerusi lain) → senarai pendek (anda + 2 pesaing rekaan, tetap sepanjang musim) → Lobi Jawatankuasa (2 AP, RM 2,000, +8 peluang, sekali) → Dengar keputusan. Tidak dipilih: mesej menamakan calon pilihan (pesaing utama, atau calon muka baharu pilihan pusat 25%), dengan pilihan baharu **Bantu kempen calon parti** (tidak bertanding, Reputasi +1, akar umbi +3) selain kerusi lain dan calon Bebas.
- **Syarat Parlimen:** bukan lagi syarat mutlak Ketua Bahagian. Ketua Bahagian, Ketua sayap Bahagian, jawatan Pusat: ±0; Timbalan / Naib Ketua Bahagian: −10; AJK Bahagian / jawatan sayap Bahagian / Ketua Cawangan: −20; AJK Cawangan / tiada jawatan: tidak layak. DUN tidak berubah.
- Nama badan yang memutuskan ikut parti (UMNO "Top 5", PAS, DAP, PKR, lain-lain). Syarat lain kekal: IP, kuota BN, Restu Majlis Syura, 3 tahun keahlian MCA, musim PRN / PRU. PRK kekal keputusan serta-merta (kempen kilat 7 hari), tetapi ikut syarat tahap yang sama.
- Ujian: unit v14.74 (294 ujian); tools/ujian-senarai-calon.js (baharu, BM / EN).

## v14.73 — 🗳️ UMNO: Pemilihan Pusat ikut kolej Bahagian

- **Soalan pemain:** pemilihan Presiden UMNO bukan undi popular, tetapi berdasarkan bilangan Bahagian yang dimenangi. Benar bagi semua jawatan pusat sejak 2013: 2018 Presiden 99 / 61 / 30 Bahagian (39,197 / 32,592 / 20,462 undi perwakilan); 2013 Naib Presiden Hishammuddin menang Bahagian walaupun Mukhriz lebih undi popular; 2023 Naib Presiden 124 / 114 / 107 Bahagian; Pengerusi Tetap 178 Bahagian.
- **Enjin (js/election.js `undiKolej`):** bagi UMNO, Presiden, Timbalan Presiden, Naib Presiden, MKT, serta Ketua / Naib Ketua sayap Malaysia diundi Bahagian demi Bahagian. Kekuatan pemain di setiap Bahagian ikut sokongan perwakilan Bahagian itu, dengan hingar tempatan setiap calon dan ayunan hari mengundi seluruh negara. Calon teratas (atau kerusi teratas) di setiap Bahagian mendapat 1 undi kolej. Pemenang = paling banyak Bahagian, tidak perlu 50% + 1; seri diputuskan undi perwakilan. ⚠️ Bagi sayap, sistem kolej ialah andaian (Fasal 9.4), dan sokongan sayap dianggap sama di semua Bahagian.
- **Keseimbangan:** peluang menang hampir sama seperti undi popular (simulasi: kekuatan ±5, 1 dan 3 kerusi). Anggaran menggunakan 120 larian.
- **Paparan:** keputusan memaparkan "x / 191 Bahagian, y undi perwakilan" dan jadual calon (Bahagian, undi perwakilan), dengan amaran jika pemenang undi popular kalah. Anggaran peluang memaparkan julat Bahagian dimenangi (persentil 10–90). Profil › UMNO: kolej 191 Bahagian, Bahagian condong, Bahagian sengit (45–55%), undi popular, dan 4 Bahagian sengit sebagai sasaran jelajah. Terjemahan EN.
- Parti lain tidak berubah. Kos, AP, jelajah dan peratus sokongan tidak berubah.
- Ujian: unit v14.73 (293 ujian); tools/ujian-umno.js menyemak kad kolej, undian MKT ikut kolej dan jadual keputusan.

## v14.72 — 🟡 PPP: struktur pusat ikut penyelidikan 2023–2026

Sumber: laporan penyelidikan "Perlembagaan dan struktur PPP" (berita 2018–2026; teks perlembagaan PPP tidak tersedia di internet).
- **Timbalan Presiden dibuka semula.** Dahulu ditutup dengan nota "PPP tiada jawatan Timbalan Presiden" (Wikipedia). Hakikatnya, AGM ke-71 (1 Sep 2024) menamakan semula Timbalan Presiden Kanan sebagai Timbalan Presiden, dan penyandangnya ialah Datuk Mohan Kandasamy. ⚠️ Kaedah pemilihan oleh perwakilan Perhimpunan Agung ialah andaian.
- **Majlis Tertinggi: 15 → 18 kerusi dipilih** (Mac 2023: 24 ahli = 18 dipilih + 6 dilantik). Naib Presiden kekal 3 dipilih (2023: 3 dipilih + 2 dilantik).
- **Kitaran pemilihan: setiap 3 tahun dari 2027 → setiap 5 tahun dari 2028.** ⚠️ Andaian berdasarkan penggal 2014 → 2019 dan pemilihan 19 Mac 2023; tiada sumber terus.
- Istilah PPP (js/parti.js) tidak lagi membuang "Timbalan Presiden". Kad PPP: "Seterusnya … (setiap 5 tahun)", dengan terjemahan EN.
- Tidak berubah: fasal 9.10 (pemangku Presiden) tidak dimodelkan kerana permainan tiada mekanik kekosongan jawatan Presiden NPC; data 39 bahagian / 1,455 cawangan kekal (dakwaan parti: 119 / 3,119).
- Ujian: unit v13.8, v13.57, v13.60, v13.98 dikemas kini (292 ujian); tools/ujian-ppp.js lulus.

## v14.71 — 🚀 DAP: syarat calon pegawai JPKP ikut anggota JPKP

- **Semakan (soalan pemain):** pegawai JPKP (Setiausaha, Bendahari, Setiausaha Organisasi) memang dipertandingkan. JPKP memilih mereka dari kalangan anggotanya dalam MB JPKP, yang dihadiri Pengerusi Cawangan dan wakil tambahan (Perlembagaan DAP, pindaan 2019, Fasal XVIII, XIX). Butang Daftar Bertanding kekal.
- **Pembetulan syarat calon:** anggota JPKP ialah Ahli Parlimen, ADUN, Ketua Pemuda (DAPSY) dan Ketua Wanita kawasan, serta Pengerusi Cawangan yang layak. Dahulu hanya Pengerusi Cawangan boleh bertanding; kini ADUN, Ahli Parlimen, Ketua DAPSY kawasan dan Ketua Wanita DAP kawasan juga layak (js/struktur.js PERLU_DAP, js/jawatan.js).
- Ujian: unit v14.71 (292 ujian).

## v14.70 — 🐸 Pembetulan: garis masa Rumusan Kerjaya & susun atur Keluarga

- **Pepijat (laporan pemain, Rumusan Kerjaya):** kerjaya DAP 2083–2096 → UMNO 2096–2114. Jawatan era DAP dipaparkan dengan istilah UMNO ("Ketua Pemuda UMNO", "Ahli MKT UMNO", "Presiden UMNO", "Ketua Bahagian"). Punca: apabila kerjaya tamat semasa bermain, pemerhati DOM js/parti.js terlepas kad Rumusan, jadi rekod tidak dijenamakan ikut parti pada masa itu. Pembetulan: js/app.js memanggil MyPolitikParti.terapkan() selepas kad dibina. Kini dipaparkan "Ketua DAPSY DAP", "Ahli JTP DAP", "Setiausaha Agung DAP" dan "Setiausaha JPKP".
- **Garis masa ringkas:** penanda pertukaran parti (Menyertai, Lompat parti, Dipecat daripada parti) sentiasa dipaparkan dan tidak lagi tercicir oleh jawatan yang lebih berat (js/riwayat.js).
- **Pepijat (laporan pemain, Profil › Keluarga):** di telefon, butang "Tamatkan Pegawai Khas" menghimpit lajur nama anak sehingga lencana tersusun menegak. Kini lajur nama mengambil lebar penuh dan butang turun ke baris bawah (css .kl-baris).
- Ujian: tools/ujian-rekod-tamat.js (baharu); tools/ujian-keluarga.js menyemak lebar lajur nama dan tidak lagi gagal semasa merakam tangkapan skrin.

## v14.69 — 🟠 AMANAH: Pemilihan Pusat hanya Ahli JPN; langkah JPN dalam tab Pemilihan

- **Semakan semua parti (susulan v14.67 / v14.68):** AMANAH mempunyai pepijat yang sama seperti DAP. Pemilihan Pusat memaparkan Daftar Bertanding bagi Presiden, Timbalan Presiden dan Naib Presiden, walhal Konvensyen Nasional hanya memilih 27 ahli Jawatankuasa Pimpinan Nasional (JPN). Mesyuarat 44 orang (27 JPN, 3 ketua sayap, 14 Pengerusi Negeri) kemudian memilih jawatan tertinggi dari kalangan 27 itu (Perlembagaan Amanah, Fasal 17.1). Parti lain memilih Presiden dan jawatan tertinggi secara terus oleh perwakilan (UMNO, MCA, MIC, PAS, PKR, BERSATU dan lain-lain), jadi tidak berubah.
- **Pembetulan:** js/struktur.js menutup tiga jawatan ini bagi AMANAH; keputusan Mesyuarat JPN (js/amanah.js) tidak berubah.
- **Tab Pemilihan › Pemilihan Pusat (AMANAH):** penunjuk langkah 1. Konvensyen Nasional (bulan 11), 2. Mesyuarat JPN (bulan 12), 3. Keputusan (bulan 1). Kad dipaparkan pada bulan 1 walaupun tiada baris pertandingan, supaya keputusan kelihatan. Lencana "!" pada bulan 12 jika belum memilih sasaran. Profil › Amanah: pautan "Buka tab Pemilihan".
- Gaya langkah / pautan / lencana dipindah ke css/style.css (dikongsi DAP dan AMANAH).
- Ujian: unit v14.69 (291 ujian); tools/ujian-amanah.js menyemak langkah, pautan dan lencana.

## v14.68 — 🗳️ DAP: semua langkah JTP dalam tab Pemilihan

- **Laporan pemain:** selepas menang Ahli JTP, Mesyuarat Pertama JTP perlu dibuka di Profil › DAP, berasingan daripada tab Pemilihan; mengelirukan.
- **Tab Pemilihan › Pemilihan Pusat (DAP)** kini memaparkan penunjuk langkah dan keempat-empat langkah dalam satu kad: 1. Pencalonan Cawangan (bulan 1–2), 2. Kongres Kebangsaan: daftar Ahli JTP (bulan 3), 3. Mesyuarat Pertama JTP: pilih sasaran & lobi (bulan 4), 4. Keputusan (bulan 5). Langkah 3 dikunci dengan sebab jika belum menang Ahli JTP. Kad dibuka sendiri dengan lencana "Mesyuarat JTP" pada bulan 4.
- Subtajuk kad Pemilihan Pusat DAP kini menyatakan pegawai JTP dipilih dalam Mesyuarat Pertama JTP.
- **Lencana "!"** pada tab Pemilihan semasa bulan 4 jika anda Ahli JTP dan belum memilih sasaran (hilang selepas memilih, termasuk "Tidak bertanding").
- **Profil › DAP** mengekalkan Hubungan JTP, Kongres & caruman, dengan pautan "Buka tab Pemilihan".
- Logik permainan tidak berubah (syarat, undi, lobi kekal seperti v13.38). Terjemahan EN ditambah.
- Ujian: unit v14.68 (290 ujian); tools/ujian-dap.js menyemak langkah, pautan dan lencana.

## v14.67 — 🐸 Pembetulan: Pemilihan Pusat DAP hanya untuk Ahli JTP

- **Pepijat (laporan pemain):** tab Pemilihan › Pemilihan Pusat DAP memaparkan butang Daftar Bertanding bagi Setiausaha Agung, Pengerusi Kebangsaan dan Naib Pengerusi Kebangsaan, walhal jawatan ini dipilih 30 ahli JTP dalam Mesyuarat Pertama JTP (Perlembagaan DAP, Fasal X.1(a)), bukan di Kongres.
- **Pembetulan:** struktur parti DAP (js/struktur.js) menutup tiga jawatan ini daripada pertandingan Kongres; Pemilihan Pusat DAP kini hanya Ahli JTP. Keputusan Mesyuarat Pertama JTP (js/dap.js) tidak berubah.
- Nota Kongres dalam kad DAP dikemas kini mengikut v14.65 / v14.66 (dipecat kekal kerusi; ingkar arahan parti = keahlian terhenti).
- Ujian: unit v14.67 (289 ujian).

## v14.66 — 🚪 DAP & AMANAH: keahlian terhenti apabila ingkar arahan parti (mockup dipersetujui)

- **Peraturan baharu** (ikut pindaan perlembagaan AMANAH 18 Sep 2022 dan DAP 25 Sep 2022): wakil rakyat DAP / AMANAH yang memilih **🔥 Ingkar Arahan Parti** selepas amaran Lembaga Disiplin (acara Whip) **hilang keahlian secara automatik** (bukan dipecat). Pilihan itu kini memaparkan amaran Perlembagaan parti.
- **Kesan:** kerusi Parlimen / DUN dikosongkan (Perkara 49A(1)(a)(ii)), PRK dalam 2 bulan; jawatan kerajaan & parti hilang; lencana "Keahlian Terhenti" dan banner dengan pilihan: 🗳️ **Bertanding PRK sebagai Bebas** (deposit RM 10,000 Parlimen / RM 5,000 DUN; populariti 30, jentera rendah; berdepan calon bekas parti), 🔀 **Sertai parti lain** (PRK atas tiket parti baharu, pencalonan dijamin) atau **Tidak bertanding** (PRK tanpa anda). Menang sebagai Bebas = wakil Bebas (menyertai parti kemudian mengosongkan kerusi).
- Kekal: dipecat atas sebab lain = kerusi kekal (v14.65); wakil rakyat parti lain yang ingkar = peluang digantung / dipecat seperti dahulu.
- ⚠️ Andaian: "isu asas" = acara Whip Dewan / DUN; deposit Bebas tidak dipulangkan dalam PRK.
- Ujian: unit v14.66 (288 ujian), `tools/ujian-terhenti.js` baharu (BM / EN).

## v14.65 — 🐸 Pembetulan: Ahli Parlimen DAP yang dipecat kekal kerusi (Perkara 49A)

- **Pepijat (laporan pemain):** Ahli Parlimen DAP (Cameron Highlands) dipecat, kemudian menyertai UMNO, tetapi kerusinya hilang. Punca: peraturan v13.38 dalam js/dap.js mengosongkan kerusi pemain DAP pada bulan selepas dipecat (tafsiran Fasal IV.12(c)), bercanggah dengan mesej pemecatan ("kerusi wakil rakyat kekal sehingga PRU") dan Perkara 49A(2)(c).
- **Pembetulan:** pemecatan tidak lagi mengosongkan kerusi. Wakil rakyat yang dipecat menjadi Ahli Politik Bebas dan kekal kerusi; menyertai parti lain selepas dipecat membawa kerusi bersama (tiada PRK). Keluar parti terus ke parti lain (tanpa dipecat) masih mengosongkan kerusi dan mencetuskan PRK.
- Ujian: unit v14.65 (287 ujian); ujian v13.38 dikemas kini.

## v14.64 — 👪 Subtab Keluarga dirombak (mockup dipersetujui)

- **Subtab sendiri** Profil › 👪 Keluarga (Peribadi kekal untuk pendidikan, harta & gaya kepimpinan): ringkasan Keharmonian, belanja rumah tangga dan waris terkuat (Kesediaan); Pokok Dinasti dipindah ke sini. Lencana `!` apabila ada peristiwa keluarga.
- **Pasangan berlatar:** pilih seorang daripada dua calon semasa berkahwin. 🏠 Suri rumah (Keharmonian +1 sebulan, belanja −10%) · 💼 Ahli perniagaan (Dana +RM 800 sebulan, Risiko SPRM +1 sebulan semasa berjawatan kerajaan) · 🤝 Aktivis NGO (Akar Umbi +1 sebulan, kempen pasangan +5) · 🩺 Profesional (Reputasi +1 setiap 6 bulan, Stres pulih +1). Tindakan: 🍽️ Makan malam berdua (1 AP, RM 300, Keharmonian +6, sekali sebulan) dan 📣 Ajak pasangan berkempen (musim pemilihan parti: +3 mata kempen; kempen PRU: sokongan pengundi +2%; Keharmonian −5; sekali semusim).
- **Keharmonian 0–100** (berkait Stres): AP habis pada akhir bulan −2, Stres ≥ 60 −1; ≥ 70 = Stres pulih +1 sebulan; < 30 = Stres +3 sebulan & 10% skandal rumah tangga (Reputasi −4); < 15 selama 3 bulan = pasangan memfailkan cerai (Reputasi −6, Dana −20%). 🏝️ Percutian keluarga dipindah dari kad Stres ke subtab ini (+15 Keharmonian).
- **Anak lebih hidup:** sifat (📚 Rajin, 🔥 Memberontak, 📱 Influencer, 🤝 Peramah), Pendidikan, peringkat (sekolah → universiti pada umur 18 jika Pendidikan ≥ 50 → kerjaya pada umur 23: politik, profesional, peniaga atau aktivis), Kesediaan waris (juga pada skrin Legasi). **👨‍👩‍👧 Masa bersama anak** (1 AP sebulan untuk semua anak; fokus Politik / Pelajaran / Perniagaan / Masyarakat; Keharmonian +3) menggantikan butang Bimbing setiap anak.
- **8 peristiwa keluarga** (sekitar setiap 6 bulan, 2 pilihan, luput 2 bulan = Keharmonian −5): anak sakit, majlis kahwin anak, anak tular, saham kontraktor untuk pasangan, ibu bapa uzur, rumah terbuka ikut kaum (Hari Raya / Tahun Baru Cina / Deepavali / Gawai / Kaamatan), biasiswa luar negara, ulang tahun perkahwinan.
- **Rumah tangga:** belanja sebulan = asas RM 600 + pasangan RM 200 + RM 250 setiap anak bawah 23, × gaya hidup (Sederhana × 1, Selesa × 1.5 = Keharmonian +1, Mewah × 2.5 = Keharmonian +2, Reputasi −1 setiap 3 bulan, Risiko SPRM +1 sebulan semasa berjawatan kerajaan). Hanya bagi pemain berkeluarga; dipapar dalam Penyata Pendapatan (bersama perniagaan pasangan & gaji Pegawai Khas).
- **Anak sebagai aset / liabiliti:** 🎖️ Pegawai Khas (anak 21+, anda berjawatan kerajaan atau Ketua Bahagian ke atas; seorang sahaja): AP +1 sebulan, gaji RM 1,500, Minat +2, 5% sebulan tuduhan nepotisme (Reputasi −3). 🎽 Sokong kempen anak (2 AP, RM 3,000): peluang naik jawatan sayap +15% pada pemilihan seterusnya; risiko nepotisme berganda jika anda memegang jawatan Pusat.
- Simpanan lama dilengkapkan secara berbenih (latar pasangan, sifat & Pendidikan anak). ⚠️ Semua angka ialah nilai permainan.
- Ujian: unit v14.64 (286 ujian), `tools/ujian-keluarga.js` dikemas kini (subtab, Masa bersama anak, gaya hidup, limpahan, BM / EN).

## v14.63 — 🐸 Pembetulan: rekod sejarah ikut parti pada masa itu

- **Pepijat (laporan pemain):** pemain UMNO → PKR → DAP melihat Garis Masa "Menyertai DAP", "Lompat parti DAP → PKR", "Ketua DAPSY …" untuk jawatan era UMNO. Punca: penjenamaan parti (js/parti.js) menukar setiap "UMNO" dan istilah UMNO (Pemuda, Bahagian, PAU) dalam halaman kepada parti **semasa**, termasuk rekod sejarah. Masalah sama ditemui pada log aktiviti ("Lompat parti: UMNO → PKR" menjadi "DAP → PKR") dan rekod pada kad Lompat Parti.
- **Pembetulan umum:** atribut baharu `data-jenama-parti="KOD"` (jenamakan ikut parti pada masa itu) dan `data-jenama-skip` (nama parti eksplisit) dihormati oleh penjenamaan DOM **dan** terjemahan EN (js/i18n.js). Pemain UMNO yang pernah berada dalam parti lain juga melihat istilah parti lama dengan betul.
- **Rumusan Kerjaya:** setiap penanda Garis Masa, ayat cerita, Puncak parti dan jalur Parti dipapar ikut parti pada masa itu; nama jawatan riwayat disimpan dalam bentuk asal. Rekod lama yang dibina selepas lompat (parti permulaan tersalah) dibaiki daripada sejarah lompat.
- **Log aktiviti:** setiap entri baharu dicop parti pada masa itu; entri lompat parti tidak dijenamakan. Rekod lompat pada kad Lompat Parti tidak dijenamakan.
- Ujian: unit v14.63 (285 ujian), `tools/ujian-rekod-parti.js` baharu (BM / EN).

## v14.62 — 🏛️ Audit Tab Dewan Rakyat: mekanik & kosmetik (mockup dipersetujui)

- **Audit** (simulasi 200 undian × 4 senario kerusi × 4 RUU; tangkapan skrin MP biasa dan Menteri): undian RUU ditentukan oleh lobi, bukan majoriti (hanya 62–90% MP kerajaan dikira menyokong; 122 kerusi tanpa lobi gagal, 6 lobi = pasti lulus); MP biasa hampir tiada tugas dan pembangkang tidak boleh menyoal Menteri; jawapan Defensif sentiasa lebih buruk daripada Diplomatik; perkara mendesak Menteri di bawah carta kerusi; kad undian mengulang angka 3 kali; MP biasa melihat nota "hanya Menteri boleh membentang".
- **Undian ikut Whip:** MP kerajaan menyokong 75–97% ikut tahap kontroversi RUU dan kestabilan gabungan; selebihnya atas pagar (sokong 25–65% rawak). Lobi MP atas pagar +2 hingga +5 undi (dahulu +6 hingga +10), had 4 lobi. Majoriti selesa lulus tanpa lobi; majoriti tipis memerlukan lobi.
- **Soalan Lisan Ahli Parlimen** (bukan menteri), sekali setiap bulan sidang, 1 AP: Isu kawasan (Akar Umbi +3), Isu nasional (IP +6, Imej Awam +2), Soalan pedas (pembangkang IP +10, Imej Awam +3; kerajaan IP +4, Pematuhan Whip −3).
- **Defensif ikut KPI:** peluang berjaya = Penarafan Tadbir Urus (30–85%); berjaya Tadbir Urus +8.
- **Susun atur:** Undian / Soalan Menteri / Undi Tidak Percaya di atas Perbahasan; carta Dewan boleh dilipat (tertutup apabila ada perkara mendesak); kad undian = satu bar dengan garis majoriti; nota "hanya Menteri" dibuang untuk MP biasa.
- Ujian: unit v14.62 (284 ujian); ujian v14.35 dikemas kini (Titah + RUU + Soalan Lisan); `tools/ujian-dewan-rakyat.js` dan `tools/ujian-hemisikal.js` dikemas kini.

## v14.61 — 📜 Audit Tab Mesyuarat (mockup dipersetujui)

- **Audit** (simulasi 40 mesyuarat × 3 peringkat × 3 strategi; 150 agenda Cawangan): selepas IP ~270 ganjaran IP Pembawa (+14) menjadi +1 sebenar, sama dengan mengundi percuma, manakala penalti ditolak −4 tidak diredam; label memapar IP asas; usul baik lulus 94% walaupun pemain hanya mengundi (label Sukar 0 daripada 450); pengerusi yang tidak membuka mesyuarat sendiri tiada kesan.
- **Ganjaran Sokongan (tidak diredam):** Pembawa lulus = Akar Umbi +2 & AJK +2 (Cawangan) atau Perwakilan +3 (Bahagian / PAU); Pembahas menang = +1; Pembawa ditolak = Akar Umbi −1 / Perwakilan −2. Penalti IP ditolak kini diredam seperti ganjaran.
- **Label ganjaran sebenar:** IP selepas redaman, Sokongan dan kesan jika ditolak.
- **Blok penentang 0–20** bagi setiap usul (lencana Lemah / Sederhana / Kuat); sokongan dan kesukaran dikira daripada populariti − penentang. Usul baik yang hanya diundi lulus ~70%.
- **Pengerusi tidak hadir:** Ketua Cawangan / Ketua Bahagian / Ketua Sayap yang membiarkan mesyuarat sendiri terlepas: Sokongan −5 (Akar Umbi & AJK, atau Perwakilan). Amaran "⚠️ Anda Pengerusi" pada kad mesyuarat. ⚠️ Nilai −5 ialah andaian.
- Ujian: unit v14.61 (283 ujian), `tools/ujian-mesyuarat.js` diperluas.

## v14.60 — 🗳️ Audit Tab Pemilihan (mockup dipersetujui)

- **Audit** (simulasi 30 lokasi × 11 jawatan UMNO × 3 profil): keputusan hampir pasti (pesaing tetap ikut lokasi dan tahun; Naib Presiden hanya 3% lokasi "tegang"), jadi anggaran peluang mendedahkan keputusan; **pepijat** bilangan pesaing takrif jawatan (AJK Cawangan 9, AJK Bahagian 5, AJK sayap 5–6) tidak digunakan kerana tidak disalin semasa daftar; Ahli MKT 25 kerusi / 29 calon (pemain biasa menang 100%); pertandingan sendiri terlipat manakala "Pertandingan Lain" terbuka; label "Bulan 6-6".
- **Ayunan hari mengundi ±6** bagi setiap calon. Pertandingan tegang: Ketua Bahagian (biasa) 52% → 90% lokasi, Naib Presiden 0% → 90%; pemain kuat masih menang Ketua Bahagian ~94%.
- **Pesaing ikut takrif jawatan** (pembetulan pepijat); Ahli MKT kini 45 calon. AJK Cawangan pemain lemah 79% → 44%; Ahli MKT pemain biasa 100% → 92%.
- **Anggar Peluang / Simulasi Pengundian** memapar label Selesa (≥ 70%) / Seimbang (30–69%) / Sukar (< 30%) dan julat tinjauan (±1 sisihan antara kumpulan larian) dengan bar julat.
- **Susun atur:** peringkat musim seterusnya yang masih boleh didaftar dibuka secara automatik (lencana bulan musim); "Pertandingan Lain" tertutup secara lalai; label bulan tunggal "Bulan 6".
- Terjemahan EN bagi label musim bulan tunggal ("Month 6", "Usul Isu Golongan {sayap} · Bulan 5", baris pertandingan).
- Ujian: unit v14.60 (282 ujian), `tools/ujian-pemilihan.js` baharu.

## v14.59 — 🏛️ Audit Kerajaan & Kabinet (mockup dipersetujui)

- **Audit** (simulasi 20 pemain × 24 bulan bagi 8 jawatan): PM dan Menteri Besar boleh "digugurkan dalam rombakan kabinet" (PM 5/20, MB 4/20); Menteri yang sentiasa memilih Tindakan Tegas (penarafan 64–75%) tetap dirombak 25–30%; PM menerima Isu Kementerian generik 73% bulan, bertindih dengan Pejabat PM; PM tidak boleh merangkap Menteri Kewangan.
- **Ketua Kerajaan tidak dirombak:** bagi PM / MB / KM / Premier, Risiko Rombakan menjadi **Tekanan Kepimpinan**. Penarafan < 30% dua bulan atau tekanan ≥ 60%: PM = Kestabilan Kabinet −3 sebulan; MB = Kestabilan Kerajaan Negeri −3 sebulan. Jatuh hanya melalui undi tidak percaya (Dewan Rakyat / DUN, sedia ada).
- **Rombakan lebih adil:** susutan Risiko Rombakan sebulan ikut penarafan: < 50% −3, 50–69% −4, ≥ 70% −6. Simulasi: Menteri / TM / TPM yang bertadbir baik dirombak 0–10% dalam 24 bulan.
- **Isu ikut peringkat:** PM tidak lagi menerima Isu Kementerian generik (KPI PM beransur ke 55%); EXCO / MB melihat "Isu kerajaan negeri" dengan "jabatan negeri" menggantikan "kementerian".
- **PM merangkap Menteri Kewangan** (Pejabat PM › Kuasa): membuka tab Pejabat MOF, Bajet tahunan diurus di MOF; elaun rangkap RM 2,000 dan Stress +2 sebulan; tukar sekali setahun. ⚠️ Nilai sama seperti rangkap TPM.
- Ujian: unit v14.59 (281 ujian), `tools/ujian-kerajaan.js` baharu.

## v14.58 — 📜 Audit Mesyuarat Parti (mockup dipersetujui)

- **Audit** (simulasi model mesyuarat): pengaruh IP tepu pada IP 100 di semua peringkat; Pembawa meluluskan usul popular / sederhana 100%; usul buruk lulus 88–98% apabila dibawa; seorang Pembahas boleh menjatuhkan usul PAU; kolam usul kecil (8 / 6 / 6) sehingga usul sama berulang.
- **Pengaruh ikut peringkat:** IP rujukan Cawangan 100, Bahagian 400, PAU 1,500 (sama bagi sayap). Skala dewan Pembawa / Pengundi ×1.0 / ×0.8 / ×0.6; Pembahas ×1.0 / ×0.7 / ×0.4.
- **Ganjaran Pembawa ikut kesukaran:** IP lulus = 12 × (100 − populariti) / 40, had 0.6–1.5 (Mudah ~+9, Sederhana ~+14, Sukar ~+18); usul buruk tidak diganjar lebih. Usul buruk yang dibawa lulus: Reputasi Parti ×1.5. Label **Kesukaran: Mudah / Sederhana / Sukar / Kontroversi** dan "Pembawa lulus: +N IP" pada setiap usul terbuka.
- **Kolam usul:** Cawangan 8 → 14, Bahagian 6 → 12, PAU 6 → 12 (banjir, Wi-Fi desa, klinik bergerak, TVET, bas luar bandar, keselamatan siber, tenaga solar, kesihatan mental, pengangkutan awam dan lain-lain). Usul yang dibahas 2 tahun terakhir (`usulLalu`, 6 terakhir setiap peringkat) tidak dipilih semula selagi kolam mencukupi.
- Ujian: unit v14.58 (280 ujian), `tools/ujian-mesyuarat.js` baharu.

## v14.57 — 🗳️ Audit PRU & Kempen (mockup dipersetujui)

- **Audit** (simulasi ~2,400 kempen): pemain kuat yang bermain sempurna hanya menang 46% kerusi tanpa kekuatan kerusi; strategi kempen "selesai" (Ziarah sahaja di luar bandar); hanya 6 kejutan umum; Presiden MCA / MIC / PPP melihat ~75 kerusi parti. **Pembetulan dapatan:** kebanyakan parti (PAS, BERSATU, PKR, DAP, MCA, MIC, PPP, BERJASA, GRS, WARISAN, Sarawak) sudah mempunyai kekuatan kerusi ikut data kaum setiap kerusi; yang tiada ialah **UMNO** (parti lalai) dan **AMANAH** (ofset dalam amanah.js tidak disambung).
- **Kekuatan kerusi UMNO** ikut peratus Melayu kerusi (data 222 Parlimen / 600 DUN): ≥ 70% +3, 55–70% +1, 40–55% −2, < 40% −6; kubu PAS Kelantan / Terengganu −4, Kedah / Perlis −2; Sabah / Sarawak 0. **AMANAH** kini guna ofset sedia ada (kuota tidak diubah).
- **Lencana Kekuatan Kerusi** (Selamat ≥ +3, Sukar ≤ −3, selebihnya Marginal) pada kad pencalonan dan tajuk kad Kempen, untuk semua parti.
- **Kesan berkurang jika berulang:** tindakan kempen yang sama berturut-turut 80% (kali ke-2) dan 65% (ke-3 dan seterusnya); tukar tindakan = 100%. Butang memaparkan "Ulangan: kesan 80%".
- **Kejutan kempen 6 → 16** (debat calon, banjir kilat, tinjauan bocor, audio palsu, penyokong bergaduh, pengundi luar, bekalan air, pemimpin merajuk, tokoh komuniti, hujan lebat); tiada ulangan dalam kempen yang sama dan kejutan 2 PRU terakhir dielakkan.
- **Kerusi nasional MCA / MIC / PPP:** bahagian kecil kerusi BN (MCA ~8–16%, MIC ~3–7%, PPP 0–1); selebihnya rakan BN, jadi jumlah gabungan dan status kerajaan kekal.
- Ujian: unit v14.57 (279 ujian), `tools/ujian-kempen.js`; ujian PBB v9.4 kini mengelak ulangan.

## v14.56 — ⚡ Audit Prestasi & Masa Muat (mockup dipersetujui)

- **Audit** (Chromium, telefon 390 px, CPU 4x perlahan, 4G perlahan 1.6 Mbps / 150 ms, gzip): papan pemuka memuat 198 skrip (5.6 MB, 1.7 MB gzip) setiap kali dibuka; service worker "rangkaian dahulu" menyebabkan lawatan semula sama perlahan (~12 s); kamus EN 1.4 MB dimuat walaupun bermain BM; pwa.js menghantar ~205 permintaan HEAD untuk semakan versi.
- **Service worker cache dahulu:** fail aplikasi diambil dari cache versi semasa (satu versi lengkap setiap keluaran); versi baharu dipasang di latar dan bar "Versi baharu tersedia" dipapar. Lawatan semula di 4G perlahan: **11.9 s → 1.4 s** (210 → 1 permintaan).
- **Kamus EN ikut keperluan:** 8 fail kamus / tutorial EN (atribut `data-en` pada i18n.js) dimuat hanya apabila EN digunakan; pemain EN: dimuat serta-merta dan halaman dipapar selepas siap (tiada kelipan BM). Lawatan pertama BM: 11.7 s → 10.0 s.
- **Semakan versi ringan:** `registration.update()` + `controllerchange` menggantikan ~205 permintaan HEAD.
- Ujian: unit v14.56 (setiap skrip halaman ada dalam cache service worker; 278 ujian), `tools/ujian-prestasi.js`.
- ⚠️ Andaian: dihoskan di GitHub Pages. Fasa 2 (berkas / bundle untuk lawatan pertama) tidak dibuat.

## v14.55 — 🎖️ Gelaran Kebesaran ikut Negeri (mockup dipersetujui)

- **Audit:** 12 negeri hanya ada 2 gelaran generik ("Dato'" / "Dato' Seri"); Johor dan Kelantan tersilap mengurnia "Dato' Seri" (kedua-duanya hanya "Dato'"); pemain Wilayah Persekutuan tidak boleh mendapat gelaran wilayah; nama darjah tidak dipaparkan; **pepijat:** gelaran negeri disimpan tanpa nama negeri, jadi "Datuk Wira" Melaka bertukar nama sendiri selepas pindah cawangan ke negeri lain.
- **Tangga gelaran sebenar setiap negeri** (T1 Asas, T2 Khas, T3 Seri, T4 Tertinggi) dengan singkatan darjah, cth. Perak Dato' (DPMP) → Dato' Pahlawan (DPTS) → Dato' Seri (SPMP) → Dato' Seri Diraja (SPSN); Melaka Datuk → Datuk Wira → Datuk Seri → Datuk Seri Utama; Pahang Dato' Indera / Dato' Sri Diraja; Selangor Dato' Setia; Negeri Sembilan / Terengganu / Pulau Pinang / WP Seri Utama; Sabah Datuk Seri Panglima; Johor / Kelantan Dato' sahaja (darjah naik, gelaran kekal). Sarawak kekal.
- **Syarat:** T1 ADUN / EXCO 36 bulan (sama); **T2 baharu** EXCO / MB 36 bulan, Integriti ≥ 65; T3 MB / KM 36 bulan (sama); **T4 baharu** MB / KM 60 bulan, Integriti ≥ 75, tiada hukuman disiplin (Reputasi +3). **Wilayah Persekutuan:** Ahli Parlimen WP / Menteri atau Timbalan Menteri / PM atau TPM.
- **Gelaran disimpan setiap negeri** dan kekal selepas pindah cawangan; gelaran kehormat negeri lain dikira sebagai T1 negeri itu. **Gelaran Utama** pada nama: automatik gelaran tertinggi (sama tahap: negeri cawangan semasa), atau dipilih pemain di kad Gelaran. **Gelaran pasangan** (Datin, Datin Wira, Datin Seri, Datin Seri Utama, Datin Amar / Patinggi, Puan Sri, Toh Puan) dipaparkan pada kad Keluarga.
- Migrasi simpanan lama: Dato' lama = T1, Dato' Seri lama = T3 negeri cawangan semasa; Sarawak Amar / Patinggi / Pehin = T2 / T3 / T4.
- ⚠️ Andaian: satu darjah wakil bagi setiap tahap; ejaan negeri beraja "Dato'", negeri TYT & WP "Datuk"; Dato' Seri Utama Kedah (DMK) dan Dato' Seri Setia Diraja Perlis tidak dimasukkan; syarat ialah penyeimbang permainan. Sumber: senarai darjah kebesaran negeri (Wikipedia).
- Ujian: unit v14.55 (277 ujian), `tools/ujian-gelaran-negeri.js`.

## v14.54 — 🐸 Audit Blok Sayap & Lompat Parti (pembetulan pepijat; dibuat terus atas arahan "terus buat")

- **Audit Lompat Parti:** `gabung()` hanya mengekalkan senarai medan v13.51, jadi sistem baharu hilang apabila pemain lompat parti: **bank & saham** (simpanan dan pinjaman), **penyata pendapatan** (bulan bekerja untuk kenaikan gaji), **keluarga & dinasti**, **riwayat kerjaya** (Rumusan Kerjaya), **Rehat**, **sampingan**, **jawatan komuniti**, **Senator / Duta**, dan **Risiko SPRM dipadam** (pemain boleh lompat parti untuk menghapuskan siasatan).
- **Dibetulkan:** semua rekod peribadi di atas kini kekal. Rekod SPRM kekal (tidak dipadam). **Imej Awam −10** apabila lompat (kecuali dipecat); sidang media / kitaran berita bermula semula. Dialog Lompat Parti memaparkan baris baharu: Bank dan saham, Keluarga dan riwayat kerjaya, Imej Awam, Rekod SPRM.
- **Audit Blok Sayap:** janji kuota calon Ketua Bahagian hanya memberi IP / reputasi dan andaian lama "tiada pilihan raya DUN / Parlimen" sudah basi. **Janji yang ditepati kini menambah +1 kerusi perwakilan sayap** tahun itu (had sama seperti misi Puteri).
- ⚠️ Andaian: Senator dan Duta kekal kerana Perkara 49A hanya terpakai kepada kerusi Dewan Rakyat / DUN; jawatan GLC dan Kabinet tetap hilang (lantikan politik kerajaan); Integriti Parti bermula semula (meter parti).
- Ujian: unit v14.54 (276 ujian), `tools/ujian-lompat.js` menyemak baris kekal baharu.

## v14.53 — 🎓 Audit Tutorial & Misi (dibuat terus atas arahan "terus buat"; tiada mockup)

- **Audit:** tutorial pertama kali mempunyai 43 langkah (termasuk 9 langkah parti lain dan sistem lanjutan seperti GLC, Kabinet, Dewan) sebelum pemain boleh bermain; teks Stress, Krisis Tular, Harta dan Codex Media ketinggalan selepas v14.47 hingga v14.52; tiada topik Codex bagi Pencabar dan Simpanan. Misi Bulanan hanya 2 misi berselang-seli bagi setiap sayap, dan laluan Utama tiada misi.
- **Tutorial teras 14 langkah** (asas: IP, Dana, AP, Umur, Stress, Masa, Tindakan, Sayap, Matlamat, Etika, Menu, Bantuan). "Ulang Tutorial" juga teras sahaja.
- **💡 Petua kontekstual:** langkah lain muncul sebagai kad kecil yang tidak menyekat skrin, **satu sebulan** (bermula bulan selepas tutorial). Petua yang berkaitan didahulukan: Peruntukan Kawasan / Dewan / Krisis Tular apabila menjadi wakil rakyat, GLC / Lobi Portfolio apabila parti membentuk kerajaan, Kempen apabila musim PRU, Jemaah Menteri apabila PM. Butang Faham, Panduan Lanjutan dan Matikan petua.
- **Codex:** topik baharu **Panduan Lanjutan** (semua langkah lanjutan + suis petua), **Pencabar & Lawan** (personaliti dan tindak balas v14.50) dan **Simpanan & Sandaran** (v14.52). Teks Stress (Rehat / Percutian), Krisis Tular dan Media (Imej Awam, satu kitaran berita), Harta (Risiko SPRM) dan Soalan Lazim simpanan dikemas kini.
- **Misi Bulanan:** 4 misi berputar bagi Pemuda, Wanita dan Puteri (+2 setiap satu), dan 4 misi baharu bagi laluan **Utama** (Jamuan Rakyat, Ceramah Dasar Parti, Gotong-Royong Perdana, Dialog Bersama Pemimpin).
- ⚠️ Andaian: had satu petua sebulan; pemain lama turut menerima petua (boleh dimatikan); nilai misi baharu setara misi sedia ada (3 AP, RM 200–600, IP 8–18).
- Ujian: unit v14.53 (275 ujian), `tools/ujian-tutorial.js`.

## v14.52 — 💾 Audit Simpanan & Keselamatan Data (mockup dipersetujui)

- **Audit:** profil selepas ~20 tahun permainan hanya ~17.5 KB (satu slot + sandaran dalaman ~36 KB, < 1% had pelayar); saiz bukan punca "watak hilang" (maklum balas baris 58). Punca sebenar: data pelayar dipadam. Pencapaian tidak ikut eksport; peringatan sandaran hanya toast.
- **🏅 Pingat ikut sandaran:** kod NUSA1 / fail .json kini membawa pencapaian watak semasa; import menggabungkan pingat. Kod lama (tanpa pingat) masih sah.
- **🛡️ Kesihatan Simpanan** (Menu › Pindah Career): status 🟢🟠🔴, sandaran luar terakhir (hari lalu + masa permainan), storan kekal, sandaran dalaman, jenis pelayar, pingat dan saiz storan. Titik 🟠/🔴 pada butang Menu.
- **🗳️ Peringatan selepas PRU:** modal Salin kod / Muat turun / Nanti apabila PRU berlaku (atau 5 tahun permainan) sejak sandaran terakhir watak; "Nanti" senyap sehingga PRU seterusnya.
- **⚠️ Jalur amaran gagal simpan:** kekal di atas papan pemuka apabila storan penuh / disekat, hilang apabila simpanan berjaya semula.
- ⚠️ Andaian: oren = ≥ 14 hari atau PRU / 5 tahun permainan sejak sandaran; merah = tiada sandaran langsung atau pelayar dalam-aplikasi (mod peribadi tidak dapat dikesan dengan pasti). Data undo tidak dieksport. Rekod sandaran setiap watak dalam `nusa_sandaran_watak`.
- Ujian: unit v14.52 (274 ujian), `tools/ujian-simpanan.js`.

## v14.51 — 📡 Audit Media & Sentimen: Imej Awam, kesan kempen, satu kitaran berita (mockup dipersetujui)

- **Audit:** 6 meter imej / sentimen; Sokongan Belia hanya +1 IP (tidak masuk keputusan PRU) dan Kesedaran Manifesto tidak dibaca modul lain; Persepsi Negatif (tinggi = buruk) berkesan kecil. Krisis media daripada 5 sumber (sidang media, krisis tular, acara kabinet, acara Fitnah, pencabar Pemfitnah) tanpa penyelarasan: 2–3 sebulan mungkin. Kaji Selidik dan Bilik Gerakan baik dan kekal.
- **🪞 Imej Awam** (100 − Persepsi Negatif) menggantikan paparan Persepsi Negatif; **🧑‍🎓 Sokongan Belia** dan **🛡️ Pertahanan Digital** dipapar bersama dalam satu kad **📡 Media & Imej** (gabungan kad Media Digital dan Krisis Tular). Kesedaran Manifesto tidak dipapar lagi.
- **Kesan pilihan raya:** sokongan permulaan kempen PRU / PRK + Imej (±3) + Belia (Bandar ±3, Campuran ±2); segmen Belia dalam Kaji Selidik ikut meter Belia.
- **Satu kitaran berita sebulan:** sidang media, krisis tular, acara media kabinet, acara Fitnah / Kontroversi Kenyataan Media dan serangan Pemfitnah berkongsi satu slot; yang lain ditangguh.
- **Nada sidang media:** Imej < 40 = lebih banyak soalan emosi; ≥ 70 = lebih banyak soalan dasar.
- ⚠️ Nilai ±3 / ±2 dan ambang nada ialah angka permainan. Simpanan lama: Imej = 100 − Persepsi semasa.
- Ujian: unit v14.51 (273 ujian).

## v14.50 — ⚔️ Audit AI Lawan & NPC: pencabar ikut jawatan, kekal sepenggal, berpersonaliti (mockup dipersetujui)

- **Audit:** kad Pencabar Utama sentiasa menunjukkan pencabar Cawangan dan Bahagian walaupun pemain Presiden / PM; tiada pencabar Pusat. Pencabar diganti setiap Januari walaupun pemilihan 3 tahun sekali (kuasa hilang sebelum musim pemilihan). Pada tahap Biasa pencabar pasif; semua pencabar sama; pemain tiada tindakan terhadap pencabar.
- **Pencabar ikut jawatan tertinggi:** Cawangan / Bahagian / **Pusat** (baharu, untuk Ahli MT ke atas; menguatkan lawan dalam pemilihan Pusat) + Sayap; maksimum 2.
- **Kekal sepenggal:** pencabar diganti hanya selepas tahun pemilihan (ikut kitaran parti).
- **Personaliti:** 🧩 Penyusun (lobi AJK / perwakilan), 📢 Populis (program akar umbi), 🐍 Pemfitnah (kempen memburukkan imej) dengan serangan ikut gaya; serangan kini juga pada tahap Biasa (12%; Hardcore 35%; Mudah 0%).
- **Tindakan pemain** (sekali sebulan setiap pencabar): 🤝 Rangkul (3 AP + Dana ikut jawatan, kuasa −10, 20% berundur dan diganti pencabar lebih lemah) · 🗂️ Dedah rekod (2 AP, kuasa −8, Risiko Etika parti +5, Modal Sosial −3) · 🎯 Lawan di lapangan (2 AP, sokongan +4, kuasa −3).
- Label ancaman dan peratus pencabar kini diterjemah (EN). Pencabar dalam simpanan lama dikekalkan dan diberi personaliti.
- Ujian: unit v14.50 (272 ujian).

## v14.49 — 🫀 Audit Stres & Kesihatan: beban ikut semua peranan, rehat dihadkan, had umur (mockup dipersetujui)

- **Audit:** beban stres hanya daripada jawatan parti; jawatan kerajaan, kerusi ADUN / MP dan jawatan v14.x (Speaker, Pembangkang, Senator, Duta, TYT) tiada beban, jadi PM tanpa jawatan parti tidak pernah tertekan. Rehat tiada had (8 kali sebulan: Stres 80 → 0). Umur hanya menggandakan kerosakan. Penjara tiada kesan.
- **Beban ikut peranan:** ADUN +2, Ahli Parlimen +3, EXCO / Timbalan Menteri +3, Menteri +4, Menteri Besar / TPM +5, PM +7, Speaker +3, Timbalan Speaker +2, Ketua Pembangkang +4, Senator +1, Duta +3, TYT +2, GLC +1, selain jawatan parti (1–7). Beban terbesar dikira penuh, lain 30%.
- **Rehat & Masa Keluarga** kini sekali sebulan. **Percutian keluarga** baharu (butang pada meter Stres): sekali setahun, 3 AP, RM 3,000 × pengganda jawatan, Stres −30, Kesihatan +8.
- **Had kesihatan ikut umur:** 65+ maksimum 90, 75+ maksimum 75, 85+ maksimum 60.
- **Penjara:** Stres +3 sebulan, kesihatan tidak pulih; memoir penjara Stres −10.
- **Meter Stres:** pecahan beban setiap peranan, pemulihan dan bersih sebulan; status Rehat dan butang Percutian (dipapar juga di telefon); had umur pada meter Kesihatan. Tutorial dikemas kini (BM / EN).
- ⚠️ Nilai beban, 30% pertindihan dan had umur ialah angka permainan. Pemain kanan dalam simpanan sedia ada akan merasai kenaikan stres bulanan.
- Ujian: unit v14.49 (271 ujian).

## v14.48 — 🏆 Audit Pencapaian: 41 trofi dalam 6 kategori, tahap Gangsa / Perak / Emas (mockup dipersetujui)

- **Audit:** 17 pencapaian dalam satu senarai rata, kemas kini terakhir v13.51; tiada satu pun untuk sistem v13.52–v14.47. Jutawan Politik hanya mengira tunai; Negarawan Utama bertindih dengan Perdana Menteri; trofi tiada dalam Rumusan Kerjaya.
- **24 pencapaian baharu** (jumlah 41): Naik Tangga, Raja Perwakilan, Ahli Setia · Pejuang Borneo, Bebas Menang, Penyandang Abadi, Dua Kerusi · Orang Nombor Dua, Pemangku PM, Bajet Diluluskan, Tadbir Urus Cemerlang, Barisan EXCO · Tuan Speaker, Senator, Ketua Pembangkang, Duta Besar, Tuan Yang Terutama · Tangan Bersih, Bebas di Mahkamah, Raja Bursa, Bebas Hutang · Keluarga Politik, Pewaris Muda, Dinasti 3 Generasi.
- **6 kategori** dengan cip penapis (termasuk "Belum dibuka") dan **tahap** Gangsa / Perak / Emas untuk semua 41; ringkasan peratus dan bilangan ikut tahap; bar kemajuan bagi pencapaian yang boleh dikira (penggal, bilangan, RM, peringkat).
- **Pembetulan:** Jutawan Politik ikut kekayaan bersih (tunai + aset + bank + saham − pinjaman) tanpa kes SPRM; Negarawan Utama kini untuk Menteri Penuh / TPM sahaja.
- **Rumusan Kerjaya** memapar trofi kerjaya (ikon dan senarai Emas).
- ⚠️ Pencapaian yang boleh disemak daripada keadaan semasa / riwayat v14.41 dibuka automatik bagi watak sedia ada; pembilang peristiwa (whip, tawaran rasuah, pemilihan) bermula dari 0.
- Ujian: unit v14.48 (270 ujian) dan pelayar baharu `tools/ujian-pencapaian.js`.

## v14.47 — ⚖️ Audit Integriti, Etika & SPRM: satu rantaian integriti (mockup dipersetujui)

- **Audit:** 9 meter dalam 6 modul dengan 5 hukuman berasingan (Lembaga Disiplin parti, "Audit Ketelusan SPRM", audit harta, audit GLC, siasatan SPRM). Satu salah laku (cth. "Beri tanpa tender") boleh dihukum tiga kali; tiga perkara bernama "SPRM" tidak berkait; tiada tempoh tenang.
- **Satu meter Risiko SPRM (0-100)** dengan pecahan sumber (rasuah, aset disembunyikan, jalan pintas kerajaan, konflik GLC / sampingan, lain-lain) menggantikan Risiko Tadbir Urus, Risiko Audit harta dan Audit GLC. Semua modul (kabinet, kementerian, harta, GLC, sampingan, kewangan, acara) kini menyalurkan risiko ke meter ini.
- **Rantaian bertingkat:** 40+ surat permintaan maklumat (kerjasama 1 AP, Risiko -10; lewat +5) · 60+ satu **Audit SPRM** (cukai dielak + denda 100% + yuran ikut jawatan; kerjasama penuh Risiko -25, Integriti Parti +8, tempoh tenang 12 bulan, jawatan GLC dilepaskan jika konflik 60+; enggan Risiko +15, Reputasi -5) · 75+ atau ada bukti: siasatan → mahkamah.
- **Satu kejadian, satu hukuman:** acara kerajaan tidak lagi dilapor ke Lembaga Disiplin parti. Parti ikut mahkamah: didakwa = keahlian digantung, bersalah = dipecat, bebas = dipulihkan.
- **Papan Integriti:** sub-tab Harta › SPRM kini ⚖️ Integriti: Integriti Parti, Modal Sosial, Risiko Etika parti, Risiko SPRM + pecahan, surat / audit, status Lembaga Disiplin, kes mahkamah, tempoh tenang. Kad Harta dan GLC memapar Risiko SPRM; tutorial dikemas kini (BM / EN).
- **Simpanan lama:** meter lama digabung sekali (Risiko Tadbir Urus 50%, Risiko Audit harta 50%, Audit GLC 30%); kes / penjara sedia ada diteruskan.
- ⚠️ Ambang 40 / 60 / 75, tempoh tenang 12 bulan dan kadar migrasi ialah angka permainan.
- Ujian: unit v14.47 (269 ujian; ujian harta / GLC / kewangan / SPRM dikemas kini) dan `tools/ujian-kewangan.js` diperluas (Papan Integriti, audit, surat).

## v14.46 — 🎖️ Gelaran Tun bagi Yang di-Pertua Negeri (pembetulan, maklum balas pemain)

- Mengikut amalan, Yang di-Pertua Negeri yang belum bergelar Tun dikurniakan Seri Maharaja Mangku Negara (Tun) oleh Yang di-Pertua Agong bersama watikah pelantikan. Permainan sudah menetapkan gelaran ini, tetapi tidak memaklumkannya dan kad Gelaran hanya menyebut laluan Perdana Menteri.
- Pelantikan TYT kini: mesej "dikurniakan gelaran Tun bersama watikah pelantikan", rekod dalam sejarah gelaran (tarikh), dan kad Gelaran menyebut "atau dilantik Yang di-Pertua Negeri" (BM / EN).
- Ujian: unit TYT diperluas (awalan "Tun", sejarah gelaran).

## v14.45 — 👨‍👩‍👧 Keluarga: anak naik jawatan sayap ikut penggal pemilihan parti (pembetulan, maklum balas pemain)

- **Pepijat:** anak yang didaftar ke sayap boleh naik satu jawatan **setiap Januari**, jadi anak terlalu cepat mencapai AJK Bahagian (4 tahun).
- **Pembetulan:** anak kini hanya boleh naik jawatan pada **tahun pemilihan parti** (ikut kitaran parti pemain, cth. setiap 3 tahun, termasuk penangguhan pemilihan), sekali sepenggal. Minat politik masih bertambah setiap tahun.
- Kad Keluarga memaparkan "Pemilihan parti seterusnya" dan teks peraturan dikemas kini (BM / EN).
- Ujian: unit v14.45 (268 ujian).

## v14.44 — 🎲 Audit Acara Rawak, Fasa 2: 24 acara baharu ikut peranan (mockup dipersetujui)

- **8 pek × 3 acara** (semua nama rekaan; BM / EN penuh): 🏘️ Wakil rakyat (aduan pengundi, banjir di kawasan, pusat khidmat kehabisan dana) · 🏛️ Kerajaan (dokumen bocor, lawatan bertembung, projek lewat) · 📜 Dewan / Senat (usul tergempar, ponteng sidang tular, pindaan RUU) · 📣 Pembangkang (pendedahan dokumen, ahli kerajaan mahu lompat, demonstrasi aman) · 🌐 Duta / TYT (protokol majlis, rakyat terkandas, jemputan kerajaan negeri) · 📈 Kewangan peribadi (pasaran saham jatuh, skim pelaburan, penstrukturan pinjaman) · ⚖️ SPRM (saksi mahu berunding, wartawan siasat aset, rakan ditahan reman) · 🧑‍🤝‍🧑 Kerjaya awal (mentor, program belia, pertandingan pidato).
- Kolam acara ikut jawatan semasa: pek dibuka mengikut status (wakil rakyat, pemegang jawatan kerajaan, MP / Senator, MP pembangkang, Duta / TYT, ada saham / pinjaman / simpanan, Risiko Siasatan 25+, ahli baharu). Duta / TYT kini hanya menerima pek Duta / TYT, Kewangan dan SPRM.
- Acara Cawangan / Projek berat ×0.3 untuk Menteri ke atas (jarang, bukan hilang).
- Kesan baharu ke sistem lain: **Tadbir Urus** kabinet dan **Risiko Siasatan** SPRM, dipapar dalam ringkasan pilihan.
- Kos Dana acara baharu ikut pengganda v14.43 (cth. Menteri ×6).
- Ujian: unit Fasa 2 (267 ujian; setiap pilihan 24 acara dijawab tanpa ralat) dan `tools/ujian-acara.js` diperluas (6 acara peranan dalam EN tanpa BM bocor).

## v14.43 — 🎲 Audit Acara Rawak, Fasa 1: kos berskala, sekatan dan kekerapan (mockup dipersetujui)

- **Audit:** 45 acara rawak parti dengan kos Dana tetap RM 100–1,500 (median RM 450): 41% pendapatan sebulan Ahli Biasa tetapi hanya 3% bagi PM, jadi pilihan "guna Dana" tidak bermakna untuk pemain kanan. Acara parti masih muncul semasa Duta / TYT dan semasa dipenjara; kolam kecil (~20 acara) berulang ~12 kali dalam kerjaya 30 tahun; Menteri boleh mendapat hingga 6 tetingkap selepas Teruskan bulan.
- **A. Kos & ganjaran Dana berskala** ikut jawatan tertinggi: Ahli / Cawangan / Bahagian ×1 · ADUN ×2.5 · Ahli Parlimen / EXCO / Senator ×3.5 · Timbalan Menteri / Menteri / Menteri Besar / Duta ×6 · TPM / TYT ×8 · PM ×10 (termasuk hasil berisiko). Acara kabinet: EXCO ×0.6, Menteri ×1, TPM ×1.4, PM ×1.7. Kos AP tidak berubah. Chip pengganda (cth. ×6) dipapar pada pilihan; bayaran = paparan.
- **C. Sekatan:** tiada acara parti semasa Duta / TYT (keahlian digantung); tiada acara rawak semasa dipenjara.
- **D. Kekerapan:** elak ulang 4 → 8 acara terakhir; tempoh bertenang 18 bulan bagi acara yang sama (jika kolam mencukupi); acara rawak bulanan dilangkau jika sudah ada 2 tetingkap wajib selepas Teruskan bulan (kabinet, whip, harta, sidang media, dewan).
- ⚠️ Nilai pengganda ialah anggaran awal permainan dan boleh dilaras. Fasa 2 (24 acara baharu ikut peranan) menyusul.
- Ujian: unit v14.43 (266 ujian) dan pelayar baharu `tools/ujian-acara.js`.

## v14.42 — 💵 Sistem Pendapatan: Penyata Pendapatan penuh, sejarah 12 bulan, skala elaun baharu, gaji kerjaya berkembang (maklum balas pemain, mockup dipersetujui)

- **Audit:** pratonton "Pendapatan bulanan" hanya mengira 8 sumber; faedah bank, ansuran pinjaman, royalti buku, gaji pengarah / perunding, dividen, pelaburan sampingan, caruman parti DAP / AMANAH, elaun Senator / Ketua Pembangkang / Speaker / JPK / rangkap TPM / Duta / TYT dan bonus dana sayap berlaku tetapi tidak dipaparkan.
- **Penyata Pendapatan (`js/pendapatan.js`):** satu modul mengumpul semua sumber dan kos dalam 4 kumpulan (💼 Gaji & elaun jawatan · 🏢 Kerjaya & sampingan · 📈 Pelaburan & bank · 💸 Kos & potongan). Dipakai oleh tetingkap Teruskan bulan dan sub-tab Harta › Pendapatan, supaya angka dipapar = angka dibayar. Cukai kekayaan terkumpul dan dividen (selain bulan November) dipapar sebagai maklumat sahaja.
- **Sejarah 12 bulan (sebenar):** setiap perubahan dana direkod (`save.js` → `p.pendapatan.semasa`) dan ditutup di hujung bulan: jumlah masuk, keluar dan bersih termasuk kos tindakan. Carta bar kecil (merah = bulan rugi) dan purata bersih.
- **Skala elaun disusun semula** (PM kekal pendapatan rasmi tertinggi): ADUN 2,000 · MP 3,000 · Senator 2,500 · EXCO 2,500 · Timbalan Menteri 3,500 · Menteri 5,500 · Menteri Besar 6,500 · TPM 7,500 · PM 10,000 · Duta 9,000 (dahulu 18,000) · TYT 12,000 (dahulu 25,000). Caruman 10% DAP / AMANAH ikut elaun baharu.
- **Gaji kerjaya berkembang:** +3% setiap tahun bekerja (maksimum +60%; tidak bertambah semasa jawatan kerajaan sepenuh masa) dan bonus pendidikan (Diploma +5%, Ijazah +10%, Sarjana +20%, PhD +30%). ⚠️ Simpanan lama bermula dengan 0 tahun bekerja.
- Tutorial Kerjaya & Pendapatan dikemas kini (BM / EN). Semua teks BM / EN.
- Ujian: unit v14.42 (265 ujian) dan pelayar baharu `tools/ujian-pendapatan.js` (penyata Harta, tetingkap Teruskan, sejarah sebenar, EN tanpa BM bocor).

## v14.41 — 📜 Rumusan Kerjaya baharu: Riwayat Politik (audit legacy summary, mockup dipersetujui)

- **Audit:** rumusan lama hanya senarai statistik akhir dan beberapa angka salah untuk kerjaya panjang: jawatan tertinggi hanya jawatan parti (disemak setahun sekali), tempoh dikira dari 2026, rekod pilihan raya dan jawatan kerajaan hanya 10 rekod terakhir (rekod "tidak bertanding" turut mengambil slot), tiada sejarah jawatan parti / lompat parti / SPRM, dan ketua tertinggi parti selain "Presiden" tidak dikenali. **Pepijat tambahan:** medan Jawatan tertinggi, pangkat dan gelaran pangkat dalam rumusan tertelan oleh komen sebaris (v13.52) sehingga "Jawatan tertinggi" kosong.
- **Riwayat penuh (`js/riwayat.js`):** setiap bulan perubahan dikesan dan direkod tanpa had: jawatan parti (dengan tempoh), jawatan kerajaan (Menteri, TPM, PM, MB, EXCO dengan tempoh), kerusi, keputusan pilihan raya PRU / PRN / PRK, lompat parti, dipecat, Senator / Speaker / Pengerusi JPK / Duta / TYT, kes SPRM dan penjara, gelaran kurniaan. Simpanan lama diisi semula daripada sejarah sedia ada pada kali pertama.
- **Halaman Rumusan Kerjaya baharu:** perenggan cerita automatik, kad puncak (parti, kerajaan, pilihan raya PRU / PRN / PRK), garis masa 12 penanda utama + garis masa penuh, jalur parti, tempoh setiap jawatan kerajaan, kerusi dimenangi (dengan tahun), kekayaan bersih akhir, integriti (kes SPRM, hukuman disiplin), gelaran politik.
- Gelaran "Presiden Parti" kini mengenali ketua tertinggi setiap parti (pangkat 12), dan jawatan yang dipegang kurang setahun tidak lagi tercicir.
- Ujian pelayar baharu `tools/ujian-legasi.js` dan ujian unit v14.41.

## v14.40 — ⚖️ Kewangan Fasa 2: Rasuah besar, SPRM, mahkamah, penjara (maklum balas baris 44, mockup dipersetujui)

- **Sub-tab ⚖️ SPRM** dalam tab 💰 Harta: meter Risiko Siasatan = risiko rasuah sendiri (susut 1 sebulan) + 30% Risiko Audit harta (aset disembunyikan) + 30% risiko tadbir urus (maklumat dalaman, pengarah syarikat, jalan pintas kabinet).
- **💼 Tawaran rasuah besar:** acara rawak 8% sebulan bagi pemegang jawatan kerajaan, nilai ikut jawatan (EXCO RM 50 ribu hingga PM RM 5 juta, ±30%). Tolak (Integriti Parti +3) · Terima (tunai, Risiko Siasatan +30, bukti tersimpan) · Lapor kepada SPRM (Integriti +10, Reputasi +4, Penentang +5). Tidak dijawab bulan itu = luput.
- **Kes 5 peringkat:** Risiko 50+ membuka siasatan ((risiko − 40) / 200 sebulan) → ditahan reman (Stress +15, Reputasi −3) → didakwa (jawatan kerajaan dilucutkan; pilih Bicara penuh / Tawar pengakuan / Dakwa pendakwaan politik dan peguam RM 0-400,000) → perbicaraan 3-6 bulan → keputusan. Peluang bebas 35% + peguam (hingga +30%) + 30% jika tiada bukti, −10% bagi setiap bukti.
- **Bersalah:** denda 5 x nilai rasuah (minimum RM 10,000), penjara 1-15 tahun (tawar pengakuan: separuh), kerusi dilucutkan dan **hilang kelayakan bertanding 5 tahun selepas bebas (Perkara 48)**; PRU dan calon Bebas menyemak kelayakan ini.
- **🔒 Penjara:** banner di pengepala, AP 0 setiap bulan, tiada elaun atau jawatan kerajaan. Rayuan (RM 100,000, sekali, 25%), pengampunan selepas separuh hukuman (sekali setahun; peluang naik jika parti dalam kerajaan dan Hubungan Istana tinggi), memoir penjara (Reputasi +2, Sokongan Akar Umbi +3).
- Modul baharu `js/sprm.js`; ujian pelayar `tools/ujian-kewangan.js` dilanjutkan dan ujian unit v14.40. Proses dan nilai ialah anggaran permainan, bukan prosedur SPRM atau mahkamah sebenar.

## v14.39 — 💰 Kewangan Peribadi Fasa 1: Bank, Saham, Pendapatan (maklum balas baris 44, mockup dipersetujui)

- **Tab 💰 Harta kini ada 4 sub-tab:** 🏠 Aset (kandungan sedia ada) · 🏦 Bank · 📈 Saham · 💼 Pendapatan. Wang di bank dan saham (tolak pinjaman) dikira dalam kekayaan bersih untuk cukai dan Pengisytiharan Harta SPRM.
- **🏦 Bank Nusa (rekaan):** akaun simpanan 3% setahun (faedah bulanan), simpanan tetap 12 bulan 4.5% (keluar awal tanpa faedah), pinjaman peribadi 7% setahun dengan 36 ansuran automatik (had 12 x elaun + 50% nilai aset). Gagal bayar 3 bulan: Reputasi −5 dan aset paling mahal dilelong.
- **📈 Bursa Nusa:** 6 kaunter rekaan (Petro Ufuk, Sawit Raya, Binaan Jaya, Nusa Telekom, Bank Ufuk, Teknologi Kilat), harga bergerak setiap bulan, lot 100 unit, yuran broker 0.3%, dividen setiap Disember. **Maklumat dalaman** (Menteri / TPM / PM, 15% sebulan): membeli kaunter itu bulan itu memberi untung 20-40% bulan depan tetapi risiko tadbir urus +20.
- **💼 Pendapatan tambahan:** ceramah berbayar (2 AP, RM 2,000-8,000 ikut IP, sekali sebulan), buku memoir (3 AP, sekali, Reputasi +3, royalti RM 500 x 24 bulan), pengarah syarikat (RM 5,000 sebulan; pemegang jawatan kerajaan: risiko tadbir urus +5 sebulan, Kod Etika), perunding swasta (RM 3,000 sebulan, bukan pemegang jawatan kerajaan, Sokongan Akar Umbi −1 sebulan).
- Fasa 2 (seterusnya): tawaran rasuah besar, siasatan SPRM berperingkat, mahkamah dan penjara.
- Modul baharu `js/kewangan.js`, `js/kewangan-ui.js`; ujian pelayar `tools/ujian-kewangan.js` dan ujian unit v14.39. Semua bank dan syarikat ialah rekaan; nilai ialah anggaran permainan.

## v14.38 — 🌺 PH bertanding di Sarawak (maklum balas baris 55, mockup dipersetujui)

- **Punca:** kuota kerusi PH disusun untuk seluruh negara, jadi hanya 4 kerusi Parlimen Sarawak dalam kuota PKR dan 5 dalam kuota DAP (3 bertindih); kebanyakan pemain PH di Sarawak mendapat "kerusi ini untuk rakan PH".
- **Pembahagian kerusi PH Sarawak sendiri** (semua kerusi, satu calon PH setiap kerusi): Parlimen DAP 6 (Bandar Kuching, Stampin, Sibu, Lanang, Sarikei, Bintulu), AMANAH 4 (Santubong, Petra Jaya, Batang Sadong, Tanjong Manis), PKR 21; DUN AMANAH 11 (dalam 4 Parlimen AMANAH), DAP 15 (Bumiputera bawah 65%), PKR 56. Petunjuk kuota semasa pendaftaran ikut pembahagian ini.
- **PRN Sarawak:** pemain bukan parti Sarawak yang berpangkalan di Sarawak bertanding DUN dalam PRN Sarawak (2027, kemudian setahun selepas setiap PRU) dan Parlimen dalam PRU (4 tahun selepas PRN, bulan 3). Keputusan PRN memaparkan anggaran 82 DUN (GPS / PH / PSB).
- **Lawan GPS dan PSB** dalam PRU, PRN dan PRK di Sarawak; kekuatan asas: bandar Cina 0, Dayak / campuran −8, Melayu-Melanau −10.
- **GPS membentuk kerajaan negeri:** ADUN PH di Sarawak ialah pembangkang negeri; Ahli Parlimen ikut kerajaan Persekutuan.
- **AMANAH Sarawak:** 4 Kawasan baharu (107 Cawangan) dalam pendaftaran (`tools/build-amanah.js`; data sedia ada tidak berubah).
- Modul baharu `js/ph-sarawak.js`; ujian pelayar `tools/ujian-ph-sarawak.js` dan ujian unit v14.38. Pembahagian kerusi ialah anggaran permainan.

## v14.37 — 🤝 Fasa 3: Lobi semua jawatan menteri, portfolio rangkap TPM, Pejabat TPM (maklum balas baris 60, mockup dipersetujui)

- **Lobi Portfolio Kerajaan memaparkan semua portfolio:** 30 Menteri dan 30 Timbalan Menteri (dahulu 5). Yang layak IP dipapar dahulu, yang terkunci 🔒 dengan bar IP. Cip tapis: Boleh dilobi (lalai) · Menteri · Timbalan · Semua. Kos, peluang, elaun dan 3 percubaan tidak berubah.
- **Portfolio rangkap TPM:** Timbalan Perdana Menteri memilih satu portfolio Menteri Penuh (kecuali Kewangan) atau kekal tanpa portfolio. Portfolio berpejabat (KDN, MINDEF, KKDW, Wisma Putra, KPM, KKM, Ekonomi, KPKT) membuka tab pejabat kementerian itu; Jemaah Menteri menanda portfolio itu "Anda". Rangkap: elaun tambahan RM 2,000 dan Stress +2 sebulan; tanpa portfolio: had tugas TPM 3 sebulan. Tukar sekali setahun.
- **🤝 Pejabat TPM** (sub-tab Ringkasan · Tugas): meter Kepercayaan PM (awal 60) dan Pengaruh pewaris (awal 35; 60+ = Sokongan Perwakilan +1 sebulan). Jawatankuasa Kabinet (Kos Sara Hidup / Pengurusan Bencana / Pembasmian Kemiskinan, pilih setahun sekali) dan tugas bulanan: pengerusikan JK, selaras rakan gabungan, wakil PM, jelajah akar umbi (had 2 sebulan).
- **Acara:** Pemangku PM (≈10% sebulan: banjir, ugutan rakan gabungan, himpunan bantahan; tidak dijawab = Kepercayaan PM −5) dan dilema kesetiaan apabila Pengaruh 40+ (setia / diam / sertai desakan; tiada undi tidak percaya automatik). Kepercayaan PM bawah 30: 25% sebulan digugurkan; TPM yang merangkap kekal sebagai Menteri portfolio itu.
- Modul baharu `js/tpm.js`, `js/tpm-ui.js`; `kabinet.pegangPortfolio` dipakai oleh semua pejabat kementerian. Ujian pelayar `tools/ujian-tpm.js` dan ujian unit v14.37; ujian v14.6 dikemas kini. Nilai ialah anggaran permainan.

## v14.36 — 👑 Pejabat Perdana Menteri Fasa 2 (maklum balas baris 62, mockup dipersetujui)

- **Pejabat PM kini ada 6 sub-tab:** 📊 Ringkasan · 👑 Istana · 🗺️ Negeri · 👥 Menteri · 💰 Bajet · ⚡ Kuasa. Kandungan lama (majoriti, blok gabungan, tuntutan rakan; rombakan, agih portfolio, dasar mega, langkah tegas, darurat) dipindah ke Ringkasan dan Kuasa tanpa perubahan.
- **👑 Istana:** meter Hubungan Istana (awal 65). Titah rawak (Junjung: 1 AP, Hubungan +5 dan kesan titah · Ambil maklum: −8 · tidak dijawab 2 bulan: −4), nasihat pelantikan (Ketua Polis Negara, Ketua Hakim Negara, Ketua Setiausaha Negara, Gabenor Bank Negara: calon berwibawa atau setia), menghadap mingguan (1 AP, +4), majlis istiadat (RM 5,000). **Darurat perlu perkenan:** Hubungan 60+ sentiasa diperkenan; jika kurang, peluang = Hubungan%. Hubungan bawah 30: teguran terbuka (Populariti −3).
- **🗺️ Negeri:** hubungan dengan 13 negeri (sekutu / pembangkang). Tuntutan negeri rawak (Sabah 40% hasil, Sarawak MA63, Kelantan / Terengganu royalti minyak, lain-lain): tunai sebahagian (Rizab MOF; Sabah / Sarawak: blok Borneo +8), jawatankuasa khas, tangguh. Peruntukan khas negeri (sekali 3 bulan), Mesyuarat Majlis Kewangan Negara (sekali setahun).
- **👥 Menteri:** KPI bulanan 8 menteri portfolio utama; KPI purata melaras Tadbir Urus; KPI bawah 30 selama 3 bulan = isu media. Arahan khas (1 AP, KPI +10 selama 3 bulan, fokus kos sara hidup / pelaburan / keselamatan), teguran (KPI +6, Kesetiaan menteri −8), ganti seorang menteri tanpa rombakan penuh (2 AP, Kestabilan kabinet −3), Mesyuarat Jemaah Menteri (1 AP, Kestabilan +2).
- **💰 Bajet (bulan 9-10):** PM memilih tema (Rakyat / Pembangunan / Berhemat) dan melaras 6 kementerian ±5%, kemudian meluluskan draf (2 AP). Tema menambah sokongan undian Bajet di Dewan Rakyat. Pemain yang juga Menteri Kewangan kekal menggunakan laluan MOF.
- Terjemahan EN kesan bernombor kini melalui peraturan khusus (bukan templat umum). Modul baharu `js/pejabat-pm.js`, `js/pejabat-pm-ui.js`; ujian pelayar `tools/ujian-pejabat-pm.js` dan ujian unit v14.36. Nilai ialah anggaran permainan.

## v14.35 — 🏛️ Dewan Rakyat Fasa 1 (maklum balas baris 60 dan 62, mockup dipersetujui)

- **Tab Dewan untuk Ahli Parlimen kini ada tiga sub-tab:** 🗳️ Sidang · 📑 Jawatankuasa · ⚖️ Speaker (ikut model Dewan Negara).
- **🎙️ Perbahasan (bulan sidang Mac, Julai, Oktober):** satu ucapan bagi setiap RUU: 👍 Sokong dengan fakta (1 AP, IP +6), ✏️ Cadang pindaan (2 AP, IP +8, 40%: Reputasi +3), 🔥 Bangkang keras (1 AP, Sokongan Akar Umbi +3; ahli kerajaan: Pematuhan Whip −5). Bulan Mac: Usul Ucapan Terima Kasih atas Titah Diraja (percuma, IP +5). Bulan Oktober: Bajet.
- **📑 Jawatankuasa Pilihan Khas:** Ahli Parlimen bukan menteri menyertai satu daripada 5 jawatankuasa (PAC, Pertahanan, Ekonomi, Kesihatan, Hak Asasi) bagi setiap penggal. Tugas bulanan 2 AP (PAC: 50% dedah salah guna, Akar Umbi +4; ahli kerajaan: Hubungan Gabungan −3; jika tidak: Integriti +2). Lobi Pengerusi (3 AP; PAC = pembangkang, lain = kerajaan), elaun RM 1,000 sebulan.
- **⚖️ Speaker / Timbalan Speaker:** lobi dalam 3 bulan pertama penggal (parti dalam kerajaan, IP 2,000+, Integriti 60+, bukan menteri). Meter Kewibawaan Dewan; keputusan berkecuali pada bulan sidang (usul tergempar, MP biadab, undi seri); satu tugas sebulan; elaun RM 6,000 / RM 4,000; Kewibawaan < 30 = usul pecat; penggal tamat apabila Parlimen dibubar. Lencana pengepala "Speaker Dewan Rakyat".
- Modul baharu `js/dewan-rakyat.js`, `js/dewan-rakyat-ui.js`; ujian pelayar `tools/ujian-dewan-rakyat.js` dan ujian unit v14.35. Nilai ialah anggaran permainan.

## v14.34 — 🏛️ Barisan EXCO Negeri (maklum balas baris 57, mockup dipersetujui)

- **MB / Ketua Menteri / Premier melantik EXCO:** selepas dilantik, kad 🏛️ Bentuk Barisan EXCO (tab Tindakan) menyenaraikan setiap portfolio dengan 3 calon ADUN (Kecekapan, Kesetiaan, parti, ♀ wanita, ⚠️ pencabar, 🎖️ Ketua Bahagian kanan, 🤝 rakan gabungan). Calon terbaik dipilih awal (kuota rakan dan wanita dipenuhi); tukar mana-mana dan sahkan sekali. Portfolio ikut negeri: Semenanjung (MB pegang Tanah & Kewangan), Sabah, Sarawak.
- **Kesan:** purata Kecekapan → Penarafan Tadbir Urus (40 + K × 0.3); purata Kesetiaan → kestabilan kerajaan negeri setiap bulan (+2 / 0 / −2; Sarawak: Perpaduan GPS); rakan gabungan kurang 2 kerusi → Hubungan Gabungan −8 setiap kekurangan; tiada EXCO wanita → Reputasi −3; pencabar dilantik → kuasa pencabar −15%; Ketua Bahagian kanan tidak dilantik → Sokongan Perwakilan −3 setiap seorang (maks 3).
- **Perkenan Istana** (negeri beraja): calon Integriti < 40 berpeluang 50% tidak diperkenan; calon lain dilantik dan Hubungan Istana −5.
- Tidak disahkan dalam bulan itu → calon terbaik dilantik automatik bulan berikutnya. Rombakan EXCO sekali setahun (3 AP).
- **EXCO pemain (lobi):** kad 📋 Barisan EXCO menunjukkan rakan sekerja; portfolio anda ditanda "Anda".
- Modul baharu `js/exco.js`, `js/exco-ui.js`; ujian pelayar `tools/ujian-exco.js` dan ujian unit v14.34. Nilai ialah anggaran permainan.

## v14.33 — Pembetulan pepijat (maklum balas baris 54, 58, 59, 61, 63)

- **DAP (baris 54, 61):** jawatan tidak lagi luput "pada pemilihan" yang sebenarnya ditangguh. Punca: hanya penangguhan Kongres terakhir disimpan; selepas penangguhan kedua, tahun sebelumnya dikira semula dengan kitaran asal (cth 2043) dan jawatan dibuang. Kini semua penangguhan disimpan (`dap.sejarahTangguh`), dan simpanan lama dikira semula daripada tahun yang ditangguh.
- **Struktur (baris 63):** Naib Presiden kini dikemas kini dalam Struktur selepas pemilihan (kertas undi dan pertandingan anda); dahulu nama Naib Presiden tetap sama.
- **Kad Senator (baris 58):** Ahli Parlimen kini melihat nota ringkas (tidak boleh menjadi Senator serentak, Perkara 49) tanpa butang Lobi / Mohon yang mengelirukan.
- **Simpanan hilang (baris 53, 59):** permainan kini meminta storan kekal daripada pelayar supaya simpanan tidak dipadam secara automatik (cth Safari selepas 7 hari tidak dibuka). Peringatan eksport sandaran kekal.
- Ujian unit v14.33.

## v14.32 — 🏷️ Lencana status keahlian: dipecat, digantung, Ahli Politik Bebas (mockup dipersetujui)

- **Lencana tersendiri** (bukan lagi pil merah ★ seperti jawatan): ⛔ Dipecat · Bukan Ahli (hitam, garis putus-putus merah), ⏸ Ahli Digantung · hingga bulan/tahun (jalur oren), 🎗️ Ahli Politik Bebas (hijau teal).
- **Banner Dipecat baharu** di atas profil: tarikh pemecatan, hak yang ditarik, dan butang ⚖️ Rayuan (atau tarikh rayuan dibuka), 🔀 Sertai parti lain (tab Profil › Kerjaya) dan 🧍 Bertanding Bebas (tab Tindakan › Kawasan).
- **Banner Digantung:** kini boleh dibaca dalam tema cerah, dengan baki tempoh ("lagi N bulan").
- **Tab Profil bagi pemain dipecat:** jubin Jawatan parti "Bukan Ahli (Dipecat)" dan Keahlian "Terlucut · rayuan dibuka"; kad Jawatan & Mandat ringkas; kad Senator disembunyikan; tab parti diganti satu kad "bukan ahli" (Tataetika kekal); panel Sokongan hanya Akar Umbi, Atas Pagar dan Reputasi.
- **Digantung:** kad dalam tab parti dikunci (kelabu, tidak boleh ditekan) dengan sebab; kad Tataetika kekal aktif.
- Ujian pelayar baharu `tools/ujian-status-ahli.js` (BM dan EN).

## v14.31 — Terjemahan: kad lantikan negeri

- EN: tajuk dan notifikasi lantikan negeri sayap kini "State Pemuda Chief" (begitu juga Puteri, Wanita, Putera), bukan "State Pemuda Wing Chief".

## v14.30 — 🏛️ Lantikan negeri dalam satu senarai (mockup dipersetujui)

- **Tiada lagi pop-up berantai:** Presiden dan Ketua Sayap Pusat melantik Pengerusi Badan Perhubungan / Ketua Sayap Negeri bagi semua negeri dalam satu senarai pada kad Badan Perhubungan (tab Pemilihan). Calon terbaik dipilih lebih awal untuk setiap negeri; tukar mana-mana, kemudian ✅ Sahkan sekali. Notifikasi ringkas menggantikan pop-up.
- Jika tidak disahkan dalam bulan itu, calon terbaik dilantik secara automatik bulan berikutnya.
- **Kekosongan pertengahan penggal:** calon terbaik terus dilantik sementara (tiada pop-up yang menghalang Teruskan Bulan); boleh ditukar dalam kad bulan itu.
- **Lantikan AJK negeri** (pemain sebagai Pengerusi / Ketua Sayap Negeri) menggunakan senarai yang sama, termasuk pilihan Langkau bagi jawatan pilihan.
- Ujian pelayar baharu `tools/ujian-lantikan-negeri.js` dan ujian unit v14.30.

## v14.29 — Pembetulan: lantikan peringkat negeri ikut liputan parti

- **Parti serantau (satu negeri, cth PBRS, PBS, UPKO, LDP, PHRS, PCS):** tiada lagi peringkat negeri. Ketua Sayap Pusat tidak melantik Ketua Sayap Negeri dan Presiden tidak melantik Pengerusi Badan Perhubungan Negeri, kerana Pusat sudah meliputi seluruh kawasan parti. Syarat Ketua Menteri bagi parti serantau ialah Presiden parti (seperti parti Sarawak).
- **Parti berbilang negeri:** Presiden / Ketua Sayap Pusat hanya melantik bagi negeri yang ada cawangan parti (ikut data parti): PAS dan BERJASA tanpa Sabah/Sarawak, PPP 7 negeri, MCA/MIC/AMANAH/BERSATU/WARISAN tanpa Sarawak, Gagasan Sabah + Wilayah Persekutuan, PKR dan DAP semua negeri, UMNO tanpa Sarawak.
- Ujian unit v14.29.

## v14.28 — 🗳️ Kertas undi: pemilihan perwakilan dan jantina calon ikut sayap

- **Pemilihan perwakilan dalam kertas undi (setiap tahun, termasuk tahun pemilihan):** Perwakilan Cawangan ke Bahagian, Wakil sayap Cawangan, G10 (wakil sayap ke Mesyuarat Perwakilan Bahagian), G2 (wakil ke Perhimpunan sayap Pusat), Perwakilan Bahagian ke PAU, dan wakil Dewan (PAS). Halaman perwakilan dipaparkan selepas halaman jawatan. Pada tahun bukan pemilihan, kertas undi hanya mengandungi pemilihan perwakilan. Perwakilan yang dilantik (bukan diundi) dalam parti tertentu tidak dimasukkan.
- **Pepijat:** calon sayap Pemuda (dan Putera) kini lelaki sahaja; calon Puteri dan Wanita perempuan sahaja. Ini terpakai kepada kertas undi dan semua pertandingan sayap (termasuk perwakilan sayap). Calon Induk kekal campuran.
- Ujian unit v14.28.

## v14.27 — 🗳️ Kertas undi dalam mesyuarat (mockup dipersetujui)

- **Langkah Undi baharu sebelum Tutup Mesyuarat:** pada tahun pemilihan, kad mesyuarat memaparkan 🗳️ Pengundian Jawatan. Kertas undi dibuka satu jawatan satu halaman (Ketua dahulu, kemudian Timbalan, Naib dan AJK) dengan ◀ Sebelum / Seterusnya ▶, halaman Semak Kertas Undi dan ✅ Masukkan Undi. Jawatan berkerusi banyak (AJK) membenarkan beberapa pilihan; setiap jawatan boleh Berkecuali.
- Kertas undi dibuka sama ada anda bertanding atau tidak. Jika anda bertanding, nama anda (★ Anda) muncul dalam senarai calon yang sama dengan pengiraan, dan anda boleh mengundi diri sendiri.
- **Hanya pengundi yang layak:** kertas undi muncul dalam mesyuarat yang anda layak hadir (Cawangan: ahli; Bahagian: perwakilan dan ex-officio). UMNO: jawatan Pusat diundi dalam Mesyuarat Perwakilan Bahagian, jadi tiada kertas undi Pusat di PAU.
- **Kesan:** undi anda menambah satu undi kepada calon pilihan. Jawatan lain dikira oleh urus setia dan pemenang dikemas kini dalam Struktur. Ringkasan mesyuarat memaparkan 🗳️ Undi Anda (pilihan menang / kalah / berkecuali). Tutup tanpa mengundi = berkecuali.
- Ujian pelayar baharu `tools/ujian-kertas-undi.js` dan ujian unit v14.27.

## v14.26 — 🎯 Kelayakan pemilihan: mandat perwakilan bukan lagi syarat bertanding (mockup dipersetujui)

- **Semua parti:** jawatan Bahagian (induk dan sayap, cth. Ketua Wanita Bahagian) tidak lagi memerlukan Perwakilan Cawangan induk, dan jawatan Pusat tidak lagi memerlukan Perwakilan Bahagian ke PAU. Perwakilan kekal sebagai peranan untuk hadir mesyuarat, membahas usul dan mengundi.
- Syarat lain kekal: IP minimum, tempoh keahlian, tangga jawatan (cth. Ketua sayap Cawangan dahulu), satu jawatan bagi setiap peringkat, satu penggal dan syarat khas parti.
- **Calon yang tidak layak hadir mesyuarat:** pencalonan tetap sah; urus setia menjalankan pengundian pada akhir musim (sebelum ini pengundian tidak dijalankan langsung).
- Teks dikemas kini: kad Kelayakan Bertanding, tutorial dan nota perlembagaan dalam permainan. Ujian unit baharu v14.26.

## v14.25 — 🗺️ Peta: Wilayah Persekutuan dipisahkan dan aras DUN (mockup dipersetujui)

- **Wilayah Persekutuan:** pada aras Malaysia, Kuala Lumpur, Putrajaya dan Labuan kini tiga kawasan peta berasingan. Butiran, peluang dan sokongan dikira bagi wilayah itu sahaja (KL 11 bahagian, Putrajaya 1, Labuan 1); Zum masuk membuka peta bahagian wilayah itu. Sisipan zum untuk KL dan Putrajaya kerana kedua-duanya sangat kecil. Dalam permainan WP kekal satu negeri: jawatan, Badan Perhubungan, PRN serta Lobi dan Ziarah peringkat negeri tidak berubah.
- **Aras DUN baharu:** laluan peta kini Malaysia › Negeri › Bahagian › DUN › Cawangan. Zum masuk dari bahagian memaparkan DUN bahagian itu; dwiklik atau 🔍 pada DUN membuka peta DUN itu sendiri yang memenuhi bingkai (zon Daerah Mengundi = cawangan), dengan butang ◀ DUN sebelum / DUN seterusnya ▶. Bahagian WP (tiada DUN) dan mod Sarawak terus ke cawangan seperti dahulu.
- Ujian pelayar baharu `tools/ujian-peta-dun.js`.

## v14.24 — Pembetulan: seret peta di telefon

- **Pepijat:** peta tidak boleh diseret di telefon kerana sentuhan diabaikan (hanya tetikus disokong) dan peta membenarkan tatal halaman secara menegak. Kini satu jari = seret peta, dua jari = zum cubit, ketik masih memilih kawasan. Untuk menatal halaman di telefon, seret di luar bingkai peta.
- Ujian pelayar baharu `tools/ujian-peta-sentuh.js` (emulasi Pixel 5). Ujian pelayar utama dikemas kini untuk sub-tab Profil (v14.20).

## v14.23 — 🏛️ Dewan Negara Fasa 3 (mockup dipersetujui)

- **Yang di-Pertua dan Timbalan Yang di-Pertua Dewan Negara (Perkara 56):** pemilihan dibuka selepas PRU (Parlimen baharu; jawatan sedia ada tamat) atau apabila jawatan kosong (10% setiap Januari). Syarat: parti dalam kerajaan, Pengaruh Senat 70+ (Timbalan 60+); 3 / 2 AP; peluang ikut Pengaruh, Hubungan Kerajaan dan majoriti kerajaan.
- **Mod Yang di-Pertua (tab Dewan):** tidak mengundi RUU atau berbahas; meter Kewibawaan Kerusi; tugas Pengerusikan sidang (bulanan), Lawatan diplomatik parlimen (tahunan), keputusan usul tergempar (Benarkan / Tolak; dibiarkan = Kewibawaan −3). Elaun RM 5,000. Tiada lobi portfolio (berkecuali).
- **Timbalan Yang di-Pertua:** masih mengundi; tugas Pengerusikan sidang (ganti). Elaun RM 3,500.
- **Senator sebagai laluan Selepas Politik:** pilihan 🏛️ Senator (khidmat negarawan) dalam modal Bersara dan kad Selepas Politik. Syarat: tokoh nasional / bekas Menteri, Ahli Parlimen atau jawatan Pusat, parti dalam kerajaan, Integriti 50+, umur 45+, belum 2 penggal. Peluang 70% (ditolak = cuba tahun hadapan). Semua jawatan dan kerusi dilepaskan, keahlian kekal (tidak bertanding pemilihan parti). Tamat: TYT jika layak, atau bersara (legasi "Tamat Perkhidmatan Senator").
- **Avatar rasmi:** Senator kekal avatar parti dengan pin merah "DN"; Yang di-Pertua memakai jubah hitam bersulam emas (tanpa warna atau logo parti), kekal di skrin Legasi.
- Ujian unit baharu; ujian pelayar Dewan Negara dan Selepas Politik dikemas kini; kunci EN baharu.

## v14.22 — 🏛️ Dewan Negara Fasa 2 (mockup dipersetujui)

- **Tawaran Senator-Menteri selepas PRU:** pemimpin Pusat (Naib Presiden ke atas, atau Ketua Sayap Pusat) parti kerajaan yang tidak memegang kerusi Parlimen berpeluang ditawarkan Senator + jawatan kerajaan (Naib Presiden 50%, Timbalan Presiden 80%: Timbalan Menteri; Presiden 100%: Menteri). Tolak = Reputasi +1. Kad di tab Tindakan (keputusan menunggu), luput selepas 2 bulan.
- **Lobi Portfolio Senator:** Senator parti kerajaan boleh membuka Lobi Portfolio Kerajaan sekali setiap penggal (1 percubaan, peluang −10%).
- **Menteri yang juga Senator:** tab Dewan memaparkan portfolio; tugas "Jawab soalan Senator" (KPI +3) dan "Bentang RUU kementerian di Dewan Negara" (KPI +4, atau −2 jika ditangguh). Jawatan kerajaan tamat bersama kerusi Senat; jika menjadi Ahli Parlimen, jawatan kekal.
- **PM pemain:** calon 🎓 teknokrat (dilantik Senator) dalam Bentuk Jemaah Menteri, maksimum 4, kecekapan tinggi, Sokongan perwakilan −2 setiap seorang. Kad Kuota Senator Lantikan (Tindakan › Kerajaan) setiap Januari dan Julai: 4 kerusi untuk parti (perwakilan +2), rakan gabungan (hubungan +3) atau tokoh / NGO (Reputasi +1); tidak diagih = parti sendiri tanpa bonus.
- **Komposisi Dewan Negara dinamik:** pertukaran kerajaan membalikkan komposisi (kerajaan baharu bermula 29/70); kekosongan Januari dan Julai menambah kerusi kerajaan. Tanpa majoriti (36), RUU kerajaan yang lulus di Dewan Rakyat berpeluang 30% ditangguh (Tadbir Urus separuh).
- Ujian unit baharu, ujian pelayar Dewan Negara diperluas, kunci EN baharu.

## v14.21 — 🏛️ Dewan Negara Fasa 1 (mockup dipersetujui)

- **Senator untuk semua parti.** Syarat: umur 30+ (Perkara 47), bukan Ahli Parlimen (Perkara 49), Ketua Bahagian / jawatan Pusat / Ketua Sayap, Integriti 50+, maksimum 2 penggal (Perkara 45).
- **Dua laluan:** lantikan atas nasihat PM (parti dalam kerajaan persekutuan; kekosongan Januari dan Julai; lobi Presiden 3 AP, RM 5,000) atau dipilih DUN (parti membentuk kerajaan negeri; kekosongan disemak setiap Januari; 2 AP, RM 3,000). Kad di tab Profil › Jawatan.
- **Mod Dewan Negara (tab Dewan):** meter Pengaruh Senat, Hubungan Kerajaan, Kehadiran; komposisi 70 kerusi; RUU dari Dewan Rakyat pada bulan 4, 8 dan 11 (Bajet = RUU Wang, tidak boleh dipinda) dengan pilihan Sokong / Cadang pindaan / Tolak (tangguh 1 tahun atau 1 bulan, Perkara 68); RUU tidak diundi = Kehadiran −10; tugas bulanan Bahas, Soalan kepada Menteri, Jawatankuasa Pilihan Khas.
- **Penggal 3 tahun**, elaun RM 2,000 sebulan, penggal kedua jika Hubungan Kerajaan 60+. Pembubaran Parlimen tidak menamatkan penggal.
- **Perkara 49:** Senator yang mahu bertanding kerusi Parlimen mesti meletak jawatan sebelum penamaan calon (pengesahan dalam aliran pencalonan PRU). Senator yang menjadi Ahli Parlimen kehilangan kerusi Senat.
- **Senator MIC Sabah** diserap: kini mendapat mod Dewan Negara (tanpa elaun berganda) dan lencana Senator dipaparkan untuk semua parti.
- Modul baharu `js/senat.js`, `js/senat-ui.js`; ujian unit dan `tools/ujian-senat.js`; kunci EN baharu.

## v14.20 — Tab Profil disusun semula (audit, mockup dipersetujui)

- **Sub-tab:** 👤 Ringkasan · 🏛️ Jawatan · 🗳️ Parti · 👪 Peribadi · 🏆 Pencapaian · 🔀 Kerjaya. Sub-tab terakhir diingat; lencana untuk pencapaian baharu, harta menunggu dan tawaran Selepas Politik / Istana (sub-tab Kerjaya dibuka terus).
- **Ringkasan:** jubin identiti boleh diklik (jawatan parti, wakil rakyat, kerajaan, Modal Sosial, keahlian, Stress jawatan, pendidikan, keluarga, harta bersih) dan Gaya Kepimpinan ringkas.
- **Jawatan:** kad "Jawatan & Mandat Anda" dan "Jawatan & Letak Jawatan" digabung menjadi 🏛️ Jawatan & Mandat; peraturan dilipat di bawah ⓘ. Syarat Menteri Besar dan nota lobi kini satu kad lipat setiap satu (pembetulan tajuk berganda v14.19).
- **Parti:** kad parti (pemilihan, jelajah, lantikan) dan Tataetika. **Peribadi:** Pendidikan, Keluarga, Pokok Dinasti, Harta, Gaya Kepimpinan. **Kerjaya:** TYT, Selepas Politik, Pindah, Lompat Parti.
- Hasil simulasi (desktop, paparan pertama): ADUN 3,277 px → 410 px; DAP 3,481 px → sekitar 410 px; Ahli Biasa 2,396 px → 323 px.

## v14.19 — Tab Tindakan disusun semula (audit 9 peringkat, mockup dipersetujui)

- **Jalur ringkas** di atas: baki AP dan cip amaran (keluhan kawasan, Akar Umbi rendah, Musim Akar Umbi, kelayakan bertanding).
- **Sub-tab ikut peranan:** ⚡ Utama · 🏛️ Kawasan (ADUN/MP) · 💼 Kerajaan (EXCO/MB/Menteri/PM) · 📣 Parti · 📡 Media & Aset. Lencana bilangan (keluhan, misi sayap). Sub-tab terakhir diingat.
- **Utama:** tindakan teras sentiasa di atas, grid padat dua lajur (satu lajur di telefon), kesan dipecah kepada cip kecil, satu tindakan ditanda ★ disyorkan (rehat jika Stress 70+, jika tidak tindakan yang menaikkan sokongan paling lemah). Kelayakan Bertanding dilipat dengan lencana peratus.
- **Keputusan menunggu** (Isu Semasa, lantikan NPC, Friends of BN, lobi portfolio / tuntutan MB, bentuk atau rombak Jemaah Menteri) dipapar di atas sub-tab.
- **Jemaah Menteri:** senarai penuh 32 jawatan kini dilipat. Kad maklumat sahaja (syarat Menteri Besar, tiada lobi) dipindah ke tab Profil.
- Hasil simulasi (desktop): Menteri 3,863 px → 720 px; Ahli Biasa 1,786 → 605 px; ADUN 1,880 → 653 px.

## v14.18 — 👪 Dinasti Politik (mockup dipersetujui)

- **Kad 👪 Keluarga (tab Profil):** berkahwin (umur 21 hingga 60, 2 AP, RM 30,000, Reputasi +2). Selepas berkahwin, peluang 35% setahun dapat anak (maksimum 5; ibu berumur 45 ke bawah). Nama anak ikut adat keluarga (bin/binti, a/l, nama keluarga).
- **Anak:** Bimbing (1 AP, sekali sebulan, umur 10+, Minat politik +5). Daftar parti (umur 18+, Minat 30+): anak menyertai sayap mengikut umur dan jantina, dan naik jawatan sendiri setiap Januari (AJK, Naib Ketua, Ketua Cawangan, AJK Bahagian).
- **Risiko nepotisme:** anak naik jawatan ketika anda memegang jawatan Pusat = 30% Reputasi −3.
- **🏛️ Teruskan Dinasti (skrin Legasi):** pilih anak berumur 21+ sebagai waris; tiada anak = 2 calon waris dijana. Warisan separa: parti dan bahagian sama, Reputasi 30 + 25%, dana 25% (pusaka), jawatan sayap waris sendiri. Tahun permainan bersambung.
- **⭐ Anak Tokoh (5 tahun pertama):** kekuatan pemilihan parti peringkat cawangan dan bahagian +5; 10% setahun tuduhan nepotisme (Reputasi −3).
- **🌳 Pokok Dinasti (tab Profil):** setiap generasi dengan tempoh, jawatan tertinggi, kemenangan pilihan raya, sebab tamat dan Skor Dinasti.
- Umur, tempoh berkhidmat dan gelaran waris dikira dari tahun waris bermula. Modul baharu `js/keluarga.js`, `js/keluarga-ui.js`; ujian unit dan `tools/ujian-keluarga.js`; kunci EN baharu.

## v14.17 — Pesuruhjaya Tinggi (Komanwel), Tuan/Puan Yang Terutama, kiraan penggal kedua

- **Pesuruhjaya Tinggi:** pos di negara Komanwel (Singapura, London, Canberra) kini bergelar *Pesuruhjaya Tinggi Malaysia* dan pejabatnya *Suruhanjaya Tinggi* (tab, mesej, log, elaun, legasi). Pos lain kekal *Duta Malaysia* / *Kedutaan*. Modal pilih pos memaparkan gelaran bagi setiap pos.
- **Tuan / Puan Yang Terutama:** gelaran kehormat ikut jantina pemain bagi Duta, Pesuruhjaya Tinggi dan Yang di-Pertua Negeri.
- **Pepijat:** selepas menerima penggal kedua, kiraan "bulan X daripada 36" kini bermula semula dari bulan 1 (simpanan lama turut dibetulkan secara automatik). Penggal kedua TYT juga menetapkan semula tarikh mula.
- Kunci EN baharu (High Commissioner, High Commission, His/Her Excellency). Ujian unit baharu.

## v14.16: Avatar rasmi TYT dan Duta
- Apabila dilantik Yang di-Pertua Negeri atau Duta Malaysia (keahlian parti digantung), avatar bertukar kepada pakaian rasmi tanpa warna atau logo parti; kekal pada skrin persaraan selepas tamat perkhidmatan.
- TYT: jaket istiadat putih krim, kolar dan epaulet emas, selempang biru berjalur merah putih, rantai kebesaran, bintang, songkok bersulam emas (parti bergaya Melayu), latar kelabu potret.
- Duta: sut gelap, tali leher biru perak, pin Jalur Gemilang, latar biru. Jantina, peringkat umur, ton kulit dan pilihan tudung pemain dikekalkan.

## v14.15: Avatar khas untuk semua parti
- 18 parti lain kini ada set avatar sendiri (BERSATU, BERJASA, MCA, MIC, PPP, PBRS, PBS, UPKO, LDP, PHRS, PCS, GAGASAN, WARISAN, PBB, PRS, SUPP, PDP, PSB): warna daripada logo parti dan lencana logo sebenar di dada.
- Gaya ikut ciri parti: Melayu (baju Melayu, songkok; BERJASA kopiah dan serban; tudung), moden (kemeja, blazer, blaus: MCA, PPP, SUPP, LDP), Borneo (motif Sabah/Sarawak, kalung manik) dan MIC (kurta dan selendang, sari bersempadan emas).
- Avatar Puteri kini dipaparkan bagi parti yang ada sayap Puteri (BERSATU, BERJASA, MIC, PPP, GAGASAN, WARISAN). Parti berbilang kaum bergaya Melayu (PBB, GAGASAN, WARISAN) ada pilihan Wanita tanpa tudung.

## v14.14: Avatar WARDA (AMANAH)
- Avatar baharu WARDA (sayap wanita muda AMANAH, 35 tahun ke bawah): tudung oren cerah, kebaya putih, lencana AMANAH. Pemain perempuan muda AMANAH dicadangkan avatar ini.
- AWAN kini berwajah lebih berusia (tudung oren tua, baju kurung putih) supaya berbeza daripada WARDA. Semua avatar wanita AMANAH bertudung.

## v14.13: Avatar khas AMANAH
- Set avatar AMANAH dalam warna parti (oren, putih) dengan lencana A: Pemuda AMANAH (baju Melayu oren, songkok), AWAN (tudung oren, baju kurung putih; sentiasa bertudung), induk dewasa (baju Melayu putih, samping oren, songkok), veteran (baju Melayu krim, songkok, janggut uban, berkaca mata), veteran perempuan (tudung oren lembut, baju kurung putih).

## v14.12: Avatar khas DAP
- Set avatar DAP dalam warna parti (merah, putih, biru tua) dengan lencana roket: DAPSY (polo merah berkolar putih), Wanita DAP (rambut paras bahu, blazer merah), induk dewasa (kemeja putih, tali leher merah), veteran (blazer biru tua, berkaca mata), veteran perempuan (rambut uban pendek, kardigan merah, berkaca mata).
- Pilihan kedua untuk pemain perempuan DAP: Wanita DAP bertudung (tudung merah, kebaya putih).

## v14.11: Avatar khas PKR
- Set avatar PKR dalam warna parti (biru muda, merah, putih) dengan lencana logo mata: AMK (kemeja-T biru muda berjalur merah), Wanita KEADILAN (tudung biru muda, baju biru tua), induk dewasa (kemeja biru muda, blazer biru tua, tali leher merah), veteran (batik biru, berkaca mata), veteran perempuan (tudung putih, baju kurung biru muda).
- Pilihan baharu untuk pemain perempuan PKR: Wanita KEADILAN tanpa tudung (blaus biru muda, rambut paras bahu).

## v14.10: Gerakan Parti Negeri (maklum balas baris 49)
- Kad baharu 📣 Gerakan Parti Negeri di tab Tindakan: jadual negeri (Kekuatan asas, Gerakan, status Lemah/Swing/Kubu). Jawatan Pusat: semua negeri; Ketua Bahagian: negeri sendiri.
- 3 program: Jelajah Negeri (3 AP, RM 10,000, +3, bulanan), Buka Cawangan Baharu (RM 20,000, +2 tidak susut, Ahli +150, setahun sekali), Program Komuniti & Media Tempatan (2 AP, RM 5,000, +2, bulanan). Negeri lemah x1.5, had +15 setiap negeri, susut 1 setiap 3 bulan.
- Kesan: Kekuatan Parti dan Sokongan di peta; PRU +1 kerusi Parlimen setiap 5 mata di negeri Lemah/Swing (maks +10); negeri pemain: undi kerusi dan peluang kerajaan negeri +1% setiap 5 mata.
- Ujian baharu: tools/ujian-gerakan.js dan ujian unit v14.10.

## v14.9: Tab Peta direka semula (audit peta)
- Laluan navigasi (Malaysia › Negeri › Bahagian › Cawangan) menggantikan 4 tab mod, dropdown Negeri/Bahagian dan 7 butang rantau/WP. Dwiklik kawasan atau 🔍 Zum masuk untuk turun aras.
- 5 lapisan: 🎯 Peluang (baharu, lalai: di mana Lobi/Ziarah paling berkesan, ikut persentil kawasan pada aras semasa), 💪 Sokongan Anda, 🏛️ Kekuatan Parti, 🗳️ Perwakilan, 📍 Kerusi PRU. Dropdown lapisan di telefon.
- Kekuatan Parti kini ikut kubu sebenar setiap parti (cth PAS: Kelantan/Terengganu, DAP: Pulau Pinang/KL), bukan nilai rawak. Sokongan Anda kini bergantung pada jarak dari kawasan anda dan Reputasi (dahulu sama dengan Kekuatan Parti).
- Panel butiran di sisi peta (desktop) dengan Peluang, butang Lobi/Ziarah/Projek, butiran boleh lipat dan senarai 5 kawasan paling berbaloi. Peta dibuka di negeri anda dengan bahagian anda dipilih.
- Kad sisi (Sokongan & Reputasi, Isu, Log) disembunyikan di tab Peta supaya peta lebar penuh.

## v14.8: Sokong Calon Pertandingan Lain (maklum balas baris 50)
- Kad baharu 🗳️ Pertandingan Lain di tab Pemilihan (tahun pemilihan): calon Presiden, Timbalan Presiden, Ketua Sayap Pusat, Ketua Bahagian dan Ketua Cawangan yang anda tidak bertanding, dengan bar anggaran peluang.
- Sokong seorang calon setiap jawatan: 2 AP, kekuatan calon +3 hingga +8, had 3 setahun, Pesaing utama tidak boleh disokong.
- Keputusan apabila musim peringkat tamat (atau Disember): calon anda menang = IP +20, Reputasi +2, sekutu (+1 kekuatan dalam pemilihan anda sendiri, maks +3); kalah = Hubungan dengan pemenang −10. Pemenang mengisi jawatan dalam Struktur parti.
- Ujian baharu: tools/ujian-sokong.js dan ujian unit v14.8.

## v14.7: Lobi Timbalan Menteri (maklum balas baris 51)
- Senarai lobi portfolio Parlimen kini sentiasa memaparkan sekurang-kurangnya 2 jawatan Timbalan Menteri. Dahulu pemain ber-IP tinggi hanya melihat Menteri Penuh.

## v14.6: Pilihan Selepas Politik (maklum balas baris 47)
- Butang Bersara kini membuka tiga laluan: Bersara sepenuhnya, Yang di-Pertua Negeri, atau Duta Malaysia.
- TYT laluan tokoh: umur 55+, bekas Menteri / Presiden / Timbalan Presiden parti (atau bekas Ketua Menteri), disiplin baik, kekosongan dalam 12 bulan. Jawatan dilepaskan; butang ⏩ Langkau ke Januari. Tiada tawaran = pilih semula Duta atau bersara.
- Duta Malaysia (js/duta.js): 3 daripada 8 pos ikut Reputasi, tab 🌏 Kedutaan (Hubungan Dua Hala, Kepercayaan Wisma Putra, Kebajikan Rakyat Malaysia), 4 tugas bulanan, krisis konsular, lawatan PM, elaun RM 18,000, penggal 3 tahun (penggal kedua jika prestasi baik), legasi "Duta". Selepas Duta, TYT masih boleh dipilih jika layak.
- Duta dan pemain yang sudah bersara tidak boleh bertanding dalam pemilihan parti.
- Ujian baharu: tools/ujian-selepas.js dan ujian unit v14.6.

## v14.5: Pembetulan maklum balas (baris 43, 46, 48, 52, 54)
- Lompat parti: nama parti asal pada cip tidak lagi ditukar oleh penjenamaan (baris 43).
- Rujukan Fasal/Perkara dalam teks umum dipaparkan sebagai "peraturan parti" (kecuali Perkara 49A).
- Yang di-Pertua Negeri tidak boleh bertanding dalam pemilihan parti (baris 48).
- DAP: Januari tahun Kongres yang ditangguh tidak lagi mengumumkan "tahun pemilihan"; mesej menyatakan jawatan semasa kekal (baris 54).
- Usul Undi Tidak Percaya: mesej menyatakan sebab (hilang majoriti, kestabilan atau Tadbir Urus rendah); gabungan stabil (>= 70%) kurang MP goyah (baris 52).
- Jawatan Komuniti: amaran 6 bulan dan 1 bulan sebelum tamat, dengan kos pembaharuan (baris 46).

## v14.4 (2026-11-26)

- **EN: dua baki audit dibetulkan** (pembetulan; tiada perubahan permainan).
  - PBB (dan semua parti): mesej "Persidangan Tahunan Sayap ... ditutup secara automatik kerana musim tamat. ... Usul dibawa ke ..." kini diterjemah sepenuhnya, termasuk nama mesyuarat ("Wing Ranting Annual Conference").
  - AMANAH: jemputan "WARDA / AWAN AMANAH menjemput anda hadir ke Konvensyen ... peringkat negeri / pusat" kini diterjemah (sebelum ini "Konvensyen" disalah tafsir sebagai Konvensyen Nasional).

## v14.3 (2026-11-26)

- **Audit menyeluruh Nusa Politik, Fasa 2** (mockup dipersetujui; ⚠️ bilangan 5 perwakilan sayap dan nama perhimpunan sayap selain PAS / PKR ialah andaian permainan).
  - G10 / G2 (sistem UMNO) dibuang bagi BERJASA, BERSATU, WARISAN, GAGASAN, PBS, UPKO, LDP, PHRS, PCS, PBB, PRS, SUPP dan PDP: sayap Bahagian memilih 5 Perwakilan ke perhimpunan sayap sendiri. PKR: tiada wakil sayap ke Mesyuarat Agung Tahunan Cabang (semua anggota hadir, Fasal 33.2). PAS / AMANAH: kerusi wakil Dewan / sayap ikut Perlembagaan dikekalkan, tetapi label "G15 / G20" kini "Wakil Pemuda ke Mesyuarat ...".
  - Perhimpunan sayap dinamakan ikut parti: Kongres Angkatan Muda / Kongres Wanita KEADILAN, Konvensyen Pemuda Nasional, Muktamar Dewan Pemuda, Muktamar ANGKASA, Perhimpunan Agung Armada / Srikandi / Srikandi Muda, Perhimpunan Agung Wira WARISAN, Perhimpunan Agung Pemuda (parti GRS dan GPS), Persidangan Perwakilan Seksyen Pemuda SUPP.
  - Jawatan Komuniti: "Masjid" → "Persatuan Penduduk" bagi PBS, UPKO, LDP, PHRS, PCS, SUPP, PRS dan PDP (parti majoriti bukan Islam); acara gotong-royong "surau" → "rumah ibadat".
  - Takwim PKR: mesej bulan ikut takwim PKR sebenar (Ranting 3, Cabang 4, Kongres 5, Pasca-Kongres 6); sebelum ini PKR menerima mesej UMNO bulan 4 / 6 / 9 / 10.
  - Kod: teks G10 / G2 dalam js/meeting.js, js/election.js dan js/app.js kini ikut tetapan `tanpaG10`, `g2Kerusi`, `tanpaG2`, `g10` (js/struktur.js); pembantu `sayapAgung()` dalam js/parti.js; tajuk dan nota pemilihan diterjemah berasingan.
- Ujian baharu (233 ujian).

## v14.2 (2026-11-26)

- **Audit menyeluruh Nusa Politik, Fasa 1** (pembetulan; tiada perubahan permainan). Semua 22 parti dimain 12 bulan dalam BM dan EN; 0 ralat JavaScript.
  - Lokasi: Perhimpunan Agung PRS, PDP dan SUPP tidak lagi diadakan "di WTC Kuala Lumpur (Menara Dato' Onn)" tetapi di Kuching.
  - EN BERSATU / SUPP: "Perhimpunan Agung" / "Persidangan Perwakilan" dalam ayat Inggeris kini "General Assembly" / "Delegates Conference" (sokongan perwakilan, takwim, pasca-PA).
  - EN semua parti: isu bulanan ("Nyatakan pendirian anda sebelum bulan depan"), keputusan usul Pembawa / Pembahas / Mengundi, keluhan dibawa sebagai usul, sidang Dewan Rakyat / DUN dengan bajet, jawatan komuniti, takwim PA parti Sabah, rundingan kerusi gabungan, mesyuarat musim tamat, pendengaran Jawatankuasa Disiplin, mesej penggantungan keahlian parti lain, kad gelaran tahap Datuk.
  - Enjin terjemahan: calon tanpa rujukan Perlembagaan/Fasal ditambah (mesti diterjemah sepenuhnya); PRS, PDP dan SUPP kini mendapat calon kamus alternatif.
- Ujian baharu (232 ujian).

## v14.1 (2026-11-12)

- **Audit PBRS, Fasa 2: PBRS berdiri sendiri** (mockup dipersetujui; ⚠️ bilangan 5 perwakilan sayap ialah andaian permainan; struktur PBRS ikut Wikipedia).
  - Sayap Pemuda / Wanita PBRS: G10 dibuang; G2 diganti "Perwakilan Pemuda Bahagian ke Perhimpunan Agung Pemuda PBRS" (5 kerusi); "Perhimpunan Pemuda (Pra-PA)" / "Perhimpunan Pemuda Pusat" → "Perhimpunan Agung Pemuda PBRS" (begitu juga Wanita).
  - `js/struktur.js` PBRS: `tanpaG10: true, g2Kerusi: 5`.
  - Jawatan Komuniti untuk pemain PBRS: "Pengerusi Masjid" → "Pengerusi Persatuan Penduduk"; acara gotong-royong "surau" → "rumah ibadat".
- Ujian baharu (231 ujian).

## v14.0 (2026-11-12)

- **Audit PBRS, Fasa 1: sisa UMNO dibuang** (pembetulan; tiada perubahan permainan).
  - Istilah: tajuk Pemilihan Cawangan kini "Ketua, Timbalan Ketua dan AJK Cawangan" (seragam dengan kad Timbalan Ketua Cawangan); "Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian" → "Ketua, Timbalan Ketua dan AJK Bahagian" (Bahagian PBRS tiada Naib Ketua); "Puteri" dibuang (PBRS hanya ada sayap Pemuda dan Wanita); "Lembaga Disiplin" → "Jawatankuasa Disiplin PBRS".
  - EN: kunci kamus PBRS sendiri didahulukan; terjemahan baharu untuk "Pengerusi Badan Perhubungan" parti lain.
- Ujian baharu (230 ujian).

## v13.99 (2026-11-12)

- **Audit PPP, Fasa 2: PPP berdiri sendiri** (mockup dipersetujui; ⚠️ bilangan 5 perwakilan sayap ialah andaian permainan; struktur PPP ikut Wikipedia).
  - Sayap Pemuda / Puteri / Wanita / Putera PPP: G10 dibuang; G2 diganti "Perwakilan Pemuda Bahagian ke Perhimpunan Agung Pemuda PPP" (5 kerusi); "Perhimpunan Pemuda (Pra-PA)" / "Perhimpunan Pemuda Pusat" → "Perhimpunan Agung Pemuda PPP" (begitu juga Puteri, Wanita, Putera).
  - `js/struktur.js` PPP: `tanpaG10: true, g2Kerusi: 5`.
  - Jawatan Komuniti untuk pemain PPP: "Pengerusi Masjid" → "Pengerusi Persatuan Penduduk"; acara gotong-royong "surau" → "rumah ibadat" (sama seperti DAP, MCA dan MIC).
  - Pembetulan: peraturan songsang "Presiden, 3 Naib Presiden" tidak lagi digunakan dua kali.
- Ujian baharu (229 ujian).

## v13.98 (2026-11-12)

- **Audit PPP, Fasa 1: sisa UMNO dibuang** (pembetulan; tiada perubahan permainan).
  - Istilah: "Ketua, Naib Ketua dan AJK Cawangan" → "Pengerusi, Naib Pengerusi dan AJK Cawangan"; "Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian" → "Pengerusi, Timbalan Pengerusi dan AJK Bahagian"; "Presiden, Timbalan Presiden, 3 Naib Presiden" → "Presiden, 3 Naib Presiden" (PPP tiada Timbalan Presiden); laluan sayap kini menyebut Putera; "Lembaga Disiplin" → "Jawatankuasa Disiplin PPP".
  - EN: kunci kamus PPP sendiri didahulukan; semakan teks asal diperketat (pencapaian "Akar Umbi Teguh" tidak lagi separuh BM); terjemahan baharu untuk tempoh keahlian, pencabar menarik diri, isu doktor kontrak, Majlis Belia Negeri dan Lembaga Agensi Pendapatan Tinggi (semua parti).
- Ujian baharu (228 ujian).

## v13.97 (2026-11-12)

- **Audit MIC, Fasa 2: MIC berdiri sendiri** (mockup dipersetujui; ⚠️ bilangan 5 perwakilan sayap ialah andaian permainan).
  - Sayap Pemuda / Puteri / Wanita / Putera MIC: G10 dibuang; G2 diganti "Perwakilan Pemuda Bahagian ke Perhimpunan Agung Pemuda MIC" (5 kerusi); "Perhimpunan Pemuda (Pra-PA)" / "Perhimpunan Pemuda Pusat" → "Perhimpunan Agung Pemuda MIC" (begitu juga Puteri, Wanita, Putera).
  - `js/struktur.js` MIC: `tanpaG10: true, g2Kerusi: 5`.
  - Jawatan Komuniti untuk pemain MIC: "Pengerusi Masjid" → "Pengerusi Persatuan Penduduk"; acara gotong-royong "surau" → "rumah ibadat" (sama seperti DAP dan MCA).
  - EN: "MIC Pemuda General Assembly"; terjemahan isu subsidi minyak.
- Ujian baharu (227 ujian).

## v13.96 (2026-11-12)

- **Audit MIC, Fasa 1: sisa UMNO dibuang** (pembetulan; tiada perubahan permainan).
  - Istilah: "Ketua, Naib Ketua dan AJK Cawangan" → "Pengerusi, Naib Pengerusi dan AJK Cawangan"; "Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian" → "Pengerusi dan Timbalan Pengerusi Bahagian" (Perkara 33.3: Persidangan Perwakilan Bahagian hanya memilih dua jawatan ini); laluan sayap kini menyebut Putera ("Pemuda, Puteri, Putera atau Wanita"); "Lembaga Disiplin" → "Jawatankuasa Disiplin MIC".
  - EN: kunci kamus MIC sendiri didahulukan; terjemahan baharu untuk Rangkaian Pengerusi Cawangan, jawatan persatuan sukan ("National Hockey Association Chairman") dan risiko misi sayap (Himpunan Belia, kempen tular) untuk semua parti.
- Ujian baharu (226 ujian).

## v13.95 (2026-11-12)

- **Audit MCA, Fasa 2: MCA berdiri sendiri** (mockup dipersetujui; ⚠️ bilangan 5 perwakilan sayap dan kehadiran ex-officio ialah andaian permainan).
  - Sayap Pemuda / Wanita MCA: G10 dibuang (Ketua dan Naib Ketua sayap Bahagian sudah hadir Perhimpunan Bahagian secara ex-officio). G2 diganti "Perwakilan Pemuda / Wanita Bahagian ke Perhimpunan Agung Pemuda / Wanita MCA" (5 kerusi). "Perhimpunan Pemuda (Pra-PA)" / "Perhimpunan Pemuda Pusat" → "Perhimpunan Agung Pemuda MCA"; "Perhimpunan Sayap (Pra-PA)" → "Perhimpunan Agung Sayap".
  - Tetapan baharu `g2Kerusi` dalam `js/struktur.js` (MCA: `tanpaG10: true, g2Kerusi: 5`).
  - Jawatan Komuniti untuk pemain MCA: "Masjid & PIBG" → "Persatuan Penduduk & PIBG", "Pengerusi Masjid" → "Pengerusi Persatuan Penduduk"; acara gotong-royong "surau" → "rumah ibadat" (sama seperti DAP).
  - EN: kunci kamus MCA sendiri didahulukan; "Branch Chairman, Vice Chairman", "MCA Pemuda General Assembly".
- Ujian baharu (225 ujian).

## v13.94 (2026-11-12)

- **Audit MCA, Fasa 1: sisa UMNO dibuang** (pembetulan; tiada perubahan permainan).
  - Istilah: "Ketua, Naib Ketua dan AJK Cawangan" → "Pengerusi, Naib Pengerusi dan AJK Cawangan"; "Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian" → "Pengerusi, Timbalan Pengerusi, Naib Pengerusi dan AJK Bahagian"; "Puteri" dibuang daripada laluan sayap MCA; "Lembaga Disiplin" → "Jawatankuasa Disiplin Pusat"; "Mesyuarat Perwakilan Pemuda / Wanita Bahagian" → "Perhimpunan Pemuda / Wanita Bahagian" (seragam dengan "Perhimpunan Sayap Bahagian").
  - EN: terjemahan baharu untuk lantikan dan peletakan jawatan Ketua sayap Negeri, kelayakan Pengerusi Jawatankuasa Perhubungan, "Anda tidak bertanding untuk", "Kedekatan dengan Presiden", hilang kerusi kerana tidak hadir, mesyuarat terlepas (juga membaiki "Congressyears" / "Pre-PA)years").
- Ujian baharu (224 ujian).

## v13.93 (2026-11-12)

- **Audit DAP, Fasa 2: DAP berdiri sendiri** (mockup dipersetujui; ⚠️ saiz kongres sayap dan peraturan wakil ialah andaian permainan).
  - Sayap DAPSY / Wanita DAP: sistem G10 / G2 dan "Perhimpunan Sayap (Pra-Kongres)" UMNO dibuang. Laluan baharu: Mesyuarat Agung Tahunan Sayap Cawangan (bulan 1, pilih Wakil ke Kongres sayap) → Mesyuarat DAPSY / Wanita JPKP (bulan 2, usul sayap ke MB JPKP) → Kongres DAPSY Kebangsaan / Kongres Wanita DAP Kebangsaan (bulan 3; memilih kepimpinan sayap kebangsaan dalam tahun pemilihan, usul sahaja pada tahun lain).
  - Tetapan baharu `tanpaG10`, `sayapKongres` dalam `js/struktur.js` (DAP).
  - Jawatan Komuniti untuk pemain DAP: "Masjid & PIBG" → "Persatuan Penduduk & PIBG", "Pengerusi Masjid" → "Pengerusi Persatuan Penduduk" (ganjaran sama); acara gotong-royong "surau" → "rumah ibadat". Parti lain tidak berubah.
  - Kad DAP: "Pengundi Bumiputera x% · kedudukan n" → "Pengundi bukan Bumiputera x% · kubu DAP #n".
  - EN: kunci kamus DAP sendiri didahulukan (teks mesti diterjemah sepenuhnya), terjemahan baharu untuk Kongres sayap.
- Ujian baharu (223 ujian).

## v13.92 (2026-11-12)

- **Audit DAP, Fasa 1: sisa UMNO dibuang** (pembetulan; tiada perubahan permainan).
  - Takwim: mesej bulan DAP kini ikut takwim DAP sebenar (Cawangan bulan 1, JPKP bulan 2, Kongres bulan 3, Pasca-Kongres bulan 4). Sebelum ini DAP menerima mesej UMNO bulan 4/6/9/10, termasuk "PAU di WTC Kuala Lumpur" pada bulan September.
  - Istilah: "Ketua, Naib Ketua dan AJK Cawangan" → "Pengerusi, Naib Pengerusi dan AJK Cawangan"; "Puteri" dibuang daripada laluan sayap DAP; "Perhimpunan Agung" → "Kongres Kebangsaan"; "Lembaga Disiplin" → "Jawatankuasa Tatatertib"; "Ketua ranting" → "Pengerusi cawangan"; "bahagian" huruf kecil (kos operasi jawatan, usul DAPSY, borang daftar, peta) → JPKP.
  - EN: "Division" → "JPKP", "Division Delegates Meeting" → "JPKP General Meeting", "Kongres" → "Congress"; terjemahan baharu untuk langkah mesyuarat, keputusan usul, cabaran jawatan dan mesej bulan DAP (juga membaiki teks yang sama bagi parti lain).
- Ujian baharu (222 ujian).

## v13.91 (2026-11-12)

- **Ujian pelayar: amaran palsu "Padang Besar" diselesaikan.** "Padang Besar" ialah nama kerusi Parlimen (nama khas) yang memang kekal dalam EN, tetapi `tools/ujian-pelayar.js` mengambil literal daripada fail data lokasi yang dijana (amanah-data, berjasa-data, bersatu-data, warisan-data, dll.) lalu menganggapnya teks BM. Kini semua fail `*-data.js` dikecualikan; ujian pelayar lulus tanpa kebocoran.

## v13.90 (2026-11-11)

- **Kad 🔀 Lompat Parti lebih ringkas** (mockup dipersetujui; paparan sahaja, logik tidak berubah).
  - Parti yang sedia menerima dipaparkan sebagai cip berlogo dalam grid 3 lajur, dikumpul ikut gabungan (BN, PN, PH, GRS, GPS, Lain-lain); 🤝 menandakan gabungan sama (sambutan lebih mesra).
  - Parti yang tidak bergerak di negeri pemain dilipat dalam satu baris "🔒 n parti tidak bergerak di negeri anda".
  - Kesan: amaran Perkara 49A dan ringkasan (IP, Reputasi, Katak Politik) kekal kelihatan; jadual penuh dilipat dalam "Lihat kesan penuh". Tetingkap pengesahan masih menunjukkan semua kesan.
  - Kad kini kira-kira satu skrin telefon (sebelum ini hampir tiga).

## v13.89 (2026-11-11)

- **BERSATU mod penuh dalam Perikatan Nasional** (maklum balas pemain baris 35, 37; mockup dipersetujui; struktur ikut Perlembagaan BERSATU; ⚠️ takwim, kuota kerusi, Kesepaduan PN dan sayap Srikandi Muda ialah andaian permainan).
  - BERSATU kini boleh dipilih semasa daftar (cip PN di menu utama), dengan pilihan Ahli Biasa atau Ahli Bersekutu (Bersekutu tidak boleh mengundi atau bertanding jawatan parti, Fasal 7.5).
  - Struktur: Cawangan → Bahagian (181 kawasan Parlimen Semenanjung, Sabah dan WP; tiada Sarawak) → Badan Pimpinan Negeri (Ketua dilantik Presiden) → Majlis Pimpinan Tertinggi (Presiden, Timbalan, 3 Naib Presiden, 20 Ahli MPT) → Perhimpunan Agung. Tiada jawatan Pengerusi.
  - Pemilihan setiap 3 tahun bermula 2027; takwim Persidangan Cawangan Jun, Persidangan Bahagian Ogos, Perhimpunan Agung November. Setiap Bahagian menghantar sehingga 7 wakil.
  - Syarat calon Presiden / Timbalan: 3 tahun keahlian dan pernah Ahli MPT atau Ketua Bahagian; had 3 penggal Presiden.
  - Sayap Armada, Srikandi dan Srikandi Muda (≤35 tahun, andaian).
  - Kuota PN 60 Parlimen / 150 DUN; kerajaan negeri PN awal: Perlis, Kedah, Kelantan, Terengganu.
  - Kad "🔴 BERSATU: Parti & Perhimpunan Agung" di tab Profil: meter Kesepaduan PN, Rundingan kerusi bersama PAS, Jelajah Bahagian, syarat Presiden.
  - PAS, Gerakan, MIPP dan Wawasan dimainkan sebagai NPC rakan PN.
- Ujian baharu `tools/ujian-bersatu.js` dan satu ujian dalam `tools/ujian.js` (221 ujian).

## v13.88 (2026-11-11)

- **Gelaran Dato' Seri / Tan Sri lebih sukar** (maklum balas pemain baris 38; mockup dipersetujui; ⚠️ syarat ialah rekaan permainan).
  - Kiraan baharu "gelaran tahap Datuk": Datuk persekutuan, gelaran tahap 1 negeri sendiri dan gelaran negeri lain (maks. 5).
  - Tan Sri, gelaran negeri tahap 2 (Dato' Seri / Datuk Seri / Dato' Sri / Datuk Seri Panglima) dan Datuk Amar (Sarawak) kini juga memerlukan sekurang-kurangnya 3 gelaran tahap Datuk. Bulan khidmat terus dikira; gelaran dikurniakan sebaik kiraan mencapai 3. Tun, Datuk Patinggi dan Pehin Sri tidak berubah.
  - Gelaran yang sudah dimiliki tidak ditarik balik (simpanan lama).
  - Kad Anugerah & Gelaran: bar "Gelaran tahap Datuk: x / 3" dan syarat yang masih kurang pada setiap gelaran.
- Ujian baharu (220 ujian).

## v13.87 (2026-11-11)

- **Calon Bebas dalam PRU / PRN** (maklum balas pemain baris 41; mockup dipersetujui; ⚠️ angka ialah andaian permainan kecuali deposit dan had hangus 1/8 yang mengikut peraturan pilihan raya Malaysia).
  - Ahli yang dipecat tidak lagi boleh dicalonkan parti; pilihan "🧍 Calon Bebas" (DUN / Parlimen) terus tersedia.
  - Ahli parti yang permohonan calonnya ditolak (atau tidak layak) boleh bertanding sebagai Bebas selepas pengesahan: keahlian parti terlucut automatik, semua jawatan parti hilang, label "Pengkhianat Parti" 24 bulan.
  - Deposit Parlimen RM 10,000 / DUN RM 5,000 daripada Dana; dipulangkan kecuali undi kurang daripada 1/8 (hangus).
  - Kempen tanpa jentera parti (tenaga jentera awal sekitar 30), sokongan asas daripada Reputasi dan akar umbi peribadi (+8 jika penyandang kerusi), sentiasa 3 penjuru menentang calon parti lama dan lawan utama.
  - Menang = wakil rakyat Bebas (di luar kerajaan, Reputasi +5); kalah Reputasi −2, deposit hangus −4. Wakil Bebas yang kemudian menyertai parti melalui Lompat Parti hilang kerusi (Perkara 49A).
- **War Room: 💵 Beli undi (politik wang)** untuk semua calon: RM 8,000, sokongan +10 hingga +18, risiko SPRM 55% (bertambah jika diulang) dan aduan kepada Jawatankuasa Disiplin parti. Jika menang dan petisyen berjaya: kerusi dibatalkan, Reputasi −15, Integriti −20.
- Pembaikan EN kecil dalam kad kempen (label 3 penjuru, populariti parti / sokongan peribadi, nama dalam pecahan undi).
- Ujian baharu (219 ujian) dan ujian pelayar `tools/ujian-bebas.js`.

## v13.86 (2026-11-11)

- **Lompat parti selepas dipecat** (maklum balas pemain, baris 42): ahli yang dipecat kini boleh menyertai parti lain walaupun pernah lompat parti dalam 5 tahun terakhir. Had 2 kali lompat dan syarat Reputasi kekal. Seperti sebelum ini, ahli yang dipecat kekal kerusi dan tiada penalti Reputasi atau label "Katak Politik".
- Ujian baharu (218 ujian).

## v13.85 (2026-11-11)

Pembaikan pepijat daripada maklum balas pemain (borang maklum balas, 11 November 2026):
- **Lompat parti: kerusi parti bertukar label** (baris 40). Selepas lompat (cth. UMNO → PAS), kerusi PRU terakhir dianggar semula dari perspektif parti baharu, jadi kerusi blok lama "berpindah" kepada parti baharu (UMNO 10 kerusi → PAS 10 kerusi). Kini kerusi Parlimen dan DUN kekal sama; hanya label blok bertukar (parti baharu memegang kerusi gabungannya sendiri, BN kekal dengan kerusi BN). Jika parti baharu berada dalam blok kerajaan yang sama, blok kerajaan kekal. ⚠️ Hanya BN, PH dan PN; parti Sabah / Sarawak guna anggaran lama.
- **Lompat parti: lawan PRK parti sendiri** (baris 39). Lawan PRK kini tidak boleh dari parti atau gabungan pemain (dahulu pemain PAS di kawasan luar bandar berdepan "PAS"). Selepas lompat parti, parti lama menjadi lawan utama di kerusi yang dikosongkan.
- Ujian baharu (217 ujian).

## v13.84 (2026-11-11)

- **Semenanjung: Pejabat Menteri Besar / Ketua Menteri** (fasa 3 modul ketua kerajaan negeri; mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan, isu Istana ialah label simulasi umum).
  - `js/mb-km.js`, dua varian atas enjin kementerian generik: **"🏛️ Pejabat Menteri Besar"** (9 negeri beraja, rekod `p.mb`) dan **"🏛️ Pejabat Ketua Menteri"** (Melaka, Pulau Pinang, rekod `p.kmsj`). Tab Portfolio Saya (Tanah, Mineral, Perhutanan & Kewangan) kekal.
  - Tiga hubungan: kestabilan kerajaan negeri (sokongan ADUN), hubungan dengan Istana (Ketua Menteri: Yang di-Pertua Negeri), hubungan dengan Persekutuan (awal dan sasaran 65 jika parti dalam Kerajaan Persekutuan, 35 jika pembangkang; ⚠️ dikira daripada status kerajaan kerusi Parlimen). Dana negeri RM 30 juta sebulan, had RM 200 juta.
  - Pentadbiran negeri (MMKN, peruntukan kawasan ADUN sekali 3 bulan, projek berimpak tinggi 6 bulan) dan Istana & Persekutuan (menghadap 1 AP, rundingan peruntukan: dana +RM 20 juta jika sejajar, 50% dana +RM 10 juta jika pembangkang, desak hak negeri); satu tindakan sebulan bagi setiap kumpulan.
  - Dasar: hasil negeri (berhemat / hasil sumber asli / rakyat didahulukan) dan pendekatan dengan Persekutuan (kerjasama / seimbang / tegas hak negeri). Isu: ADUN bertelagah, banjir besar, pertikaian air, dan (negeri beraja) Istana tidak memperkenan calon EXCO.
  - Akibat: kestabilan bawah 30 = KPI −5; kestabilan 0 = hilang jawatan; Istana bawah 25 = kestabilan −2 sebulan; Persekutuan bawah 30 = dana −RM 10 juta sebulan.
- Enjin kementerian generik: nilai awal ikut keadaan pemain (`mula`), kesan `dana` untuk tindakan, peluang ikut keadaan (`ubahPeluang`).
- Ujian baharu (216 ujian); ujian pelayar kementerian merangkumi Pejabat Menteri Besar dan Pejabat Ketua Menteri.

## v13.83 (2026-11-11)

- **Kabinet Negeri Sarawak dikemas kini ikut susunan sebenar** (Premier + 10 Menteri; ⚠️ IP, kos dan peluang ialah nilai permainan). Senarai lama 8 portfolio diganti dengan 10 jawatan Menteri yang boleh dilobi oleh pemain parti GPS:
  - 3 Timbalan Premier: Infrastruktur dan Pembangunan Pelabuhan; Perdagangan Antarabangsa, Industri dan Pelaburan; Kesihatan Awam, Perumahan dan Kerajaan Tempatan.
  - Menteri di Jabatan Premier; Industri Makanan, Komoditi dan Pembangunan Wilayah; Pengangkutan; Utiliti dan Telekomunikasi; Pelancongan, Industri Kreatif dan Seni Persembahan; Wanita, Kanak-kanak dan Pembangunan Kesejahteraan Komuniti; Pendidikan, Inovasi dan Pembangunan Bakat.
  - Kewangan dan Ekonomi Baharu, Sumber Asli dan Pembangunan Bandar, serta Tenaga dan Kelestarian Alam Sekitar dipegang Premier dan tidak boleh dilobi.
- Menteri Sarawak kini mendapat tab **Pejabat Menteri** (set tindakan Pejabat EXCO yang sepadan dan kategori Enakmen DUN), seperti Menteri Sabah.
- Simpanan lama: ID portfolio Sarawak yang dibuang dipetakan ke portfolio terdekat (Kewangan → Infrastruktur, Sumber Asli → Perdagangan, Pembangunan Sosial → Wanita).
- Terjemahan EN untuk gelaran baharu. Ujian baharu (215 ujian); ujian pelayar PBB merangkumi lobi dan Pejabat Menteri Sarawak dalam EN.

## v13.82 (2026-11-11)

- **Sarawak: Pejabat Premier** (fasa 2 modul ketua kerajaan negeri; mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan, perkara MA63 dirujuk dengan nama umum tanpa angka sebenar).
  - Premier Sarawak (pemain parti Sarawak dengan jawatan Ketua Kerajaan Negeri) kini mendapat **tab "🦅 Pejabat Premier"** (`js/sarawak-premier.js`, rekod `p.premier`): perpaduan GPS (PBB, PRS, SUPP, PDP), hubungan dengan Persekutuan, dana negeri (RM 50 juta sebulan, had RM 300 juta) dan 5 perkara agenda MA63 (formula geran khas, autonomi kesihatan, autonomi pendidikan, kuasa alam sekitar, pemilikan entiti strategik).
  - **Agenda MA63 Sarawak**: pilih fokus rundingan (satu perubahan sebulan); satu tindakan sebulan (rundingan jawatankuasa 1 AP, tekanan GPS bersatu jika perpaduan 50 ke atas, pinda ordinan negeri 60%) memajukan perkara yang difokus. Perkara selesai (100) memberi ganjaran kekal dan tidak boleh difokus lagi. Hubungan 70 ke atas = perkara difokus +2 sebulan.
  - **Perpaduan GPS** (satu tindakan sebulan): mesyuarat Majlis Tertinggi GPS, agih peruntukan kepada parti komponen (sekali 3 bulan), kempen "Sarawak First". Isu rawak: agihan kerusi PRN, hak sumber, peruntukan Persekutuan lewat.
  - Akibat: perpaduan bawah 30 = KPI −5; perpaduan 0 = GPS pecah dan Premier hilang jawatan; hubungan bawah 30 = dana −RM 20 juta sebulan.
- Enjin kementerian generik: semakan tambahan tindakan (`sebabTambahan`) dan dasar (`sahDasar`); pilihan dasar yang ditutup dipaparkan tetapi tidak boleh dipilih.
- Terjemahan EN untuk Pejabat Premier (termasuk bentuk istilah PBB "Majlis Tertinggi").
- Ujian baharu (214 ujian); ujian pelayar kementerian merangkumi Pejabat Premier Sarawak.

## v13.81 (2026-11-11)

- **Sabah: Kabinet Negeri dan Pejabat Ketua Menteri** (fasa 1 modul ketua kerajaan negeri; mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan).
  - **Kabinet Negeri Sabah** (`PORTFOLIO.SABAH` dalam `js/kabinet.js`): pemain yang DUN-nya di Sabah (termasuk parti nasional) kini melobi 10 portfolio **Menteri** ikut susunan kabinet 2 Disember 2025 (3 disertai Timbalan Ketua Menteri), bukan senarai "EXCO". Setiap portfolio berkongsi set tindakan Pejabat EXCO yang sepadan dan kategori Enakmen DUN.
  - Ketua Menteri Sabah tidak lagi diberi portfolio Tanah & Kewangan (Kewangan dipegang Timbalan Ketua Menteri II); sebaliknya mendapat **tab "🌴 Pejabat Ketua Menteri"** (`js/sabah-km.js`, rekod `p.sabahkm`): kemajuan tuntutan MA63 (hak 40% hasil), kestabilan kerajaan negeri, hubungan dengan Persekutuan, dana negeri.
  - Tuntutan MA63 (rundingan, tekanan politik, laluan undang-undang; satu sebulan): kemajuan 100 = pelan pembayaran dipersetujui (dana negeri kekal +RM 30 juta sebulan). MA63 dan hak 40% hasil dirujuk dengan nama sebenar tanpa angka sebenar dan tanpa meramal keputusan mahkamah.
  - Kestabilan (tawar jawatan, majlis ADUN, pembangunan kawasan; satu sebulan) dan krisis ADUN menarik sokongan. Kestabilan bawah 30 = KPI −5; kestabilan 0 = Ketua Menteri hilang jawatan.
- Enjin kementerian generik: syarat aktif khas, kumpulan tindakan (had sebulan setiap kumpulan), selang, kos AP, tindakan berpeluang, laras dana dan langkah selepas simpan; bahagian Dasar disembunyikan bila tiada dasar.
- Pembetulan: sari kata kad kerajaan kini memaparkan "Ketua Menteri" (Sabah, Melaka, Pulau Pinang) atau "Premier" (Sarawak), bukan "Menteri Besar"; anggota kabinet Sabah bergelar "Menteri Negeri".
- Ujian baharu (213 ujian); ujian pelayar kementerian merangkumi Pejabat Ketua Menteri Sabah.

## v13.80 (2026-11-11)

- **Modul Kementerian Perumahan dan Kerajaan Tempatan (KPKT)** (mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan, isu ialah label simulasi), dibina atas enjin kementerian generik.
  - Nama portfolio dibetulkan kepada **Menteri Perumahan dan Kerajaan Tempatan** (nama rasmi sejak keputusan Kabinet 13 Disember 2023; dahulu "Pembangunan Kerajaan Tempatan"). ID portfolio tidak berubah; simpanan lama yang memegang nama lama masih mendapat tab. Terjemahan EN untuk nama baharu dan Timbalan Menteri.
  - Takrif `js/kpkt.js` (rekod `p.kpkt`): `urbanHousingSatisfaction` (PPR bandar), perkhidmatan PBT, kesiapsiagaan bomba, dana (RM 60 juta sebulan, had RM 300 juta).
  - **Tab "🏙️ Pejabat KPKT"**: tindakan (bina PPR baharu 6 bulan, penyelenggaraan PPR, kebersihan PBT, balai bomba 4 bulan), dasar (sewa PPR: rendah / sewa-beli / bersasar; ahli majlis PBT: dilantik / pilihan raya kerajaan tempatan, sebagai suis dasar sahaja), isu rawak (lif PPR rosak, banjir kilat, kebakaran kawasan perindustrian, kontraktor PPR lari).
  - Akibat bulanan: perumahan bandar bawah 30 = populariti −2; PBT bawah 30 = KPI −3; bomba bawah 35 = KPI −2.
- `data/js/` (sandaran luar talian) dijana semula supaya senarai kabinet termasuk Menteri Kemajuan Desa dan Wilayah dan nama baharu KPKT.
- Ujian baharu (212 ujian).

## v13.79 (2026-11-11)

- **Modul Kementerian Ekonomi** (mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan, krisis ialah label simulasi), dibina atas enjin kementerian generik.
  - Takrif `js/ke.js` (rekod `p.ke`): pertumbuhan KDNK (%), kadar pengangguran (%), keyakinan pelabur, jurang pendapatan, dana inisiatif (RM 40 juta sebulan, had RM 200 juta).
  - **Tab "📈 Pejabat Ekonomi"**: fokus ekonomi (pertumbuhan / pendekatan seimbang / agihan saksama), inisiatif (zon ekonomi khas 6 bulan, subsidi upah graduan, pelan peralihan tenaga, program usahawan B40), isu rawak (kemelesetan global: pakej rangsangan atau disiplin fiskal; pemberhentian pekerja; prospek kredit diturunkan).
  - Akibat bulanan: pengangguran melebihi 5% = KPI −3 dan populariti −2; jurang melebihi 60 = populariti −1; KDNK mengalir ke populariti.
  - Sambungan MOF: KDNK menambah hasil negara; pakej rangsangan menolak rizab RM 2 bilion.
- Enjin generik: nota meter dipaparkan pada baris sendiri (terjemahan EN tidak lagi tersekat).
- Label "Seimbang" dalam KKDW dan Ekonomi ditukar kepada "Agihan seimbang" / "Pendekatan seimbang" (EN dahulu keluar sebagai "Even").
- Ujian baharu (211 ujian).

## v13.78 (2026-11-11)

- **Modul Kementerian Kesihatan** (mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan, isu dan wabak ialah label simulasi), dibina atas enjin kementerian generik.
  - Takrif `js/kkm.js` (rekod `p.kkm`): kapasiti hospital awam, kepuasan petugas kesihatan, indeks kesihatan awam, dana kesihatan (RM 60 juta sebulan, had RM 300 juta).
  - **Tab "🏥 Pejabat KKM"**: tindakan (lantik tetap doktor kontrak, tambah katil & klinik 4 bulan, naik taraf peralatan, kempen kesihatan awam), dasar (caj hospital awam: kekal RM1 / bersasar / insurans kesihatan nasional; cukai minuman bergula) yang menambah dana bulanan, isu rawak (denggi dan penyakit pernafasan: peluang kawalan ikut kapasiti hospital; kesesakan zon kecemasan).
  - Akibat bulanan: petugas bawah 30 = mogok doktor kontrak (KPI −4); kesihatan awam bawah 40 = populariti −2.
- Pembetulan EN: gelaran "Timbalan Menteri …" bagi 26 portfolio kini diterjemah, dan tajuk kad "Menteri Kesihatan" tidak lagi keluar separuh BM ("Menteri Health").
- Ujian baharu (210 ujian).

## v13.77 (2026-11-11)

- **Modul Kementerian Pendidikan** (mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan, dasar dipermudahkan dan tidak menyatakan pendirian).
  - **Enjin kementerian generik** baharu `js/kementerian.js` dan `js/kementerian-ui.js`: setiap kementerian ditakrif sebagai data (meter, dana, tindakan bulanan, dasar, isu, akibat), supaya Pendidikan, Kesihatan dan Ekonomi berkongsi satu enjin dan satu paparan.
  - Takrif `js/kpm.js` (rekod `p.kpm`): kualiti pendidikan, kepuasan guru, kepuasan ibu bapa, dana pembangunan (RM 50 juta sebulan, had RM 250 juta).
  - **Tab "📚 Pejabat KPM"**: tindakan (sekolah daif 3 bulan, rekrut guru, pembelajaran digital, kurangkan beban tugas guru), dasar (pentaksiran; bahasa pengantar Sains & Matematik), isu rawak (sekolah daif tular, buli di asrama, kebocoran soalan).
  - Akibat bulanan: kepuasan guru bawah 30 = protes kesatuan (KPI −3); ibu bapa bawah 30 = populariti −2.
- Ujian baharu (209 ujian) dan ujian pelayar `tools/ujian-kementerian.js` (untuk semua kementerian generik).

## v13.76 (2026-11-11)

- **Modul Kementerian Luar Negeri (Wisma Putra)** (mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan, blok dan isu ialah label simulasi, tiada negara atau konflik sebenar dinamakan).
  - Fail baharu `js/kln.js` dan `js/kln-ui.js`. Rekod `p.kln`: kedudukan diplomatik, indeks dagangan & pelaburan asing, bajet diplomatik (RM 30 juta sebulan, had RM 150 juta) dan hubungan dengan 4 blok (ASEAN, Dunia Islam, rakan dagang Barat, rakan dagang Asia Timur).
  - **Tab "🌐 Wisma Putra"**, hanya untuk pemegang portfolio Menteri Luar Negeri: lawatan rasmi (satu sebulan), isu antarabangsa (pilih pendirian), krisis konsular (pemindahan atau saluran diplomatik), sidang kemuncak serantau (sekali setahun), perjanjian perdagangan bebas (3 bulan).
  - Bulanan: hubungan bawah 25 = hubungan dibekukan (dagangan dan KPI jatuh); kedudukan bawah 30 = KPI jatuh, 70 ke atas = populariti naik.
  - Sambungan: indeks dagangan menambah hasil MOF; kedudukan diplomatik 70+ menjadikan jalan diplomatik insiden sempadan MINDEF tanpa kehilangan keselamatan dan populariti, dan separuh kehilangan sokongan jeneral; FTA menurunkan kepuasan rakan gabungan Pejabat PM.
- Ujian baharu (208 ujian) dan ujian pelayar `tools/ujian-kln.js`.

## v13.75 (2026-11-10)

- **Modul Pejabat Perdana Menteri** (mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan). Menyambung sistem sedia ada (jawatan PM, Jemaah Menteri, Dewan Rakyat), bukan menggantinya.
  - Fail baharu `js/pm.js` dan `js/pm-ui.js`. Rekod `p.pm`: `cabinetStability`, `nationalCrisisLevel`, kepuasan blok gabungan, MP goyah, tuntutan, darurat. Dikira: `isPrimeMinister` dan `parliamentaryMajority` (kerusi kerajaan − blok yang menarik sokongan − MP goyah; ambang 112).
  - **Tab "👑 Pejabat PM"**: majoriti, kestabilan kabinet, krisis nasional, jadual blok gabungan (parti anda, rakan Semenanjung, blok Sabah & Sarawak; pecahan 60/40 ialah anggaran ⚠️).
  - **Tuntutan blok** (terima / runding / tolak); kepuasan bawah 25 = blok menarik sokongan sehingga pulih ke 45.
  - **Kuasa eksekutif**: rombakan kabinet (skrin Jemaah Menteri sedia ada), agih portfolio kepada blok, dasar mega nasional sekali setahun.
  - **Krisis**: langkah tegas (sekali sebulan) dan isytihar darurat (krisis 60+, sekali sepenggal, usul tidak percaya disekat 6 bulan).
  - `js/dewan.js`: majoriti bawah 112 mencetuskan Usul Undi Tidak Percaya (jeda 3 bulan); blok yang menarik sokongan dan MP goyah mengundi menentang; darurat menyekat usul.
  - Sambungan modul: tuntutan dan projek mega menolak rizab MOF; langkah drastik menurunkan kebebasan sivil KDN; krisis dipengaruhi ketenteraman KDN dan inflasi MOF.
- Ujian baharu (207 ujian) dan ujian pelayar `tools/ujian-pm.js`.

## v13.74 (2026-11-10)

- **Modul Kementerian Kemajuan Desa dan Wilayah (KKDW)** (mockup yang dipersetujui, ikut struktur sebenar; ⚠️ semua nilai ialah anggaran permainan, nama projek ialah label simulasi).
  - Portfolio baharu **Menteri Kemajuan Desa dan Wilayah** (550 IP) ditambah di hujung `data/kabinet-persekutuan.csv` (ID portfolio lain tidak berubah; Jemaah Menteri kini 30 portfolio).
  - Fail baharu `js/kkdw.js` dan `js/kkdw-ui.js`. Rekod `p.kkdw`: `ruralSupportScore`, `ruralHousingSatisfaction` (perumahan rakyat PPRS) dan `infrastructureFund` (RM 60 juta sebulan, had RM 300 juta).
  - **Tab "🏡 Pejabat KKDW"** (juga untuk "Menteri Pembangunan Luar Bandar" dalam senarai sandaran).
  - **Fokus agihan bulanan**: Infrastruktur / Seimbang / Perumahan PPRS.
  - **Luluskan projek** (2 sebulan): jalan kampung, bekalan air bersih, dewan komuniti, PPRS bina rumah baharu (risiko kontraktor lewat), PPRS baik pulih rumah. Projek luar bandar yang siap menaikkan sokongan akar umbi pemain.
  - **Aduan rakyat** rawak: baiki segera, senarai hitam kontraktor atau abaikan.
  - Nota: PPR bandar di bawah KPKT, bukan KKDW; PPRS (pengganti PPRT sejak 1 Okt 2024) di bawah KKDW.
- Ujian baharu (206 ujian) dan ujian pelayar `tools/ujian-kkdw.js`; ujian pelayar Jemaah Menteri dikemas kini (senarai penuh kini 32 jawatan).

## v13.73 (2026-11-10)

- **Modul Kementerian Pertahanan (MINDEF)** (mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan, aset dan insiden ialah label simulasi, tiada negara asing dinamakan).
  - Fail baharu `js/mindef.js` dan `js/mindef-ui.js`. Rekod `p.mindef`: `nationalSecurityScore`, `militaryReadiness` (purata darat, laut, udara), `procurementScandalRisk`, sokongan jeneral, peruntukan operasi (RM juta) dan peruntukan perolehan (RM 3 bilion setiap Januari).
  - **Tab "🎖️ Pejabat MINDEF"**: pemantauan sempadan (kesiapsiagaan dan status setiap cabang), hanya untuk pemegang portfolio Menteri Pertahanan.
  - **Insiden sempadan** rawak (perairan paling kerap): bertindak tegas (peluang ikut kesiapsiagaan cabang) atau berunding (pasti tamat, jeneral kecewa).
  - **Perolehan aset strategik** (kapal, jet, kenderaan perisai): tender terbuka (lambat, tiada risiko) atau rundingan terus (cepat, jeneral gembira, risiko skandal dan risiko integriti naik). Risiko melebihi 50% boleh mencetuskan skandal (KPI −10, Reputasi −5, SPRM menyiasat). Audit dalaman menurunkan risiko.
  - **Arahan bulanan**: latihan bersama, penyelenggaraan aset atau kebajikan anggota.
- Ujian baharu (205 ujian) dan ujian pelayar `tools/ujian-mindef.js`.

## v13.72 (2026-11-10)

- **Modul Kementerian Dalam Negeri (KDN)** (mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan, agensi dan operasi ialah label simulasi).
  - Fail baharu `js/kdn.js` dan `js/kdn-ui.js`. Rekod `p.kdn`: `publicOrderMeter`, `civilLiberties`, `policeReadiness`, sokongan aktivis & pembangkang dan peruntukan operasi KDN (RM 40 juta sebulan, had RM 160 juta).
  - **Tab "🛡️ Pejabat KDN"** pada kad kerajaan, hanya untuk pemegang portfolio Menteri Dalam Negeri.
  - **Ancaman rawak** (gelombang PATI, himpunan jalanan, sindiket jenayah) menurunkan ketenteraman setiap bulan sehingga **Operasi Khas** berjaya (peluang ikut kesiapsiagaan). **Peruntukan kecemasan** daripada Perbendaharaan sekali setiap 6 bulan (rizab MOF berkurang, risiko rombakan naik).
  - **Arahan agensi** (Imigresen, kawalan sempadan, PDRM, siasatan integriti): satu sebulan. **Dasar kebebasan sivil** (permit himpunan, pendaftaran pertubuhan): satu perubahan sebulan.
  - Bulanan: ketenteraman bawah 40% = KPI dan populariti jatuh; kebebasan sivil bawah 30 = Reputasi jatuh dan risiko rombakan naik; sokongan aktivis rendah = himpunan lebih kerap; kesiapsiagaan susut tanpa arahan PDRM atau sempadan.
- Tab kad kerajaan kini menyokong beberapa pejabat (Portfolio Saya, Pejabat MOF, Pejabat KDN).
- Ujian baharu (204 ujian) dan ujian pelayar `tools/ujian-kdn.js`.

## v13.71 (2026-11-10)

- **Pembetulan: senarai calon kurnia darjah (Yang di-Pertua Negeri).** Senarai 6 calon dahulu hanya menjamin 2 ahli politik; selebihnya rawak, jadi kadang-kadang hanya seorang calon bukan ahli politik. Pemain tidak dapat memilih "senarai seimbang" (bonus Kewibawaan) pada tahun itu, dan ujian v13.52 gagal secara rawak. Kini senarai sentiasa ada sekurang-kurangnya 2 calon bukan ahli politik dari kategori berbeza.
- Ujian baharu (203 ujian): 300 senarai calon rawak disemak.

## v13.70 (2026-11-10)

- **Modul Kementerian Kewangan (MOF)** (mockup yang dipersetujui; ⚠️ semua nilai ialah anggaran permainan).
  - Fail baharu `js/mof.js` dan `js/mof-ui.js`. Rekod `p.mof`: `nationalTreasury` (rizab, RM bilion), `inflationRate`, `publicSatisfaction`, `ministryBudgets` dan hubungan dengan 6 menteri.
  - **Tab "💰 Pejabat MOF"** pada kad kerajaan, hanya untuk pemegang portfolio Menteri Kewangan: rizab, inflasi, kepuasan rakyat dan aliran tunai bulanan.
  - **Bajet Tahunan Negara** (bulan 9-10, sekali setahun): laras peruntukan 6 kementerian (langkah 5%, had ±15%); naikkan = hubungan menteri naik, potong = menteri tidak puas hati. Bajet yang menaikkan peruntukan rakyat (Pendidikan, Kesihatan, Luar Bandar) lebih mudah lulus di Dewan Rakyat; bajet berjimat lebih sukar.
  - **Cukai & Subsidi**: SST, cukai pendapatan, subsidi bahan api dan subsidi barangan asas; satu perubahan sebulan.
  - Bulanan: rizab dikemas kini; inflasi dan kepuasan bergerak ke arah sasaran dasar; kepuasan mempengaruhi populariti nasional; rizab bawah RM 10 bilion = krisis fiskal (KPI −5); menteri marah = risiko rombakan.
- Ujian baharu (202 ujian) dan ujian pelayar `tools/ujian-mof.js`.

## v13.69 (2026-11-10)

- **Sistem Kepimpinan Negeri** (mockup yang dipersetujui; ⚠️ nilai ialah andaian permainan).
  - Medan baharu `isStateLeader` (Menteri Besar / Ketua Menteri) dan `stateExcoPortfolio` (nama portfolio EXCO), dikira daripada `p.kabinet` (`MyPolitikKabinet.kepimpinanNegeri`).
  - **10 portfolio EXCO**: portfolio 1 (Tanah, Mineral, Perhutanan & Kewangan) dipegang terus oleh MB/KM; EXCO biasa melobi 9 portfolio lain yang ditapis ikut IP (100 hingga 200 IP), dengan bar "Kurang X IP" bagi yang dikunci.
  - Portfolio Hal Ehwal Agama Islam & Adat Istiadat Melayu tidak dibuka untuk MCA, MIC, DAP, PPP, LDP, UPKO, PBRS, PCS dan PHRS; PBS hanya komuniti Bumiputera Islam ⚠️. Sarawak kekal dengan portfolio Menteri Negeri sendiri.
  - **Tab "Pejabat EXCO / Portfolio Saya"** di kad kerajaan (tab Tindakan): 3 tindakan khas bagi setiap portfolio, satu sebulan (1 AP + dana), memberi kesan pada IP, sokongan akar umbi, KPI portfolio, populariti dan risiko rombakan; beberapa tindakan berisiko integriti.
  - Kategori Enakmen DUN kini ikut kategori portfolio EXCO yang ditetapkan.
  - Simpanan lama yang memegang portfolio lama kekal berfungsi (tanpa tab baharu).
- Ujian baharu (201 ujian) dan ujian pelayar `tools/ujian-exco.js`.

## v13.68 (2026-11-10)

- **Audit enjin mesyuarat, Fasa 6 (Lain-lain)** ikut mockup yang dipersetujui (⚠️ andaian ditanda).
  - **BERJASA**: bilangan hadir Muktamar dan sayap kini ikut modul parti (bukan angka lalai UMNO); usul parti sendiri (kelas fardu ain dan tahfiz, ekonomi Islam untuk peniaga kecil, Islam sebagai teras dasar, kerjasama ummah dalam PN/GTA); Ucapan Dasar bertema "Malaysia Bermaruah dan Berhikmat" atau "Gandingan Profesional, Ulama dan Orang Muda" ⚠️.
  - **Warisan**: bilangan hadir Kongres ikut modul parti; usul parti sendiri (air dan jalan kampung, peluang kerja anak muda Sabah, kembangkan Warisan di Semenanjung, parti milik semua kaum); Ucapan Dasar bertema "Bangsa Kita, Warisan Kita, Masa Depan Kita".
  - Terjemahan Inggeris untuk usul dan tema baharu.
- Dengan ini audit enjin pemilihan dan enjin mesyuarat untuk keenam-enam fasa (BN, PN, PH, GPS, GRS, Lain-lain) selesai.
- Ujian baharu (200 ujian).

## v13.67 (2026-11-10)

- **Audit enjin pemilihan, Fasa 6 (Lain-lain)** ikut Wikipedia Bahasa Melayu, mockup yang dipersetujui (⚠️ andaian ditanda).
  - **BERJASA**: sayap baharu **Pemudi ANGKASA** (Angkatan Pemuda-Pemudi: Ketua Pemuda dan Ketua Pemudi) untuk wanita bawah 40 tahun; AJK Pusat 15, AJK Cawangan 9, Kawasan 15 AJK tanpa Naib ⚠️.
  - **Warisan**: Majlis Tertinggi 20 ⚠️.
  - Pembetulan: Warisan dan parti GRS (kecuali GAGASAN) tidak lagi mewarisi istilah "Pengerusi Cawangan / Bahagian" daripada PPP (kesan sampingan v13.57). GAGASAN kekal "Pengerusi Bahagian" (Wikipedia: Divisional chairpersons).
- Ujian baharu (199 ujian); ujian pelayar BERJASA menyemak sayap Pemudi ANGKASA.

## v13.66 (2026-11-10)

- **Audit enjin mesyuarat, Fasa 5 (GRS)** ikut Wikipedia, mockup yang dipersetujui (⚠️ andaian ditanda).
  - **PCS**: **Mesyuarat Agung Dwitahunan PCS**, setiap 2 tahun (tahun pemilihan sahaja).
  - **LDP**: Perhimpunan Agung dipengerusikan oleh **Speaker LDP** (nota agenda Ucapan Dasar).
  - Hadir Perhimpunan Agung GRS dikira daripada perwakilan modul GRS (GAGASAN ≈ 290, PBS / UPKO ≈ 130, LDP ≈ 80, PHRS / PCS ≈ 70) dan bukan 1,500.
  - Usul Sabah ikut parti ⚠️: GAGASAN (air / elektrik, pekerjaan anak Sabah, 40% hasil MA63), PBS (Bahasa Kadazandusun, NCR, MA63), UPKO (Mahkamah Anak Negeri, geran tanah adat, pedalaman), LDP (keselamatan bandar, sekolah Cina, PKS / pelancongan), PHRS (nelayan Tawau, PATI, ESSZONE), PCS (belia luar bandar, identiti Anak Negeri, autonomi). Usul surau dikeluarkan untuk PBS, UPKO, LDP. Tema Ucapan Dasar ikut parti (PCS: "Demi Autonomi dan Kedaulatan Sabah").
- Ujian baharu (198 ujian).

## v13.65 (2026-11-10)

- **Audit enjin pemilihan, Fasa 5 (GRS)** ikut Wikipedia, mockup yang dipersetujui (⚠️ andaian ditanda).
  - **PBS**: jawatan Pusat **ikut komuniti** (Majlis Eksekutif 2026–2029): Timbalan Presiden 1 setiap komuniti, Naib Presiden **Bumiputera Bukan Islam 2 / Bumiputera Islam 2 / Cina 1**, Majlis Tertinggi **7 / 5 / 4**; Timbalan Ketua Wanita Pusat dibuka; kitaran **2026, 2029**.
    - Medan baharu **"Komuniti dalam PBS"** dalam borang pendaftaran (seperti "Sayap dalaman PBB"); cadangan ikut Parlimen ⚠️ (Cina jika ≥ 30% pengundi Cina; Bumiputera Islam bagi Parlimen majoriti Islam; selainnya Bumiputera Bukan Islam). Boleh ditukar **sekali** dalam kad GRS (juga untuk simpanan lama).
  - **UPKO**: 9 Naib Presiden, Majlis Tertinggi 19, kitaran 2026. **LDP**: 7 Naib Presiden, Majlis Tertinggi 12 ⚠️, kitaran 2024 / 2027. **GAGASAN**: Majlis Tertinggi 18.
  - **PHRS / PCS** (parti kecil ⚠️): AJK Cawangan 9, Bahagian 15 AJK tanpa Naib; Naib Presiden 2 / 3, Majlis Tertinggi 10 / 15. **PCS**: kitaran **2 tahun** (Mesyuarat Agung Dwitahunan; 2026, 2028).
- Pembetulan: menukar parti di skrin pendaftaran (contoh PBS ke Gagasan) kini menjenamakan semula label yang tidak berubah untuk parti sebelumnya (Puteri → Beliawanis).
- Ujian baharu (197 ujian); ujian pelayar GRS menyemak medan komuniti PBS.

## v13.64 (2026-11-10)

- **Audit enjin mesyuarat, Fasa 4 (GPS)** ikut Wikipedia, mockup yang dipersetujui (⚠️ andaian ditanda).
  - **PBB**: Perhimpunan Agung **setiap 3 tahun** (tahun pemilihan sahaja); tahun lain tiada Perhimpunan Agung atau Perhimpunan sayap Pusat. Hadir dikira daripada 82 Cawangan (DUN) (≈ 600).
  - **PRS / PDP**: istilah "Perhimpunan Agung (PA)" dan "Majlis Tertinggi (MT)"; **SUPP**: "Persidangan Perwakilan SUPP" dan "Jawatankuasa Pusat (JK Pusat)" ⚠️.
  - Hadir dikira untuk parti Sarawak (PRS 34, SUPP 20, PDP 15 DUN) dan bukan 1,500 tetap.
  - Usul Sarawak: PBB (elektrik / air luar bandar, NCR, ekonomi hijau, MA63, PCDS 2030), PRS (rumah panjang, NCR Dayak), SUPP (sekolah Cina Sarawak, UEC, PKS), PDP (rumah Miri / Bintulu, pekerja tempatan); usul surau dikeluarkan untuk PRS, SUPP, PDP. Tema Ucapan Dasar ikut parti (PDP: "Perjuangan Rakyat, Sarawak Diutamakan").
- Ujian baharu (196 ujian).

## v13.63 (2026-11-10)

- **Audit enjin pemilihan, Fasa 4 (GPS)** ikut Wikipedia (PDF daripada pengguna), mockup yang dipersetujui (⚠️ andaian ditanda).
  - **PBB** (Majlis Tertinggi 2025–2028): jawatan Pusat dibahagi ikut blok; pemain bertanding kerusi blok sendiri. Timbalan Presiden seorang setiap blok (tiada lagi penalti giliran; giliran kekal untuk Presiden), jawatan baharu **Naib Presiden Kanan** (seorang setiap blok), Naib Presiden **Pesaka 3 / Bumiputera 4**, Majlis Tertinggi dipilih **14 / 16** + lantikan **11 / 9**.
  - **PRS**: Majlis Tertinggi 20, AJK Cawangan 9, Bahagian (DUN) 15 AJK tanpa Naib ⚠️; kitaran pemilihan **2025, 2028, 2031** ⚠️.
  - **SUPP**: **2 Timbalan Presiden**, **4 Naib Presiden**; Ahli JK Pusat 6 **diundi Jawatankuasa Pusat** (⚠️ 40 pengundi) + 5 lantikan; **had 3 penggal Presiden** ⚠️; sayap "Pengerusi Seksyen Pemuda / Wanita".
  - **PDP**: **3 Naib Presiden Kanan** (jawatan baharu), 2 Naib Presiden, Majlis Tertinggi 20 ⚠️.
- `js/struktur.js`: kerusi / lantikan boleh ikut blok (fungsi), kitaran pemilihan ikut parti, had penggal Presiden. Ujian baharu (195 ujian).

## v13.62 (2026-11-10)

- **Audit enjin mesyuarat, Fasa 3 (PH)**, mockup yang dipersetujui (⚠️ andaian ditanda).
  - **PKR**: Mesyuarat Agung Tahunan Cabang **terbuka kepada semua anggota Cabang** (Fasal 33.2); tiada pemilihan wakil Ranting; mesyuarat Ranting dinamakan "Mesyuarat Ranting" (unit operasi ⚠️). Wakil Cabang ke Kongres: **5** (bukan tahun pemilihan, 17.2(c)) atau **40 + tambahan** (tahun pemilihan, 17.2A). Kongres AMK / Wanita memilih **50 wakil** ke Kongres Nasional (17.2(d)); G2 dibuang.
  - **DAP**: wakil Cawangan dipilih **terus ke Kongres** ikut VIII.3 (25–50 ahli = 2, 51–100 = 3, +1 setiap 100); MB JPKP **untuk ahli JPKP sahaja** (XIX.1). **Kongres Kebangsaan setiap 3 tahun**, **Persidangan Parti** pada tahun berikutnya (⚠️ bulan 3; IX.1), tiada mesyuarat kebangsaan pada tahun ketiga. Ucapan Dasar oleh Setiausaha Agung.
  - **Amanah**: Mesyuarat Tahunan Cawangan / Kawasan dan Konvensyen sayap Nasional; **4 wakil + Ketua** di setiap peringkat (14.1(d)); ketua sayap Cawangan dipilih dalam mesyuarat utama, wakil sayap dilantik; **G20** (14.3); **20 wakil sayap ke Konvensyen Nasional** (12.1(e)–(g)).
  - Bilangan hadir PH dikira (bukan 125 / 1,500). Usul dan tema Ucapan Dasar ikut parti: PKR (Reformasi, MADANI), DAP (Malaysian Malaysia, Integriti), Amanah (Rahmatan lil Alamin).
- Ujian baharu (194 ujian).

## v13.61 (2026-11-10)

- **Audit enjin mesyuarat, Fasa 2 (PN): PAS** ikut Perlembagaan PAS (Pindaan 2025), mockup yang dipersetujui (⚠️ andaian ditanda).
  - Nama mesyuarat PAS: **Mesyuarat Agung Tahunan Cawangan / Kawasan**, **Mesyuarat Agung Dewan Pemuda / Muslimat Kawasan**, **Muktamar Dewan Pemuda / Muslimat**.
  - Wakil Kawasan ke Muktamar ikut **Fasal 18(5)** (4, +1 bagi setiap 1,000 ahli melebihi 2,000, maks 15). Bilangan hadir dikira: Mesyuarat Agung Kawasan + 45 wakil Dewan (19(4)); Muktamar = wakil Kawasan + Yang Dipertua Kawasan + wakil Dewan, JK Pusat dan Majlis Syura (18(4)).
  - **Tiada mesyuarat sayap Cawangan berasingan**: Ketua JK Pemuda / Muslimat Cawangan dipilih dalam Mesyuarat Agung Cawangan (44(2)); wakil sayap Cawangan **dilantik** Ketua Pemuda / Muslimat Cawangan (32(4); ⚠️ peluang ikut sokongan AJK dan akar umbi).
  - **G15** (15 wakil Dewan ke Mesyuarat Agung Kawasan, 19(4)(e)); G2 dibuang (Ketua Dewan Kawasan hadir Muktamar Dewan secara automatik, 22(4)); pertandingan baharu **20 wakil Dewan ke Muktamar Tahunan** setiap tahun (18(4)(g)–(h)).
  - Usul PAS (tahfiz, banjir, air, jentera PN, pondok, tarbiyah, Akta 355, ekonomi Islam, royalti minyak) dan tema Ucapan Dasar ("Islam Memimpin", "Kepimpinan Ulamak", "Malaysia Sejahtera").
  - **Penangguhan pemilihan** (18(3), ⚠️ 5% pada bulan 1 tahun pemilihan): kitaran pemilihan beranjak satu tahun; pemegang jawatan kekal.
- Ujian baharu (193 ujian).

## v13.60 (2026-11-10)

- **Audit enjin mesyuarat, Fasa 1 (BN)**, mockup yang dipersetujui (⚠️ andaian ditanda).
  - Wakil Bahagian ke Perhimpunan Agung ikut perlembagaan: **MCA Perkara 67** (berperingkat, maks 30, 1 dikhaskan Wanita), **MIC Perkara 74.1** (1 bagi 250 ahli, had 2,000). Wakil Cawangan ke Bahagian MIC: **1 bagi setiap 60 ahli**, tanpa had (Perkara 75.1).
  - Bilangan hadir Mesyuarat Bahagian dan Perhimpunan Agung **dikira** daripada kuota wakil dan bilangan Bahagian parti (bukan 125 / 1,500 tetap untuk semua).
  - Tajuk agenda pemilihan dibina daripada struktur jawatan parti (MCA 4 Naib Presiden; PPP tanpa Timbalan Presiden; PBRS 2 Naib Presiden; sayap MIC Ketua + Timbalan).
  - **Usul ikut komuniti** (diutamakan, maks 2 setiap mesyuarat): MCA (SJK(C), UEC, PKS), MIC (sekolah Tamil, kerakyatan, kuil), PPP (PPR, B40 berbilang kaum), PBRS (air dan jalan pedalaman, tanah adat NCR, MA63). Usul surau dikeluarkan untuk parti ini. Tema Ucapan Dasar ikut parti.
  - **Takwim PBRS 4/6/10** ⚠️ (selepas musim PRN Sabah), bukan lagi salinan MIC. Pembetulan: PBRS tidak lagi mewarisi istilah "Pengerusi" PPP (v13.57).
- Ujian baharu (192 ujian).

## v13.59 (2026-11-10)

- **Audit enjin pemilihan, Fasa 3 (PH)**, mockup yang dipersetujui (⚠️ andaian ditanda).
  - **PKR** (Perlembagaan 11-3-2025): pimpinan Cabang **diundi oleh semua anggota Cabang** (37.4), bukan perwakilan; AJK Cabang 15 + 5 lantikan, Naib Ketua Cabang 1 + 2 lantikan (37.6); Pusat 4 Naib Presiden + 3 lantikan, 20 Ahli MPP + 7 lantikan (21.4, 21.7); jawatan baharu Timbalan Ketua AMK / Wanita (Cabang dan Pusat); AJK Wanita Cabang 7. Ranting kekal dipertandingkan ⚠️.
  - **DAP** (Perlembagaan 2019): Jawatankuasa Cawangan 7 dipilih + 6 lantikan (XXI.3, XXII.1); **Ahli JPKP tidak lagi dipertandingkan** (ahli automatik, XIX.1); pegawai JPKP perlu Pengerusi Cawangan, diundi ahli JPKP (XIX.2); "Penolong Setiausaha JPKP" kini **Setiausaha Organisasi JPKP**; JTP 30 + 10 lantikan (X.1(b)).
  - **Amanah** (Perlembagaan 2022): **pemilihan tidak langsung**: Ketua / Timbalan Ketua Cawangan dipilih oleh 11 AJK (17.4), pimpinan Kawasan oleh 15 AJK + 3 ketua sayap (17.3), calon mesti AJK dahulu; AJK 11 + 4 dan 15 + 8 lantikan; Naib Ketua Kawasan 2 + 1 lantikan; Naib dan AJK sayap Cawangan ditutup (17.4(d)); Ketua sayap Cawangan kekal dipertandingkan ⚠️.
- `js/struktur.js`: medan baharu `perlu` (jawatan mesti dipegang dahulu) dan `pemilih` ('ahli', 'cawangan' atau bilangan tetap). Ujian baharu (191 ujian).

## v13.58 (2026-11-10)

- **Audit enjin pemilihan, Fasa 2 (PN): PAS** ikut Perlembagaan PAS (Pindaan 2025), mockup yang dipersetujui (⚠️ andaian ditanda). BERSATU kekal NPC sehingga perlembagaannya diterima.
  - Cawangan: **Naib Ketua Cawangan** (tiada Timbalan, Fasal 44(1)(b)); AJK 8 dipilih + 4 lantikan (2/3 dipilih, 1/3 dilantik Ketua, 44(2), 44(4)). Sayap Cawangan: Ketua Jawatankuasa Pemuda / Muslimat sahaja (Naib dan AJK sayap Cawangan ditutup).
  - Kawasan: AJK 16 dipilih + 8 lantikan (41(5)). JK Pusat: 18 dipilih di Muktamar + 8 lantikan Presiden (38(5)).
  - Dewan Pemuda / Muslimat Kawasan dan Pusat: jawatan baharu **Timbalan Ketua Dewan** (57(4), 67(3)); AJK Dewan ⚠️ 12 (Kawasan) dan 22 (Pusat).
  - Mekanik baharu **AJK Lantikan 1/3**: calon yang kalah tipis dalam lingkungan kerusi lantikan berpeluang dilantik (⚠️ 50% + sokongan Ketua Cawangan, atau Restu Majlis Syura untuk JK Pusat; 20–80%).
- `js/struktur.js`: medan `lantikan` dan jawatan khas sayap Timbalan Ketua (boleh diguna semula dalam fasa seterusnya). Ujian baharu (190 ujian).

## v13.57 (2026-11-10)

- **Audit enjin pemilihan, Fasa 1 (BN)**: setiap parti BN kini ada struktur jawatan sendiri, ikut perlembagaan parti atau Wikipedia (ikut mockup audit yang dipersetujui; ⚠️ andaian ditanda).
  - **UMNO**: sudah selaras dengan Perlembagaan UMNO 2025; katalog asal kekal sebagai enjin UMNO.
  - **MCA** (Perlembagaan 2019): Naib Pengerusi Cawangan (jawatan baharu, Perkara 102), 10 AJK Cawangan, 4 Naib Pengerusi Bahagian (76.4), 10 AJK Bahagian, 4 Naib Presiden, 25 Ahli JKP. Wakil Cawangan ke Bahagian ikut saiz Cawangan (Perkara 94: 3 bagi 50 ahli pertama …, maks 30, 1 dikhaskan Wanita).
  - **MIC** (Perlembagaan 2017): 7 AJK Cawangan (20.2.2); sayap Cawangan Ketua + **Timbalan** Ketua, tiada AJK sayap (20.2.3–4); Bahagian hanya Pengerusi dan Timbalan (33.3), tiada Naib / AJK Bahagian; 21 Ahli CWC (47); hanya Pengerusi Cawangan boleh menjadi perwakilan ke Perhimpunan Agung (74.4). Tangga jawatan: Pengerusi Cawangan terus ke Pengerusi Bahagian / CWC.
  - **PPP** (Wikipedia ⚠️): tiada Timbalan Presiden; 3 Naib Presiden, Majlis Tertinggi 15, AJK Cawangan 7, Bahagian tanpa Naib (AJK 9); istilah Pengerusi Cawangan / Bahagian. Krisis kepimpinan diputuskan **Majlis Tertinggi** (seperti 2023): pemain ahli MT mengundi (peluang ±15%).
  - **PBRS** (Wikipedia ⚠️): 2 Naib Presiden, Majlis Tertinggi 15, AJK Cawangan 7, Bahagian tanpa Naib (AJK 9). Mekanik baharu **Restu Pengerusi Kehormat** (peralihan kepimpinan 2023): 🏛️ Kunjungi Pengerusi Kehormat (+8, 1 AP, RM 500); Restu ≥50 menguatkan calon Presiden / Timbalan Presiden, di bawahnya melemahkan.
  - Jawatan yang ditutup bagi parti tidak lagi dipertandingkan; pemegang dalam simpanan lama kekal sehingga penggal tamat.
- Fail baharu: `js/struktur.js` (jadual struktur ikut parti; Fasa 2–6 akan menambah PN, PH, GPS, GRS dan Lain-lain). Ujian baharu (189 ujian).

## v13.56 (2026-11-10)

- **Maklum balas baris 31: Amanah (Parti Amanah Negara) mod penuh dalam PH** (ikut mockup yang dipersetujui; Perlembagaan Parti Amanah Negara 2022 daripada pengguna; ⚠️ andaian ditanda).
  - Panel PH: PKR, DAP dan **Amanah** boleh dimain (Amanah bukan lagi NPC). Enjin mod penuh yang sama seperti PKR / DAP.
  - Struktur ikut perlembagaan: Cawangan → **Kawasan** (Fasal 16.3) → Negeri → Nasional; **Jawatankuasa Pimpinan Nasional (JPN)**, **Konvensyen Nasional**, sayap **AWAN**, Pemuda Amanah (≤40) dan **WARDA** (≤35, Fasal 21). ~200,000 ahli, ⚠️ 181 Kawasan (kawasan Parlimen Bumiputera ≥30%, bukan Sarawak).
  - Pemilihan setiap 3 tahun (Fasal 11.2); pemilihan 2026 ditangguh (Feb 2026) → ⚠️ kitaran bermula 2028. ⚠️ Takwim: Cawangan bulan 6, Kawasan bulan 8, Konvensyen Negeri bulan 10, Konvensyen Nasional bulan 11, Mesyuarat JPN bulan 12.
  - **Konvensyen Nasional** memilih 27 ahli JPN (5 perwakilan setiap Kawasan, Fasal 12.1(d)); **Mesyuarat JPN 44 orang** (27 + 3 ketua sayap + 14 Pengerusi Negeri) memilih Presiden / Timbalan Presiden (23 / 44) dan Naib Presiden (⚠️ ≥8); lobi ahli mesyuarat; Presiden maksimum 3 penggal berturut-turut (Fasal 17.1).
  - **Konvensyen Negeri dipertandingkan** (jawapan mockup): pemegang jawatan Kawasan bertanding Pengerusi / Timbalan / Naib Pengerusi Negeri (bulan 9–10, keputusan bulan 11, ⚠️ ambang 50 / 42 / 35%). Pengerusi Negeri: +2 penyokong dalam Mesyuarat JPN dan bonus Konvensyen Nasional.
  - **Naratif Rahmah** ⚠️ (Islam progresif menentang PAS): Ceramah Rahmah (+4), ofset undi ±3 di kerusi Melayu. Kuota PH ⚠️ 32 Parlimen (sasaran PRU16) dan 60 DUN. Hubungan JPN (±15 mata peluang calon PRU), caruman elaun 10% (Fasal 23.7), disiplin → Lembaga Tatatertib (Fasal 22).
  - Lompat Parti: Amanah tersedia kecuali Sarawak. Terjemahan EN baharu (juga membetulkan "Musim … (Pra-PAU) (bulan 9-9) … sudah tamat" untuk semua parti).
- Fail baharu: `js/amanah.js`, `js/amanah-ui.js`, `js/amanah-data.js`, `data/amanah-malaysia.csv`, `tools/build-amanah.js`, `tools/ujian-amanah.js`. Ujian baharu (188 ujian).

## v13.55 (2026-11-10)

- **Maklum balas baris 31: Parti Warisan dalam Lain-lain** (ikut mockup yang dipersetujui; sumber: Wikipedia Bahasa Melayu daripada pengguna; semua nombor mekanik ⚠️ andaian).
  - Warisan boleh dimain (mod ringan) di **Sabah, Labuan dan Semenanjung** (191 Bahagian = kawasan Parlimen ⚠️). Keahlian ~548,200 (2025; ⚠️ 90% di Sabah dan Labuan). Sayap **Wira** (Pemuda), Wanita dan **Wirawati** (Puteri). Logo daripada pengguna.
  - Tiada kuota gabungan: calon Warisan bertanding di semua kerusi kawasan operasi; di Semenanjung sangat sukar (ofset undi −14).
  - **Mekanik Pembangkang Utama Sabah** (kad ⛵ tab Profil): Gelombang Warisan (mula 40, susut ke 40; setiap 10 mata melebihi 40 = kerusi Warisan +2 dalam PRN Sabah, maks +12); ⛵ Jelajah Sabah (+4), 📢 Serang isu kerajaan GRS (+3, 30% gagal: Reputasi −1), 🤝 Pikat ADUN goyah (sekali setahun, 25%: kerusi +1).
  - PRN Sabah: Warisan + separuh kerusi lain ≥ 37 = Warisan membentuk kerajaan negeri (laluan Ketua Menteri melalui aliran sedia ada). Persekutuan: Ahli Parlimen Warisan di blok pembangkang.
  - Lompat Parti: Warisan tersedia di semua negeri kecuali Sarawak.
- Fail baharu: `js/warisan.js`, `js/warisan-ui.js`, `js/warisan-data.js`, `data/warisan-malaysia.csv`, `tools/build-warisan.js`, `tools/ujian-warisan.js`, `assets/images/logo-warisan.png`. Ujian baharu (187 ujian).

## v13.54 (2026-11-10)

- **Maklum balas baris 34 (dan sebahagian baris 31): GRS (Gabungan Rakyat Sabah)** (ikut mockup v2 yang dipersetujui; sumber: PDF Wikipedia daripada pengguna; semua nombor mekanik ⚠️ andaian).
  - **Menu utama:** BN, PH, PN, GPS, **GRS**, Lain-lain. Panel GRS dengan enam parti boleh dimain (mod ringan): **Gagasan Rakyat**, **PBS**, **UPKO**, **LDP**, **PHRS**, **PCS** (logo daripada pengguna).
  - **Gagasan Rakyat:** Bahagian ikut 25 kawasan Parlimen Sabah + Labuan (pindaan perlembagaan 17 Mei 2026), keahlian ~579,980, sayap Pemuda, Wanita dan **Beliawanis** (Puteri). PBS (~580,000 ahli, 10 kawasan KDM), UPKO (10 kawasan KDM, sertai GRS Jun 2026), LDP (5 kawasan bandar), PHRS (4 kawasan pantai timur), PCS (4 kawasan pantai barat selatan) ⚠️.
  - **Kuota kerusi dalam GRS** ⚠️ ikut PRN 2025: Gagasan 37 DUN + 8 Parlimen, PBS 11 + 2, UPKO 8 + 1. Parti kecil (LDP, PHRS, PCS): Kekuatan Parti, Gerak kerja & rekrut ahli, dan **Rundingan kuota GRS** 12 bulan sebelum pilihan raya.
  - **Mekanik Kerajaan Negeri Sabah** (kad 🏝️ tab Profil): Kestabilan Gabungan (mula 62, susut ke 50); Jamuan rakan gabungan (+6), Tuntut hak MA63 (akar umbi +5, hubungan Putrajaya −3), Sabah untuk Sabahan (kerusi GRS +1 dalam PRN, maks +5). Kestabilan bawah 40: **Krisis ADUN lompat** (pujuk, terima atau bubar DUN untuk PRN mengejut).
  - PRN Sabah: pemain GRS melihat UPKO dalam GRS; kerajaan negeri GRS jika GRS + UPKO + BN + separuh kerusi lain ≥ 37. Persekutuan: GRS rakan Kerajaan Perpaduan (5–8 kerusi Parlimen). Kad kerusi: Gabungan Rakyat Sabah, Warisan, PN.
  - Lompat Parti: enam parti GRS tersedia di Sabah.
- Fail baharu: `js/grs.js`, `js/grs-ui.js`, `js/grs-data.js`, `data/grs-*.csv` (6 fail), `tools/build-grs.js`, `tools/ujian-grs.js`, logo `assets/images/logo-{grs,gagasan,pbs,upko,ldp,phrs,pcs}.png`. Ujian baharu (186 ujian).

## v13.53 (2026-11-10)

- **Maklum balas baris 27: BERJASA dan kumpulan "Lain-lain"** (ikut mockup yang dipersetujui; tiada perlembagaan BERJASA, jadi struktur, takwim dan semua nombor ⚠️ andaian).
  - **Menu utama disusun semula:** BN, PH, PN, GPS dan kumpulan baharu **Lain-lain** (parti tanpa gabungan). BERJASA ialah parti pertama dalam Lain-lain.
  - **BERJASA (Barisan Jemaah Islamiah Se-Malaysia), mod ringan:** Cawangan → Kawasan (kawasan Parlimen Semenanjung, ⚠️ Bumiputera 50% ke atas, 139 kawasan) → Pusat. Keahlian ~56,790 dibahagi ikut anggaran pengundi Melayu-Islam. Istilah: Ketua Kawasan, Jawatankuasa Pusat (AJK Pusat), Muktamar BERJASA, sayap Wanita BERJASA dan ANGKASA (⚠️ had umur 40). Pemilihan setiap 3 tahun dari 2027: Cawangan bulan 3, Kawasan bulan 5, Muktamar bulan 6.
  - **Mekanik Parti Kecil** (kad 🌙 dalam tab Profil): Kekuatan Parti 0–100 (mula 8; undi parti 1% hingga 15%). 📣 Dakwah & rekrut ahli (2 AP + RM 2,000: Kekuatan +1, akar umbi +2). 🤝 Pakatan pilihan raya 6 bulan sebelum PRU dengan PN atau BN (1–3 kerusi tanpa pertembungan; gagal = solo). 🗳️ PRU solo di mana-mana kawasan operasi (ofset undi negatif; pakatan mengurangkannya). ⚖️ Penentu kerajaan: Ahli Parlimen BERJASA boleh menawarkan sokongan kepada BN, PN atau PH dalam 3 bulan selepas PRU untuk jawatan Timbalan Menteri.
  - Kad kerusi: BERJASA (★ parti anda), Kerajaan Perpaduan (PH + BN) dan Perikatan Nasional. BERJASA juga tersedia dalam Lompat Parti (Semenanjung).
- Fail baharu: `js/berjasa.js`, `js/berjasa-ui.js`, `js/berjasa-data.js`, `data/berjasa-semenanjung.csv`, `tools/build-berjasa.js`, `tools/ujian-berjasa.js`, `assets/images/logo-berjasa.png` (logo daripada pengguna). Ujian baharu (185 ujian).

## v13.52 (2026-11-10)

- **Maklum balas Threads no. 5: Yang di-Pertua Negeri (TYT)** bagi Sarawak, Sabah, Melaka dan Pulau Pinang (ikut mockup yang dipersetujui; semua nombor ⚠️ andaian).
  - **Laluan:** kad 👑 dalam tab Profil bagi bekas Premier / Ketua Menteri negeri itu. Syarat: umur ≥ 55, status disiplin baik, bukan Ketua Menteri sekarang. Kekosongan setiap 4 tahun (⚠️ tahun pertama: Sarawak 2027, Sabah 2028, Melaka 2029, Pulau Pinang 2030), bulan 1. Peluang tawaran 40–80% (Reputasi, gelaran, akar umbi).
  - **Terima:** semua jawatan parti dan kerajaan dilepaskan, kerusi dikosongkan (PRK calon parti), keahlian parti digantung (tidak boleh bertanding / lompat parti), gelaran Tun.
  - **Tab baharu 🏰 Istana:** elaun RM 25,000 sebulan; Kewibawaan Istana dan Hubungan dengan Premier / Ketua Menteri. Tugas: Menghadap bulanan (Sokong / Tegur / Dengar), Majlis rasmi (2 AP), Mesyuarat Majlis Raja-Raja (setahun sekali), Kurnia darjah (pilih 3 daripada 6 calon; senarai seimbang +5, terlalu ramai ahli politik −5), Perkenan pembubaran DUN (Perkenan / Tangguh).
  - **Tamat penggal (4 tahun):** Kewibawaan ≥ 60 = penggal kedua ditawarkan (sekali); selain itu kerjaya tamat dengan legasi "Tamat Perkhidmatan Yang di-Pertua Negeri".
- Fail baharu: `js/tyt.js`, `js/tyt-ui.js`, `tools/ujian-tyt.js`. Ujian baharu (184 ujian).

## v13.51 (2026-11-10)

- **Maklum balas Threads no. 4: Lompat Parti** (ikut mockup yang dipersetujui; semua nombor ⚠️ andaian).
  - Kad baharu **🔀 Lompat Parti** dalam tab Profil (sebelah Pindah Cawangan). Pilih parti yang bergerak di negeri anda: ⚠️ Sarawak = parti Sarawak, PKR, DAP; Sabah / Labuan = UMNO, MCA, MIC, PBRS, PKR, DAP; Semenanjung = UMNO, MCA, MIC, PPP, PAS, PKR, DAP.
  - Sekali setiap 5 tahun; tidak semasa PRU / PRK. Parti menolak jika Reputasi < 20 atau pemain sudah lompat 2 kali.
  - Selepas pengesahan, borang pendaftaran dibuka dalam mod lompat: parti baharu dipilih, nama / jantina / umur / pendidikan dikunci, negeri dan bahagian lama dipilih automatik; pemain memilih cawangan baharu.
  - **Kekal:** nama, umur, Dana, AP, harta, gelaran, pendidikan, rekod pilihan raya dan kerajaan, jawatan tertinggi kerjaya, trofi. **Bermula semula:** jawatan parti (Ahli Biasa), tempoh keahlian dan keadaan parti. IP −50%, Reputasi −10, Sokongan akar umbi 30%, label "Katak Politik" 24 bulan.
  - **Perkara 49A:** wakil rakyat yang lompat parti hilang kerusi; PRK diadakan bulan depan dan pemain dijamin dicalonkan atas tiket parti baharu (kerusi kedua: PRK calon parti). Ahli Politik Bebas (dipecat) kekal kerusi tanpa penalti Reputasi.
  - Trofi baharu 🐸 Katak Politik.
- Fail baharu: `js/lompat.js`, `js/lompat-ui.js`, `tools/ujian-lompat.js` (ujian hujung ke hujung: dashboard → borang → dashboard). Ujian baharu (183 ujian).

## v13.50 (2026-11-10)

- **Maklum balas Threads no. 1: Ketua Pembangkang** (ikut mockup yang dipersetujui; semua nombor ⚠️ andaian).
  - **Ketua Pembangkang:** Presiden parti yang menjadi Ahli Parlimen, parti di pihak pembangkang dan blok pembangkang terbesar. Elaun RM 6,000 + 20 IP sebulan. ⚠️ Kerajaan = blok PH/PN terbesar (+ kerusi lain) jika cukup majoriti; jika tidak, PH + PN bergabung.
  - **Naratif Pembangkang** (0–100, mula 50, susut 1 sebulan ke arah 50): PRU seterusnya +1 kerusi Parlimen parti bagi setiap 5 mata melebihi 50.
  - **Tindakan semua MP pembangkang** (kad baharu dalam tab Dewan): Soalan Lisan (1 AP, sekali sebulan) dan Bahas RUU Kerajaan (bulan sidang 3, 7, 10: Sokong / Bantah / Pinda).
  - **Ketua Pembangkang sahaja:** Bajet Alternatif (bulan 10, sekali setahun), Usul Undi Tidak Percaya (3 AP + RM 20,000, sekali setahun; pujuk MP kerajaan goyah sehingga 3 kali; berjaya = kerajaan tumbang dan PRU mengejut; gagal = Reputasi -4, Naratif -10), Kabinet Bayangan (8 portfolio daripada struktur parti; Kecekapan menambah kesan Naratif ×1.0–×1.3).
- Fail baharu: `js/pembangkang.js`, `js/pembangkang-ui.js`, `tools/ujian-pembangkang.js`. Ujian baharu (182 ujian).

## v13.49 (2026-11-09)

- **Pembetulan: mesej aduan Jawatankuasa Disiplin kadang-kadang tidak diterjemah ke EN.**
  - Punca: log aktiviti disiplin memotong mesej pada 80 aksara ("…Jawatankuasa Disiplin Neger"), jadi teks itu tiada dalam kamus terjemahan. Ia muncul dalam log aktiviti tab Profil apabila acara aduan berlaku (rawak, sebab itu ujian pelayar hanya gagal sekali-sekala).
  - Log disiplin dan log hukuman kini menyimpan mesej penuh.
  - Log lama yang sudah dipotong turut diterjemah; templat EN ditambah untuk log "Gantung hak keahlian: …" dan "Dilarang bertanding: …".
- Ujian baharu (181 ujian); ujian pelayar EN 12 bulan lulus 3 kali berturut-turut.

## v13.48 (2026-11-09)

- **Pembetulan maklum balas borang baris 26: pemain PAS tidak boleh bertanding / mempertahankan jawatan pada musim pemilihan berikutnya.**
  - Punca: id kitaran pemilihan bagi parti selain UMNO dikira dengan formula UMNO (3 tahun dari 2026). Pemilihan PAS setiap 2 tahun (2027, 2029, 2031, ...), jadi 2029 dan 2031 berkongsi kitaran yang sama. Keputusan 2029 kekal "Pertandingan ini sudah selesai" pada 2031, dan tab Pemilihan serta Mesyuarat terus memaparkan "menang jawatan".
  - Kini id kitaran bagi PAS, PKR, DAP, MCA, MIC, PPP dan PBRS ialah tahun pemilihan terakhir parti itu, jadi setiap musim bermula semula.
  - Simpanan sedia ada: pendaftaran dan keputusan musim semasa dikekalkan; hanya keputusan musim lalu yang dibuang.
- Ujian baharu (180 ujian).

## v13.47 (2026-11-09)

- **Maklum balas borang baris 28: PRK luar kawasan dengan bantuan kempen** (ikut mockup yang dipersetujui; semua nombor ⚠️ andaian).
  - PRK di kawasan lain (dahulu diselesaikan serta-merta) kini **dibuka selama sebulan**; keputusan diumumkan pada peralihan bulan berikutnya. Peluang kekal 15% sebulan (± 2 setahun).
  - Kerusi Parlimen bernama (cth P.105 Petaling Jaya, Selangor); kerusi DUN bernombor.
  - Calon parti anda atau rakan gabungan, sama ada mempertahankan atau merampas kerusi. Undi asas: 52% (pertahan) / 45% (rampas), dilaras Reputasi dan sentimen nasional.
  - **Bantu kempen** (sekali setiap PRK): Hantar jentera (1 AP + RM 2,000, +2%), Ceramah sokongan (2 AP + RM 3,000, +3%, Stress +5), Ziarah (2 AP, +2%, Stress +3), Kempen digital (1 AP + RM 1,500, +1.5%), Sumbang dana (RM 5,000 = +1%, maks 4 kali). Ketua Bahagian ×1.25, jawatan Pusat ×1.5.
  - **Keputusan:** menang (jika menyumbang): Reputasi Parti +1 hingga +4, IP +60, Sokongan AJK +2; calon rakan menang: Hubungan Gabungan +3. Kalah (jika menyumbang): Reputasi -1. PRK tidak boleh menukar kerajaan (peraturan sedia ada).
  - Kad baharu **🗳️ PRK Luar Kawasan** dalam tab Pemilihan (bukan tab baharu, supaya bar tab tidak sesak di telefon), dengan senarai keputusan PRK terkini.
- Fail baharu: `js/prk-luar.js`, `js/prk-luar-ui.js`, `tools/ujian-prk-luar.js`. Ujian baharu (179 ujian).

## v13.46 (2026-11-09)

- **Maklum balas borang baris 25: Presiden-PM membentuk Kabinet penuh dan memilih TPM daripada struktur parti** (ikut mockup yang dipersetujui; semua nombor ⚠️ andaian).
  - **① Pilih Timbalan Perdana Menteri** (wajib):
    - Timbalan Presiden (tradisi): Kesetiaan +10.
    - Naib Presiden paling cekap: Timbalan Presiden dilangkau (Kesetiaan -15, kuasa pencabar +10%).
    - Presiden parti rakan: Hubungan Gabungan +8; Timbalan Presiden dilangkau.
    - Ketua rakan Sabah/Sarawak: Hubungan Gabungan +5, dikira wakil Borneo; Timbalan Presiden dilangkau.
  - **② Semua 29 portfolio boleh diisi:** 8 portfolio utama wajib; 21 portfolio lain pilihan (dibiar = automatik).
  - **Calon parti sendiri daripada struktur Pusat dalam permainan:** Timbalan Presiden, Naib Presiden 1–3, ketua sayap, pegawai Pusat dan Ahli MKT 1–25 (2 daripadanya pencabar). Calon rakan dan Borneo kekal.
  - **Seorang satu jawatan:** pilihan berganda ditolak.
  - **③ Semakan:** Timbalan Presiden diberi jawatan, Naib Presiden dalam Kabinet, portfolio lain dipilih, pemimpin parti tanpa jawatan (Kesetiaan -3 setiap Naib Presiden / ketua sayap), pencabar belum dilantik.
  - Senarai penuh Jemaah Menteri memaparkan jawatan parti menteri yang dilantik daripada struktur parti.
- Ujian baharu (178 ujian); ujian pelayar Jemaah Menteri dikemas kini (TPM, dropdown, amaran pilihan berganda).

## v13.45 (2026-11-09)

- **Maklum balas borang baris 30: pencapaian kini milik setiap watak.**
  - Sebelum ini trofi dikongsi oleh semua watak pada peranti yang sama, jadi watak baharu mewarisi trofi watak lama.
  - Kini setiap watak mempunyai trofi dan kemajuan sendiri. Watak baharu bermula tanpa trofi; trofi watak lama kekal jika watak itu dimainkan semula (slot simpanan lain).
  - Kunci watak ialah tarikh profil dicipta, kerana id pemain ialah id cawangan dan boleh dikongsi oleh watak lain di cawangan yang sama.
  - Simpanan lama: trofi sedia ada dipindahkan kepada watak yang sedang aktif sahaja.
  - Tab Pencapaian memaparkan nota "Trofi watak ini sahaja; watak baharu bermula semula."
- Ujian baharu (177 ujian).

## v13.44 (2026-11-09)

- **Maklum balas borang baris 29: PM penyandang hilang jawatan selepas menang PRU.**
  - Punca: peluang kekal PM selepas PRU hanya ikut bahagian kerusi parti dalam gabungan. Status penyandang tidak dikira, jadi undian rawak boleh menjatuhkan PM yang memerintah.
  - Status PM penyandang kini direkod apabila Parlimen dibubarkan.
  - **Parti terbesar dalam gabungan:** PM penyandang kekal PM (peluang 100%), termasuk selepas membentuk gabungan baharu dalam Parlimen tergantung.
  - **Parti lebih kecil dalam gabungan:** peluang +20% ⚠️ (maksimum 97%).
  - Dialog keputusan PRU memaparkan "PM penyandang".
- Ujian baharu (176 ujian).

## v13.43 (2026-11-09)

- **Maklum balas borang baris 33: IP dalam ringkasan mesyuarat tidak sama dengan IP yang diterima.**
  - Punca: redaman IP (makin tinggi IP, makin kecil tambahan). Ringkasan mesyuarat mencatat nilai asas (cth +12) sedangkan pemain menerima nilai selepas redaman (cth +4).
  - Usul dan Ucapan Dasar Presiden kini mencatat IP sebenar yang diterima. Jumlah "Perubahan Sumber" dalam ringkasan kini sama dengan perubahan IP sebenar.
  - Jika ada redaman, baris usul memaparkan nilai asas, cth "+4 IP (asas +12)", dan nota ℹ️ Redaman IP dipaparkan.
- Ujian baharu (175 ujian).

## v13.42 (2026-11-09)

- **Maklum balas borang baris 32: wakil Cina dan India dalam Jemaah Menteri.**
  - Calon menteri rakan gabungan kini bernama Melayu, Cina atau India (⚠️ andaian 40% / 40% / 20%), mewakili parti seperti MCA, MIC dan DAP.
  - Calon parti sendiri ikut kaum parti pemain (contoh: pemain DAP mendapat calon kebanyakannya Cina, pemain MIC calon India).
  - Nama NPC parti DAP dan PKR kini ikut campuran kaum (⚠️ andaian DAP 75% Cina, 15% India, 10% Melayu; PKR 60% Melayu, 20% Cina, 20% India). Sebelum ini semua nama NPC kedua-dua parti bernama Melayu.
- Ujian baharu (174 ujian).

## v13.41 (2026-11-09)

- **Maklum balas thread: avatar PAS khas** (ikut mockup yang dipersetujui). Set umum (kemeja, tali leher, blazer, rambut terdedah) tidak lagi digunakan untuk PAS.
  - Pemuda: baju Melayu putih, kopiah putih.
  - Biasa: jubah hijau tua, kopiah putih, berjanggut.
  - Veteran: jubah putih, serban putih, janggut beruban.
  - Wanita: Muslimat, jubah hitam, tudung labuh hijau. Veteran perempuan: tudung labuh hijau gelap, jubah putih.
  - Parti lain kekal; UMNO tidak berubah.
- **Maklum balas thread: AP tidak lagi menyekat angkat sumpah** (pilihan b).
  - Tuntut / angkat sumpah Menteri Besar, Ketua Menteri atau Premier tidak lagi memerlukan AP (sebelum ini 2 AP).
  - Lobi Timbalan Perdana Menteri tidak lagi memerlukan AP (sebelum ini 3 AP); kos RM 20,000 + 400 IP kekal.
  - Pelantikan PM / TPM melalui rundingan kerajaan memang tanpa AP.
  - Amaran baharu di bawah kiraan AP pada papan pemuka apabila AP tinggal 1 atau habis.
- Ujian: avatar PAS, tuntut MB dengan 0 AP, lobi TPM dengan 0 AP (173 ujian).

## v13.40 (2026-11-07)

- **Maklum balas borang baris 23: Pilih Laluan Kerajaan dan Lobi Timbalan Perdana Menteri**, ikut mockup yang dipersetujui.
  - **🏛️ Pilih Laluan Kerajaan:**
    - Berlaku apabila pemain menang kerusi Parlimen dan DUN, memegang Pengerusi Badan Perhubungan Negeri, dan parti membentuk kerajaan persekutuan dan negeri.
    - Dialog selepas PRU kini menawarkan dua laluan dengan jelas: **Menteri Besar / Ketua Menteri** (peluang dipaparkan) atau **Menteri / Timbalan Menteri Persekutuan** (lobi portfolio Parlimen), serta EXCO Kanan dan Tangguh.
    - Jika semua percubaan lobi persekutuan gagal, **MB masih boleh dituntut sekali** ⚠️. Kad Kabinet memaparkan butang Tuntut MB.
  - **🤝 Lobi Timbalan Perdana Menteri:**
    - Untuk Timbalan Presiden parti (DAP: Pengerusi Kebangsaan) yang menjadi Ahli Parlimen, apabila lobi kerajaan persekutuan dibuka dan belum memegang jawatan kerajaan.
    - ⚠️ Kos 3 AP + RM 20,000 + 400 IP.
    - ⚠️ Peluang asas 60% jika PM dari parti sendiri, 30% jika PM dari rakan gabungan. Pelarasan: Reputasi ±10%, hubungan gabungan ±10%, IP melebihi 400 sehingga +10%.
    - Gagal: separuh kos hilang (sekali bagi setiap pembentukan kerajaan); lobi portfolio Menteri biasa masih terbuka.
- Ujian: 2 ujian unit baharu, `tools/ujian-laluan.js` (pelayar). Cache `nusa-v13.40`.

## v13.39 (2026-11-07)

- Pembetulan (maklum balas borang baris 24): Ketua Cawangan atau Timbalan Ketua Cawangan yang menang Ketua Sayap Cawangan tidak dapat memegang kedua-duanya (satu jawatan setiap peringkat). Sebelum ini, Ketua Sayap Bahagian kekal dikunci walaupun pemain menang. Kini jawatan Cawangan yang lebih tinggi itu memenuhi syarat Ketua Sayap Bahagian. Mesej keputusan juga menerangkan bahawa jawatan Cawangan lebih tinggi dikekalkan. Ujian unit baharu. Cache `nusa-v13.39`.

## v13.38 (2026-11-06)

- **DAP Fasa 2: keunikan DAP**, ikut mockup yang dipersetujui dan Perlembagaan DAP. Semua bahagian berada dalam kad DAP di tab Profil.
  - **🗳️ Mesyuarat Pertama JTP (Fasal X.1):**
    - Setiausaha Agung, Pengerusi Kebangsaan dan Naib Pengerusi Kebangsaan tidak lagi dipertandingkan di Kongres.
    - Pemain yang menang kerusi Ahli JTP (bulan 3) memilih jawatan sasaran dan melobi rakan JTP pada bulan 4 ⚠️ (1 AP + RM 500, 60% peluang, maks. 3 kali sebulan). Keputusan pada awal bulan 5.
    - Perlu 16 / 30 undi untuk Setiausaha Agung atau Pengerusi; Naib Pengerusi ≥ 6 undi ⚠️.
  - **📋 Syarat calon JTP (Fasal XXX):**
    - Dicalonkan oleh ≥ 2 Cawangan dan menjadi ahli ≥ 2 tahun.
    - Butang **Kumpul Pencalonan Cawangan** (bulan 1–2 tahun Kongres; peluang ikut sokongan Wakil kawasan ⚠️). Pengerusi Cawangan mendapat 1 pencalonan automatik.
  - **🎯 Calon PRU ialah prerogatif JTP (Fasal XII):**
    - Meter baharu **Hubungan JTP** ⚠️ memberi ±15 mata peluang dicalonkan PRU.
    - Naik apabila menjadi Ahli JTP (+10), mencarum elaun (+0.5 sebulan) atau melobi (+1). Turun apabila dihukum (−10) atau Integriti < 40 (−1 sebulan).
    - Calon PRU mesti ahli ≥ 2 tahun.
  - **⏳ Peraturan masa:**
    - Setiausaha Agung maksimum 3 penggal (Fasal X.2(b)).
    - **Kongres ditangguh automatik** jika jadualnya jatuh dalam 24 bulan sebelum PRU, dan diadakan pada tahun selepas PRU ⚠️ (Fasal VIII.1(c)).
  - **💰 Caruman elaun** 10% ⚠️ (MP RM 250, ADUN RM 150 sebulan) kepada dana parti (Fasal IV.12(a)).
  - **🛡️ Tatatertib:** rujukan disiplin ditukar kepada Perlembagaan DAP Fasal VII (VII.1, VII.2, VII.3 rayuan) dan IV.13(c). Pemain yang **dipecat semasa menjadi wakil rakyat kehilangan kerusinya** (Fasal IV.12(c)) ⚠️.
- Ujian: 3 ujian unit baharu; `tools/ujian-dap.js` diperluas (Mesyuarat Pertama JTP, lobi, peta Fasal VII, EN). Cache `nusa-v13.38`.

## v13.37 (2026-11-06)

- **Parti baharu: DAP (Pakatan Harapan), Fasa 1**, ikut mockup skop DAP yang dipersetujui dan Perlembagaan DAP (seperti pada 22.10.2019, PDF pengguna; dibaca melalui OCR).
  - **Menu utama:** chip DAP dalam panel PH (boleh dimain). Bagi pemain DAP, rakan PH ialah PKR dan Amanah, dimainkan sebagai NPC.
  - **Istilah DAP** atas enjin UMNO:
    - Peringkat bawah: **Pengerusi Cawangan** (Fasal XXI), **JPKP** (Jawatankuasa Perhubungan Kawasan Parlimen, Fasal XIX) dan **Jawatankuasa Negeri** (Fasal XIV).
    - Peringkat pusat: **Jawatankuasa Tertinggi Pusat (JTP)** dan **Kongres Kebangsaan** (Fasal VIII).
    - Jawatan puncak: **Setiausaha Agung** (kuasa eksekutif), **Pengerusi Kebangsaan** dan **Naib Pengerusi Kebangsaan** (maks. 5).
    - Sayap: **DAPSY** dan Wanita; tiada Puteri.
  - **Pilihan (b): Penyelaras JPKP** ialah Ahli Parlimen DAP kawasan itu. Tanpa kerusi Parlimen, jawatan tertinggi pemain di kawasan ialah **Setiausaha JPKP**; selepas menang kerusi Parlimen, jawatan itu dipaparkan sebagai Penyelaras JPKP.
  - **Ahli JTP 30 kerusi** (Fasal VIII.14). 30% dikhaskan untuk wanita (Fasal VIII.16): ⚠️ calon wanita mendapat bonus kekuatan +6.
  - **Wakil Cawangan ke Kongres (Fasal VIII.3):**
    - Cawangan 25–50 ahli berbayar menghantar 2 wakil, 51–100 ahli tambah 1, dan setiap 100 ahli seterusnya tambah 1. Cawangan bawah 25 ahli tiada wakil.
    - Data (`tools/build-dap.js`) ⚠️: ~1,700 Cawangan layak dan ~4,200 Wakil Kongres. Kad DAP ada butang **Jelajah Kawasan**.
  - **Kongres Kebangsaan** setiap 3 tahun (2025, 2028 dan seterusnya). ⚠️ Takwim: Cawangan bulan 1, JPKP bulan 2, Kongres bulan 3.
  - **Umur minimum ahli 17 tahun** (Fasal III.2). ⚠️ DAPSY untuk ahli 35 tahun ke bawah (tiada dalam Perlembagaan).
  - **⚠️ Kuota DAP dalam PH:** 55 Parlimen dan 120 DUN, kawasan majoriti Cina dahulu (Tanjong, Bukit Bendera, Kepong, Bagan, Bukit Gelugor). Kerajaan dan rundingan sama seperti PKR.
  - **PRK:** pemain PH (PKR, DAP) tidak lagi berdepan calon rakan PH sendiri.
- Ujian: 2 ujian unit baharu, `tools/ujian-dap.js` (pelayar), simulasi `PARTI=DAP`. Ujian indeks kini mengira 12 pilihan parti. Cache `nusa-v13.37`.

## v13.36 (2026-11-06)

- **PKR Fasa 2: keunikan KEADILAN**, ikut mockup yang dipersetujui dan Perlembagaan PKR. Semua bahagian baharu berada dalam kad PKR di tab Profil.
  - **🗳️ Pasukan Perwakilan Cabang (Fasal 17.2B):**
    - Dalam tahun pemilihan (bulan 1–4), Ketua Cabang ke atas menyusun pasukan calon Perwakilan Biasa dan Tambahan, dalam gandaan 10 calon (2 AP + RM 500 setiap 10) ⚠️.
    - Kuota wanita ≥ 30% dan kuota etnik minoriti ikut demografi kawasan ⚠️. Jika kuota tidak dipenuhi, pasukan didenda −5% undi.
    - Keputusan diumumkan pada awal bulan Kongres dan menentukan sokongan perwakilan Cabang anda.
  - **🔥 Semangat Reformasi** (meter 0–100) ⚠️:
    - Naik apabila skor Integriti ≥ 70 atau melalui Forum Reformasi (1 AP, RM 300, +4, sekali sebulan).
    - Turun apabila Integriti < 40, dihukum Lembaga Disiplin (−10) atau menangguhkan pemilihan (−10).
    - Kesan: ±5 kekuatan undi pemilihan Cabang dan Pusat, ±10 mata peluang dicalonkan PRU.
  - **⚖️ Kem Dalaman** ⚠️:
    - Dua kem NPC (kekuatan MPP 50–60%). Pilih kem atau berkecuali, sekali setiap penggal.
    - Kem pilihan memberi +8 sokongan perwakilan di Cabang kem itu, tetapi menaikkan risiko aduan disiplin dalam tahun pemilihan.
    - Jika kem lawan menguasai MPP selepas Kongres, peluang lantikan kerajaan −20 mata.
  - **🛡️ Lembaga Disiplin:** rujukan Fasal UMNO dipetakan ke Perlembagaan PKR (Fasal 41.2, 41.7, 42.1, 43.2, 44.1). Gantung keanggotaan tetap melucutkan semua jawatan (Fasal 45.2).
  - **👑 Presiden:**
    - Maksimum 3 penggal (Fasal 21.11).
    - Presiden boleh menangguhkan pemilihan 12 bulan (Fasal 47.3: had 18 bulan) ⚠️, sebelum musim Ranting. Kitaran 3 tahun bermula semula dari tahun baharu. Semangat Reformasi −10.
- Ujian: 2 ujian unit baharu, `tools/ujian-pkr.js` diperluas (Pasukan, Forum, Kem, tangguh, peta Fasal, EN). Cache `nusa-v13.36`.

## v13.35 (2026-11-06)

- Pembetulan (maklum balas pengguna): **UPKO dibuang daripada senarai rakan PH**. UPKO keluar Pakatan Harapan pada 10 November 2025. Rakan PH kini hanya DAP dan Amanah, di menu utama dan kad PKR. Cache `nusa-v13.35`.

## v13.34 (2026-11-06)

- **Parti baharu: PKR (Pakatan Harapan), Fasa 1** (maklum balas di borang, baris 11 hingga 13), ikut mockup skop PH yang dipersetujui dan Perlembagaan PKR (pindaan diluluskan hingga 11 Mac 2025).
  - Menu utama: gabungan **PH** dengan chip PKR. Rakan PH (DAP, Amanah) dimainkan sebagai NPC. Logo daripada pengguna. (UPKO disenaraikan pada asalnya; dibuang dalam v13.35.)
  - Mod penuh menggunakan enjin UMNO dengan istilah PKR:
    - **Ranting** (Fasal 39.1(g)) dan **Cabang** di setiap kawasan Parlimen, minimum 100 anggota (Fasal 32).
    - **Majlis Pimpinan Negeri** (Fasal 27), **Majlis Pimpinan Pusat** (Fasal 21) dan **Kongres Nasional KEADILAN** (Fasal 17, 18).
    - **Angkatan Muda (AMK)** untuk ahli 35 tahun ke bawah (Fasal 25). Sayap **Wanita**; tiada Puteri.
  - Pemilihan parti **setiap 3 tahun** (Fasal 47.3): 2025, 2028 dan seterusnya. ⚠️ Takwim: Ranting bulan 3, Cabang bulan 4, Kongres bulan 5.
  - Perwakilan Cabang ke Kongres (Fasal 17.2A): 46 Perwakilan Jawatankuasa Cabang + 40 Perwakilan Biasa, ditambah 10 bagi setiap 1,000 anggota melebihi 3,000, maksimum 156. Kad PKR dengan **Jelajah Cabang**.
  - Kawasan operasi: semua **222 kawasan Parlimen**, termasuk Sabah dan Sarawak (`tools/build-pkr.js`). ⚠️ Kuota PKR dalam PH: 70 Parlimen dan 150 DUN, kawasan bercampur dahulu.
  - ⚠️ Kerajaan:
    - PH memimpin Kerajaan Perpaduan. Selepas PRU, PH biasanya perlu BN untuk majoriti; rundingan gabungan v13.33 digunakan versi PH (BN 70%, PN 10%, Bebas 70%).
    - Lawan tradisi: PH + BN (akar umbi −4), PH + PN (−8).
    - Kekuatan DUN ikut negeri: PH memimpin Selangor, Pulau Pinang dan Negeri Sembilan; rakan kerajaan di Perak, Melaka, Johor dan Pahang.
  - Kad kerusi, carta hemisikal dan PRK memaparkan PH sebagai gabungan anda, BN dan PN sebagai blok lain.
- Ujian: 2 ujian unit baharu, `tools/ujian-pkr.js` (pelayar), simulasi `PARTI=PKR`. Ujian indeks (11 pilihan parti) dan ujian pelayar dikemas kini. Cache `nusa-v13.34`.

## v13.33 (2026-11-06)

- **PAS Fasa 3 / maklum balas borang (baris 13): Pilih Rakan Gabungan**, ikut mockup yang dipersetujui.
  - **Presiden parti**: jika gabungan sendiri kurang 112 kerusi selepas PRU, dialog **🤝 Rundingan Gabungan** dibuka. Pilih rakan (PH, PN atau BN, GPS, GRS, Bebas) sehingga 112; setiap rakan bersetuju ikut **Kesediaan** (hubungan gabungan, reputasi, saiz gabungan) ⚠️. Jika baki yang bersetuju masih ≥ 112, kerajaan gabungan dibentuk; jika tidak, parti menjadi pembangkang dan hubungan gabungan −5.
  - Rakan yang lebih besar memegang jawatan Perdana Menteri (anda boleh menerima Timbalan PM atau portfolio kabinet).
  - **Lawan tradisi** ⚠️: BN + PH (akar umbi −6), BN + PN (−3), PN + PH (−6).
  - **PAS**: rakan baharu perlu Restu Majlis Syura ≥ 50; PH perlu ≥ 70 (Fasal 39(9)(k)).
  - **Pemain bukan Presiden**: NPC Presiden parti memilih rakan paling bersedia secara automatik; kad kerusi, carta hemisikal dan status kerajaan mengikut gabungan baharu.
  - GPS 23–28 dan GRS 5–8 kerusi diasingkan daripada blok lawan kedua ⚠️.
- Ujian: 3 ujian unit baharu, `tools/ujian-rundingan.js` (pelayar). Cache `nusa-v13.33`.

## v13.32 (2026-11-06)

- **PAS Fasa 2: keunikan PAS**, ikut mockup yang dipersetujui dan Perlembagaan PAS (Pindaan 2025). Semua dalam kad PAS (tab Profil).
  - **📿 Restu Majlis Syura Ulamak** (0–100, mula 50, susut 1 sebulan ke arah 50) ⚠️: naik melalui Ceramah, Integriti ≥ 80 (+0.5 sebulan) dan jawatan Ketua Dewan Ulamak (+0.5 sebulan); turun apabila disiasat (−5) atau Integriti < 50 (−1 sebulan). Kesan: peluang dicalonkan PRU ±0.4% bagi setiap mata dari 50 (Fasal 39(9)(f)); bertanding Presiden / Timbalan Presiden perlu Restu ≥ 60; rayuan tatatertib ke Majlis Syura (Fasal 77) perlu Restu ≥ 75, peluang 70%.
  - **🗣️ Ceramah** (1 AP, RM 300: akar umbi +2, IP +4, Restu +1) dan **📣 Ceramah Perdana** untuk Yang Dipertua Kawasan ke atas (2 AP, RM 1,500: akar umbi +3, IP +8, Reputasi +1, Restu +2), sekali sebulan.
  - **📖 Dewan Ulamak**: medan baharu *Bidang pengajian* semasa mendaftar (Umum / Pengajian Islam); simpanan lama boleh menukar sekali. Jawatan Ketua Dewan Ulamak Kawasan → Negeri → Pusat dipilih dalam tahun pemilihan (keputusan bulan 5 / 7 / 9) ⚠️. Ketua Dewan Ulamak Pusat dengan Restu ≥ 80 berpeluang 50% dilantik **Ahli Majlis Syura Ulamak** (5 tahun, IP +10 sebulan, Reputasi +2; Fasal 8).
  - **🧓 Dewan As-Sabiqun** (60 tahun ke atas): IP +3 dan stress −1 sebulan; jawatan hanya jika tiada jawatan parti lain (Fasal 59(5)).
  - **🤝 Ahli Bersekutu** (bukan Islam): pilihan *Jenis keahlian PAS* semasa mendaftar. Hanya boleh memegang jawatan dalam **Dewan Himpunan Pendukung** (Fasal 16(2), 60); tiada sayap; calon PRU hanya di kerusi dengan pengundi Bumiputera bawah 60% ⚠️.
  - Peringatan **Fasal 15A** (paparan sahaja).
  - Ketua Dewan: IP bulanan +2 / +4 / +8 (Kawasan / Negeri / Pusat) ⚠️.
- Ujian unit baharu; `tools/ujian-pas.js` diperluas. Cache `nusa-v13.32`.

## v13.31 (2026-11-06)

- **Parti baharu: PAS (Perikatan Nasional), Fasa 1** (maklum balas di borang, baris 8 dan 11–13), ikut mockup skop PAS yang dipersetujui dan Perlembagaan PAS (Pindaan 2025).
  - Menu utama: gabungan **PN** dengan chip PAS; rakan PN (Bersatu, Gerakan, MIPP, Wawasan) sebagai NPC. Logo daripada pengguna.
  - Mod penuh menggunakan enjin UMNO dengan istilah PAS: **Kawasan** dan **Yang Dipertua Kawasan** (Fasal 41), **Perhubungan PAS Negeri** dan **Pesuruhjaya** (Fasal 53), **Jawatankuasa Kerja PAS Pusat** (Fasal 38), **Muktamar Tahunan** (Fasal 18), **Dewan Muslimat** (Fasal 58). Dewan Pemuda 40 tahun ke bawah; tiada Puteri.
  - Pemilihan parti **setiap 2 tahun** (dari 2027 ⚠️). Perwakilan Kawasan ke Muktamar: 4 wakil, +1 bagi setiap 1,000 ahli melebihi 2,000, maksimum 15. Kad PAS dengan **Jelajah Kawasan**.
  - Kawasan operasi: 165 kawasan Parlimen Semenanjung (`tools/build-pas.js`). Kuota PAS dalam PN ⚠️: 70 Parlimen dan 200 DUN, ikut peratus Bumiputera.
  - Kerajaan ⚠️: PN bermula lebih lemah di peringkat persekutuan (boleh menang jika populariti tinggi); kekuatan DUN ikut negeri, jadi PN memerintah Kelantan, Terengganu, Kedah dan Perlis. Kad kerusi, carta hemisikal dan PRK memaparkan PN sebagai gabungan anda dan BN sebagai lawan.
- Ujian: 2 ujian unit baharu, `tools/ujian-pas.js` (pelayar), simulasi `PARTI=PAS`. Ujian pelayar dan indeks dikemas kini (16 trofi, 10 pilihan parti). Cache `nusa-v13.31`.

## v13.30 (2026-11-05)

- **Gelaran negeri lain (maklum balas di borang)**, ikut mockup yang dipersetujui. Negeri selain negeri cawangan kini boleh mengurniakan gelaran tahap 1 (fiksyen permainan) ⚠️:
  - Khidmat persekutuan: Menteri Penuh / Timbalan PM / PM setiap 24 bulan; pimpinan parti pusat: Naib Presiden ke atas 36 bulan; Integriti ≥ 65.
  - Maksimum 3 negeri lain, Reputasi +1 setiap satu. Negeri dipilih rawak; negeri yang dijelajah ≥ 6 kali (Jelajah Bahagian / Majlis Penerangan UMNO) berpeluang 3 kali ganda.
  - Nama ikut negeri (dipermudahkan): Dato' / Datuk. Awalan nama tidak berubah. Kad Anugerah & Gelaran menunjukkan 🌏 Gelaran Negeri Lain dan kemajuan.
- **10 pencapaian kerjaya baharu** (jumlah 15): Ketua Kerajaan Negeri, Perdana Menteri, Hatrik PRU, Raja PRK, Nakhoda Parti, Tokoh Seluruh Negara, Tun, Suara Rakyat (20 keluhan / isu), Penggubal Undang-undang (5 RUU lulus), Doktor Falsafah dan Jutawan Politik (RM 1 juta tanpa kes SPRM / siasatan aktif). Trofi berkunci menunjukkan bar kemajuan.
- Ujian unit baharu; `tools/ujian-gelaran.js` diperluas. Cache `nusa-v13.30`.

## v13.29 (2026-11-04)

- **Baiki besar (maklum balas di borang): ADUN ditanda "parti tidak membentuk kerajaan" walaupun kad kerusi menunjukkan parti memerintah** (contoh pemain: DUN Melaka BN 19/28, tetapi Ketua Menteri dan Lobi Portfolio dikunci).
  - Punca 1: menang **PRK** menyalin status kerajaan daripada kerusi lain pemain (atau "bukan kerajaan" jika tiada kerusi lain), bukan daripada kad kerusi. Kini status kerusi PRK ikut kad kerusi (Parlimen: kerajaan persekutuan; DUN: kerajaan negeri), termasuk kerusi yang dirampas.
  - Punca 2: simpanan yang melalui PRU sebelum v13.21 (status rawak).
  - **Pembaikan automatik** semasa dashboard dibuka: status ADUN (dan MP bukan Presiden) yang bercanggah dengan kad kerusi dibetulkan, dan Lobi Portfolio dibuka jika belum memegang jawatan kerajaan. PRN Sabah (BN ≥ 3 kerusi), Sarawak, kerusi negeri lain dan Presiden yang memilih pembangkang tidak diubah.
- Ujian unit baharu. Cache `nusa-v13.29`.

## v13.28 (2026-11-04)

- **Baiki (maklum balas di borang): elaun jawatan komuniti dan gaji GLC tidak dipapar dalam pratonton tukar bulan.** Wang memang dibayar setiap bulan, tetapi senarai "Pendapatan bulanan" hanya menunjukkan kerjaya, elaun YB, elaun kerajaan dan hartanah. Kini turut dipapar: **Elaun jawatan komuniti** (termasuk Lembaga Agensi Pendapatan Tinggi RM 6,000) dan **Gaji jawatan GLC**.
- Cache `nusa-v13.28`.

## v13.27 (2026-11-04)

- **Muzik latar UMNO**: cover orkestra lagu UMNO (`assets/audio/lagu-umno.mp3`, digunakan dengan kebenaran) menggantikan mars asli untuk pemain UMNO. Parti lain kekal dengan gubahan mars asli yang dijana pelayar.
- Service worker tidak lagi cuba menyimpan permintaan strim audio (Range / 206) dalam cache.
- Ujian pelayar baharu `tools/ujian-audio.js`. Cache `nusa-v13.27`.

## v13.26 (2026-11-04)

- **Carta hemisikal Fasa 2**, ikut mockup yang dipersetujui.
  - **Mod undian:** kad 🗳️ Undian (RUU / Bajet, Dewan Rakyat dan DUN) memaparkan carta Sokong / Atas pagar / Bantah dengan garis ambang; setiap lobi mengemas kini titik. Keputusan undian dipapar dengan carta Sokong / Bantah beranimasi. Undi Tidak Percaya: Setia / Goyah / Pembangkang.
  - **Perubahan kerusi semasa penggal** (modul baharu `js/kerusi-semasa.js`): PRK pemain dan PRK selepas letak jawatan kini menukar kiraan kerusi apabila kerusi bertukar tangan. PRK di kawasan lain (NPC) ⚠️: peluang 15% sebulan, penyandang kekal 70%, pemenang ikut Reputasi; tiada PRK dalam 12 bulan terakhir penggal atau semasa PRU, dan PRK NPC tidak boleh menukar kerajaan. Lencana "UMNO +1 · PH −1", titik berubah berkelip sekali, dan senarai 🔄 Perubahan kerusi semasa penggal.
  - **Sejarah PRU:** butang PRU lepas (sehingga 5) dengan perbandingan kerusi. PRU baharu diarkib dengan pecahan penuh; PRU lama dipapar dengan pembangkang satu blok.
  - Lompat parti tidak dimodelkan (Akta Anti Lompat Parti: kerusi dikosongkan dan muncul sebagai PRK).
- Ujian unit baharu; `tools/ujian-hemisikal.js` diperluas. Cache `nusa-v13.26`.

## v13.25 (2026-11-04)

- **Carta hemisikal Dewan (Fasa 1)**, ikut mockup yang dipersetujui. Di tab Dewan, bar kerusi mendatar diganti dengan separuh bulatan, satu titik untuk setiap kerusi (Dewan Rakyat 222 dan DUN negeri).
  - Warna: parti anda, rakan gabungan, bebas/lain, PH, PN. Pihak kerajaan di kiri, pembangkang di kanan, garis putus untuk majoriti mudah.
  - Kerusi anda ditonjolkan (titik bertepi kuning); ketik untuk melihat nama kerusi. Nama kerusi dan majoriti PRU dipapar di bawah carta.
  - Animasi isian sekali bagi setiap keputusan PRU (sekitar 2 saat), boleh dilangkau; dimatikan jika peranti meminta kurang gerakan.
  - Paparan sahaja: angka kerusi tidak berubah. Warna PN di carta ditukar kepada hijau tua supaya tidak sama dengan biru BN.
- Ujian pelayar baharu `tools/ujian-hemisikal.js`. Cache `nusa-v13.25`.

## v13.24 (2026-11-04)

- **Penjelasan kempen Pemilihan Pusat (maklum balas di borang: "Apakah fungsi ini?")**. Kad UMNO: Pemilihan & Lantikan kini ada nota ringkas: Jelajah +8% di satu Bahagian pilihan, Majlis Penerangan +3% di semua Bahagian dalam satu negeri, setiap satu sekali sebulan. Nota serupa di kad MCA (Jelajah sahaja). Angka tidak berubah. Cache `nusa-v13.24`.

## v13.23 (2026-11-04)

- **Selesaikan keluhan rakyat dengan dana peribadi (maklum balas di borang)**, ikut mockup yang dipersetujui. Pemain pembangkang yang hanya mendapat 40% peruntukan kini boleh menyelesaikan keluhan tanpa membawa usul ke mesyuarat.
  - 📮 Keluhan Rakyat (ADUN / Ahli Parlimen): butang **💰 Dana peribadi**, kos keluhan × 1.2, 1 AP, IP +15, akar umbi +3, Reputasi +1 ⚠️.
  - 📌 Isu Tempatan (semua pemain, termasuk Ahli Biasa): butang **💰 Selesai sendiri**, RM 600 / RM 1,000 / RM 1,800 ikut tahap isu, 1 AP, IP +10, akar umbi +2, Reputasi +1 ⚠️. Isu ditanda selesai "melalui dana peribadi".
  - Pemain pembangkang: akar umbi +1 tambahan. Had 2 kali sebulan (gabungan kedua-dua kad). Kos ikut tahap kesukaran seperti perbelanjaan lain.
- Ujian unit baharu dan `tools/ujian-dana.js` (pelayar). Cache `nusa-v13.23`.

## v13.22 (2026-11-04)

- **Ucapan Dasar Presiden (maklum balas di borang, 3 pemain)**, ikut mockup yang dipersetujui. Jika pemain ialah Presiden, usul Ucapan Dasar di Perhimpunan Agung (semua parti) kini menjadi **🎤 pilihan tema ucapan** (2 AP ⚠️), bukan sokong / bantah:
  - Perpaduan dan Pembangunan (Reputasi +3, hubungan gabungan +3); Ekonomi Rakyat (Reputasi +2, akar umbi +4, sentimen nasional +1); Kesinambungan dan Pembaharuan (Reputasi +2, sokongan perwakilan +5); Parti Dekat dengan Akar Umbi (Reputasi +1, akar umbi +6, Ketua Cawangan +3).
  - Berisiko: Serang Pembangkang (60% Reputasi +5; 40% Reputasi −3 dan krisis tular); Reformasi Dalaman (Reputasi +5, penentang +8, AJK −3) ⚠️.
  - Perwakilan mengundi sokongan: ≥ 50% diterima (kesan penuh, IP +20); < 50% kurang sambutan (Reputasi separuh, penentang +5) ⚠️.
  - Pemain bukan Presiden kekal sokong / bantah / berkecuali.
- Ujian unit baharu dan `tools/ujian-ucapan.js` (pelayar). Cache `nusa-v13.22`.

## v13.21 (2026-11-04)

- **Baiki besar (maklum balas di borang, beberapa pemain): status kerajaan/pembangkang tidak sama dengan kerusi yang dipaparkan.** Punca: dalam pelayar, `pru.js` memanggil modul anggaran kerusi dengan nama global yang salah (`MyPolitikPaparan`, sepatutnya `NusaPaparan`), jadi pembaikan v11.4 tidak pernah berjalan dalam permainan sebenar: status kerajaan kerusi pemain dilambung secara rawak, berasingan daripada kad Kerusi Parlimen / DUN. Kini status ikut anggaran kerusi yang sama dengan kad (ujian unit memastikan nama modul betul).
- **Presiden:** selepas rundingan kerajaan (PM / TPM / Kabinet / Pembangkang), status kerusi MP ikut keputusan rundingan dan kad kerusi dijana daripada keputusan itu. Sebelum ini Presiden boleh menjadi PM tetapi dengan peruntukan pembangkang. Jika layak menjadi MB, tetingkap Menteri Besar dibuka dahulu selepas memilih Kabinet (pilihan lobi portfolio biasa kekal).
- **Parti Sarawak (GPS)**: kerusi Parlimen kini dikira sebagai blok GPS (23 hingga 28 kerusi) dalam Kerajaan Perpaduan, jadi ahli parlimen GPS tidak lagi menjadi pembangkang secara rawak ⚠️ (andaian: GPS sentiasa dalam kerajaan persekutuan; PSB kekal pembangkang).
- Baiki: label kad Pencabar Utama ("Cawangan: …") dalam EN selepas nama NPC baharu v13.20.
- Ujian unit baharu. Cache `nusa-v13.21`.

## v13.20 (2026-10-31)

- **Satu senarai nama NPC (maklum balas di borang, baris 5)**, ikut mockup yang dipersetujui. Sebelum ini nama NPC dijana oleh 5 modul berasingan, jadi Ketua Bahagian dalam Struktur bukan orang yang dilawan dalam pemilihan, dan Struktur tidak berubah selepas pemilihan.
  - Daftar pemegang jawatan (`p.npc.nama`) dibaca oleh Struktur Organisasi, calon pemilihan, Pencabar Utama dan pencabar jawatan. Simpanan lama mengekalkan nama Struktur sedia ada.
  - Pemilihan parti: penyandang NPC dalam Struktur sentiasa bertanding (+5 kekuatan ⚠️); calon lain diambil daripada Naib, Timbalan dan AJK dalam Struktur. Pemenang (pemain atau NPC) terus dikemas kini dalam Struktur.
  - Kad baharu **📋 Lantikan: Kekalkan atau Ubah** (tab Tindakan) selepas menang Ketua Cawangan / Ketua Bahagian / Presiden (UMNO): Setiausaha, Bendahari dan Ketua Penerangan. Kekalkan: sokongan AJK +2 ⚠️; Ubah (pilih daripada 3 AJK): sokongan AJK −2, kesetiaan Ketua Cawangan +1 ⚠️. Yang belum dipilih dikekalkan pada akhir bulan (`js/npc.js`, `js/npc-ui.js`).
- **Nama NPC ikut kaum majoriti parti (maklum balas pengguna)**: sebelum ini semua parti selain parti Sarawak memakai nama Melayu. Kini MCA = nama Cina, MIC = nama India (a/l, a/p), PPP = kebanyakan India dengan sebahagian Cina dan Melayu ⚠️, PBRS = nama Kadazan-Dusun-Murut dengan sebahagian Cina ⚠️, SUPP = kebanyakan Cina dengan sebahagian Dayak ⚠️. UMNO kekal Melayu; PBB, PRS dan PDP kekal Melayu/Dayak. Terpakai pada Struktur, calon pemilihan, pencabar, Badan Perhubungan dan blok. Nama ialah gabungan rekaan.
- Ujian unit baharu dan `tools/ujian-npc.js` (pelayar). Cache `nusa-v13.20`.

## v13.19 (2026-10-30)

- **Letak jawatan parti (maklum balas pemain di borang, 2 kali: "Presiden, Ketua Bahagian, ADUN dan EXCO Kanan, stress melampau")**, ikut mockup yang dipersetujui.
  - Kad di tab Profil dinamakan semula **🏛️ Jawatan & Letak Jawatan**: jumlah beban Stress sebulan, bahagian **Jawatan parti** (setiap jawatan dengan beban Stress dan butang Letak Jawatan) dan bahagian Wakil rakyat & kerajaan (v13.12).
  - Kesan ⚠️: Stress −2 × beban jawatan serta-merta, beban bulanan hilang; Reputasi 0 (Cawangan), −1 (Bahagian), −2 (Pusat), −3 (Presiden). Pengganti NPC; boleh bertanding semula pada pemilihan seterusnya; tangga kerjaya kekal.
  - Presiden: Timbalan Presiden (NPC) menjadi Presiden. Jika pemain PM, PM kekal hingga PRU seterusnya dengan tekanan politik +10 ⚠️.
  - Dikunci semasa musim pemilihan parti (tahun pemilihan, bulan tetingkap dibuka) dan semasa PRU / PRK.
- Terjemahan EN, ujian unit dan ujian pelayar `tools/ujian-letak.js` dikemas kini. Cache `nusa-v13.19`.

## v13.18 (2026-10-30)

- **Baiki (maklum balas pemain, borang): tidak dapat mengimport watak dari fon ke laptop.** Import kod simpanan hanya ada dalam Menu di dalam permainan, jadi peranti baharu yang belum ada watak tidak boleh mengimport. Kini menu utama → **Simpanan permainan** ada bahagian **📲 Import watak dari peranti lain** (tampal kod NUSA1 atau pilih fail JSON, pratonton watak, kemudian terus ke dashboard).
- Baiki: maklum balas pemain sentiasa melaporkan versi "v13.7". Versi kini v13.18 dan ujian unit memastikan ia sama dengan versi cache.
- `tools/ujian-import.js` (pelayar). Cache `nusa-v13.18`.

## v13.17 (2026-10-30)

- **Baiki (maklum balas pemain): tidak boleh menjadi Menteri Besar walaupun BN menang besar di DUN (cth. Selangor 41/56) dan pemain Pengerusi Badan Perhubungan.** Punca: pemain yang bertanding Parlimen + DUN serentak dan menang kedua-duanya hanya mendapat lobi portfolio Parlimen, sedangkan tuntutan MB memerlukan lobi DUN. Kini MB / Ketua Menteri / Premier boleh dituntut dalam mana-mana tetingkap lobi selepas pilihan raya, asalkan pemain ADUN, partinya membentuk kerajaan negeri dan syarat lain dipenuhi.
- Presiden parti yang menjadi pembangkang di Parlimen tetapi partinya membentuk kerajaan negeri kini mendapat lobi kerajaan negeri (MB / EXCO).
- Senarai semak MB juga dipaparkan kepada Pengerusi Badan Perhubungan yang belum ADUN, dengan nota supaya bertanding kerusi DUN. Sebab penolakan lebih jelas ("Sudah memegang jawatan kerajaan", "Parti anda tidak membentuk kerajaan negeri").
- Ujian unit baharu. Cache `nusa-v13.17`.

## v13.16 (2026-10-30)

- **MCA & MIC Sabah**, ikut mockup yang dipersetujui (`js/sabah-bn.js`, `js/sabah-bn-ui.js`). Kedudukan kedua-dua parti di Sabah lemah selepas 2018: MCA kalah 4 kerusi DUN pada PRN 2020 dan 2 kerusi pada PRN 2025; MIC Sabah ada 25 cawangan dan tidak bertanding.
  - Pendaftaran: MCA dan MIC boleh memilih Sabah. MCA Sabah: 7 Bahagian ⚠️ (Kota Kinabalu, Sepanggar, Batu Sapi dan Parlimen yang mengandungi 6 DUN sasaran: Kudat, Penampang, Sandakan, Lahad Datu). MIC Sabah: 4 Bahagian (Kota Kinabalu, Sandakan, Lahad Datu/Silam, Tawau; Labuan ialah Wilayah Persekutuan), 25 Cawangan ⚠️. Ikut jadual PRN Sabah. Nota borang khas Sabah.
  - **Pemulihan Sabah** ⚠️: mula 20, susut 1 sebulan ke arah 20. Khidmat Masyarakat Bandar (1 AP, RM 1,000, +5), Jentera untuk calon BN Sabah (musim PRN; 2 AP, +6, hubungan gabungan +2). Selepas PRN: kalah −10, menang +15.
  - MCA Sabah ⚠️: kuota DUN 2 / 3 / 4 dan Parlimen 0 / 0 / 1 ikut Pemulihan (<50 / 50-69 / ≥70) daripada 6 DUN sasaran (Likas, Kapayan, Elopura, Karamunting, Tanjong Kapor, Segama). Kekuatan kerusi −12, berkurang 1 bagi setiap 10 Pemulihan melebihi 20. Lawan: Warisan, DAP, GRS.
  - MIC Sabah: tiada kuota kerusi. **Senator** ⚠️: selepas PRN Sabah, Ketua Bahagian ke atas dengan Pemulihan ≥ 60, peluang 30%; 36 bulan, IP +10 dan RM 2,000 sebulan, lencana "Senator".
  - Kad **MCA Sabah / MIC Sabah: Membina Semula** di tab Profil. Kad MCA/MIC menunjukkan kuota Sabah.
- Data MCA dan MIC dijana semula (`node tools/build-mca.js`, `node tools/build-mic.js`); salinan data tempatan PPP dan PBRS turut dijana (sebelum ini tertinggal).
- Baiki: teks "BN termasuk Friends of BN" dalam kad Kerusi Parlimen kini ada terjemahan EN.
- Terjemahan EN, ujian unit dan `tools/ujian-sabah-bn.js` (pelayar). Cache `nusa-v13.16`.

## v13.15 (2026-10-30)

- **Friends of BN sebagai NPC** (KIMMA, Makkal Sakti, IPF, MIUP), ikut mockup yang dipersetujui (`js/friends-bn.js`, `js/friends-bn-ui.js`). Parti rakan BN yang belum menjadi komponen penuh (berita Jan-Apr 2026); tidak boleh dimainkan dan tiada nama pemimpin sebenar. Logo daripada pengguna.
  - Panel BN di menu utama: baris cip "Friends of BN (rakan, bukan komponen)" yang tidak boleh diklik.
  - Rundingan kerusi PRU ⚠️: 3 kerusi Parlimen (5 jika diterima sebagai komponen), tidak pernah kerusi pemain; dipaparkan di tab Pemilihan. Kerusi yang dimenangi dikira dalam kerusi BN (kad Kerusi Parlimen).
  - Kempen ⚠️: "Jemput Friends of BN berkempen" (calon BN, kerusi dengan pengundi India 10% ke atas): 1 AP, sokongan +2%, sekali setiap kempen.
  - Majlis Tertinggi BN ⚠️: setiap Januari, Presiden parti komponen BN mengundi Sokong / Tolak / Berkecuali. Peluang diterima 25% asas, +20% jika menyokong, −15% jika menolak. Sokong: hubungan gabungan +3 dan sokongan pengundi India +1% pada PRU seterusnya; Tolak: hubungan gabungan −3. Tidak dijawab = berkecuali. Pemain bukan Presiden: berita sahaja.
  - MIC: kuota kerusi tidak berubah; jika Friends of BN diterima, hubungan gabungan MIC −5 sekali ⚠️.
- Terjemahan EN, ujian unit dan `tools/ujian-fbn.js` (pelayar). Cache `nusa-v13.15`.

## v13.14 (2026-10-30)

- **Baiki (maklum balas pemain): kad Laluan Kerjaya (Sayap) di borang pendaftaran tidak bergaya.** Gaya kad sayap terpadam secara tidak sengaja dalam v13.0, jadi pilihan sayap kelihatan seperti senarai radio mentah yang bercampur. Gaya kad dipulihkan (grid 2 lajur di telefon, 4 di desktop), termasuk peraturan `[hidden]` untuk medan borang. Senarai sayap ikut parti tidak berubah (cth. PBB, MCA, PBRS: Utama, Pemuda, Wanita sahaja).
- **Baiki (maklum balas pemain): bar kerusi di tab DUN / Dewan berlabel "BN" untuk pemain Sarawak.** Kini berlabel GPS (DUN Sarawak) atau Perpaduan (Dewan Rakyat, parti Sarawak), sama dengan kad Kerusi DUN di tab Mesyuarat. Jika gabungan pemain kalah, ringkasan menulis "GPS (pembangkang)", bukan "Kerajaan (GPS)".
- Ujian pelayar PBB menyemak kedua-dua pembaikan. Cache `nusa-v13.14`.

## v13.13 (2026-10-30)

- **Gelaran (maklum balas pemain):** ikut mockup "Gelaran & Pendidikan" yang dipersetujui (`js/gelaran.js`).
  - Gelaran persekutuan pemain kini dieja **Datuk** (bukan Dato'), seperti dipinta pengguna.
  - **Tun** ⚠️: sudah Tan Sri, pernah Perdana Menteri sekurang-kurangnya 36 bulan (jumlah), Integriti ≥ 75, tiada hukuman disiplin. Reputasi +3.
  - **Gelaran negeri** ⚠️ daripada negeri cawangan: tahap 1 (ADUN / EXCO 36 bulan, Integriti ≥ 60) dan tahap 2 (MB / KM 36 bulan, Integriti ≥ 70). Dato' / Dato' Seri; Pahang Dato' Sri; Melaka dan Pulau Pinang Datuk / Datuk Seri; Sabah Datuk / Datuk Seri Panglima. Sarawak 4 tahap: Datuk → Datuk Amar (Menteri Kanan / Premier 36 bulan) → **Datuk Patinggi** (Premier 24 bulan) → Pehin Sri (Premier 60 bulan). Reputasi +2 setiap satu.
  - Awalan nama: persekutuan → negeri → Dr. (cth. "Tan Sri Dato' Seri Dr.", "Tun Dr."). Datuk persekutuan tidak diulang jika ada gelaran negeri; di Sarawak Datuk Patinggi / Pehin Sri didahulukan.
- **Pendidikan (baharu, `js/pendidikan.js`):**
  - Medan **Pendidikan tertinggi** semasa mendaftar (SPM, Diploma, Ijazah Sarjana Muda, Sarjana, PhD); simpanan lama = Ijazah Sarjana Muda ⚠️.
  - Kad **🎓 Pendidikan** di tab Profil: sambung belajar separuh masa ⚠️ (Diploma RM 8,000 / 18 bulan; Ijazah RM 20,000 / 36 bulan; Sarjana RM 25,000 / 24 bulan; PhD RM 40,000 / 36 bulan). AP bulanan −1 dan Stress +2 sebulan; boleh ditangguh (yuran tidak dipulangkan).
  - Kesan bila tamat: Reputasi +1 / +1 / +2 / +3; peluang lobi portfolio +2% (Ijazah), +4% (Sarjana), +6% (PhD). PhD sahaja memberi awalan **"Dr."**.
  - **Doktor Kehormat** selepas 24 bulan sebagai Menteri / MB / TPM / PM: Reputasi +1, tanpa awalan "Dr.".
- Kad Anugerah & Gelaran (tab Tindakan) dan Rumusan Kerjaya menyenaraikan gelaran negeri, Tun dan pendidikan. Terjemahan EN, 3 ujian unit dan `tools/ujian-gelaran.js` (pelayar). Cache `nusa-v13.13`.

## v13.12 (2026-10-30)

- **Letak Jawatan (maklum balas pemain):** pemain kini boleh melepaskan kerusi atau jawatan kerajaan tanpa bersara, contohnya untuk Pindah Cawangan. Ikut mockup yang dipersetujui (`js/letak.js`, `js/letak-ui.js`).
  - Kad baharu **🏛️ Wakil Rakyat & Kerajaan** di tab Profil: setiap kerusi MP / ADUN dan jawatan kerajaan, masing-masing dengan butang Letak Jawatan dan skrin pengesahan. Dikunci semasa PRU / PRN atau PRK.
  - Letak jawatan kerajaan (Menteri / EXCO / MB / TPM / PM): kerusi kekal, elaun dan CDF tamat, Reputasi −2, tidak boleh dilobi untuk jawatan kerajaan selama 6 bulan ⚠️. Jika PM, TPM (NPC) mengambil alih.
  - Letak kerusi MP / ADUN: Reputasi −3, akar umbi −5 ⚠️. Jawatan yang bergantung pada kerusi itu turut tamat (MP → jawatan persekutuan; ADUN → EXCO / MB / Menteri Negeri). PRK bulan depan dengan calon parti (NPC); jika parti kalah, Reputasi −3 lagi ⚠️. Tiada PRK jika 12 bulan atau kurang sebelum PRU / PRN yang mempertandingkan kerusi itu.
  - Peluang calon parti dalam PRK ⚠️: 55% + (Reputasi − 50) × 0.8% + sentimen nasional × 1.2%, antara 20% dan 85%.
  - Selepas tiada kerusi dan jawatan kerajaan, syarat Pindah Cawangan "tiada kerusi / jawatan" dipenuhi (syarat lain kekal).
- **Syarat Menteri Besar dipaparkan (maklum balas pemain "tak boleh jadi MB"):** kad **👑 Menteri Besar / Ketua Menteri / Premier** dalam tab Tindakan untuk setiap ADUN, dengan senarai semak ✅/⛔ (ADUN di negeri ini, parti / gabungan membentuk kerajaan negeri, Pengerusi Badan Perhubungan Negeri atau Presiden PBB) dan cara peluang dikira.
- Terjemahan EN, 2 ujian unit dan `tools/ujian-letak.js` (pelayar). Cache `nusa-v13.12`.

## v13.11 (2026-10-30)

- **Rundingan PM selepas PRU (maklum balas pemain):** parti yang menang banyak kerusi tetapi memerlukan rakan gabungan kerap hanya mendapat TPM, kerana peluang PM sekitar 63% walaupun parti itu jauh lebih besar daripada rakan. Kini, jika parti pemain ialah parti terbesar dalam gabungan, peluang PM = 65% + (bahagian kerusi dalam gabungan − 50%) × 1.5, campur hubungan gabungan dan reputasi, maksimum 97% (cth. 60% → 80%, 70% → 95%). Parti yang lebih kecil daripada rakan kekal dengan formula asal. Mesej kegagalan kini menyebut peluang yang tidak dicapai.

## v13.10 (2026-10-30)

- **Baiki (maklum balas pemain): halaman tidak boleh digesel kembali ke kanan di telefon.** Lencana jawatan yang panjang (cth. "Menteri Pembangunan Sosial & Perbandaran Sarawak") tidak dibalut, jadi seluruh halaman melebar melebihi skrin. Lencana kini dibalut ke baris seterusnya, dan halaman tidak lagi boleh tergelincir ke sisi.

## v13.9 (2026-10-30)

- **PRN Sabah**: kerusi DUN Sabah dipertandingkan dalam PRN berasingan daripada PRU, untuk semua pemain di Sabah (UMNO Sabah dan PBRS), mengikut mockup yang dipersetujui (`js/sabah.js`).
  - Jadual ⚠️: PRN Sabah November 2030 (PRN terakhir 29 November 2025), PRU Mac 2031, kemudian setiap 5 tahun. DUN dalam PRN sahaja, Parlimen dalam PRU sahaja; status ADUN kekal semasa PRU dan status MP kekal semasa PRN. Simpanan lama yang sudah melepasi PRU meneruskan PRU sedia ada dahulu.
  - Keputusan PRN memaparkan anggaran 73 DUN (GRS, Warisan, BN, UPKO, lain-lain); kerajaan negeri diketuai GRS, dan BN menyertainya jika menang sekurang-kurangnya 3 kerusi ⚠️. Tiada keputusan nasional dalam PRN.
- **PBRS (Parti Bersatu Rakyat Sabah) boleh dimainkan dalam mod ringan.** Logo daripada pengguna.
  - Kawasan ⚠️: 7 kawasan Parlimen pedalaman Sabah (Kota Marudu, Tuaran, Penampang, Ranau, Keningau, Tenom, Pensiangan; 20 DUN). Cawangan = Daerah Mengundi, 30 hingga 150 ahli (`node tools/build-pbrs.js`). Sayap Pemuda dan Wanita. Takwim ⚠️ bulan 3/5/9; pemilihan setiap 3 tahun dari 2026.
  - Kuota BN ⚠️: Parlimen Pensiangan; DUN Sook dan Bingkor.
  - **Dua Gabungan: BN & GRS**: Kesetiaan BN (mula 60) dan Muhibah GRS (mula 45). Lobi BN Sabah (2 AP, RM 1,500, +6), Majlis Muhibah GRS (1 AP, RM 800, +6, BN −2), Kempen Hak Orang Asal & MA63 (1 AP, akar umbi +5). Rundingan 12 bulan sebelum PRN: Kesetiaan BN ≥ 70 → kuota DUN +1 (Nabawan), < 35 → −1 (Sook sahaja). Muhibah GRS < 50 → GRS bertanding juga (3 penjuru, kekuatan kerusi −8).
  - Kad **🌾 PBRS: Dua Gabungan BN & GRS** di tab Profil, PBRS dalam panel BN menu utama (5 parti), langkah tutorial, terjemahan EN, 2 ujian unit dan `tools/ujian-pbrs.js` (pelayar). `PARTI=PBRS node tools/simulasi.js` disokong.

## v13.8 (2026-10-30)

- **PPP (Parti Progresif Penduduk / myPPP) boleh dimainkan dalam mod ringan**, mengikut mockup yang dipersetujui. Perlembagaan PPP tidak tersedia, jadi PPP menggunakan enjin yang sama seperti MIC (Cawangan, Bahagian = kawasan Parlimen, Pusat) tanpa peraturan perlembagaan khas. Logo daripada pengguna.
  - Kawasan ⚠️: 39 kawasan Parlimen Semenanjung yang campuran (tiada kaum melebihi 60%; Perak 10, Johor 10, Selangor 7, KL 6, P. Pinang 3, N. Sembilan 2, Melaka 1). Cawangan = Daerah Mengundi, 27 hingga 120 ahli (`node tools/build-ppp.js`).
  - Istilah: Majlis Tertinggi (MT), Perhimpunan Agung PPP, Wisma PPP. Sayap Pemuda, Wanita, Puteri dan Putera (bawah 30 ⚠️). Takwim ⚠️ bulan 3/5/9; pemilihan setiap 3 tahun dari 2027.
  - **Tuntut Kerusi BN**: tiada kerusi tetap; Pengaruh dalam BN (awal 20) melalui Lobi pimpinan BN (2 AP, RM 2,000, +6; Ketua Bahagian ke atas) dan Jentera untuk calon BN (musim PRU; +10 jika calon BN menang, +3 jika kalah). Rundingan 12 bulan sebelum PRU: Parlimen = Pengaruh − 30 (maks 60%), DUN = Pengaruh − 15 (maks 75%).
  - **Krisis Kepimpinan & ROS**: peluang 15% dalam tahun pemilihan; sokong Presiden, sokong pencabar atau berkecuali; 20% berlarutan menjadi pembekuan ROS 6 bulan (tiada mesyuarat, pemilihan atau Tuntut Kerusi BN), rayuan ke Kementerian Dalam Negeri (1 AP, 60%).
  - Kad **⭐ PPP: Tuntut Kerusi BN** di tab Profil, PPP dalam panel BN menu utama (4 parti), langkah tutorial, terjemahan EN, 2 ujian unit dan `tools/ujian-ppp.js` (pelayar). `PARTI=PPP node tools/simulasi.js` disokong.
  - Logo PBRS disimpan untuk fasa seterusnya (perlu PRN Sabah).

## v13.7 (2026-10-30)

- **Butang Maklum balas tanpa nama** ke Google Form: baris ke-4 pada kertas undi di menu utama dan butang "💬 Hantar Maklum Balas (tanpa nama)" dalam Menu dashboard. Skrin pengesahan menerangkan bahawa borang dibuka dalam tab baharu, tanpa akaun dan tanpa emel. Soalan "Maklumat permainan" diisi automatik (versi, parti, tahun dan bulan, jawatan, bahasa, jenis peranti); nama watak dan simpanan tidak dihantar. Pautan dalam `js/maklumbalas.js` (CONFIG.URL, CONFIG.ENTRY); butang disembunyikan jika pautan kosong. Terjemahan EN dan ujian pelayar `tools/ujian-maklumbalas.js`.

## v13.6 (2026-10-29)

- **Menu utama: parti disusun ikut gabungan.** Tujuh butang parti diganti dengan dua butang gabungan, **BN** (Barisan Nasional · 3 parti) dan **GPS** (Gabungan Parti Sarawak · 4 parti), dengan logo gabungan daripada pengguna (`assets/images/logo-bn.png`, `logo-gps.png`). Tekan gabungan untuk membuka panel partinya (BN: UMNO, MCA, MIC; GPS: PBB, PRS, SUPP, PDP); satu panel pada satu masa, tekan semula untuk menutup. Cip parti terus ke pendaftaran seperti dahulu. Terjemahan EN dan ujian pelayar baharu `tools/ujian-gabungan.js`.

## v13.5 (2026-10-29)

- **Fasa B: mekanik pemilihan UMNO ikut Perlembagaan UMNO 2025**, mengikut mockup yang dipersetujui. Berkuat kuasa untuk UMNO sahaja; MCA, MIC dan parti Sarawak mengekalkan peraturan sendiri.
  - **Takwim baharu** (Fasal 14.3, 17.3): Cawangan dan sayap Cawangan bulan 4-5, Mesyuarat Perwakilan Bahagian dan sayap bulan 6, antara musim bulan 7-8, PAU bulan 9, Pasca-PAU bulan 10-12. Teks permainan, tutorial, legenda takwim dan peta penukaran bulan MCA, MIC dan PBB (js/parti.js) dikemas kini.
  - **Pemilihan Pusat di 191 Bahagian** (Fasal 9.3, 9.4, 14.5.4): Presiden, Timbalan Presiden, 3 Naib Presiden dan MKT diundi dalam Mesyuarat Perwakilan Bahagian bulan 6; Ketua, Naib Ketua dan AJK sayap Pusat diundi dalam Mesyuarat Perwakilan sayap Bahagian. PAU tiada undi jawatan. Calon tidak perlu lagi menjadi wakil ke PAU (syarat Fasal 9.5 kekal). ⚠️ Pengundi = 70 + 6 bagi setiap Daerah Mengundi setiap Bahagian, jumlah 54,536 (`node tools/build-umno.js`).
  - **Jelajah Bahagian** (2 AP, RM 2,000, +8% satu Bahagian) dan **Majlis Penerangan Badan Perhubungan** (1 AP, RM 500, +3% semua Bahagian satu negeri), perlu Ketua Bahagian atau lebih.
  - **Tangguh pemilihan** (Fasal 10.16), automatik: jika PRU dijangka dalam 12 bulan selepas musim biasa dan pemilihan sudah diadakan dalam penggal Parlimen semasa. Musim khas selepas PRU (Cawangan PRU + 2, Bahagian dan Pusat PRU + 4, PAU PRU + 6), kitaran 3 tahun bermula semula; penggal pemegang jawatan dilanjutkan. Pengaman: jika PRU tidak berlaku, musim biasa diadakan tahun berikutnya.
  - **Kuasa lantikan** sekali setiap penggal: Ketua Cawangan / Ketua Bahagian (penyokong setia, wakil semua puak, pelapis muda bagi Bahagian) dan Presiden (penyokong setia atau pencabar dalaman); **mohon lantikan** Presiden (Ahli MKT, Setiausaha Agung, Bendahari Agung, Ketua Penerangan) dengan peluang kedekatan × 0.8.
  - **Perhimpunan Agung Khas** (Fasal 8.5, 9.12) apabila sokongan perwakilan Bahagian Presiden di bawah 25%.
  - **Tempoh Pemilihan** Tataetika (Perkara 2.1.2): 6 bulan sebelum musim Cawangan hingga 6 bulan selepas undi Pusat; Jamuan Mesyuarat risiko ×1.5 dan Lobi Ketua Bahagian menjadi zon kelabu (Perkara 5.5, 5.6).
  - Kad baharu **🗳️ UMNO: Pemilihan & Lantikan** di tab Profil dan banner kitaran pemilihan di tab Pemilihan, dengan terjemahan EN.
  - **Simpanan lama** yang berada di tengah musim (bulan 4-9) semasa kemas kini meneruskan takwim lama sehingga hujung tahun.
  - Ujian baharu: 3 ujian unit (tools/ujian.js) dan `tools/ujian-umno.js` (pelayar).

## v13.4 (2026-10-29)

- **Fasa A: struktur UMNO ikut Perlembagaan UMNO 2025** (buku Perlembagaan, Peraturan Persidangan, Peraturan Wanita, Pemuda, Puteri dan Tataetika), mengikut mockup yang dipersetujui.
  - Cawangan: "Naib Ketua Cawangan" menjadi **Timbalan Ketua Cawangan** (Fasal 18.1.2; simpanan lama ditukar automatik); AJK Cawangan dipilih 7 → **15** (18.1.7).
  - Bahagian: AJK Bahagian dipilih 15 → **20** (15.1.7); Ketua Wanita, Pemuda dan Puteri Bahagian dipaparkan sebagai Naib Ketua Bahagian ex-officio (15.1.3).
  - AJK sayap dipilih: Cawangan 5 → **7**, Bahagian 10 → **15**, Pusat 15 → **20** (Peraturan sayap 17.1.7, 12.3.7, 5.1.7).
  - Calon pesaing ditambah bagi jawatan AJK supaya peluang menang kekal (cth. AJK Cawangan 15 kerusi / 24 calon).
  - **Ketua Wanita Pusat bertaraf Timbalan Presiden** (pangkat 11) dan **Ketua Pemuda/Puteri Pusat ialah Naib Presiden** (pangkat 10) (Fasal 9.2.2.2, 9.2.3, 9.4).
  - Struktur Organisasi: pegawai lantikan (Setiausaha, Bendahari, Ketua Penerangan) dan bilangan AJK lantikan (Cawangan 6, Bahagian 12, MKT 13; sayap 3/3/5) sebagai NPC.
  - Had umur sayap: jawatan sayap kekal sehingga tamat penggal selepas melepasi had umur; **Ketua Puteri Malaysia boleh mempertahankan jawatan sehingga umur 40** (Peraturan Puteri 4.2.1).
  - Menu Perlembagaan: 16 Fasal (tambah 4, 5, 7, 9, 10, 12, 15, 18, 21, 25) dan **tab baharu** Peraturan Persidangan, Wanita UMNO, Pemuda UMNO, Puteri UMNO dan Tataetika Ahli, dengan terjemahan EN.
  - Bilangan kerusi baharu terpakai kepada semua parti yang menggunakan enjin yang sama (MCA, MIC dan parti Sarawak).

## v13.3 (2026-10-29)

- **MIC boleh dimainkan (mod penuh)**, berdasarkan Perlembagaan MIC (diterima Perhimpunan Agung ke-71 pada 24-9-2017, berkuat kuasa 18-4-2018) dan mockup MIC yang dipersetujui. Logo daripada pengguna.
  - Kawasan: semua 165 kawasan Parlimen Semenanjung (data/mic-semenanjung.csv: 165 Bahagian, 445 DUN, 6,103 Cawangan; jana semula dengan `node tools/build-mic.js`). Ahli Cawangan = pemilih × India% × 8%, antara 60 dan 200 (Perkara 17.12).
  - Kuota BN: 10 Parlimen dan 20 DUN ikut peratus India (andaian); notis dalam/luar kuota pada skrin pendaftaran.
  - Istilah: Pengerusi Cawangan/Bahagian, Jawatankuasa Kerja Pusat (CWC), Mesyuarat Agung Tahunan Cawangan, Persidangan Perwakilan Bahagian, Kongres Negeri, Perhimpunan Agung MIC, Menara Manickavasagam.
  - Takwim: Cawangan bulan 3, Bahagian bulan 5, Kongres Negeri bulan 7, Perhimpunan Agung bulan 9 (andaian); pemilihan setiap 3 tahun bermula 2027.
  - **Sayap Putera baharu** (lelaki bawah 30; MIC sahaja), bertukar ke Pemuda pada umur 30. MIC juga ada Puteri.
  - Syarat: semua jawatan Bahagian dan Pusat perlu **sedang Pengerusi Cawangan**; 5 tahun keahlian (Bahagian, CWC, Naib Presiden), 10 tahun (Timbalan Presiden, Presiden); Pengerusi Bahagian perlu 3 tahun AJK Cawangan dan dihadkan 3 penggal berturut-turut; Presiden perlu 3 penggal Pengerusi Cawangan, 2 penggal CWC dan 250 penamaan, had 3 penggal.
  - Pemilihan Pusat oleh pegawai Cawangan (10 setiap Cawangan + CWC, sekitar 61,090 pengundi); **Rangkaian Pengerusi Cawangan** (2 AP, RM 1,500, +8%); **lantik pegawai Cawangan** (setia atau pencabar).
  - **Kongres Negeri** (bulan 7 tahun pemilihan) dan lantikan Presiden (Setiausaha Agung, Bendahari Agung, Ketua Penerangan, Ahli CWC, Pengerusi Kongres Negeri).
  - Peraturan: tidak hadir 3 mesyuarat (Perkara 37.4, 85); gantung 6 bulan oleh Presiden selepas sidang media silap cakap jika kedekatan rendah, rayuan ke CWC (Perkara 61); Perhimpunan Agung Luar Biasa (73.1); yuran RM 4 pada bulan 11 (12, 15.5); amaran Cawangan mati (18); sumbangan wakil rakyat RM 500 (94); tiada Pindah Cawangan dalam tahun pemilihan (10.5).
  - Perlembagaan MIC dalam menu (13 Perkara, ringkasan), langkah tutorial, terjemahan EN.

## v13.2 (2026-10-29)

- **MCA dibuka di semua 165 kawasan Parlimen Semenanjung** (sebelum ini 61 kawasan dengan pengundi Cina 25% ke atas), lebih dekat dengan struktur sebenar MCA. Peratus Cina kini menentukan kesukaran, bukan kelayakan mendaftar.
  - data/mca-semenanjung.csv: 165 Bahagian, 445 DUN, 6,103 Cawangan (Daerah Mengundi). Formula ahli kekal (pemilih × Cina% × 7%, minimum 50).
  - Kuota kerusi BN kekal 40 Parlimen dan 90 DUN ikut peratus Cina. Kawasan lain ditanda di luar kuota, dan skrin pendaftaran memberi notis sebaik Bahagian dipilih.
  - Pemilihan Pusat: perwakilan setiap Bahagian ikut saiz keahlian (ahli / 150, antara 5 dan 30; andaian), jumlah sekitar 2,834. Bahagian kecil kurang berpengaruh; senarai Jelajah Bahagian memaparkan bilangan wakil.
  - Sabah dan Sarawak masih tidak termasuk.

## v13.1 (2026-10-29)

- **MCA boleh dimainkan (mod penuh)**, berdasarkan Perlembagaan MCA (pindaan sehingga 1-12-2019) dan mockup v13 yang dipersetujui. Logo daripada pengguna.
  - Kawasan operasi: 61 kawasan Parlimen Semenanjung dengan pengundi Cina 25% ke atas; Bahagian = kawasan Parlimen, Cawangan = Daerah Mengundi sebenar (data/mca-semenanjung.csv, 2,163 Cawangan; jana semula dengan `node tools/build-mca.js`). Bilangan ahli ialah anggaran (minimum 50, Perkara 92).
  - Istilah MCA: Pengerusi Cawangan/Bahagian, Jawatankuasa Pusat (JKP), Perhimpunan Cawangan/Bahagian, Perhimpunan Agung MCA, Jawatankuasa Perhubungan Negeri; sayap Pemuda dan Wanita sahaja.
  - Takwim: Perhimpunan Cawangan bulan 4, Bahagian bulan 6, Perhimpunan Agung bulan 8. **Pemilihan parti selepas setiap PRU** (paling lewat 6 bulan selepas PRU atau 36 bulan selepas pemilihan lalu; Perkara 167).
  - Pemilihan Pusat oleh perwakilan Bahagian seluruh negara (61 × 30 = 1,830 pengundi; Perkara 21) dengan tindakan **Jelajah Bahagian** (2 AP, RM 2,000, +8%); 4 Naib Presiden dipilih.
  - **Lantikan Presiden**: Setiausaha Agung, Bendahari Agung, Setiausaha Organisasi Kebangsaan, Ahli JKP lantikan (peluang ikut kedekatan dengan Presiden); pemain Presiden memilih Setiausaha Agung (penyokong setia atau pencabar dalaman).
  - Peraturan: had Presiden 9 tahun (Perkara 21A); 3 tahun keahlian untuk semua pertandingan dan PRU/PRN (Perkara 120); tidak hadir 3 mesyuarat (3 bulan tanpa tindakan) = hilang kerusi kecuali rayuan 1 AP, 70% (Perkara 157); usul pecat 2/3 apabila akar umbi bawah 30% (Perkara 75, 101); Mesyuarat Agung Luar Biasa apabila sokongan AJK Presiden bawah 35 (Perkara 30); sumbangan bulanan wakil rakyat RM 500 (Perkara 142).
  - PRU/PRN: kuota MCA dalam BN 40 Parlimen dan 90 DUN (disusun ikut peratus Cina); kerusi Cina sangat tinggi lebih sukar.
  - Perlembagaan MCA (ringkasan 12 Perkara, BM dan EN) dalam menu; peta, Pindah Cawangan dan tutorial menggunakan data MCA.
- Penjenamaan parti kini memulihkan teks asal dengan tepat apabila parti ditukar (termasuk tukar terus antara dua parti bukan UMNO).

## v13.0 (2026-10-29)

Penambahbaikan daripada analisis penuh repo.

- **Skrin kempen lebih ringkas di telefon:** butang tindakan kempen kini terus di bawah meter kempen. Panel Kaji Selidik dan Bilik Gerakan dipindah ke bawah dan tertutup secara lalai, dengan ringkasan satu baris (status kerusi, undi anda, atas pagar; tenaga, keletihan, zon dikuasai lawan). Pilihan buka/tutup diingati sepanjang sesi. Butang tindakan pertama naik dari kira-kira 2,930 px ke 1,480 px pada skrin 375 px.
- **Tutorial:** tiga langkah baharu (Kaji Selidik & Bilik Gerakan, Krisis Tular & Pertahanan Digital, Jemaah Menteri & Isu Semasa) dan topik Codex "Kempen, Krisis Tular & Kabinet", dalam BM dan EN. Ayat lapuk tentang peluang kerajaan negeri bagi parti GPS dibetulkan (kini ikut kerusi GPS, v12.6).
- **README:** parti Sarawak, takwim PBB, senarai modul baharu dan semua fail ujian.
- **Fon seragam:** index dan dashboard kini guna fon tempatan Plus Jakarta Sans (assets/fonts). Pautan Google Fonts dibuang, jadi tiada lagi permintaan ke pelayan luar untuk fon dan dashboard tidak lagi jatuh ke fon sistem.
- **Kamus terjemahan:** 109 entri berganda yang tidak pernah dipakai dibuang (entri pertama sentiasa diutamakan; terjemahan yang dipaparkan tidak berubah, disahkan pada 3,629 kunci).
- Fail sisa dibuang: k_daftar.png, k_modal.png, geo-demo.html.

## v12.9 (2026-10-29)

- **Krisis Tular & Pertahanan Digital** (js/tular.js, js/tular-ui.js, baharu). 6 senario fitnah rekaan (video disunting, dokumen palsu, petikan separuh, akaun palsu, gambar lama, fitnah keluarga), keterukan 1 hingga 3.
- Krisis muncul bulanan bagi pemegang jawatan atau wakil rakyat (peluang 10%, naik dengan persepsi negatif dan etika buruk, turun dengan pertahanan digital; jeda 3 bulan), atau sekali semasa kempen PRU/PRN (6% sehari). Popup muncul serta-merta; kad di tab Tindakan.
- Tindak balas: Kontra-Naratif (RM 3,000 × keterukan, atau dana kempen RM 1,500 × keterukan; berjaya 65% + pertahanan × 0.3%), Sidang Media Terbuka (1 AP; berjaya 45% + Integriti × 0.4%; silap cakap memburukkan), Diam (persepsi negatif +8 × keterukan, Sokongan Belia −6 × keterukan, sokongan pengundi −2 × keterukan semasa kempen). Tidak dijawab sebelum bulan depan = Diam. Krisis kempen yang belum dijawab menjejas sokongan pengundi setiap hari.
- Pertahanan digital (`cyberDefenseScore`, mula 20, susut 2 sebulan) mengurangkan kerosakan sehingga separuh; dilatih dengan RM 3,000 (+10, jeda 2 bulan) atau naik +5 bila kontra-naratif berjaya.
- Disambung kepada meter sedia ada: `publicPerception` = 100 − Persepsi Negatif, pengundi muda = Sokongan Belia (js/media.js).

## v12.8 (2026-10-29)

- **Bilik Gerakan (War Room)** (js/warroom.js, baharu): panel dalam kad kempen. Tenaga jentera (`partyMachineryPoints` = Tenaga jentera sedia ada) dan dana operasi (`campaignBudget` = Dana kempen) digunakan untuk menghantar jentera ke 5 zon kawasan bertanding: DM terbesar bagi kerusi DUN, DUN bagi kerusi Parlimen (nama sebenar daripada data peta atau data parti Sarawak; nama generik jika data tidak dapat dimuat).
- Setiap zon ada kehadiran jentera kita berbanding lawan (`machineryPresence`), tahap tentangan (`hotspotLevel`: Rendah, Sederhana, Tinggi) dan sokongan tempatan (`localSupport`). Hantar jentera: −12 tenaga, −RM 1,200, kehadiran +20, maks 2 kali sehari.
- Pertempuran jentera setiap hari: sokongan zon berubah (kehadiran − paras asal zon) × 0.05; zon Sederhana/Tinggi diserang lawan (sokongan zon −0.1 × tahap) kecuali kehadiran 60% ke atas (serangan ditangkis). Kesan berwajaran zon masuk ke sokongan pengundi keseluruhan, jadi War Room mengubah keputusan.
- Keletihan kempen (burnout): +20 jika jentera dihantar ketika tenaga tidak cukup, +6 sehari jika tenaga bawah 20, −4 sehari jika tenaga 50 ke atas, −15 dengan Rehat. Keberkesanan kempen = 1 − keletihan × 0.5.

## v12.7 (2026-10-29)

- **Kaji Selidik Pilihan Raya** (js/polling.js, baharu): panel dalam kad kempen PRU/PRN. Menunjukkan unjuran undi (`projectedVoteShare`), status kerusi (`seatStatus`: Selamat, Marginal/Sengit, Ketinggalan), pengundi atas pagar (`undecidedVoters`), bar tinjauan hari ini, Swing sejak hari pertama, graf harian dan kecenderungan mengikut demografi (Bandar, Luar Bandar/Pedalaman, Belia, Atas Pagar).
- Unjuran diambil daripada formula keputusan sebenar tanpa unsur rawak; status ikut margin ralat (2 + 0.15 × atas pagar). Atas pagar bermula 22-30% ikut profil kawasan, berkurang dengan manifesto yang kena isu tempatan, jentera tinggi, setiap tindakan kempen (× pengganda kawasan) dan 0.5% sehari.
- Amaran khas (toast) apabila kerusi Marginal/Sengit, sekali sehari, supaya pemain menumpukan sumber sebelum Hari Mengundi.
- Badan tinjauan ialah rekaan (Pusat Kajian Pendapat Nusa). Semua angka ialah andaian permainan.

## v12.6 (2026-10-29)

- **Pepijat: parti rakan GPS (SUPP, PRS, PDP) dan PBB menang DUN tetapi ditanda "bukan kerajaan".** Status kerajaan negeri bagi DUN Sarawak dahulu ditentukan oleh lambungan rawak berasingan (peluang 60-90%), jadi 10-40% pemain yang menang menjadi pembangkang dan Lobi Portfolio tidak dibuka, walaupun GPS memegang 70+ daripada 82 kerusi. Kini status ikut kerusi GPS yang dipaparkan (sama seperti pembetulan v11.4 untuk UMNO). PSB kekal pembangkang.
- Simpanan lama yang tersekat dibaiki automatik semasa dashboard dibuka: status ADUN ditukar kepada kerajaan dan Lobi Portfolio DUN dibuka semula (jika belum memegang jawatan kerajaan).
- Kad keputusan pilihan raya: semua parti Sarawak kini disebut "Menteri Negeri Sarawak" (dahulu SUPP/PRS/PDP tertulis "EXCO Negeri").

## v12.5 (2026-10-28)

- **Garis sempadan DUN dalam Peta PDM / Lokaliti kini mengikut sempadan Daerah Mengundi dengan tepat** (semua negeri, UMNO dan parti Sarawak). Dahulu garis DUN dilukis daripada poligon data/dun.json yang dipermudah secara berasingan (dan bagi Sarawak teranjak kira-kira 7 unit), jadi garis "lari" daripada peta. Kini garis diterbitkan daripada tepi poligon DM sendiri (tepi yang bersempadan dengan DUN lain atau laut), serpihan kecil dibuang, dan hasil dicache bagi setiap Bahagian.

## v12.4 (2026-10-28)

- Peta Pengaruh: sempadan "Kawasan anda" kini garis kuning penuh (bukan putus-putus) dan kawasan anda / dipilih dilukis paling atas. Garis putus-putus nampak bersepah dan seolah-olah tidak selari dengan sempadan pada skala kecil (maklum balas pengguna).

## v12.3 (2026-10-28)

- Sidang Media pemain parti Sarawak: soalan berkaitan Sarawak kini muncul dalam kira-kira separuh sidang sahaja, dan maksimum satu soalan setiap sidang (sebelum ini hampir setiap sidang). Separuh lagi diberi kepada soalan portfolio, kawasan, pemilihan dan peristiwa. Pemain UMNO Semenanjung tetap tidak mendapat soalan Sarawak (diuji).

## v12.2 (2026-10-28)

- **Isu Semasa** (baharu; js/isu.js, js/isu-ui.js): 12 senario politik rekaan (harga beras, banjir, tarif elektrik, subsidi minyak, anti lompat parti, mogok doktor kontrak, pusat data, yuran universiti, video tular, had umur calon; khas Sabah/Sarawak: MA63 dan royalti minyak 20%). Muncul dengan peluang 1/3 setiap bulan (jeda 2 bulan, tiada semasa kempen) kepada pemegang jawatan / wakil rakyat. Tiga pendirian (pertahan / kritik / berkecuali) dengan kesan berbeza untuk kerajaan dan pembangkang; tidak dijawab: Reputasi -1. Pendirian diingati.
- **Sidang Media diperkaya** (js/media.js): bank soalan 9 -> 39, termasuk soalan ikut portfolio, kawasan, isu Sarawak, pemilihan parti, peristiwa anda (kalah PRU, digantung, siasatan, calon luar, kabinet, krisis terabai), integriti, dan **soalan susulan pendirian Isu Semasa**. Sekurang-kurangnya satu soalan ikut konteks pada setiap sidang.
- Dua cara menjawab baharu: **Tiada komen** (persepsi negatif +3) dan **Serang balik pembangkang** (akar umbi +6, reputasi -1, risiko aduan Tataetika kira-kira 15%).
- i18n: ayat dalam tanda petik diterjemah (soalan wartawan). Semua teks baharu ada EN. Ujian unit dan ujian pelayar baharu tools/ujian-isu.js.

### Nota
- Bank soalan 39 (mockup menyebut kira-kira 45).
- Semua senario ialah rekaan berasaskan tema politik Malaysia; tiada individu sebenar.

## v12.1 (2026-10-28)

- **Jemaah Menteri** (mockup dipersetujui; js/jemaah.js, js/jemaah-ui.js):
  - **Perdana Menteri membentuk kabinet:** kad "Bentuk Jemaah Menteri" di tab Tindakan. Pilih menteri bagi 8 portfolio utama (Kewangan, Dalam Negeri, Pertahanan, Pendidikan, Kesihatan, Luar Negeri, Ekonomi, Kerja Raya); setiap portfolio 3 calon (Parti anda / Rakan gabungan / Sabah-Sarawak) dengan Kecekapan, Kesetiaan dan tanda Pencabar. 21 portfolio lain diisi automatik.
  - **Kesan:** Penarafan Tadbir Urus awal = 40 + Kecekapan x 0.3; Tekanan Politik setiap bulan -2 / 0 / +2 ikut Kesetiaan (>= 60 / 45-59 / < 45); kuota rakan gabungan 3/8 (setiap kurang: Hubungan Gabungan -10); wakil Sabah/Sarawak 2/8 (jika kurang: Hubungan Gabungan -5); melantik pencabar dalam parti: kuasa pencabar -15%.
  - **Rombakan kabinet:** sekali setahun, 3 AP.
  - **Senarai Jemaah Menteri** (31 jawatan) untuk semua pemain dalam kerajaan persekutuan (Timbalan Menteri, Menteri, TPM, PM); jawatan anda diserlahkan. Nama ialah watak rekaan; menteri wanita bergelar Dato' (bukan Datin).
  - BM/EN; ujian unit baharu dan ujian pelayar tools/ujian-jemaah.js.

### Andaian dan had
- ⚠️ Tiada statistik "sokongan Sabah/Sarawak" dalam permainan, jadi penalti wakil Borneo dipetakan kepada Hubungan Gabungan -5.
- ⚠️ "Risiko dicabar -15%" dilaksanakan sebagai kuasa semua pencabar (js/rival.js) dikurangkan 15% sekali sahaja.
- ⚠️ Menteri digugurkan menjadi pengkritik (acara baharu) belum dibuat. Versi negeri (MB/Premier pilih EXCO) belum dibuat.

## v12.0 (2026-10-28)

- **Hero halaman utama baharu** (mockup v12 dipersetujui): desktop dua lajur, iaitu poster tajuk besar "Dari ahli biasa ke kerusi Presiden." di kiri dan kertas pilihan di kanan; mudah alih bertindan. Tali bendera kempen di atas menu. Pangkah pada petak kini dakwat ungu (dakwat kekal). Nombor pilihan 1, 2, 3 (dahulu 1, S, 2); arahan "Pangkah satu petak untuk bermula."
- **Cip parti** (logo UMNO, PBB, PRS, SUPP, PDP) pada poster: tekan untuk terus mendaftar dengan parti itu dipilih.
- Fon baharu untuk halaman utama: **Anton** (tajuk) dan **Plus Jakarta Sans** (teks), disimpan dalam assets/fonts (lesen OFL) dan dicache untuk luar talian. Skema Cerah dan Gelap disokong; BM/EN diterjemah.

### Nota
- ⚠️ "Simpanan permainan" dikekalkan (mockup menulis "Sambung permainan", tetapi menu sudah ada baris Sambung berasingan apabila ada simpanan).
- Kad "3. Menuju PAU" yang kelihatan bertindih dalam tangkapan skrin mockup ialah artifak tangkapan halaman penuh (menu ialah lapisan tetap), bukan bug sebenar.

## v11.4 (2026-10-28)

Pembetulan daripada maklum balas pemain:
- **"Kenapa saya pembangkang sedangkan parti majoriti?"** Status kerajaan pemain selepas menang dahulu ditentukan dengan lambungan rawak berasingan daripada kad Kerusi Parlimen/DUN, jadi kedua-duanya boleh bercanggah. Kini anggaran kerusi dijana sekali semasa keputusan (ikut populariti parti semasa PRU) dan status kerajaan/pembangkang mengikut kad itu. (DUN Sarawak kekal ikut peluang GPS seperti sebelum ini; Presiden UMNO kekal ikut rundingan nasional.)
- **"null" / "Tindakan tidak dikenali" apabila tekan Turun Padang (Ziarah) di Peta.** Butang peta turut dicetuskan oleh pengendali tindakan dashboard (dan memakan satu Undo). Kini hanya peta yang mengendalikannya.
- **Bertanding DUN negeri lain (cth. Balakong, Selangor) tetapi Dewan/kerusi DUN masih Melaka.** Negeri kerusi kini disimpan pada status ADUN; Dewan Undangan Negeri dan kad Kerusi DUN ikut negeri kerusi itu. (Simpanan lama: berkuat kuasa selepas pilihan raya seterusnya.)
- **Rayuan pemecatan sukar dicari:** notis sekali apabila tempoh 3 tahun tamat, menunjukkan butang "Hantar Rayuan Pemecatan" di tab Tindakan Pemain.

## v11.3 (2026-10-28)

- **Peta Pengaruh penuh untuk parti Sarawak** (sama seperti UMNO): lapisan Sokongan/Kekuatan Parti/Saiz Pemilih, Sentimen Undi, Kawasan Sayap, Kawasan Pemain, panel kawasan (Lobi, Anjur Jelajah), isu dan krisis tempatan (ikon ⚠️ dan bar). Struktur Sarawak: tab **Peta Bahagian = 82 DUN** (dipaparkan "Peta Cawangan" untuk PBB) dan **Peta PDM / Lokaliti = Daerah Mengundi** (Ranting untuk PBB), poligon DOSM sebenar. Kod kawasan N.xx. Peta ringkas lama kekal sebagai sandaran jika gagal.
- **Nama Dayak** untuk NPC parti Sarawak: format "nama anak nama bapa" (gabungan rekaan). Jawatan blok Pesaka sentiasa Dayak; blok Bumiputera Melayu/Melanau; peringkat Ranting/Cawangan dan pencabar ikut komposisi Dayak DUN pemain (PRS ~85%, PDP separa).
- **Gelaran Sarawak** untuk NPC (maklumat pengguna): Yang Dipertua = **Pehin Sri**; Timbalan / Naib Yang Dipertua Kanan = **Datuk Patinggi**; Naib Yang Dipertua, Pengerusi Tetap, Setiausaha Agung, Bendahari Agung = **Datuk Amar**; Ketua sayap dan sebahagian pemimpin Cawangan = **Datuk**. Tiada Tan Sri/Dato'/Datin untuk parti Sarawak. UMNO tidak berubah.
- i18n: teks yang sudah dijenamakan tidak ditukar dua kali apabila bahasa ditukar (pembetulan "Ranting Map").

### Andaian dan had
- ⚠️ Pemegang gelaran wanita guna gelaran sama (Datuk/Datuk Amar), bukan Datin. Gelaran pemain sendiri (js/gelaran.js) belum ditukar kepada gelaran Sarawak.
- ⚠️ SUPP masih guna nama Melayu (patut nama Cina); belum dibuat.
- ⚠️ Tab Peta Negeri dan Peta DUN disembunyikan untuk parti Sarawak (Bahagian = DUN).

## v11.2 (2026-10-28)

Pembetulan daripada ujian pemain PBB:
- **Krisis tempatan kini kelihatan untuk parti Sarawak.** Peta Sarawak (js/geo.js) tiada ikon krisis seperti Peta Pengaruh UMNO, jadi krisis tidak boleh diselesaikan dan "terabai" secara automatik. Bar "⚠️ Krisis tempatan" kini dipaparkan di atas peta Sarawak dengan dialog penyelesaian yang sama.
- **Tiada lagi "Lantikan Pimpinan Negeri" / Badan Perhubungan** untuk PBB, PRS, SUPP dan PDP (induk dan sayap).
- **Nama PAU untuk PBB = "Perhimpunan Agung PBB"** (singkatan PA). v11.1 tersilap guna "Konvensyen", iaitu istilah GPS.
- **Latihan Amir** (skrip UMNO) tidak lagi ditawarkan kepada parti Sarawak; latihan lama yang sedang berjalan daripada simpanan parti Sarawak ditamatkan dan simpanan asal dipulihkan. Tutorial biasa kekal.

## v11.1 (2026-10-24)

- **Kalendar PBB** (maklumat daripada pengguna: PBB tiada bulan kalendar rasmi tetap seperti UMNO, tetapi tidak terlalu rawak; proses Ranting (lokaliti) -> Cawangan (DUN) -> Pusat; kitaran tetap 3 tahun): **Ranting bulan 3, Cawangan (DUN) bulan 5, Konvensyen PBB bulan 8**; bulan 1-2 akar umbi (bonus), bulan 4 dan 6-7 "Antara Musim", bulan 9-12 pasca-Konvensyen. Kitaran pemilihan 3 tahun sedia ada dikekalkan. UMNO tidak berubah (ujian baharu).
- **Label PBB** (js/parti.js): PAU -> **Konvensyen PBB**; "Cawangan" -> **Ranting**; "Bahagian" -> **Cawangan** (DUN); bulan dalam teks tetap (4-6 -> 3, 7 -> 5, 1-3 -> 1-2). Teks EN turut ditukar (Branch -> Ranting, Division -> Cawangan, General Assembly -> Convention). Pengawal dalam DOM supaya penukaran tidak berulang. Jawatan kekal seperti sedia ada (permintaan pengguna).
- Carian terjemahan EN untuk teks PBB mencuba beberapa bentuk asal (PAU / Perhimpunan Agung UMNO / (PAU)); `PT.dariAlt` dalam parti.js.

### Andaian dan had
- ⚠️ Bulan 3, 5 dan 8 ialah pilihan simulasi (bukan tarikh rasmi PBB). Bulan Konvensyen belum digerakkan ikut ID pemain.
- ⚠️ Kunci dalaman kekal (cawangan = Ranting, bahagian = Cawangan/DUN, pau = Konvensyen) supaya simpanan lama tidak rosak.
- ⚠️ Jadual bulan dalam teks tutorial (lajur nombor bulan 4-6, 7) dan perlembagaan UMNO tidak ditukar; hanya frasa "bulan X" dalam ayat. Pemilihan pada peringkat Ranting masih guna kaedah/jawatan sedia ada.
- Parti Sarawak lain (PRS, SUPP, PDP) kekal kalendar dan istilah umum.

## v11.0 (2026-10-24)

- **PSB dibuang sebagai parti pilihan** (dibubarkan; ahli menyertai PDP). Simpanan lama PSB dipindah automatik ke PDP dengan notis sekali sahaja; bekas PSB tidak disekat kuota kerusi GPS.
- **Pencabar sebenar menggantikan PSB** (label sahaja, kesukaran tidak berubah): kawasan Cina >=40% = DAP/PKR; Dayak >=50% = PBDS Baru/PKR; Melayu >=50% = PKR/PAS; lain-lain = PKR/PBDS Baru.
- **Peristiwa baharu "Arahan Pusat"** untuk wakil rakyat Parlimen PBB tanpa jawatan Pusat: Terima / Minta tangguh / Tolak.
- Tutorial BM/EN dikemas kini; ujian ditambah.

### Andaian dan had
- ⚠️ Tarikh pembubaran PSB (~2024) tidak disahkan.
- ⚠️ "Terima" Arahan Pusat tidak memberi jawatan Ketua Cawangan dan tiada kesan -10% pencalonan semula; "Sokongan Pusat" dipetakan kepada kesetiaan.ajk.
- ⚠️ Pencabar hanya label. Kod enjin PSB dibiarkan dorman.
- Belum dibina (menunggu pengesahan): struktur Cawangan/Ranting, pemilihan trimester, sayap Belia, susunan gelaran, laluan Putrajaya/TYT, pemilihan calon oleh Jawatankuasa Pusat.

## v10.7.1 (2026-10-22)

- Butang **Perlembagaan** dalam Menu dashboard dan langkah tutorialnya dikekalkan untuk UMNO; hanya disembunyi untuk parti lain (seperti v10.6).

## v10.7 (2026-10-22)

- **Rujukan Perlembagaan/Fasal/Tataetika UMNO dijadikan umum untuk parti selain UMNO** (UMNO tidak berubah): "(Fasal 20.10b)" dibuang, "Fasal 20.13" menjadi "peraturan parti", "Tataetika Ahli UMNO 2025" menjadi "Tataetika parti", "Perlembagaan UMNO" menjadi "perlembagaan parti". Dilaksanakan di `js/translations.js` (`UMUM`) dan `js/parti.js`; setiap baris kamus EN didaftar juga dalam bentuk umum, jadi terjemahan EN kekal berfungsi (ujian bahasa baharu).
- **Struktur Organisasi PBB mengikut gambar rujukan:** Peringkat Pusat induk = Majlis Tertinggi (Yang Dipertua/Presiden, Pengerusi Tetap, Timbalan dan Naib Yang Dipertua, Setiausaha Agung dan penolong, Bendahari Agung, Ketua Penerangan, Penasihat Undang-Undang, Ahli MT terpilih dan dilantik, wakil Wanita/Pemuda); Pergerakan Wanita dan Pemuda Pusat dengan jawatan masing-masing. Nama pemimpin kekal watak simulasi (bukan individu sebenar). Parti Sarawak lain kekal struktur umum.

### Andaian dan had
- Bilangan Ahli MT Dilantik (Pesaka) 3, Ahli MT Wanita Dipilih (Pesaka) 5 dan Ahli JK Pemuda 11 dianggar kerana gambar terpotong.
- Senarai jawatan dalam tab Pemilihan (Ahli MT, Naib Presiden, Timbalan Presiden, Presiden) tidak diubah; hanya paparan Struktur Organisasi mengikut gambar.

## v10.6 (2026-10-22)

Pembetulan dashboard berdasarkan ujian pemain PBB.

### Berubah
- **Peta "Failed to fetch":** apabila permainan dibuka terus dari folder (file://), `js/fetch-lokal.js` memuatkan data daripada `data/js/*.js` (dijana oleh `tools/bina-data-lokal.js`). Peta, data Sarawak dan data lain kini berfungsi tanpa pelayan. Jalankan semula skrip itu selepas mengubah fail dalam `data/`.
- **Laluan Karier Sebenar** dibuang daripada permainan (semua parti, termasuk UMNO), bersama rujukannya dalam tutorial.
- **Parti selain UMNO tiada Puteri:** kategori ahli perempuan bawah 36 tahun kini Wanita (`data.js`, `hayat.js`); jawatan "Ketua Puteri Cawangan" tidak lagi muncul; acara rawak "Konvensyen Puteri" hanya untuk UMNO, parti lain mendapat "Konvensyen Wanita"; kad Mesyuarat & Usul dan Struktur Organisasi tanpa Puteri.
- **Tiada rujukan Perlembagaan UMNO untuk parti lain:** syarat "Fasal 9.5" (calon MT mesti pernah memegang jawatan MT atau AJK Bahagian satu penggal) digugurkan; sebab keahlian dan baris tempoh keahlian tanpa "Fasal 15.5"; butang Perlembagaan dan langkah tutorial Perlembagaan disembunyi.
- **Struktur Organisasi** parti Sarawak tanpa Badan Perhubungan negeri (parti regional).
- Ujian: unit (demografi, Fasal, acara), `ujian-pbb.js` (semakan dashboard), ujian bahasa.

### Andaian dan had
- Rujukan Fasal 20 (disiplin/Tataetika) pada mesej disiplin masih dipaparkan untuk semua parti kerana ia mekanik disiplin permainan; boleh dibuang jika dikehendaki.
- Struktur jawatan Pusat (Ahli MT, Naib Presiden, Timbalan Presiden, Presiden) tidak diubah.

## v10.5.1 (2026-10-22)

- **Pembetulan "Failed to fetch" pada Cawangan anda (parti Sarawak):** apabila `fetch` data gagal (cth. `index.html` dibuka terus dari folder, atau fail `data/` belum dipasang di pelayan), data PBB/PRS/SUPP/PDP/PSB kini dimuat daripada `js/data-sarawak.js` (data terbenam, dijana oleh `tools/bina-data-sarawak.js`). Jalankan semula skrip itu selepas menukar mana-mana `data/*-sarawak.csv` atau `data/pbb-dun.json`.
- Nota: data UMNO (Google Sheets) masih perlukan internet/pelayan.

## v10.5 (2026-10-22)

Halaman indeks neutral (tidak lagi berjenama UMNO) dan borang pendaftaran ikut parti.

### Berubah
- Pengepala, kertas menu dan hero guna logo Nusa Politik (`assets/images/logo-nusa.svg`, atribut `data-netral` supaya tidak ditukar logo parti). Tulisan kuning "UMNO" dan chip "PAU di WTC KL" dibuang.
- Kad Lagu Rasmi dibuang dari indeks; di papan pemuka lagu hanya untuk pemain UMNO.
- Pilihan parti (senarai juntai: UMNO, PBB, PRS, SUPP, PDP, PSB) dipindah ke "Maklumat anda". Sayap dalaman (Bumiputera/Pesaka) hanya untuk PBB, terus di bawahnya.
- Label "Menjadi ahli {parti} sejak" ikut parti; nota Fasal 15.5 hanya untuk UMNO.
- Parti bukan-UMNO: tiada Puteri (watak dan laluan sayap); set avatar umum baharu (kemeja/blazer/blaus, tanpa songkok) dalam `js/avatar.js`.
- Nota senarai cawangan: "bukan data cawangan rasmi mana-mana parti politik".
- Pembetulan: hasil muat data lambat tidak lagi menimpa data apabila parti ditukar pantas.
- Ujian: `tools/ujian-indeks.js` (baharu), unit avatar, terjemahan EN.

## v10.4 (2026-10-22)

Kejutan kempen khusus parti untuk parti Sarawak mod ringan.

### Baharu
- **8 kejutan kempen baharu** (2 setiap parti, `KEJUTAN_PARTI` dalam `js/pru.js`): PRS (jalan pedalaman terputus, jemputan perayaan rumah panjang), SUPP (banjir kilat bandar, rungutan peniaga kecil), PDP (isu sensitif antara komuniti, dialog tiga komuniti), PSB (ceramah dihalang, dakwaan bantuan tidak sampai). Setiap kejutan ada 3 pilihan (kos dana, peluang rawak, kesan sokongan) seperti kejutan biasa; kejutan kawasan sensitif (bandar / luar bandar) mendapat penalti 1.3 kali seperti biasa.
- **Penjadualan:** setiap slot kejutan dalam kempen 14 hari mempunyai peluang 40% (`KEJUTAN_PARTI_PELUANG`) untuk mengambil kejutan parti pemain; selebihnya kejutan umum. UMNO dan PBB tidak terjejas.
- Terjemahan EN penuh dan tutorial BM/EN. Ujian: unit (struktur, pemilihan, semua 24 pilihan boleh dijawab) dan ujian bahasa (semua teks kejutan diterjemah).

### Andaian dan had
- Peristiwa ialah rekaan permainan, bukan kejadian sebenar; peluang 40% dan semua angka kesan ialah andaian. Kejutan tidak mengubah meter ciri teras (Sokongan Bandar, Imbangan Kaum, Naratif); hanya sokongan kempen.

## v10.3.1 (2026-10-22)

PSB: baris "Rakan Gabungan" dibuang. Sebagai pembangkang tanpa rakan gabungan, PSB tidak lagi melalui fasa rundingan kerusi (`perluRunding` = false), jadi tiada pertandingan 3-penjuru dan tiada baris "Rakan Gabungan" dalam pecahan undi atau keputusan (`js/pru.js`). Ujian PSB menyemak ketiga-tiganya.

## v10.3 (2026-10-22)

PSB (mod ringan, pembangkang) dengan ciri teras Naratif Pembangkang.

### Baharu
- **PSB:** boleh dipilih di skrin pendaftaran sebagai parti **pembangkang** di luar GPS. Struktur, PRN/PRU dan sayap sama seperti parti mod ringan lain. Tiada kuota kerusi, Pengaruh GPS, Lobi Majlis GPS atau rundingan GPS.
- **Kawasan operasi PSB:** 53 DUN dengan Melayu/Melanau kurang 40% (593 cawangan, `data/psb-sarawak.csv`).
- **Tidak membentuk kerajaan:** walaupun menang kerusi, PSB tidak pernah membentuk kerajaan negeri atau persekutuan, jadi tiada Premier, Menteri atau lobi portfolio. Dewan Undangan Negeri Sarawak dipaparkan dengan GPS memerintah dan pemain di luar kerajaan.
- **Lawan PSB:** parti GPS (SUPP, PRS, PDP; label simulasi mengikut komposisi DUN).
- **Naratif Pembangkang** (40 hingga 100, mula 40, susut 1 sebulan hingga 40): Kempen Naratif (2 AP, RM 800) +7. Kesan kekuatan kerusi DUN: (Naratif - 40) / 8 mata; marginal atau sukar 1.5 kali.
- Logo PSB daripada pengguna (`assets/images/logo-psb.png`), tutorial BM/EN, terjemahan EN. Ujian: unit PSB (termasuk menang DUN tanpa kerajaan/lobi), `PARTI=PSB node tools/ujian-prs.js`, `PARTI=PSB tools/simulasi.js`.

### Andaian dan had
- Kawasan operasi (Melayu/Melanau kurang 40%) dan angka Naratif ialah andaian permainan, bukan senarai kerusi PSB sebenar.
- Kerusi Parlimen PSB memaparkan label "Parti Sarawak Bersatu" untuk gabungan sendiri (di luar Kerajaan Perpaduan).

### Belum
- Parti kebangsaan di Sarawak (DAP, PKR, PAS) ditangguhkan; ciri teras tambahan dan acara kempen khusus parti.

## v10.2 (2026-10-22)

PDP (mod ringan) dengan ciri teras Imbangan Kaum Kawasan.

### Baharu
- **PDP:** boleh dipilih di skrin pendaftaran. Struktur, PRN/PRU, Pengaruh GPS, Lobi Majlis GPS dan rundingan kuota sama seperti PRS dan SUPP. Kuota asas 5 daripada 82 (jadual PRN 2021 daripada pengguna).
- **Kawasan operasi PDP:** 15 DUN campuran (kumpulan terbesar antara Melayu/Melanau, Cina dan Dayak kurang 55%; 136 cawangan, `data/pdp-sarawak.csv`); `rkPDP` = kedudukan (1 = paling campuran).
- **Imbangan Kaum Kawasan:** sokongan Melayu/Melanau, Dayak dan Cina (20 hingga 100, mula 50, menghampiri 50 sebanyak 1 sebulan). "Janji kepada" satu kumpulan (2 AP, RM 800): kumpulan itu +10, dua lagi -4. Kekuatan kerusi DUN: (purata sokongan diwajarkan saiz kumpulan dalam DUN - 50) / 8 mata; marginal atau sukar 1.5 kali. Meter Imbangan = 100 - (sokongan tertinggi - terendah).
- Logo PDP daripada pengguna (`assets/images/logo-pdp.jpg`), tutorial BM/EN, terjemahan EN. Ujian: unit PDP, `PARTI=PDP node tools/ujian-prs.js`, `PARTI=PDP tools/simulasi.js`.

### Andaian dan had
- Kawasan operasi (kurang 55%) dan semua angka Imbangan Kaum ialah andaian permainan. Kumpulan Orang Ulu digabungkan dalam Dayak; India dan lain-lain tidak dikira.

### Belum
- PSB / pembangkang (v10.3).

## v10.1 (2026-10-22)

SUPP (mod ringan) dengan ciri teras Sokongan Bandar.

### Baharu
- **SUPP:** boleh dipilih di skrin pendaftaran. Struktur, PRN/PRU, Pengaruh GPS, Lobi Majlis GPS dan rundingan kuota sama seperti PRS (v10.0). Kuota asas 18 daripada 82 (jadual PRN 2021 daripada pengguna).
- **Kawasan operasi SUPP:** 20 DUN dengan peratus Cina 25% ke atas (192 cawangan, `data/supp-sarawak.csv`); `rkSUPP` dalam `data/pbb-dun.json`. Kedudukan kuota digeneralisasi (`rk<PARTI>`).
- **Sokongan Bandar** (30 hingga 100, mula 50, susut 1 sebulan): butang Program Bandar (2 AP, RM 1,000) menaikkan 6. Kesan kekuatan kerusi DUN: (Sokongan - 50) / 8 mata; kerusi marginal atau sukar 1.5 kali lebih sensitif. Dipaparkan pada kad Pengaruh dalam GPS.
- Logo SUPP daripada pengguna (`assets/images/logo-supp.svg`), tutorial BM/EN, terjemahan EN. Ujian: unit SUPP, `PARTI=SUPP node tools/ujian-prs.js`, `PARTI=SUPP tools/simulasi.js`.

### Andaian dan had
- Kawasan operasi (Cina 25%+) dan semua angka Sokongan Bandar ialah andaian permainan, bukan senarai kerusi SUPP sebenar.
- Isu bandar dalam acara kempen (dalam mockup) belum dibuat; kepekaan kerusi marginal dikenakan melalui Sokongan Bandar sahaja.

### Belum
- PDP (v10.2), PSB / pembangkang (v10.3).

## v10.0 (2026-10-22)

Mod ringan untuk parti Sarawak lain: PRS dahulu (PBB kekal mod penuh).

### Baharu
- **PRS (mod ringan):** boleh dipilih di skrin pendaftaran (Sarawak, dalam GPS). Struktur Bahagian = DUN dan Cawangan = Daerah Mengundi, sayap Pemuda dan Wanita, PRN (kerusi DUN) dan PRU (kerusi Parlimen) menggunakan enjin Sarawak yang sama dengan PBB. Tiada Premier, imbangan blok atau Majlis Tertinggi penuh.
- **Kawasan operasi PRS:** 34 DUN dengan peratus Dayak (Iban, Bidayuh, Orang Ulu) 60% ke atas (`data/prs-sarawak.csv`, 437 cawangan). Setiap DUN diberi `rkPRS` (kedudukan, 1 = paling Dayak) dalam `data/pbb-dun.json`.
- **Kuota kerusi GPS:** jadual PRN 2021 daripada pengguna (PBB 48, SUPP 18, PRS 11, PDP 5; jumlah 82). Kuota asas PRS = 11. Hanya DUN dalam kuota (kedudukan 1 hingga kuota) boleh dicalonkan dalam PRN.
- **Pengaruh GPS (0 hingga 100, mula 40):** Lobi Majlis GPS (3 AP, RM 1,500) menaikkan 8.
- **Rundingan kuota** (12 bulan sebelum PRN, sekali setiap kitaran, 3 AP): terima (kuota asas), tuntut lebih (+3 dengan peluang 25% + Pengaruh/200, had 25% hingga 85%; berjaya hubungan -5, gagal kuota -1 dan hubungan -10), beralah (-2, hubungan +10, Pengaruh +5).
- Kad **🤝 Pengaruh dalam GPS** (tab Profil), tutorial BM/EN, terjemahan EN dan penjenamaan (teks yang menyebut PBB dijenamakan semula PRS untuk parti mod ringan; logo `assets/images/logo-prs.jpg`).
- Pelaksanaan: pemeriksaan `parti === 'PBB'` yang bersifat umum Sarawak digantikan `SW(parti)` (PBB atau PRS); logik khusus PBB (blok, rundingan Presiden, Premier) kekal PBB sahaja. `tools/build-pbb.js` turut menjana data PRS. Ujian baharu: `tools/ujian.js` (PRS), `tools/ujian-bahasa.js`, `tools/ujian-prs.js` (pelayar), `PARTI=PRS tools/simulasi.js`.

### Andaian dan had
- Kawasan operasi (Dayak 60%+) dan semua nombor rundingan/pengaruh ialah andaian permainan, bukan senarai kerusi PRS sebenar. Jadual kuota 2021 diambil daripada jadual yang diberi pengguna.
- Logo PRS (logo-prs.jpg) daripada pengguna.
- PRS tiada Premier; portfolio Menteri Negeri guna kolam portfolio Sarawak yang sama dengan PBB.

### Belum
- SUPP (v10.1), PDP (v10.2), PSB / pembangkang (v10.3); meter ciri teras khusus parti selain Pengaruh GPS.

## v9.6 (2026-10-22)

Penamaan badan parti PBB.

### Baharu
- **Majlis Tertinggi (MT) dan Perhimpunan Agung PBB (PA):** untuk pemain PBB, "Majlis Kerja Tertinggi (MKT)" dipaparkan sebagai "Majlis Tertinggi (MT)" dan "PAU" sebagai "PA" ("Perhimpunan Agung UMNO (PAU)" menjadi "Perhimpunan Agung PBB (PA)"), dalam semua paparan BM dan EN (jawatan, pemilihan, mesyuarat, perwakilan, tutorial). Nama "Majlis Tertinggi (MT)" dan "Perhimpunan Agung PBB" ialah nama badan yang disebut dalam laporan akhbar Sarawak tentang PBB; singkatan "PA" ialah label permainan. UMNO tidak berubah.
- Pelaksanaan: lapisan penjenamaan `js/parti.js` (istilah ke / songsang) ditambah kepada penukaran UMNO ke PBB; `js/i18n.js` menterjemah semula teks yang telah dijenamakan dan mencuba teks asal jika songsangan istilah tiada dalam kamus (cth "Majlis Tertinggi" asli dalam mesej pencalonan). Tiada perubahan kepada data permainan.
- Ujian bahasa baharu: semua baris kamus yang menyebut MKT / PAU diterjemah sama dalam mod PBB. Ujian PBB menyemak tiada "MKT" / "PAU" dalam tab Tindakan, Profil, Pemilihan dan Mesyuarat.

### Andaian dan had
- Struktur jawatan Pusat (Presiden, Timbalan Presiden, 3 Naib Presiden, ahli MT) kekal mengikut model umum permainan; bukan susunan rasmi PBB. "Konvensyen PBB" (perhimpunan tiga tahun) belum dinamakan berasingan.

### Belum
- Parti lain (PRS, SUPP, DAP dan lain-lain).

## v9.5 (2026-10-22)

Pindah Cawangan PBB, label gabungan dan pembetulan terjemahan peristiwa disiplin.

### Baharu
- **Pindah Cawangan PBB:** kad 🏠 Pindah Cawangan (tab Profil) kini dibuka untuk PBB. Pilih Bahagian (DUN) dan Cawangan (Daerah Mengundi) di Sarawak sahaja (PBB tiada cawangan di luar Sarawak; UMNO tetap tidak boleh ke Sarawak). Syarat dan kos sama (12 bulan ahli, bukan Menteri / ADUN / MP, tiada hukuman disiplin, tiada pilihan raya, sekali setiap 3 tahun; RM 2,000, 3 AP, IP -30%). `dunInfo` dikemas kini ikut DUN baharu, maka tahap kerusi, lawan dan Parlimen dikira semula. Blok Bumiputera / Pesaka kekal.
- **Label gabungan:** untuk PBB, "BN" digantikan "GPS" (DUN: kad kerusi, legenda, tab DUN) dan "Kerajaan Perpaduan" (persekutuan: kad kerusi, Dewan Rakyat). Kad kerusi DUN PBB kini guna 82 kerusi Sarawak yang sama dengan sidang DUN. UMNO tidak berubah. Nama gabungan persekutuan ialah label simulasi.
- Jika PBB tidak membentuk kerajaan negeri, GPS dipaparkan di bawah ambang (pembangkang) dalam Dewan.

### Pembetulan
- **Teks BM bocor dalam EN selepas peristiwa disiplin rawak:** sejarah etika ("bulan/tahun: hukuman: perkara"), banner keahlian digantung ("⛔ Keahlian anda DIGANTUNG" dan tempoh), mesej gantung / dilarang / pecat / amaran, dan perkara "Menganjurkan jamuan sambil berkempen" kini diterjemah. Ujian bahasa baharu menyemak semua `perkara` etika dalam setiap templat mesej disiplin dan sejarah.

### Belum
- Parti lain, penamaan MKT/PAU.

## v9.4 (2026-10-22)

Kerusi Parlimen dan PRU untuk PBB.

### Baharu
- **PRU berasingan daripada PRN:** pemain PBB bertanding kerusi DUN dalam PRN dan kerusi Parlimen dalam PRU. Jadual (andaian): PRN 2027, PRU 2028, PRN 2032, PRU 2033, dan seterusnya (setiap satu kitaran 5 tahun; bulan PRU ikut ID pemain). Kelayakan: kerusi DUN hanya semasa PRN, kerusi Parlimen hanya semasa PRU (juga perlu Ketua Bahagian ke atas dan IP).
- **Kerusi Parlimen:** Parlimen yang mengandungi DUN pemain (31 Parlimen Sarawak). Kad **🏛️ Kerusi Parlimen Anda** di tab Profil. Komposisi etnik wajaran pemilih (`pl` dalam `data/pbb-dun.json`, dijana semula oleh `tools/build-pbb.js`); kekuatan kerusi sama peraturan DUN (Sukar/Marginal/Sederhana/Selamat). Simpanan lama tanpa `pl` guna etnik DUN sebagai anggaran.
- **Status kerusi kekal:** semasa PRU, status ADUN kekal; semasa PRN, status MP kekal. Jawatan Premier/Menteri negeri tidak tamat apabila Parlimen dibubarkan, dan jawatan persekutuan tidak tamat apabila DUN dibubarkan.
- Banner jadual menunjukkan "PRN Sarawak" atau "PRU". Terjemahan EN, tutorial dan ujian unit dikemas kini.

### Pembetulan
- **Presiden PBB dan PRN:** sebelum ini keputusan nasional (peringkat persekutuan) dijana untuk Presiden PBB selepas PRN, menutup lobi kerajaan negeri dan menghalang tuntutan Premier. PBB (parti regional) kini tidak mendapat keputusan nasional; lobi kerajaan negeri dibuka mengikut peluang kerajaan GPS.

### Andaian dan had
- Jawatan kerajaan hanya satu pada satu masa (Premier atau Menteri persekutuan, bukan kedua-duanya); label "BN" dalam Dewan Rakyat belum ditukar untuk PBB.
- Kerajaan persekutuan selepas PRU ikut peluang umum (25% hingga 80%), tiada rundingan kerajaan nasional untuk PBB.

### Belum
- Pindah Cawangan PBB, parti lain, penamaan MKT/PAU, label gabungan persekutuan dalam Dewan Rakyat.

## v9.3 (2026-10-22)

Rundingan kerusi GPS dan istilah Menteri Sarawak.

### Baharu
- **Istilah Menteri:** untuk pemain PBB, "EXCO Negeri" dipaparkan sebagai "Menteri Negeri" dan "EXCO Kanan" sebagai "Menteri Kanan" (lobi, kad Pentadbiran, tab DUN, mesej). Nota ringkas menerangkan bahawa di Sarawak anggota kabinet negeri dipanggil Menteri; elaun dan peraturan sama dengan EXCO Negeri. UMNO tidak berubah.
- **🤝 Rundingan Kerusi GPS** (tab Profil, Presiden PBB): dalam masa 12 bulan sebelum PRN, pilih Seimbang (44 kerusi, hubungan gabungan 0), Tegas (50 kerusi, hubungan -10) atau Beralah (38 kerusi, hubungan +10). Kos 3 AP, sekali setiap PRN. Bilangan kerusi PBB menentukan bahagian PBB dalam GPS (kerusi / 82) dan peluang menuntut Premier. Tanpa rundingan, bahagian kekal 50% hingga 60% (v9.1).
- Angka ialah andaian permainan, bukan pembahagian kerusi sebenar. Terjemahan EN, tutorial dan ujian unit dikemas kini.

### Belum
- Kerusi Parlimen, Pindah Cawangan PBB, parti lain, penamaan MKT/PAU.

## v9.2 (2026-10-22)

Portfolio menteri Sarawak untuk PBB.

### Baharu
- **8 portfolio Sarawak** menggantikan senarai EXCO umum apabila pemain PBB melobi selepas menang kerusi DUN: Kesihatan Awam/Perumahan/Kerajaan Tempatan, Pembangunan Sosial/Perbandaran, Pendidikan/Inovasi/Bakat, Pengangkutan, Utiliti/Telekomunikasi, Pelancongan/Industri Kreatif, Sumber Asli/Pembangunan Bandar, Kewangan.
- IP, kos dan peluang mengikut tahap EXCO Negeri sedia ada (andaian; nama kementerian ialah label simulasi). Tahap jawatan kekal "EXCO Negeri" dalaman. UMNO kekal 5 portfolio EXCO umum.
- Terjemahan EN, tutorial dan ujian unit dikemas kini.

### Belum
- Rundingan kerusi GPS, kerusi Parlimen, Pindah Cawangan PBB, parti lain, penamaan MKT/PAU, label tahap "Menteri Sarawak" dalam UI.

## v9.1 (2026-10-22)

Kerajaan negeri Sarawak: Premier dan Exco untuk PBB.

### Baharu
- **Peluang kerajaan negeri:** selepas menang kerusi DUN, peluang kerajaan negeri dibentuk 60% hingga 90% (GPS dominan; andaian). UMNO tidak berubah.
- **Premier:** Presiden PBB yang menjadi ADUN boleh menuntut Premier (2 AP). Kerusi GPS dianggar 70 hingga 78 daripada 82 (benih tetap), PBB memegang 50% hingga 60% kerusi GPS, ambang 42. Peluang dilaraskan: blok dalam giliran +5%, bukan giliran -5%, sokongan antara blok melebihi 30 menambah 0.2% setiap mata. Gagal: hubungan gabungan -10 dan ditawarkan EXCO Kanan.
- **Exco negeri:** pemain PBB lain boleh melobi portfolio Exco seperti biasa (senarai portfolio masih umum, belum nama sebenar Sarawak).
- **Tab DUN:** memaparkan Dewan Undangan Negeri Sarawak (82 kerusi, label GPS dan Premier). Pembangkang ialah anggaran: PH separuh, selebihnya Lain.
- Terjemahan EN, tutorial dan ujian unit (termasuk ujian hujung ke hujung tuntut Premier) dikemas kini.

### Belum
- Kerusi Parlimen, rundingan kerusi GPS, Pindah Cawangan PBB, parti lain, nama portfolio Sarawak, penamaan MKT/PAU.

## v9.0 (2026-10-22)

Modul politik Sarawak bermula siri v9.x. Imbangan Bumiputera dan Pesaka dalam PBB.

### Baharu
- **Blok dalaman PBB:** pemain PBB memilih blok Bumiputera (Melayu/Melanau) atau Pesaka (Dayak) semasa pendaftaran. Cadangan lalai mengikut majoriti etnik DUN.
- **Giliran Presiden:** bergilir setiap 5 tahun (andaian; Bumiputera 2026 hingga 2030, Pesaka 2031 hingga 2035). Pemilihan Presiden dan Timbalan Presiden Pusat/PAU dikenakan penalti jika bukan blok giliran.
- **Sokongan antara blok** (permulaan 30, susut 1 sebulan, lantai 30): mengurangkan penalti dan memberi bonus kecil. Tindakan **Dekati blok** (3 AP, RM 1,500, sekali sebulan) menambah 12.
- Kad **⚖️ Imbangan Bumiputera & Pesaka** di tab Profil. Ujian unit, simulasi, terjemahan EN dan tutorial dikemas kini.
- Semua angka ialah andaian permainan, bukan data rasmi.

### Belum
- Exco negeri / Premier, kerusi Parlimen, rundingan kerusi GPS, Pindah Cawangan PBB, parti lain, penamaan MKT/PAU.

## v8.33 (2026-10-22)

PRN Sarawak dan kerusi DUN untuk PBB.

### Baharu
- **Jadual PRN:** PRN Sarawak pertama pada tahun 2027 (bulan tetap mengikut pemain), kemudian setiap 5 tahun (`js/sarawak.js`, `js/pru.js`).
- **Kekuatan kerusi ikut etnik:** `data/pbb-dun.json` (82 DUN: pemilih dan peratus etnik) disimpan dalam profil (`dunInfo`). Kerusi majoriti Cina 50% ke atas: Sukar (-12), 30 hingga 50%: Marginal (-5), Bumiputera 85% ke atas: Selamat (+5).
- **Parti lawan ikut kawasan** (label simulasi): Cina 40% ke atas = DAP, PSB; Dayak 50% ke atas = PSB, PKR; Melayu/Melanau 50% ke atas = PKR, PAS; lain-lain = PKR, PSB.
- Kad **🗳️ Kerusi DUN Anda** di tab Profil (PBB). Tutorial, terjemahan EN, ujian unit dan ujian PBB dikemas kini.

### Andaian (sila semak)
- Semua nombor ialah penyeimbang simulasi, bukan ramalan atau data keputusan sebenar.
- Belum: imbangan sayap Bumiputera/Pesaka, jawatan Exco negeri/Premier, kerusi Parlimen PBB, rundingan kerusi GPS, Pindah Cawangan PBB, parti lain.

## v8.32 (2026-10-22)

Fasa 1 modul Sarawak: parti PBB boleh dimainkan.

### Baharu
- **Data Sarawak:** `data/dm-13.json` (887 Daerah Mengundi, 2,037,648 pemilih, dengan jantina, umur dan etnik setiap DM) dibina daripada fail `lukis-sarawak` oleh `tools/build-geo.js` (mod `DM_SAHAJA=13`). `tools/build-pbb.js` menjana `data/pbb-sarawak.csv`.
- **Pilihan parti** di skrin pendaftaran: UMNO (lalai, simpanan lama kekal UMNO) atau PBB.
- **PBB:** Bahagian = DUN (82), Cawangan = Daerah Mengundi (887), sayap Pemuda dan Wanita sahaja (perempuan 18 hingga 35 tahun masuk Wanita). Bilangan ahli ialah anggaran permainan (12% pemilih, 50 hingga 500).
- **Penjenamaan** (`js/parti.js`): logo PBB (`assets/images/logo-pbb.png`, daripada pengguna) dan perkataan UMNO ditukar kepada PBB dalam paparan BM dan EN.
- Tab Peta PBB memaparkan peta DUN dan Daerah Mengundi Sarawak.
- Tutorial topik "Parti PBB (Sarawak)", terjemahan EN (`js/translations-parti.js`), ujian unit dan `PARTI=PBB node tools/simulasi.js`.

### Belum (fasa seterusnya)
- Imbangan sayap Bumiputera/Pesaka, PRN Sarawak penuh, DUN Sarawak dan kerusi Parlimen PBB (PBB bertanding kerusi DUN sahaja buat masa ini), Pindah Cawangan PBB, parti lain (PRS, SUPP, DAP dan lain-lain).
- Istilah MKT dan PAU kekal (belum ditukar kepada Majlis Tertinggi dan Perhimpunan Agung).

## v8.31 (2026-10-22)

Tab Tindakan dikumpulkan (kira-kira 5,200px menjadi kira-kira 2,000px pada telefon).

### Berubah
- Tindakan Pemegang Jawatan, Misi dan Tindakan Khas Sayap sentiasa dibuka.
- Tiga kumpulan boleh dilipat: **🏛️ Kawasan & Rakyat** (dibuka automatik jika ada keluhan, lencana bilangan keluhan), **💼 Jawatan & Aset Luar** (Komuniti, GLC, Sampingan, Anugerah) dan **📡 Media & Integriti**.
- Keadaan lipat diingat dalam pelayar sahaja. Tutorial BM/EN dan terjemahan dikemas kini.

## v8.30 (2026-10-22)

Susun semula tab supaya tidak terlalu panjang (audit kosmetik).

### Berubah
- **Header dipadatkan:** bar sumber 3 lajur, Status Tahun disembunyikan, butang Bersara/Reset jadi ikon di telefon, petunjuk warna takwim boleh dilipat.
- **Tab 👤 Profil baharu:** Pencapaian dan Harta digabung ke sini bersama Jawatan, Tataetika, Pindah Cawangan, Gaya dan Laluan. Tab Pencapaian dan Harta dibuang (pautan lama dialih ke Profil).
- **Pemilihan:** hanya peringkat aktif/didaftar dibuka; yang lain dilipat.
- **Mesyuarat:** hanya mesyuarat boleh mula/sedang berlangsung dipapar; selebihnya dalam "Jadual tahunan" (dilipat).
- Bahagian boleh dilipat; keadaan diingat dalam pelayar sahaja (setiap pemain). Tutorial BM/EN, terjemahan dan ujian pelayar dikemas kini.

## v8.29 (2026-10-22)

Nama jawatan komuniti, pilihan sukan dan sektor GLC (maklum balas pemain).

### Berubah
- **Nama jawatan:** Yang Dipertua PIBG, Pengerusi Masjid, Pengerusi Persatuan Belia, Pengerusi Majlis Belia Negeri. Jenis "Persatuan Belia" menjadi "Belia & Mahasiswa".
- **Baharu:** Pengerusi Persatuan Mahasiswa (Cawangan, umur 18 hingga 30, kos rendah) dan **Ketua Whip PBT** (perlu memegang Ahli Majlis PBT, menggantikannya, IP 160, RM 3,000, ganjaran lebih tinggi, Konflik 2).
- **Pilihan sukan:** Persatuan Sukan Negeri/Kebangsaan ada 5 sukan (Bola Sepak, Badminton, Sepak Takraw, Hoki, Rugbi) dengan kos Dana, ganjaran dan risiko berbeza. Boleh pegang sukan berlainan serentak (had 3 jawatan kekal). ID lama dipetakan ke Badminton.
- **Sektor GLC:** 6 sektor (Pembiayaan/Kewangan, Pendidikan, Teknologi, Sumber Manusia, Pertanian/Ladang, Pengangkutan) menggantikan 3 syarikat lama; pelarasan gaji, IP, reputasi, akar umbi, Konflik dan Audit. Jawatan GLC lama dipetakan (Pelaburan jadi Kewangan, Pelabuhan jadi Pengangkutan, Agensi Negeri jadi Pertanian) dan ganjaran lama dihormati.
- Tutorial BM/EN, terjemahan, 3 ujian unit baharu dan ujian pelayar EN dikemas kini.

### Andaian
- Semua angka ialah penyeimbang simulasi, belum diuji dengan data main pemain. Had umur Mahasiswa (30) ialah andaian.

## v8.28 (2026-10-22)

Pindah Cawangan (maklum balas pemain: mahu menukar kawasan, cth Kuala Selangor ke Setiawangsa).

### Baharu
- **Kad 🏠 Pindah Cawangan** (tab Pemilihan, bawah Tataetika): pilih negeri, Parlimen, DUN dan cawangan seperti pendaftaran, kemudian semak jadual sebelum dan selepas (cawangan, bahagian, tahap kerusi anggaran, jawatan, sokongan, IP, Dana, AP) sebelum mengesahkan.
- **Syarat:** ahli 12 bulan di cawangan semasa; bukan Menteri/EXCO; tiada kerusi ADUN/MP; tiada hukuman disiplin; tiada pilihan raya berjalan; sekali setiap 36 bulan; bukan ke Sarawak.
- **Kos:** RM 2,000, 3 AP, IP -30%. Jawatan Cawangan dan Bahagian (termasuk sayap) hilang, jawatan Pusat kekal. Sokongan akar umbi/AJK/ketua cawangan mula 25, perwakilan 0.
- **Tempoh menunggu 12 bulan** sebelum boleh bertanding jawatan parti Cawangan/Bahagian di kawasan baharu (PRU/PRN tidak terjejas). Tempoh keahlian parti tidak mula semula.
- Isu tempatan, pencabar, aduan kawasan dan organisasi NPC dijana semula (benih = id cawangan baharu).
- `MyPolitikSave.identitiKawasan()` dikongsi dengan pendaftaran; `MyPolitikPRU.tahapKerusi` didedahkan. Tutorial BM/EN (panduan + Soalan Lazim), 3 ujian unit dan ujian pelayar EN.

### Andaian
- Semua angka ialah penyeimbang simulasi; tahap kerusi ialah anggaran deterministik. Sokongan ketua cawangan turut dimula 25 (tidak dinyatakan secara jelas).

## v8.27 (2026-10-22)

Lebih Mata Tindakan (AP) (maklum balas pemain: 5 AP sebulan dan had 15 terasa sedikit).

### Berubah
- **AP sebulan ikut kesukaran:** Mudah 7, Biasa 6 (dahulu 5), Hardcore 5 (kekal).
- **Bonus pemegang kerusi:** ADUN, MP dan EXCO Negeri +1; Menteri, Timbalan Menteri, Menteri Besar, TPM dan PM +2. Pratonton Bulan Seterusnya memaparkan "AP sebulan: asas + bonus".
- **Had simpanan:** 20 (dahulu 15); Hardcore kekal 15.
- Tutorial BM/EN (tur, panduan, Soalan Lazim), Latihan Amir dan halaman utama dikemas kini; jadual "Diset semula kepada 5" yang lapuk dibetulkan. Dua ujian unit baharu.

### Andaian
- Angka ialah penyeimbang simulasi, belum diuji dengan data main pemain. Jika pertumbuhan IP terlalu laju, boleh diturunkan (cadangan seterusnya: pilihan konservatif tanpa kenaikan asas Biasa).
- AP semasa pemain tidak berubah; had baharu terpakai serta-merta.

## v8.26 (2026-10-21)

Pembetulan tutorial berdasarkan tangkapan skrin pemain.

### Dibetulkan
- **Latihan Bersama Amir (langkah 2):** tulis AP "tidak dibawa ke bulan depan", bercanggah dengan langkah 5 dan peraturan sebenar (baki dibawa sehingga had 15). Langkah 5 juga ditukar daripada "Elaun masuk" kepada "Pendapatan masuk" (tiada elaun parti sejak v8.12).
- **Tur Badan Perhubungan Negeri:** kad tur terlalu panjang (kira-kira 2,000 aksara). Kini ringkas (4 ayat); butiran penuh dipindah ke topik panduan baharu **Badan Perhubungan Negeri** (dipecah kepada tajuk dan perenggan pendek), BM dan EN.

## v8.25 (2026-10-21)

Kemas kini tutorial (BM dan EN) selepas v8.17 hingga v8.24.

### Dibetulkan (tidak lagi tepat)
- Topik Mekanik Bulanan: Dana kini ikut pendapatan kerjaya, elaun, sewa dan ganjaran (bukan "RM 150 asas + peringkat"); susutan Akar Umbi -2 (pemegang jawatan -1 tambahan).
- Langkah Undo: turut meliputi naik taraf aset, keluhan dan aktiviti rakyat.

- Glos berganda dalam tutorial EN: "Ziarah Kasih (Compassion Visit) (Compassion Visit)" (glos sedia ada dikenakan dua kali) kini hanya sekali.

### Ditambah
- Topik panduan baharu **Aset, Peruntukan & Jawatan Luar Parti** (sewa dan naik taraf, Peruntukan Kawasan, GLC, Jawatan Komuniti).
- Peta: butang WP (Kuala Lumpur / Putrajaya / Labuan); Kerjaya & Pendapatan: sumber sewa, GLC, komuniti; Gelaran: peraturan gelaran NPC (Dato', Tan Sri, Datin, Datin Paduka, Puan Sri); senarai tab Tindakan; 3 Soalan Lazim baharu.

## v8.24 (2026-10-21)

Nama dan gelaran NPC konsisten dengan sistem gelaran pemain (maklum balas pemain: calon negeri semua Dato', tetapi Presiden tiada gelaran).

### Berubah
- **Satu peraturan gelaran NPC** (`awalanNPC` dalam `gelaran.js`) dipakai oleh calon negeri, pesaing Bahagian, organisasi (Induk dan sayap) dan calon blok.
- **Tahap:** Cawangan dan AJK tiada gelaran; Bahagian kira-kira 40% Dato'; Ketua/Naib Ketua sayap Pusat Dato'; Presiden, Timbalan Presiden dan Naib Presiden Tan Sri; tokoh negeri (Bekas Exco, Tokoh Parti) Dato'.
- **Perempuan:** gelaran sendiri (Dato' / Tan Sri) atau gelaran isteri penerima: 35% Datin / Datin Paduka (60:40) bagi tahap Dato', Puan Sri bagi tahap Tan Sri.
- Perempuan Bahagian kini boleh bergelar (dahulu tiada gelaran langsung).

### Andaian
- Peratus (40%, 35%, 40%) ialah penyeimbang simulasi. Gelaran ialah rekaan permainan.
- Nama NPC yang sudah disimpan dalam simpanan lama (Pengerusi dan AJK negeri) kekal; senarai calon dijana semula daripada benih jadi berubah. Simpanan baharu terus guna peraturan baharu.

## v8.23 (2026-10-21)

Lobi Jawatan Komuniti (maklum balas pemain), diasingkan daripada GLC.

### Ditambah
- **Kad "🧭 Jawatan Komuniti"** (tab Tindakan, dua kad seperti GLC): pilih jenis, kemudian jawatan. Jenis: Masjid & PIBG, Persatuan Sukan, Majlis PBT, Persatuan Belia, Agensi Berpendapatan Tinggi.
- **Syarat:** peringkat jawatan parti (Cawangan/Bahagian/Pusat), umur (AJK Masjid 30+, PIBG 25+, Belia 18 hingga 40), parti dalam kerajaan (PBT), pernah menang kerusi dan IP 400+ (Agensi).
- **Kos dan ganjaran:** kos IP + Dana; gagal = separuh kos hilang dan tunggu 6 bulan. Ganjaran bulanan (akar umbi, reputasi, IP, Dana). Maksimum 3 jawatan, tempoh 3 tahun, pembaharuan 6 bulan terakhir (separuh kos), boleh letak jawatan.
- **Risiko:** Agensi (Konflik +3, Audit +3 sebulan) dan Sukan Kebangsaan boleh menyebabkan pemecatan SPRM dan denda. Belia tamat selepas umur 40.
- **Bergaji tinggi** (Sukan Kebangsaan, PBT, Agensi) tidak boleh bersama Menteri/EXCO atau GLC (GLC turut menyekat lobi jika jawatan komuniti bergaji tinggi dipegang).
- Tutorial BM/EN, terjemahan, 4 ujian unit, blok ujian pelayar EN.

### Andaian
- Had 3 jawatan tidak dikongsi dengan GLC. Angka ialah penyeimbang simulasi; nama ialah rekaan generik.
- "Pernah menang kerusi" dikira daripada sejarah PRU/PRN atau kerusi semasa; "parti dalam kerajaan" dikira daripada status kerusi pemain.

## v8.22 (2026-10-21)

Aset: sewa hartanah dan laluan naik taraf (maklum balas pemain).

### Berubah
- **Sewa:** hartanah memberi sewa 0.9% daripada harga sebulan, masuk Dana peribadi (Rumah teres RM360, Wisma Pejabat RM1,080). Sewa dikira dalam kekayaan bersih (kena cukai kurungan) dan dipaparkan dalam pratonton pendapatan bersama baris penyelenggaraan. Media dan kenderaan tidak berubah.
- **Naik taraf:** Rumah teres (RM40,000) > Rumah banglo (RM100,000, sewa RM900, +4 IP) > Kompleks perniagaan (RM250,000, sewa RM2,250, +8 IP). Banglo dan kompleks hanya melalui naik taraf; bayar beza harga dan aset lama diganti (tiada jualan 80%). Boleh dibatalkan (Undo).
- Wisma Pejabat kekal berasingan (di luar rantai naik taraf).

### Andaian
- Angka ialah penyeimbang simulasi. Tiada tempoh kosong rawak.
- Pendapatan sewa bersih tidak menerima bonus dana sayap (diperlakukan sebagai pindahan, sama seperti penyelenggaraan).

## v8.21 (2026-10-21)

Peta Wilayah Persekutuan dan akar umbi lebih kuat (maklum balas pemain: kawasan WP terlalu kecil untuk ditekan; undi akar umbi sering tidak membantu).

### Berubah
- **Peta WP:** butang besar "WP (semua) / Kuala Lumpur / Putrajaya / Labuan" pada bar Peta Negeri dan Peta Bahagian. Memilih satu wilayah menapis dan zum ke Bahagian wilayah itu. Susun atur 14 petak dan kod `wp` tidak berubah.
- **Akar umbi, susut bulanan:** -3 kepada -2; tambahan bagi pemegang jawatan -2 kepada -1 (jumlah pemegang jawatan -5 kepada -3).
- **Pemilihan Cawangan:** berat akar umbi 0.25 kepada 0.30 (IP 0.30 kepada 0.25).
- **Pemilihan Bahagian:** berat akar umbi 0 kepada 0.10 (perwakilan 0.35 kepada 0.25).
- **PRU:** setiap mata akar umbi di atas 50 menambah 0.25 asas peluang (dahulu 0.12); jentera kempen 55 + 35% akar umbi (dahulu 60 + 25%).
- Jadual "Apa yang mempengaruhi undi" dalam tutorial dikemas kini. 2 ujian unit baharu, ujian pelayar EN.

### Andaian
- Semua angka ialah cadangan imbangan. Kesan dua hala: akar umbi rendah kini lebih berbahaya.
- Panel WP tidak mengubah logik permainan; hanya paparan peta.

## v8.20 (2026-10-20)

Keluhan Rakyat dan Aktiviti Rakyat (maklum balas pemain: lebih banyak aktiviti untuk rakyat dan keluhan rakyat dibawa sebagai usul), mengikut mockup yang diluluskan.

### Baharu
- **📮 Keluhan Rakyat** (ADUN dan Ahli Parlimen): 1 hingga 2 keluhan sebulan, maksimum 4 tertunggak, 6 jenis isu. Tiga pilihan:
  - **Selesaikan** dengan Peruntukan Kawasan (RM 500 hingga RM 1,500, 1 AP): +20 IP, +3 sokongan akar umbi.
  - **Bawa sebagai usul** (1 AP): dicatat di papan Isu Tempatan dan menjadi agenda Usul Lokaliti di mesyuarat; usul yang lulus menyelesaikan isu (sistem sedia ada).
  - **Abaikan**: sokongan akar umbi -2.
  - Tidak dijawab 3 bulan: diabaikan automatik (akar umbi -4, Reputasi -1 setiap keluhan).
- **🎪 Aktiviti Rakyat** (sekali sebulan, 2 AP, guna Peruntukan Kawasan): gotong-royong (RM 400), program kesihatan (RM 700), kenduri (RM 600), tuisyen (RM 500), dialog bersama rakyat (RM 300; kurangkan keluhan baharu bulan depan sebanyak 1).

### Berubah
- 3 projek tetap v8.18 (jalan, banjir, surau) digantikan dengan sistem keluhan dan aktiviti.
- Tutorial BM/EN, terjemahan, 3 ujian unit (menggantikan 2), ujian pelayar EN. Semua tindakan boleh di-undo.

### Andaian
- Semua angka ialah cadangan imbangan. Keluhan hanya untuk pemegang kerusi (ADUN/MP); Menteri tanpa kerusi tidak mendapat keluhan.
- Abaikan keluhan membuangnya serta-merta dengan penalti kecil (-2); penalti berat hanya jika luput 3 bulan.
- Tuisyen memberi akar umbi +4 (bukan "sokongan belia" seperti mockup, kerana tiada dalam sistem). Kenduri memberi kesetiaan Penentang +2 seperti mockup.
- Papan Isu Tempatan bergantung pada mesyuarat Usul Lokaliti sedia ada; pemain tanpa jawatan parti mungkin tidak menghadirinya.

## v8.19 (2026-10-20)

Jawatan GLC (undian survey pemain, pilihan 2), mengikut mockup yang diluluskan dengan ganjaran diturunkan selepas v8.18.

### Baharu
- **Dua kad:** kad pertama memilih syarikat, kad kedua memaparkan tiga jawatan syarikat itu (butang Kembali). Baki percubaan dikongsi merentas syarikat; kesan setiap peringkat sama bagi semua syarikat (paparan sahaja).
- **Lobi jawatan GLC:** dibuka selepas pilihan raya jika parti membentuk kerajaan (semua jawatan), atau tawaran lebih rendah (Ahli Lembaga / Pengarah) jika kalah. 9 jawatan rekaan: Pengerusi, Ahli Lembaga, Pengarah bagi tiga syarikat.
- **Kos dan ganjaran:** Pengerusi IP 220 + RM 15,000 (RM 2,500 + 4 IP sebulan); Ahli Lembaga IP 120 + RM 8,000 (RM 1,500 + 3 IP); Pengarah IP 80 + RM 5,000 (RM 1,000 + 2 IP). Gagal: separuh kos hilang, 2 percubaan.
- **Tempoh 36 bulan,** boleh diperbaharui dalam 6 bulan terakhir (separuh kos Dana).
- **Risiko:** Konflik Kepentingan +2 dan Audit SPRM +1 sebulan. Risiko Audit tinggi atau Integriti Parti rendah boleh menyebabkan pemecatan (denda RM 5,000, Integriti -10, Reputasi -5).
- Boleh bersama jawatan parti dan kerusi ADUN/MP; tamat jika dilantik Menteri atau EXCO.
- Tutorial BM/EN, terjemahan, 4 ujian unit, ujian pelayar EN.

### Andaian
- Semua angka ialah cadangan imbangan; ganjaran diturunkan daripada mockup (Pengerusi 3,500 kepada 2,500).
- Nama syarikat rekaan. Lobi dibuka selepas pilihan raya sahaja; menang sebagai pembangkang tiada lobi GLC.
- Tidak termasuk: GLC dalam pengisytiharan harta tahunan, pendapatan GLC dalam pratonton pendapatan.

## v8.18 (2026-10-20)

Peruntukan Kawasan (maklum balas survey pemain: wakil rakyat dan menteri perlukan lebih peruntukan), mengikut mockup B yang diluluskan.

### Baharu
- **Peruntukan Kawasan:** dana khas bulanan: ADUN RM 1,500, Ahli Parlimen RM 3,000, Menteri/Timbalan Menteri/TPM/PM tambahan RM 5,000 untuk projek kementerian. Kerusi pembangkang menerima 40%.
- **Projek kawasan** (kad di tab Tindakan, 1 AP): jalan kampung (RM 800), bantuan banjir (RM 500), surau (RM 1,000). Memberi IP dan sokongan akar umbi.
- Dana ini berasingan daripada Dana peribadi: tidak boleh digunakan untuk kempen atau aset. Baki hangus setiap Januari.

### Berubah
- Elaun ADUN RM 1,000 kepada RM 1,500; Ahli Parlimen RM 1,800 kepada RM 2,500.
- Tutorial BM/EN (langkah baharu dan angka elaun), terjemahan, 3 ujian unit, ujian pelayar EN. Projek kawasan boleh di-undo.

### Andaian
- Semua angka ialah cadangan imbangan, bukan peruntukan sebenar.
- Kesan projek ialah IP dan sokongan akar umbi (bukan populariti kawasan PRU).
- Elaun EXCO/MB tiada dana kawasan. Aktiviti rakyat lanjut dan usul/keluhan rakyat ialah kerja berasingan.

## v8.17 (2026-10-20)

Bertanding kerusi Parlimen/DUN lain (calon dari luar), mengikut mockup yang diluluskan.

### Baharu
- **Kerusi Lain:** pilihan di fasa Calon untuk memohon kerusi di mana-mana Parlimen atau DUN (negeri lain dibenarkan, Sarawak dikecualikan).
- **Kos calon luar:** peluang diluluskan -15 (negeri sama) / -30 (negeri lain); sokongan awal -10 (tiada jika pernah menang kerusi itu); minimum peruntukan kempen +20%.
- **Tahap kerusi:** Selamat / Marginal / Sukar. Kerusi sukar memberi bonus IP lebih tinggi jika menang.
- Calon dari luar tidak boleh ditukar ganti; MB hanya untuk DUN di negeri sendiri.
- Tutorial BM/EN, terjemahan, 4 ujian unit, ujian pelayar EN.

### Andaian
- Tahap kerusi ialah anggaran simulasi (hash tetap), bukan data pilihan raya sebenar.
- Semua angka ialah cadangan imbangan.
- Penolakan menandakan jenis kerusi itu ditolak untuk penggal.
- Di luar skop: kerusi ditinggalkan diberi kepada NPC, isu "calon dari luar", MB negeri lain, kerusi serentak KEDUA (kerusi sendiri sahaja).

## v8.16 (2026-10-20)

Lobi portfolio kerajaan yang lebih mesra pemain (maklum balas: tetingkap lobi tidak muncul selepas "terpaksa lupakan").

### Berubah
- **Tangguh:** pilihan "Tidak melobi" diganti "Tangguh". Lobi kekal terbuka sehingga pilihan raya akan datang dan boleh dibuka semula dari kad di tab Pemilihan.
- **Lobi lapuk:** jika pilihan raya baharu tidak membuka kerajaan (kalah atau parti pembangkang), lobi yang ditangguh ditutup supaya tidak terbawa ke penggal lain. Presiden (aliran rundingan nasional) tidak terjejas.
- **Penerangan:** tab Pemilihan kini menerangkan sebab tiada lobi: "parti anda tidak membentuk kerajaan pada pilihan raya terakhir" atau "peluang lobi penggal ini telah digunakan".
- **Amaran Dana:** tetingkap lobi menyatakan kekurangan Dana untuk portfolio termurah yang IP anda layak dan mencadangkan Tangguh.
- Tutorial BM/EN, terjemahan, 2 ujian unit, ujian pelayar EN.

### Andaian
- Peluang parti membentuk kerajaan tidak diubah (rawak, 25% hingga 80% ikut populariti parti).
- Lobi yang ditangguh hanya luput apabila keputusan pilihan raya seterusnya tidak membuka kerajaan; jika membuka, lobi baharu (3 percubaan) menggantikannya.

## v8.15 (2026-10-20)

Butang Undo dan penambahbaikan tema gelap/cerah.

### Baharu
- **Undo (`js/undo.js`):** butang ↩️ di sebelah Bulan Seterusnya membatalkan SATU tindakan terakhir (aktiviti, tindakan sayap/negeri, misi sayap, dekati Presiden, beli/jual aset) dan memulangkan IP, Dana, AP. Percuma, 3 kali setahun dalam permainan, dimatikan dalam mod Hardcore. Pengesahan memaparkan apa yang dipulangkan.
- **Dikunci** apabila keadaan berubah selepas tindakan (Bulan Seterusnya, acara, PRU, audit/pengisytiharan SPRM, tindakan lain) dan untuk tindakan yang menghasilkan keputusan rawak (aduan disiplin, isu rawak, acara selepas aktiviti).
- **Butang 🌙/☀️** di header untuk tukar gelap/cerah satu ketukan (Auto kekal dalam menu 🎨).
- **Kontras:** kad status berjalur warna kiri, bar lebih tinggi bersempadan dengan corak serong dan nilai % di dalam bar (jika bar ada `aria-valuenow`), lencana jawatan segi empat bersempadan.

### Andaian
- Gambar undo ialah salinan mentah storan watak, acara dan pencapaian; halaman dimuat semula selepas undo.
- Bar yang tiada `aria-valuenow` (contohnya Pengaruh ke jawatan seterusnya) tidak menunjukkan % di dalam bar; nilai tetap ada pada label.
- Tindakan peta (`data-v`) dan kempen/PRU tidak boleh di-undo.

## v8.14 (2026-10-20)

Pembetulan berdasarkan maklum balas pemain: pendapatan bulanan dan simpanan.

### Berubah
- **Pratonton Bulan Seterusnya** kini memasukkan elaun jawatan kerajaan (kabinet.js) dalam jumlah pendapatan bulanan, dengan nota "kerjaya dihentikan kerana jawatan kerajaan sepenuh masa" dan IP elaun. Sebelum ini Menteri + jawatan Pusat dipaparkan -RM 600 walaupun elaun menteri dibayar berasingan. Pengiraan dana sebenar tidak berubah (`KJ.elaunKabinet` hanya untuk paparan, tidak dikira dua kali).
- **Kos operasi jawatan parti dilaras:** Cawangan RM 100 (kekal), Bahagian RM 250 jadi RM 150, Pusat RM 600 jadi RM 300.
- **Sandaran simpanan:** amaran sekali setiap sesi jika dibuka dalam pelayar dalam-aplikasi (Instagram, Threads, dll.) atau tiada eksport sandaran dalam 14 hari (masa direkod apabila Salin Kod / Muat Turun digunakan); nota tambahan di Menu, Pindah Career.

### Andaian
- Angka kos operasi baharu ialah cadangan penyeimbang; pantau maklum balas pemain.
- Pengesanan pelayar dalam-aplikasi berdasarkan User-Agent (tidak 100% tepat).

## v8.13 (2026-10-19)

Sistem Harta, Cukai & Pengisytiharan Harta SPRM (modul baharu `js/harta.js`, `js/harta-ui.js`).

### Baharu

- **Tab 💰 Harta:** beli/jual aset. Hartanah (Rumah teres +2 IP, Wisma Pejabat +6 IP sebulan), Agensi Penerangan (-25% peluang krisis politik), Syarikat Media (-45%), Kenderaan mewah (Stress -2) dan Jet (Stress -5). Kos penyelenggaraan 0.5% sebulan; jual pada 80%.
- **Cukai:** kurungan atas kekayaan bersih (tunai + aset): 0% hingga RM 50k, 1% hingga RM 200k, 2% hingga RM 500k, 3% selepas itu. Dikumpul 1/12 sebulan.
- **Pengisytiharan Harta SPRM (wajib):** setiap 12 bulan atau apabila dilantik ke jawatan kerajaan. Bulan tidak boleh dimajukan sehingga dijawab. Telus: bayar cukai, Integriti Parti +15. Sembunyi Aset: cukai dielak, Risiko Audit +25 (dan risiko tadbir urus +15 bagi pemegang jawatan kerajaan); audit boleh mengenakan cukai dan denda 100%.
- Tutorial BM/EN, terjemahan, 8 ujian unit baharu, ujian pelayar Harta.

### Andaian
- Pengisytiharan terpakai kepada semua pemain (cukai 0% di bawah RM 50k); IP pasif tertakluk kepada pulangan berkurangan IP; kebarangkalian audit = risiko/2 %; faktor media tidak bertindan (yang terbaik digunakan).

## v8.12 (2026-10-19)

Rombakan Sistem Kewangan & Pendapatan: elaun parti dimansuhkan, kerjaya profesional diperkenalkan, pendapatan rasmi hanya untuk YB.

### Berubah

- **Elaun parti dihapuskan:** elaun asas RM 150 dan elaun jawatan parti (Cawangan 200, Bahagian 500, Pusat 1,200) dibuang. `CONFIG.DANA_ASAS` dan `DANA_JAWATAN` diganti `PERINGKAT_PARTI`.
- **Kerjaya (`careerBackground`, modul baharu `js/kerjaya.js`):** dipilih di skrin Permainan Baharu dan dikunci. Profesional/Korporat RM 900, Pengamal Undang-undang RM 850, Peniaga/Kontraktor RM 750 sebulan. Simpanan lama diberi Profesional/Korporat secara automatik (`normalisasi`).
- **Kos operasi jawatan parti:** Cawangan RM 100, Bahagian RM 250, Pusat RM 600 sebulan (peringkat tertinggi yang dipegang sahaja).
- **Pendapatan rasmi:** ADUN RM 1,000 dan Ahli Parlimen RM 1,800 sebulan. Elaun kabinet EXCO/Menteri (kabinet.js) kekal dan ditambah ke atasnya.
- **Pendapatan kerjaya semasa berjawatan:** MP, ADUN dan EXCO Negeri 50%; Menteri Besar, Timbalan Menteri, Menteri, TPM dan PM 0%.
- **Konflik kepentingan:** Peniaga/Kontraktor yang memegang jawatan kerajaan menambah +3 Risiko Konflik Kepentingan sebulan (susut asas 1) melalui `sampingan.js`; mesej: "Kontrak perniagaan anda dipersoalkan..." apabila tiada syarikat sampingan.
- Paparan: pratonton "Bulan Seterusnya" kini "Pendapatan bulanan" dengan senarai item bertanda +/-.
- Tutorial: langkah baharu `kerjaya`; baris "Terkumpul; pendapatan bulanan masuk".

### Andaian (sila semak)

- Semua angka ialah penyeimbang simulasi. Pendapatan bersih bulanan lebih tinggi daripada dahulu untuk Ahli Biasa (RM 900 berbanding RM 150) kerana tiada lagi elaun jawatan; kos operasi menggantikan elaun jawatan. Pantau keseimbangan.
- Pendapatan bulanan tidak didarab pengali kesukaran (hanya perbelanjaan tindakan didarab), dan dihadkan supaya dana tidak jatuh bawah 0.
- Timbalan Menteri dan Menteri Besar diperlakukan sebagai penuh masa (kerjaya 0%), bersama Menteri, TPM dan PM.
- Pilihan raya: ujian `PRU: baki dana kempen dipulangkan...` pernah gagal sekali secara rawak semasa pembangunan dan lulus berulang kali selepas itu (tidak berkaitan; belum disiasat).
- 5 ujian baharu, semakan pelayar (skrin Permainan Baharu) dan terjemahan EN.

## v8.11 (2026-10-19)

Peruntukan kempen tidak lagi ditanda lalai (maklum balas pemain: terlepas menetapkan bajet pilihan raya).

### Diperbaiki

- **Punca:** dalam skrin "Manifesto & Peruntukan Kempen" (PRU) dan "Peruntukan Kempen Kilat" (PRK), pilihan pertama (jumlah paling kecil: minimum RM 2,000 atau RM 5,000) sudah ditanda. Pemain yang memilih 3 janji lalu terus menekan "Mula Kempen" mendapat bajet minimum tanpa sedar.
- **Pembetulan:** tiada pilihan lalai (kecuali hanya satu pilihan ada); butang "Mula Kempen" tidak aktif sehingga peruntukan dipilih; satu baris ringkasan menunjukkan "Anda melabur RM X daripada Dana RM Y (baki di tangan RM Z)".
- Tutorial langkah Manifesto dikemas kini (BM dan EN).

### Andaian (sila semak)

- Saya memilih "tiada lalai" dan bukan "lalai jumlah terbesar", supaya pemain sentiasa membuat keputusan sedar dan dana tidak terkeluar tanpa sengaja.
- Butang Undo belum dibuat (menunggu arahan).
- Semakan pelayar baharu: tiada pilihan ditanda, butang mula tidak aktif sebelum dipilih, aktif selepas dipilih, ringkasan dalam EN.

## v8.10 (2026-10-19)

Paparan IP sebenar pada setiap tindakan (maklum balas pemain: "+10 IP" tetapi dapat +1).

### Diperbaiki

- **Punca:** tambahan IP diredam mengikut IP semasa (gandaan 1 - IP/300, lantai 0.10, sekurang-kurangnya +1), tetapi penerangan tindakan memaparkan nilai asas. Contoh: +10 menjadi +5 pada IP 150 dan +1 pada IP 270 ke atas.
- **Pembetulan:** `MyPolitikSave.kesanPapar` kini memaparkan IP sebenar (redaman IP + kelebihan sayap) dengan fungsi `ipSebenar` yang sama dengan yang dipakai `applyEffects`. Semua modul yang memaparkan kesan tindakan (Ahli Biasa, Pemegang Jawatan, Misi, Sayap, Peristiwa, Kabinet, Pilihan Raya) terkesan serentak. Nilai asas tersedia sebagai `ipAsas`.
- **Tutorial:** langkah baharu `ip-sebenar` menerangkan redaman IP.

### Andaian (sila semak)

- Angka tidak termasuk bonus Musim Akar Umbi (bulan 1 hingga 3) yang dikenakan oleh tindakan jawatan semasa dijalankan, jadi pada bulan itu IP sebenar boleh lebih tinggi sedikit daripada angka dipaparkan. Ini dinyatakan dalam tutorial.
- Hanya nilai IP positif dilaraskan; kehilangan IP dipaparkan seperti biasa.
- 1 ujian baharu menyemak paparan sama dengan IP yang diterima pada IP 0, 60, 150, 240, 270 dan 400.

## v8.9 (2026-10-19)

Meter Sokongan Atas Pagar kini boleh dinaikkan dan mempengaruhi risiko dicabar.

### Baharu

- **Tindakan:** ☕ Kopi O dengan Golongan Atas Pagar (-1 AP, -MYR 300, +8) dan 🎤 Dengar Aduan Terbuka (-1 AP, Stress +2, Atas Pagar +6, Akar Umbi +2).
- **Krisis di peta:** Turun Padang +4, Bantu +3, dibiarkan 3 bulan -3 (Abaikan tidak mengubah meter).
- **Zon pada sidebar:** Memusuhi (di bawah 20), Goyah, Condong sokong (50 ke atas).
- **Kesan:** apabila Sokongan Akar Umbi di bawah 40%, Atas Pagar rendah menambah 10 mata peratus pada peluang dicabar, Atas Pagar tinggi menolak 10 (had 5% hingga 85%).
- **Reput:** 2 mata sebulan ke arah 30 (`MyPolitikIncumbent.prosesBulan`, dipanggil oleh `calendar.js`).

### Andaian (sila semak)

- Terbit Kenyataan Media kekal -10 (tidak dipecah kepada bersih/berbaur politik seperti dicadangkan awal; boleh ditambah kemudian).
- Tindakan Kopi O dan Aduan Terbuka tertakluk kepada bonus Musim Akar Umbi (bulan 1 hingga 3) seperti tindakan jawatan lain, jadi kesannya lebih besar di bulan itu.
- 4 ujian baharu (zon, tindakan, reput, krisis), semakan pelayar EN dan langkah tutorial `atas-pagar`.

## v8.8 (2026-10-19)

Peta interaktif: panel kawasan yang lebih kaya, tiga lapisan peta dan krisis tempatan.

### Baharu

- **Panel kawasan:** klik kawasan untuk demografi (penduduk, Bumiputera, kesukaran), isu tempatan belum selesai, sokongan parti, krisis tempatan, serta butang **Turun Padang (Ziarah)** (nama baharu bagi Jelajah) dan **Salur Peruntukan Projek**.
- **Lapisan peta:** 🗳️ Sentimen Undi (kubu/swing, diterbitkan daripada Kekuatan Parti), 🧩 Kawasan Sayap, ⭐ Kawasan Pemain.
- **Krisis tempatan (`js/krisis-peta.js`):** ikon ⚠️ berkedip di peta, ditekan untuk Turun Padang, Bantu atau Abaikan. Bar "Krisis tempatan" di atas peta ialah laluan alternatif (papan kekunci/pembaca skrin).

### Andaian (sila semak)

- Kebarangkalian krisis baharu 22% sebulan, maksimum 2 aktif, hanya jika anda memegang jawatan. Dibiarkan 3 bulan = diabaikan sendiri (-4 Sokongan Akar Umbi, -6 sokongan kawasan). **Bulan Seterusnya tidak disekat.**
- Turun Padang: -2 AP, Stress -2, +6 Akar Umbi, +6 sokongan kawasan, +1 IP. Bantu: RM 800 (ikut kesukaran), +10 Akar Umbi, +10 sokongan kawasan, +2 IP. Abai: -4 / -4.
- Lapisan Sentimen mengikut nilai asas kawasan (tidak berubah dengan usaha anda). Lapisan Sayap hanya meliputi sayap anda sendiri.
- Salur Peruntukan Projek guna semula CDF Kabinet (hanya jawatan kerajaan, kawasan sendiri); tambahan sokongan cawangan anda = min(8, ceil(IP/2)), minimum 2.
- Keadaan krisis disimpan dalam `krisisPeta` (bukan `peta`) kerana `peta` hanya menyalin bonus dan kiraan.
- 4 ujian logik krisis baharu, semakan pelayar (ikon, klik, selesai, EN) dan langkah tutorial `peta-krisis`.

## v8.7 (2026-10-19)

Kesan bunyi (SoundManager). Bahagian tema visual menunggu kelulusan mockup.

### Baharu

- **`js/sfx.js` (SoundManager):** bunyi dijana oleh Web Audio, tiada fail audio. Ketukan tukul Pengerusi (keputusan mesyuarat, usul, undi Dewan/DUN), sorakan perwakilan (menang pemilihan jawatan atau PRU) dan denyar kamera (setiap soalan sidang media). Dicetus automatik daripada log simpanan profil; sidang media memanggil terus.
- **Kawalan:** butang 🔔/🔕 dan kelantangan dalam bar muzik sedia ada (kelihatan apabila bar dibuka dengan ⋯).
- Andaian: tetapan SFX ({ on, vol }) disimpan di peranti (`myPolitik_sfx`), sama seperti muzik latar, bukan dalam simpanan watak (`settings`), supaya kekal apabila menukar watak.
- 3 ujian SFX baharu (AudioContext tiruan) dan semakan pelayar.

## v8.6 (2026-10-19)

Modul baharu: Sistem Pencapaian & Trofi, serta dua langkah tutorial baharu.

### Baharu

- **Tab 🏆 Pencapaian** (`js/pencapaian.js`, `js/pencapaian-ui.js`): 5 trofi, bar kemajuan, lencana "Baharu" dan toast "Pencapaian Dibuka: ...!". Dibuka secara automatik apabila profil disimpan. Mod Latihan Amir tidak melayakkan trofi.
- **Tutorial:** langkah "Meter Stress" dan "Matlamat Politikus" (Cawangan → Bahagian → Calon PRU → MP/ADUN/EXCO → Menteri), BM dan EN. Tutorial interaktif dan butang Skip sedia ada dikekalkan.

### Andaian syarat trofi (sila semak)

- **Akar Umbi Teguh:** menang pemilihan Ketua Cawangan tanpa pernah kalah mana-mana pemilihan jawatan sebelum itu. Kekalahan pemilihan perwakilan tidak dikira.
- **Ikon Sayap:** memegang jawatan Ketua sayap Bahagian terkumpul 72 bulan (2 penggal x 3 tahun).
- **Wira PRU (Giant Killer):** menang kerusi PRU di kawasan berprofil Bandar atau Campuran.
- **Bapa Reformasi:** pemegang kerusi wakil rakyat dengan Integriti Parti melebihi 90 pada setiap semakan bulanan selama 60 bulan berturut-turut dalam mandat yang sama. Skor 90 atau kurang menetapkan semula pembilang.
- **Negarawan Utama:** jawatan kerajaan Menteri Penuh, Timbalan Perdana Menteri atau Perdana Menteri.
- Trofi disimpan berasingan (`myPolitik_pencapaian`), kekal merentas watak dan tidak dipadam oleh Reset Permainan. Pembilang kemajuan dikunci mengikut id watak.

### Ujian

- 7 ujian pencapaian baharu dalam `tools/ujian.js`; ujian pelayar mencetus trofi, memeriksa toast dan panel dalam EN; dua kebocoran BM lama ditutup (teks pemuat peta, baris Dato').

## v8.5 (2026-10-19)

- Modal acara krisis: tajuk "KRISIS:", label "Krisis Politik · …" dan tajuk keputusan kini diterjemah dalam mod EN.

## v8.4 (2026-10-19)

Sambungan pembetulan teks BM yang bocor dalam mod EN, kali ini hasil imbasan simulasi (bot bermain kerjaya penuh).

### Pembetulan

- Mesej keputusan undian usul, isu tempatan, penutupan mesyuarat, pencalonan serentak, undi tidak percaya, hukuman Lembaga Disiplin dan kesan misi bulanan.
- Enjin terjemahan: rentetan berbilang ayat kini diterjemah ayat demi ayat, dan ayat yang berakhir titik boleh dipadankan tanpa titik.
- Ujian automatik: contoh emas baharu untuk keluarga mesej di atas.

## v8.3 (2026-10-19)

Pembetulan teks BM yang bocor dalam mod EN (laporan pemain melalui tangkapan skrin).

### Pembetulan

- **Tab Peta:** butang mod dan metrik, legenda, tooltip, panel butiran (Tahap, Ahli UMNO, Jumlah Perwakilan, Pemilih), "Lihat Bahagian di ...", bilangan cawangan dan mesej kos tindakan ("Wang tidak mencukupi (perlu MYR ...)").
- **Persidangan Tahunan dan Pemilihan:** butang (Mulakan, Bawa Usul, Bahas, Anggar Peluang, Tarik Balik), chip status (Sedia, Berdaftar, Pertahan), ringkasan mesyuarat (status usul, keputusan pemilihan), tajuk pemilihan sayap, mesej keputusan, isu tempatan dan usul sayap.
- **Modal Teruskan ke Bulan Seterusnya:** "Fasa takwim" dan "AP (terkumpul, had)".

### Ujian

- `tools/ujian-pelayar.js` kini membuka tab Peta (setiap mod, hover, klik, butang tindakan) dan mengesan nod teks yang sama dengan literal BM dalam kod sumber tetapi tiada terjemahan. Klik tab kini menggunakan klik DOM supaya tidak dihalang modal.
- `tools/ujian-bahasa.js` menambah 15 contoh emas daripada laporan ini.

## v8.2 (2026-10-19)

Dwibahasa Fasa 8 dan ujian automatik dwibahasa.

### Ciri baharu

- **Latihan Amir dan PRU/PRK/Kabinet/Dewan/DUN dalam EN.** Semua 14 langkah latihan dan aliran pilihan raya diterjemah.
- **Ujian automatik dwibahasa.** `node tools/ujian-bahasa.js` (tanpa pelayar) menyemak kamus dan teks data permainan; `node tools/ujian-pelayar.js` (Playwright, pilihan) memainkan beberapa bulan dan latihan Amir dalam EN serta melaporkan teks BM yang bocor.

### Pembetulan

- 14 pilihan acara yang tertinggal tanpa EN, mesej bulan baharu (AP/elaun), amaran pencabar dan syarat hadir PAU kini diterjemah.

## v8.1 (2026-10-19)

Fokus pada dwibahasa (BM/EN), perpindahan simpanan dan imbangan ekonomi sampingan. Format simpanan tidak berubah.

### Ciri baharu

- **Dwibahasa Fasa 3-7.** Terjemahan EN untuk Perlembagaan Parti dan kad Peranan Sayap, Rumusan Kerjaya, dialog bersara, notifikasi dan log, Bantuan, peta, tab sayap, takwim, acara (tajuk, pilihan A/B/C, kos dan risiko), disiplin, lantikan negeri, PRK, integriti dan media. Istilah UMNO (PAU, MKT, Bahagian/Cawangan, Pemuda/Wanita/Puteri) dikekalkan.
- **Pindah career antara peranti.** Eksport simpanan sebagai kod `NUSA1.` atau fail JSON, kemudian import di peranti lain tanpa akaun. Watak yang diganti disandarkan dahulu.
- **Ganti watak dalam permainan.** Pengesahan ganti slot kini modal dalam permainan (dwibahasa), bukan dialog pelayar.

### Imbangan

- **Aktiviti Sampingan.** Hasil syarikat diturunkan kepada 3.5% sebulan dan bonus akar umbi NGO kini mengikut saiz modal (had 1-2).

### Teknikal

- Service worker (`nusa-v8.1`) kini memasang 16 fail JS yang sebelum ini tertinggal (terjemahan, `i18n.js`, `tutorial-en.js`, integriti, media, sampingan, gelaran) supaya lawatan pertama luar talian lengkap.
- 49 baris terjemahan berganda dibuang daripada fail kamus lama; versi terkini dalam `translations-baharu.js` dikekalkan.

## v8.0 (2026-10-19)

Kemas kini besar yang memfokuskan ketepatan peraturan, kestabilan dan ujian automatik. Tiada perubahan pada format simpanan: simpanan lama dimuat seperti biasa.

### Pembetulan pepijat

- **Kos ikut tahap kesukaran.** Perbelanjaan didarab pengali kesukaran (Mudah ×0.8, Hardcore ×1.2), tetapi butang menyemak dan memaparkan kos asas. Akibatnya, butang kelihatan aktif tetapi gagal dengan ralat dana dalam mod Hardcore. Kini semua semakan dan paparan kos menggunakan kos sebenar melalui `MyPolitikSave.kosSebenar()` dan `cukupDana()`. Ini meliputi tindakan ahli dan pemegang jawatan, kempen pemilihan, misi dan tindakan sayap, acara rawak, kabinet, Badan Perhubungan Negeri, Dewan Rakyat, DUN, peta dan janji manifesto.
- **Kempen PRU/PRK dalam mod Hardcore.** Memperuntukkan semua dana, atau bertanding di bawah minimum, sentiasa gagal kerana peruntukan didarab 1.2. Peruntukan kini dianggap pindahan dana (`applyEffects(..., { pindahan: true })`).
- **Baki kempen mendapat bonus dana sayap.** Laluan Utama menerima +10% pada baki kempen PRU/PRK yang dipulangkan, iaitu wang percuma. Baki kini dipulangkan tepat.
- **Cabaran jawatan tidak pernah selesai.** Sebaik cabaran muncul, sepanduk kekal selama-lamanya dan cabaran baharu tidak boleh berlaku. Cabaran kini tamat dalam empat keadaan:
  - menang mempertahankan jawatan (ditangkis);
  - kalah (diterima);
  - jawatan itu luput atau dilepaskan;
  - Sokongan Akar Umbi pulih ke 55%, jadi pencabar berundur.

  Pencabar juga menguatkan calon lawan dalam pemilihan pertahanan (+5, atau +8 jika kritikal), dan pertandingan itu ditanda **Dicabar**.
- **Pendaftaran pada peringkat yang sama.** Selepas mendaftar satu jawatan, jawatan lain pada peringkat dan kumpulan yang sama masih kelihatan terbuka, tetapi gagal apabila ditekan. Kini butang dikunci dengan sebab "Tarik balik pencalonan itu dahulu".
- **Mesyuarat semasa digantung.** Mesyuarat tertera "Sedia" tetapi gagal dimulakan. Kini statusnya "Tidak Layak" dengan sebab penggantungan.
- **Pemecatan dan jawatan kerajaan.** Ahli yang dipecat kekal sebagai Menteri atau Perdana Menteri. Jawatan kerajaan kini dilucutkan.
- **Lobi Presiden.** Pilihan yang tidak mampu dibayar (AP atau dana) kini dinyahaktifkan dengan sebabnya.
- **Acara kabinet berisiko.** Dana disemak sebelum hasil rawak ditentukan, supaya pemain tidak boleh mencuba semula untuk hasil lain.
- **Rundingan kerusi di Wilayah Persekutuan.** Pilihan "Tawar kerusi DUN sebagai ganti" tidak lagi dipaparkan di kawasan tanpa DUN.
- **Mesej bulan baharu** kini menunjukkan tambahan AP sebenar, contohnya "AP +2 (had 15 dicapai)", bukan sentiasa "+5".
- **Teks bantuan yang lapuk.** Soalan Lazim, langkah tutorial dan menu "Cara bermain" masih menyatakan AP diset semula setiap bulan. Sejak v7.23, AP terkumpul sehingga 15.

### Kestabilan dan prestasi

- `save.js` tidak lagi menulis ujian storan pada setiap bacaan profil. Ujian itu berjalan sekali sahaja, bukan berpuluh kali setiap paparan.
- Rekod kiraan acara aktiviti bulanan (`myPolitik_events`) dihadkan kepada 3 bulan terakhir. Sebelum ini ia membesar tanpa had.
- Nama negeri daripada data luar dilepaskan sebelum dimasukkan ke HTML tawaran lobi.
- `hayat.js` dan `perlembagaan.js` kini didaftar secara global dalam semua persekitaran, seperti modul lain.
- Service worker v8.0 mencache kerangka aplikasi (halaman, CSS, JS, ikon dan data peta utama) semasa pemasangan. Permainan boleh dibuka luar talian sejak lawatan pertama, dan satu fail yang gagal tidak lagi menggagalkan pemasangan.

### Alat pembangun baharu

- `tools/ujian.js` mengandungi 21 ujian peraturan, termasuk ujian sifat rawak (300 keadaan) yang memastikan setiap butang aktif berjaya dijalankan.
- `tools/simulasi.js` ialah bot yang memainkan kerjaya penuh dan melaporkan ralat, langgaran invarian dan liputan ciri.
- `tools/persekitaran.js` ialah pemuat Node bersama dengan `localStorage` tiruan.

Lihat bahagian **Ujian automatik** dalam `README.md`.
