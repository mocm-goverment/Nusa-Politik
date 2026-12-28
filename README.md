# Nusa Politik

Permainan simulasi politik Malaysia. Pemain bermula sebagai **Ahli Biasa** di sebuah Cawangan dan cuba naik ke jawatan Cawangan, Bahagian dan Pusat melalui kitaran pemilihan 3 tahun, kemudian bertanding PRU/PRN dan memegang jawatan kerajaan.

Parti yang boleh dimainkan:

| Parti | Mod | Ciri khas |
|---|---|---|
| UMNO | Penuh | Struktur asal permainan (Cawangan, Bahagian, Pusat; sayap Pemuda, Puteri, Wanita), ikut Perlembagaan UMNO 2025: jawatan Pusat diundi di Mesyuarat Perwakilan Bahagian (191 Bahagian), penangguhan pemilihan selepas PRU (Fasal 10.16), lantikan Ketua dan Presiden |
| MCA | Penuh | Komponen BN di Semenanjung: semua 165 kawasan Parlimen (kuota kerusi 40 Parlimen / 90 DUN ikut peratus Cina), Cawangan = Daerah Mengundi; pemilihan parti selepas setiap PRU, Pusat dipilih oleh perwakilan Bahagian, lantikan Presiden, had Presiden 9 tahun, 3 tahun keahlian untuk bertanding (Perlembagaan MCA) |
| MIC | Penuh | Komponen BN di Semenanjung: semua 165 kawasan Parlimen (kuota kerusi 10 Parlimen / 20 DUN ikut peratus India), Cawangan = Daerah Mengundi (60 hingga 200 ahli); pemilihan setiap 3 tahun dari 2027; semua jawatan tinggi perlu sedang Pengerusi Cawangan; Presiden dipilih oleh pegawai Cawangan (250 penamaan); Kongres Negeri; sayap Putera; had 3 penggal Pengerusi Bahagian dan Presiden (Perlembagaan MIC) |
| PPP | Ringan | Komponen BN di Semenanjung, berbilang kaum: 39 kawasan Parlimen campuran, Cawangan = Daerah Mengundi; tiada kerusi tetap (Tuntut Kerusi BN melalui Pengaruh dalam BN); krisis kepimpinan dan pembekuan ROS; sayap Putera dan Puteri (andaian; tiada perlembagaan awam) |
| PBRS (Sabah) | Ringan | Komponen BN di pedalaman Sabah: 7 kawasan Parlimen (20 DUN), kuota Pensiangan + Sook dan Bingkor; Dua Gabungan BN & GRS (kuota DUN dan pertembungan GRS); DUN dipilih dalam PRN Sabah (andaian; tiada perlembagaan awam) |
| PBB (Sarawak) | Penuh | Ranting, Cawangan (= DUN) dan Pusat; Majlis Tertinggi, Perhimpunan Agung PBB, imbangan blok Bumiputera & Pesaka, tuntutan Premier |
| PRS, SUPP, PDP (Sarawak) | Ringan | Parti rakan GPS dengan kuota kerusi; ciri teras masing-masing (Pengaruh GPS, Sokongan Bandar, Imbangan Kaum) |

PRN Sarawak dan PRU Parlimen berjalan berasingan untuk parti Sarawak. Sejak v13.9, PRN Sabah (November 2030, kemudian setiap 5 tahun) juga berasingan untuk pemain di Sabah (UMNO Sabah dan PBRS). Tab Peta memaparkan 82 DUN dan Daerah Mengundi Sarawak.

> **Penafian:** Ini permainan simulasi, bukan laman rasmi parti. Nombor, kebarangkalian dan nama pesaing ialah rekaan permainan. Kad "Laluan Karier Sebenar" ialah ringkasan fakta awam bersumber dan tidak menilai mana-mana tokoh.

## Bahasa dan simpanan

- **BM / EN:** tukar bahasa dengan butang BM | EN di pengepala. Pilihan disimpan bersama watak.
- **Pindah career:** Menu > Simpanan > Eksport/Import. Salin kod `NUSA1.` atau muat turun fail JSON, kemudian import di peranti lain. Tiada akaun diperlukan.

## Cara main

1. Buka `index.html`, isi nama, jantina, umur, tahun menjadi ahli, pilih Cawangan dan watak.
2. Di dashboard, guna **Mata Tindakan (AP)** untuk ziarah, gotong-royong, khidmat masyarakat dan kerja kepimpinan. Ini menambah **Pengaruh (IP)** dan **Kesetiaan**. AP bertambah 5 setiap bulan dan baki dibawa sehingga had 15.
3. Ikut takwim:

| Bulan | Apa berlaku |
|---|---|
| 1-3 | Kerja akar umbi (bonus +25% IP dan kesetiaan) |
| 4-5 | Mesyuarat dan pemilihan Cawangan serta sayap |
| 6 | Mesyuarat dan pemilihan Bahagian serta sayap; undi jawatan Pusat (Presiden hingga MKT dan Ketua sayap Malaysia) dalam tahun pemilihan |
| 7-8 | Antara musim |
| 9 | PAU (WTC KL, Menara Dato' Onn): Ucapan Dasar dan usul, tiada undi jawatan |
| 10-12 | Pasca-PAU, bina semula sokongan |

Takwim di atas ialah untuk UMNO. Bagi MCA: Perhimpunan Cawangan bulan 4, Perhimpunan Bahagian bulan 6 dan Perhimpunan Agung bulan 8, dengan pemilihan jawatan hanya pada tahun selepas PRU. Bagi PBB: mesyuarat dan pemilihan Ranting pada bulan 3, Cawangan pada bulan 5 dan Perhimpunan Agung PBB (PA) pada bulan 8.

4. Pemilihan jawatan hanya pada **tahun pemilihan** (2026, 2029, 2032...). Bagi UMNO, MKT menangguhkan pemilihan jika PRU dijangka dalam 12 bulan selepas musim pemilihan dan pemilihan sudah diadakan dalam penggal Parlimen semasa; musim pemilihan khas diadakan dalam 6 bulan selepas PRU dan kitaran 3 tahun bermula semula. Tahun lain ialah tahun pentadbiran, tetapi mandat perwakilan perlu dimenangi semula setiap tahun.
5. Jaga **Tataetika**. Kempen bersih membina Modal Sosial. Politik wang dan fitnah memberi kelebihan pantas tetapi boleh membawa amaran, gantung, larangan bertanding atau pemecatan.

Kesetiaan susut setiap bulan jika tidak dijaga, dan jawatan makin tinggi makin sukar dimenangi. Jika Sokongan Akar Umbi pemegang jawatan jatuh di bawah 40%, seorang **pencabar** boleh muncul. Pencabar bertanding menentang anda apabila jawatan itu dipertahankan, dan berundur jika sokongan pulih ke 55%.

Kos wang yang tertera pada butang sudah termasuk pelarasan **tahap kesukaran** (Mudah -20%, Hardcore +20%). Peruntukan dana kempen pilihan raya ialah pindahan dana, jadi tidak dilaraskan, dan bakinya dipulangkan sepenuhnya.

## Fail dalam repo

| Fail / folder | Fungsi |
|---|---|
| `index.html` | Halaman pendaftaran pemain |
| `dashboard.html` | Papan permainan |
| `js/` | Logik permainan (lihat di bawah) |
| `css/` | Gaya paparan. `index.html` memuatkan salinan CSS di dalamnya |
| `data/` | Data peta dan demografi (JSON) |
| `assets/images/` | Logo |
| `apps-script/Code.gs` | Pilihan: Google Apps Script untuk membaca data Cawangan |
| `tools/` | Alat bantuan untuk pembangun, termasuk ujian automatik (lihat di bawah) |
| `CHANGELOG.md` | Catatan perubahan setiap versi |

Modul utama dalam `js/`:

| Fail | Tugas |
|---|---|
| `save.js` | Simpan dan baca profil pemain (localStorage), pintu tunggal untuk ubah nilai |
| `calendar.js` | Takwim bulanan, AP dan elaun, susutan kesetiaan |
| `jawatan.js` | Senarai jawatan dan syarat kelayakan |
| `struktur.js` | Struktur jawatan dipilih ikut parti (MCA, MIC, PPP, PBRS, PAS, PKR, DAP, Amanah, PBB, PRS, SUPP, PDP, GAGASAN, PBS, UPKO, LDP, PHRS, PCS, BERJASA, WARISAN; komuniti PBS; AJK lantikan 1/3, syarat jawatan, pengundi khas, wakil Cawangan / Bahagian ke Perhimpunan Agung): jawatan ditutup / khas, bilangan kerusi, tangga jawatan, wakil Cawangan, syarat perwakilan |
| `election.js` | Pemilihan, kempen, kuota perwakilan |
| `meeting.js` | Persidangan Tahunan Cawangan dan Bahagian; hadir, tajuk agenda, usul komuniti dan tema Ucapan Dasar ikut parti (termasuk BERJASA dan Warisan) |
| `etika.js` | Tataetika, siasatan dan hukuman disiplin |
| `events.js` | Peristiwa rawak |
| `watak.js` | Gaya Kepimpinan dan kad Laluan Karier Sebenar |
| `map.js`, `geo.js` | Peta SVG negeri (KL, Putrajaya, Labuan berasingan), parlimen, DUN dan Daerah Mengundi |
| `menu.js` | Menu utama pada `index.html` (Sambung, Permainan Baharu, Cara Bermain) |
| `perlembagaan.js` | Modal rujukan Perlembagaan Parti (fasal boleh lipat) |
| `slot.js`, `slotpanel.js` | Slot simpanan berbilang (5 watak) dan panel Simpanan Permainan pada menu; v14.52: eksport membawa pingat, Kesihatan Simpanan, peringatan sandaran selepas PRU |
| `stress.js` | Stress, Kesihatan, tindakan Rehat dan kesan kepada risiko tamat kerjaya |
| `hayat.js` | Umur pemain, risiko kesihatan, Legacy Summary (kerjaya tamat) dan peralihan kategori mengikut umur pada AGM |
| `parti.js`, `sarawak.js` | Penjenamaan parti (nama, logo, istilah) dan peraturan khas parti Sarawak (GPS, kuota, Premier) |
| `pru.js`, `pru-ui.js` | PRU/PRN: pencalonan, manifesto, kempen 14 hari, kejutan kempen, keputusan dan status kerajaan |
| `polling.js` | Kaji Selidik Pilihan Raya: unjuran undi, status kerusi, pengundi atas pagar, demografi |
| `warroom.js` | Bilik Gerakan (War Room): zon kawasan, penghantaran jentera, pertempuran jentera, keletihan kempen |
| `kabinet.js`, `jemaah.js` | Lobi portfolio, jawatan kerajaan, Kepimpinan Negeri (MB/KM, 10 portfolio EXCO, Pejabat EXCO) dan pembentukan Jemaah Menteri oleh Perdana Menteri |
| `mof.js`, `mof-ui.js` | Modul Kementerian Kewangan: rizab, inflasi, kepuasan rakyat, Bajet Tahunan Negara, cukai dan subsidi (tab Pejabat MOF) |
| `kdn.js`, `kdn-ui.js` | Modul Kementerian Dalam Negeri: ketenteraman awam, kebebasan sivil, kesiapsiagaan, ancaman dan Operasi Khas, arahan agensi, dasar permit himpunan dan pendaftaran pertubuhan (tab Pejabat KDN) |
| `mindef.js`, `mindef-ui.js` | Modul Kementerian Pertahanan: skor keselamatan, kesiapsiagaan darat/laut/udara, insiden sempadan, perolehan aset strategik dan risiko skandal (tab Pejabat MINDEF) |
| `kkdw.js`, `kkdw-ui.js` | Modul Kementerian Kemajuan Desa dan Wilayah: sokongan luar bandar, perumahan rakyat PPRS, dana infrastruktur, projek mini dan aduan rakyat (tab Pejabat KKDW) |
| `pm.js`, `pm-ui.js` | Pejabat Perdana Menteri: majoriti Parlimen, kestabilan kabinet, krisis nasional, blok gabungan dan tuntutan, dasar mega, langkah tegas dan darurat (tab Pejabat PM) |
| `kln.js`, `kln-ui.js` | Kementerian Luar Negeri (Wisma Putra): kedudukan diplomatik, dagangan, hubungan blok, isu antarabangsa, krisis konsular, sidang kemuncak dan FTA (tab Wisma Putra) |
| `kementerian.js`, `kementerian-ui.js` | Enjin dan paparan kementerian generik (dipacu takrif) |
| `kpm.js` | Takrif Kementerian Pendidikan: kualiti, guru, ibu bapa, tindakan, dasar pentaksiran dan bahasa, isu (tab Pejabat KPM) |
| `kkm.js` | Takrif Kementerian Kesihatan: kapasiti hospital, petugas, kesihatan awam, tindakan, dasar caj dan cukai gula, wabak (tab Pejabat KKM) |
| `ke.js` | Takrif Kementerian Ekonomi: KDNK, pengangguran, pelabur, jurang pendapatan, fokus, inisiatif, kemelesetan (tab Pejabat Ekonomi) |
| `kpkt.js` | Takrif Kementerian Perumahan dan Kerajaan Tempatan: PPR bandar, PBT, bomba, dasar sewa dan majlis PBT, isu (tab Pejabat KPKT) |
| `sabah-km.js` | Pejabat Ketua Menteri Sabah: tuntutan MA63 (hak 40% hasil), kestabilan kerajaan negeri, hubungan Persekutuan (tab Pejabat Ketua Menteri) |
| `sarawak-premier.js` | Pejabat Premier Sarawak: agenda MA63 (5 perkara, fokus rundingan), perpaduan GPS, hubungan Persekutuan (tab Pejabat Premier) |
| `mb-km.js` | Pejabat Menteri Besar (negeri beraja) dan Pejabat Ketua Menteri (Melaka, Pulau Pinang): kestabilan, hubungan Istana / Yang di-Pertua Negeri, hubungan Persekutuan |
| `isu.js`, `media.js` | Isu Semasa (pendirian pemain) dan Jentera Media Digital (persepsi, Sokongan Belia, sidang media) |
| `tular.js` | Krisis tular media sosial dan pertahanan digital |
| `umno.js`, `umno-ui.js`, `umno-data.js` | Peraturan pemilihan UMNO 2025 (Pusat di Bahagian, tangguh selepas PRU, lantikan, Perhimpunan Agung Khas, Tempoh Pemilihan) dan jadual 191 Bahagian (`node tools/build-umno.js`) |
| `sabah.js` | PRN Sabah: jadual berasingan, anggaran kerusi DUN Sabah dan kerajaan negeri |
| `pbrs.js`, `pbrs-ui.js`, `pbrs-data.js` | Peraturan PBRS mod ringan (kuota BN, Kesetiaan BN dan Muhibah GRS) dan data kawasan (`node tools/build-pbrs.js`) |
| `letak.js`, `letak-ui.js` | Letak Jawatan MP / ADUN / jawatan kerajaan (penalti, PRK calon parti, tempoh bertenang lobi) dan kad Wakil Rakyat & Kerajaan |
| `pendidikan.js`, `pendidikan-ui.js` | Pendidikan pemain (tahap, sambung belajar separuh masa, Dr. untuk PhD, Doktor Kehormat) dan kad Pendidikan |
| `friends-bn.js`, `friends-bn-ui.js` | Friends of BN sebagai NPC (kuota kerusi PRU, Jemput berkempen, usul Majlis Tertinggi BN) |
| `sabah-bn.js`, `sabah-bn-ui.js` | MCA & MIC Sabah (Pemulihan Sabah, kuota MCA Sabah, Senator MIC Sabah) |
| `npc.js`, `npc-ui.js` | Lantikan pegawai (Kekalkan / Ubah) selepas menang Ketua; daftar nama NPC dalam `organisasi.js` |
| `kerusi-semasa.js` | Perubahan kerusi semasa penggal (PRK pemain, PRK selepas letak jawatan, PRK NPC) dan arkib sejarah PRU untuk carta hemisikal tab Dewan |
| `prk-luar.js` | PRK luar kawasan: dibuka sebulan, pemain membantu kempen calon parti / rakan gabungan, keputusan bulan berikutnya |
| `prk-luar-ui.js` | Kad 🗳️ PRK Luar Kawasan dalam tab Pemilihan |
| `pembangkang.js` | Ketua Pembangkang dan MP pembangkang: Naratif, Soalan Lisan, Bahas RUU, Bajet Alternatif, Undi Tidak Percaya, Kabinet Bayangan |
| `pembangkang-ui.js` | Kad pembangkang dalam tab Dewan |
| `lompat.js` | Lompat Parti: syarat, gabung profil lama dan cawangan parti baharu, Perkara 49A dan PRK |
| `lompat-ui.js` | Kad 🔀 Lompat Parti dalam tab Profil (v13.90: grid cip ikut gabungan, parti luar negeri dan jadual kesan dilipat) |
| `tyt.js` | Yang di-Pertua Negeri: syarat, tawaran, tugas Istana, pembubaran DUN, tamat penggal |
| `tyt-ui.js` | Kad laluan TYT (tab Profil) dan tab 🏰 Istana |
| `duta.js` | Duta Malaysia: pos, tugas Kedutaan, krisis konsular, penggal, elaun |
| `selepas.js` | Pilihan Selepas Politik: TYT (laluan tokoh), Duta, bersara; penantian dan limbo |
| `selepas-ui.js` | Modal Bersara (3 laluan), kad 🌅 Selepas Politik dan tab 🌏 Kedutaan |
| `sokong.js` | Sokong calon pertandingan lain: senarai calon, sokongan, keputusan, sekutu |
| `sokong-ui.js` | Kad 🗳️ Pertandingan Lain (tab Pemilihan) |
| `gerakan.js` | Gerakan Parti Negeri: program, had, susut, kesan peta dan PRU |
| `gerakan-ui.js` | Kad 📣 Gerakan Parti Negeri (tab Tindakan) |
| `senat.js` | Senator Dewan Negara: syarat, lantikan PM / DUN, RUU dari Dewan Rakyat, undi, tugas, penggal, Perkara 49 |
| `exco.js`, `exco-ui.js` | Barisan EXCO Negeri: MB / KM / Premier melantik ADUN bagi setiap portfolio, perkenan Istana, kestabilan bulanan (v14.34) |
| `dewan-rakyat.js`, `dewan-rakyat-ui.js` | Dewan Rakyat Fasa 1: sub-tab Sidang (perbahasan RUU, Titah Diraja), Jawatankuasa Pilihan Khas (PAC dan 4 lagi, lobi Pengerusi), Speaker / Timbalan Speaker (lobi, Kewibawaan Dewan, keputusan sidang) (v14.35) |
| `pejabat-pm.js`, `pejabat-pm-ui.js` | Pejabat PM Fasa 2: sub-tab Istana (Hubungan YDPA, titah, nasihat pelantikan, perkenan darurat), Negeri (hubungan 13 negeri, tuntutan, peruntukan khas), Menteri (KPI, arahan khas, teguran, ganti menteri), Bajet (tema, pelarasan kementerian) (v14.36) |
| `tpm.js`, `tpm-ui.js` | Pejabat TPM (Fasa 3): portfolio rangkap (membuka tab pejabat kementerian), Kepercayaan PM, Pengaruh pewaris, Jawatankuasa Kabinet, tugas bulanan, acara Pemangku PM, dilema kesetiaan (v14.37) |
| `ph-sarawak.js` | PH di Sarawak: pembahagian kerusi PH Sarawak (DAP / PKR / AMANAH), PRN Sarawak untuk DUN (antara muka seperti `sabah.js`), lawan GPS / PSB, ADUN pembangkang negeri (v14.38) |
| `kewangan.js`, `kewangan-ui.js` | Kewangan peribadi (Fasa 1): sub-tab Bank (simpanan, simpanan tetap, pinjaman), Saham (6 kaunter rekaan, dividen, maklumat dalaman), Pendapatan (ceramah, buku, pengarah, perunding) dalam tab Harta (v14.39) |
| `sprm.js` | Kewangan Fasa 2: tawaran rasuah besar, Risiko Siasatan SPRM, kes 5 peringkat (siasatan, reman, dakwa, bicara, keputusan), penjara, rayuan, pengampunan, hilang kelayakan Perkara 48 (sub-tab ⚖️ SPRM) (v14.40) |
| `sprm.js` (v14.47) | Satu meter Risiko SPRM dengan pecahan sumber; rantaian surat (40+) · Audit SPRM (60+, tempoh tenang 12 bulan) · siasatan (75+ / bukti); parti ikut mahkamah; Papan ⚖️ Integriti |
| `pencapaian.js` (v14.48) | 41 pencapaian dalam 6 kategori, tahap Gangsa / Perak / Emas, kemajuan; trofi dalam Rumusan Kerjaya (`pencapaian-ui.js`) |
| `stress.js` (v14.49) | Beban stres ikut semua peranan (terbesar penuh, lain 30%), Rehat sekali sebulan, Percutian setahun, had kesihatan umur, penjara |
| `rival.js` (v14.50) | Pencabar ikut jawatan (Cawangan / Bahagian / Pusat + Sayap), kekal sepenggal, personaliti, tindakan Rangkul / Dedah rekod / Lawan di lapangan |
| `media.js` (v14.51) | Imej Awam, Sokongan Belia dan Pertahanan Digital dalam kad Media & Imej; bonus permulaan kempen; satu kitaran berita sebulan; nada sidang ikut imej |
| `riwayat.js` | Riwayat kerjaya penuh untuk Rumusan Kerjaya: penanda bulanan (jawatan parti / kerajaan dengan tempoh, pilihan raya tanpa had, lompat parti, SPRM, gelaran), cerita automatik, puncak, garis masa (v14.41) |
| `pendapatan.js` | Penyata Pendapatan: semua sumber dan kos bulanan dalam 4 kumpulan (tetingkap Teruskan bulan + Harta › Pendapatan), sejarah 12 bulan sebenar (v14.42) |
| `events.js` / `EventDatabase.js` | Acara rawak: kos & ganjaran Dana berskala ikut jawatan, sekatan Duta / TYT / penjara, elak ulang 8 dan tempoh bertenang 18 bulan (v14.43) |
| `EventDatabase.js` (pek peranan) | 24 acara ikut peranan: wakil rakyat, kerajaan, Dewan / Senat, pembangkang, Duta / TYT, kewangan peribadi, SPRM, kerjaya awal (v14.44) |
| `senat-ui.js` | Kad 🏛️ Senator (tab Profil › Jawatan) dan mod Dewan Negara (tab Dewan) |
| `keluarga.js` | Keluarga dan Dinasti Politik: kahwin, anak, bimbing, sayap anak, waris separa, Anak Tokoh, Skor Dinasti; anak naik jawatan sayap sekali sepenggal pada tahun pemilihan parti (v14.45) |
| `keluarga-ui.js` | Kad 👪 Keluarga dan 🌳 Pokok Dinasti (tab Profil), 🏛️ Teruskan Dinasti (skrin Legasi) |
| `berjasa.js` | BERJASA (Lain-lain, mod ringan): Kekuatan Parti, Dakwah, pakatan pilihan raya, PRU solo, Penentu kerajaan |
| `berjasa-ui.js` | Kad 🌙 BERJASA: Parti Kecil (tab Profil) |
| `berjasa-data.js` | Dijana oleh `tools/build-berjasa.js`: kawasan operasi BERJASA |
| `grs.js` | GRS (6 parti Sabah, mod ringan): kuota kerusi GRS, Kestabilan Gabungan, krisis ADUN lompat, parti kecil |
| `grs-ui.js` | Kad 🏝️ GRS: Kerajaan Negeri Sabah (tab Profil) |
| `grs-data.js` | Dijana oleh `tools/build-grs.js`: kerusi Sabah + Labuan, kawasan operasi dan kuota setiap parti GRS |
| `warisan.js` | Warisan (Lain-lain, mod ringan): Gelombang Warisan, Jelajah, Serang isu, Pikat ADUN, kerajaan Warisan dalam PRN Sabah |
| `warisan-ui.js` | Kad ⛵ Warisan: Pembangkang Utama Sabah (tab Profil) |
| `warisan-data.js` | Dijana oleh `tools/build-warisan.js`: kawasan operasi Warisan |
| `amanah.js` | Amanah (PH, mod penuh, Perlembagaan 2022): Kawasan, Konvensyen Negeri, Konvensyen Nasional, Mesyuarat JPN 44 orang, Naratif Rahmah |
| `amanah-ui.js` | Kad 🟠 Amanah: Parti & Konvensyen (tab Profil) |
| `amanah-data.js` | Dijana oleh `tools/build-amanah.js`: Kawasan Amanah, kuota PH |
| `rundingan.js` | Rundingan Gabungan selepas Parlimen tergantung: calon rakan (PH, PN / BN, GPS, GRS, Bebas), kesediaan, lawan tradisi, Restu PAS, pilihan automatik NPC bagi pemain bukan Presiden |
| `ppp.js`, `ppp-ui.js`, `ppp-data.js` | Peraturan PPP mod ringan (Tuntut Kerusi BN, krisis kepimpinan & ROS) dan data kawasan (`node tools/build-ppp.js`) |
| `bersatu.js`, `bersatu-ui.js`, `bersatu-data.js` | BERSATU (Perikatan Nasional) mod penuh ikut Perlembagaan BERSATU: Cawangan, 181 Bahagian (Semenanjung, Sabah, WP), Badan Pimpinan Negeri, MPT dipilih di Persidangan Bahagian setiap 3 tahun, Perhimpunan Agung, Armada / Srikandi / Srikandi Muda, Ahli Bersekutu, syarat calon Presiden (Fasal 13.6, 13.8), Kesepaduan PN dan rundingan kerusi bersama PAS, kuota PN 60 Parlimen / 150 DUN. Data dijana oleh `tools/build-bersatu.js` |
| `pas.js`, `pas-ui.js`, `pas-data.js` | PAS (Perikatan Nasional) mod penuh: Kawasan, Muktamar setiap 2 tahun, perwakilan Kawasan (Fasal 18), kuota PN, kerusi PN; Fasa 2: Restu Majlis Syura, Ceramah, Dewan Ulamak / As-Sabiqun / Himpunan Pendukung, Ahli Bersekutu; data kawasan (`node tools/build-pas.js`) |
| `pkr.js`, `pkr-ui.js`, `pkr-data.js` | PKR (Pakatan Harapan) mod penuh ikut Perlembagaan PKR (pindaan hingga 11 Mac 2025): Ranting, Cabang (222 kawasan Parlimen), MPN, MPP, Kongres Nasional setiap 3 tahun, perwakilan Cabang (Fasal 17.2A), AMK 35 tahun, kuota PH, kerusi PH dan rundingan versi PH. Fasa 2: Pasukan Perwakilan Cabang (Fasal 17.2B), Semangat Reformasi, Kem Dalaman, had 3 penggal Presiden dan tangguh pemilihan (Fasal 21.11, 47.3). Data dijana oleh `tools/build-pkr.js` |
| `dap.js`, `dap-ui.js`, `dap-data.js` | DAP (Pakatan Harapan) mod penuh ikut Perlembagaan DAP (seperti pada 22.10.2019): Cawangan, JPKP (Penyelaras = Ahli Parlimen), Jawatankuasa Negeri, JTP 30 kerusi (30% wanita), Setiausaha Agung, Kongres Kebangsaan setiap 3 tahun, Wakil Cawangan (Fasal VIII.3), DAPSY, umur 17, kuota PH. Fasa 2: Mesyuarat Pertama JTP (undian dalaman, lobi), syarat calon JTP (pencalonan 2 Cawangan, ahli 2 tahun), Hubungan JTP (calon PRU), had 3 penggal Setiausaha Agung, Kongres ditangguh sebelum PRU, caruman elaun, peta Fasal VII. Data dijana oleh `tools/build-dap.js` |
| `mca.js`, `mca-ui.js`, `mca-data.js` | Peraturan khas MCA (kuota BN, kitaran pemilihan, Pusat, lantikan) dan data kawasan (`node tools/build-mca.js`) |
| `dewan.js`, `dun.js` | Sidang Dewan Rakyat dan Dewan Undangan Negeri |
| `i18n.js`, `translations*.js`, `tutorial-en.js` | Dwibahasa BM / EN |
| `js/senat.js`, `js/senat-ui.js` (v14.21, v16.24) | Dewan Negara: Senator, sub-tab, carta 70 kerusi, Yang di-Pertua, laluan ke Kabinet (rombakan Julai, lobi tahunan, tawaran selepas PRU) |
| `js/pemerintah.js`, `js/pemerintah-ui.js` (v16.27) | Siapa memerintah: PM, MB, kabinet, EXCO, sejarah; carta kepimpinan parti |
| `js/sumpah-3d.js`, `tools/dewan3d/sumpah.mjs` (v16.27) | Istiadat angkat sumpah 3D |
| `js/pegawai.js`, `js/pegawai-ui.js` (v16.29) | Jawatan lantikan politik dan Pembantu Peribadi |
| `js/keluarga-pilihan.js`, `js/keluarga-pilihan-ui.js` (v16.29) | Nama keluarga, perancangan anak, cadangan anak oleh Presiden |
| `js/mini-game.js`, `js/mini-3d.js` | Mini game 3D Pemilihan dan Mesyuarat: peraturan dan paparan (v16.31) |
| `js/krisis-negara.js`, `js/krisis-negara-ui.js` | Krisis Negara: enjin dan paparan (v16.33) |
| `js/gps-parlimen.js`, `js/gps-parlimen-ui.js` | Parti GPS di Parlimen: kuota, blok, jawatan, Majlis Tertinggi (v16.34) |
| `css/susun.css`, `js/susun.js` | Susun atur kemas: lajur komputer, menu Tindakan telefon, baris kad (v16.35) |
| `js/kewangan-parti.js`, `js/kewangan-parti-ui.js` | Kewangan Parti: yuran, derma, barangan, program, audit (v16.37) |
| `js/tukar-kerajaan.js`, `js/tukar-kerajaan-ui.js` | Tukar kerajaan di tengah penggal: rundingan senyap, Istana, akibat (v16.38) |
| `js/pejabat-khidmat.js`, `js/pejabat-khidmat-ui.js` | Mula sebagai calon Bebas, Pejabat Khidmat, penentu kerajaan (v16.41) |
| `js/gaji.js` | Gaji jawatan awam ikut kadar sebenar dan negeri, serta potongan (v16.42) |
| `js/projek-kawasan.js`, `js/projek-kawasan-ui.js` | Projek besar kawasan dengan baki peruntukan (v16.42) |
| `js/legasi-pm.js`, `js/legasi-pm-ui.js` | Diplomasi PM, pelabur asing, projek negara, kedudukan ASEAN, rekod penggal PM dan MB (v16.44) |
| `js/tukar-gabungan.js`, `js/tukar-gabungan-ui.js` | Presiden parti sedia ada menukar gabungan (v16.47) |
| `tools/dewan3d/pentas.mjs` (v16.48) | Pentas 3D Debat calon di TV dan Sidang Kemuncak ASEAN |
| `js/profesional.js`, `js/profesional-ui.js` | Kehidupan sebelum politik: pengajian dan kerja (v16.49) |
| `js/rapor.js` | Rapor kerajaan setiap penggal dan prestasi Menteri (v16.56) |
| `js/usul-mp.js` | Usul percaya / tidak percaya oleh Ahli Parlimen (v16.56) |
| `js/usul-rapor-ui.js` | Kad usul dan rapor (v16.56) |
| `js/kahwin-3d.js` | Majlis persandingan 3D (v16.58) |
| `js/pentas-dunia.js`, `js/pentas-dunia-ui.js` | Majlis projek 3D, konflik dunia, undian dan ucapan PBB (v16.63) |
| `js/ip-jawatan.js` | IP bulanan daripada jawatan, had 45 (v16.62) |
| `js/saudara.js`, `js/saudara-ui.js` | Pengajian, kerjaya, sakit, kes dan penjara adik-beradik serta ibu bapa (v16.65) |
| `js/keluarga-politik.js` | Ibu bapa dan adik-beradik ahli politik (v16.59) |
| `js/keluarga-politik-ui.js` | Kad dan modal keluarga politik (v16.59) |
| `js/meja.js` bahagian negeri (v16.28) | Rundingan kerajaan negeri apabila DUN tergantung: `calonNegeri`, `sahkanNegeri`, `perjanjianNegeri` |
| `js/meja.js`, `js/meja-ui.js` (v16.26) | Meja rundingan membentuk kerajaan: Presiden (5 hari), wakil runding, perjanjian, janji gabungan |
| `js/kemaskini-data.js`, `js/kemaskini-ui.js` (v16.22) | Apa yang baharu: catatan kemas kini untuk pemain (BM / EN). Setiap versi baharu wajib menambah catatan |
| `js/telefon.js`, `css/telefon.css`, `js/lebih-ui.js` (v16.19) | Paparan telefon ringkas (≤600px) dan kerja lebih masa (+1 AP dibayar dengan Stress; enjin dalam `js/stress.js` CONFIG.LEBIH) |
| `js/pejuang.js`, `js/pejuang-ui.js`, `js/pejuang-data.js`, `data/pejuang-semenanjung.csv`, `tools/build-pejuang.js` (v16.17) | Parti PEJUANG: komponen kecil PN (kod wakil `PAS`), kuota Jerlun + kerusi hasil Rundingan Kerusi, kerusi nasional diasingkan daripada PN |
| `js/muda.js`, `js/muda-ui.js`, `js/muda-data.js`, `data/muda-semenanjung.csv`, `tools/build-muda.js` (v16.16) | Parti MUDA: tiada cawangan / sayap, pemilihan dua peringkat (25 ahli JKEP, kemudian JKEP memilih Presiden), janji kepada tiga kumpulan, Sekolah Politik, Blok Progresif |
| `js/bersama.js`, `js/bersama-ui.js`, `js/bersama-data.js`, `data/bersama-semenanjung.csv`, `tools/build-bersama.js` (v16.15) | Parti BERSAMA: tiada cawangan / bahagian / sayap (`STRUKTUR.BERSAMA.tanpaStruktur`), Mata Kancil, pangkat, penilaian calon, undi digital semua ahli |
| `js/gabungan-sendiri.js`, `js/gabungan-sendiri-ui.js` (v16.13, v16.14) | Parti sendiri menyertai BN / PH / PN (permohonan, kuota, hubungan, tuntut kerusi, keluar) atau mengetuai gabungan sendiri (Perpaduan, tuntutan, penentu kerajaan). `wakilKod(p)` = kod parti untuk logik gabungan |
| `js/reputasi-ui.js` (v16.12) | Kotak Reputasi dalam kad atas dan modal butiran (paparan sahaja) |
| `js/parti-sendiri.js`, `js/parti-sendiri-ui.js` (v16.11) | Parti yang ditubuhkan pemain (kod dalaman `PSENDIRI`, `p.partiSendiri`): borang, ROS, Kekuatan, Bahagian, pakatan kerusi, enjin PRU dan pemilihan parti |
| `js/berita.js`, `js/berita-ui.js` (v16.10) | Akhbar bulanan daripada log permainan: tiga akhbar, keratan, simpan PNG (`p.berita`); teks BM / EN dalam modul |
| `js/wakil.js`, `js/wakil-ui.js` (v16.09) | 222 Ahli Parlimen (anggaran pemenang sama jumlah dengan carta), kerusi setiap menteri, peta dan carian; `padan()` dikongsi dengan Malam Undi 3D |
| `js/prestasi.js`, `js/prestasi-ui.js` (v16.08) | Prestasi Negeri: indeks, lima petunjuk, Projek Mega dan kedudukan 13 negeri untuk EXCO / MB / ADUN kerajaan (`p.prestasi`) |
| `js/ikon.js` (v16.07) | Set ikon komik SVG untuk tab utama: `NusaIkon.svg(kod)` atau `<span data-ikon="kod">` |
| `js/gelaran-3d.js`, `js/dewan-3d-enjin.js` (v16.06) | Istiadat kurniaan gelaran 3D (pilihan), dimainkan apabila gelaran diterima. Sumber enjin: `tools/dewan3d/gelaran.mjs` |
| `js/ceramah-3d.js`, `js/dewan-3d-enjin.js` (v16.04) | Ceramah Perdana 3D (pilihan) dalam kempen PRU: tiga pilihan ucapan menentukan kedudukan dalam julat sokongan sedia ada. Sumber enjin: `tools/dewan3d/ceramah.mjs` |
| `js/pejabat-3d.js`, `js/dewan-3d-enjin.js` (v16.03) | Pejabat Anda 3D (pilihan, Profil › Ringkasan): lima bilik ikut jawatan, isi ikut simpanan, pintasan barang. Sumber enjin: `tools/dewan3d/pejabat.mjs` |
| `js/undi-3d.js`, `js/dewan-3d-enjin.js` (v16.02) | Malam Pengiraan Undi 3D (pilihan) selepas hari mengundi PRU: peta 222 kawasan, kiraan langsung kerusi pemain. Sumber enjin: `tools/dewan3d/undi.mjs` |
| `js/avatar.js` (v16.01) | Avatar PKR: baju korporat putih (kolar biru muda berlapik merah), tudung putih, latar biru |
| `js/dewan-3d.js`, `js/dewan-3d-enjin.js`, `js/dewan-ui.js` (v16.00) | Paparan 3D pilihan bagi Dewan Rakyat / DUN dan belah bahagi RUU; enjin three.js dimuat hanya apabila dipilih. Sumber enjin & arahan bina: `tools/dewan3d/enjin.mjs` |
| `js/app.js`, `js/negeri.js` (v15.24) | Turutan lencana Profil ikut pangkat: parti (termasuk Ketua Negeri) → wakil rakyat / kerajaan → Badan / Veteran |
| `js/negeri.js`, `css/style.css` (v15.23) | Lencana Ketua Negeri: teks tidak lagi terpotong |
| `js/runding.js`, `js/runding-ui.js` (v15.22) | Mini game Rundingan Kerusi: kerusi di luar kuota gabungan (modal PRK, pencalonan PRU, butang Runding Kerusi Negeri); 3 pusingan, 5 kad, sasaran 70 |
| `js/negeri.js`, `js/app.js` (v15.21) | Pengerusi Badan Perhubungan / Ketua Sayap Negeri: lencana Profil, "Runding Kerusi <gabungan> Negeri", skor prestasi (bukan kedudukan calon) |
| `js/keluarga.js`, `js/keluarga-ui.js`, `js/riwayat.js`, `js/lompat.js` (v15.20) | Waris: ayah/ibu = generasi lalu & pasangannya, adik-beradik = anak lain (umur/kerjaya kekal), Allahyarham/Allahyarhamah/mendiang, tahun wafat; calon waris ikut had umur sayap; riwayat "Menyertai parti baharu" selepas dipecat |
| `js/dewan-ui.js`, `js/pembangkang.js`, `js/pembangkang-ui.js`, `js/events.js` (v15.19) | Pemain dipecat (Bebas): kerusi dalam blok Bebas/lain di carta Dewan, "Ahli Parlimen Bebas (pembangkang)", acara rawak tanpa unsur parti |
| `js/parti.js`, `js/paparan.js`, `js/prk.js`, `js/pru-ui.js`, `js/app.js` (v15.18) | Pemain dipecat (Bebas): logo Nusa + "Bebas" di bar atas, "bekas parti anda", sentimen tanpa AJK / populariti parti, "Anda (Bebas)" dalam PRK |
| `js/bebas.js`, `js/bebas-ui.js` (v15.17) | 🧍 Wakil Bebas: mesra kerajaan / pembangkang (modal selepas menang, kad Profil, tukar setahun sekali, amaran Dewan, Pengerusi GLC) |
| `js/prk.js`, `js/pru-ui.js` (v15.16) | PRK: pemain dipecat boleh bertanding sebagai calon Bebas |
| `js/lompat.js`, `js/lompat-ui.js`, `js/app.js` (v15.15) | Lompat parti: keluarga berpindah (jawatan sayap lama tamat), nota wakil Bebas dipecat, tahun keahlian baharu |
| `js/keluarga.js`, `js/keluarga-ui.js` (v15.14) | 🔄 Transisi sayap anak & pasangan (Puteri → Wanita, Pemuda → Induk, Putera → Pemuda, Wanita → Induk), jawatan Induk, bekas jawatan |
| `js/keluarga.js` (v15.13) | Serah kerusi: anak menggantikan anda di DUN itu (status ADUN anda dilepaskan); satu DUN satu anak |
| `js/keluarga.js`, `js/keluarga-ui.js` (v15.12) | 🔁 Serah kerusi kepada semua anak 21+; risiko dinasti tiga tahap ikut asas parti |
| `js/keluarga.js`, `js/keluarga-ui.js` (v15.11) | 🧓 Ibu bapa bernama (ziarah, restu, rawatan) & adik-beradik berinteraksi (hubungan, jumpa, tindakan ikut kerjaya, rumah terbuka, pusaka) |
| `js/laluan.js`, `js/laluan-ui.js` (v15.10) | Calon Menteri Besar NPC: jantina / generasi ikut jawatan (Ketua Wanita Negeri perempuan) |
| `js/pru.js`, `js/pru-ui.js` (v15.09) | Bar keputusan pengundian: peratus sebaris + petunjuk; label lawan bukan parti sendiri / parti asal calon Bebas |
| `js/keluarga.js` (v15.08) | Pasangan / menantu keturunan dari generator lama: gelaran bapa ditambah ("Sharifah … binti Syed …") |
| `js/kerabat.js`, `js/keluarga.js`, `js/app.js` (v15.07) | Anak mewarisi awalan keturunan daripada nama bapa (Tengku / Syed→Sharifah ...); skrin sentuh: ketik butang lumpuh → toast sebab |
| `js/badan.js`, `js/badan-ui.js` (v15.06) | ⚖️ Lembaga Disiplin & Jawatankuasa Perlembagaan sebagai badan bebas: syarat tawaran, konflik kepentingan, kes disiplin, barisan Presiden bebas / setia |
| `js/data.js` (v15.05) | 🧑‍🤝‍🧑 Enjin nama NPC: generasi (klasik / pertengahan / moden), ejaan & bentuk pelbagai, keturunan, gaya negeri, larangan nama sebenar, tiada pendua, panggilan |
| `js/badan.js`, `js/badan-ui.js` (v15.04) | 🏛️ Badan UMNO: UMNOSiswa, Kelab UMNO Luar Negara, Majlis Ulama, lantikan Presiden (majlis / jawatankuasa / sekretariat) |
| `js/veteran.js`, `js/veteran-ui.js` (v15.03) | 🎖️ Veteran UMNO: kelab veteran, pemilihan dengan enjin yang sama, aktiviti, lencana & pencapaian |
| `js/kewangan-ui.js`, `js/pendapatan.js`, `js/app.js` (v15.02) | Penyata dana: bersih & baki dana sekarang → selepas, label kasar, toast perubahan dana (baris 83) |
| `index.html`, `js/app.js`, `js/parti.js`, logo PNG (v15.01) | Baki audit: EN PSM/DAP Cara bermain, gaya sebaris logo hero, logo PNG −143 KB |
| `index.html`, `js/app.js`, `css/style.css`, `css/tema-index.css` (v15.00) | Susun atur: menu utama dalam skrin pertama telefon, grid gabungan, borang daftar lebih pendek, bar pratonton watak |
| `index.html`, `js/app.js`, `js/menu.js`, `js/calendar.js` (v14.99) | Pembaikan audit hero & skrin daftar: takwim ikut parti, Escape, fon woff2, logo malas, butang Menu telefon |
| `index.html`, `js/app.js` (v14.98) | Data kawasan parti dimuat secara malas (−420 KB), gaya sebaris → kelas, theme-color / Open Graph / noscript |
| `index.html`, `css/style.css`, `css/tema-index.css` (v14.97) | Audit index.html: butang bahasa di telefon, `.btn[hidden]`, CSS sebaris dijana semula, kamus EN tambahan, axe-core 0 pelanggaran |
| `psm.js`, `psm-ui.js`, `psm-data.js`, `parti.js` (v14.96) | PSM (Parti Sosialis Malaysia) dalam Lain-lain: mod ringan, Parti Kecil (kempen isu, khidmat rakyat, pakatan / Kuasa Ketiga, penentu kerajaan) |
| `sosial.js`, `sosial-ui.js`, `gelaran.js` (v14.95) | Media Sosial (pengikut, hantaran, tular / kontroversi, pengurus); gelaran Datuk ikut istiadat tahunan berpeluang (48 bulan, Reputasi ≥ 55) |
| `putaran.js`, `organisasi.js` (v14.94) | Putaran pemimpin sayap NPC setiap tahun pemilihan (had penggal Pemuda / Puteri), tag 🆕 / sejak dalam Struktur |
| `kerabat.js`, `kerabat-ui.js`, `gelaran.js`, `keluarga.js`, `index.html` (v14.93) | Kerabat Diraja: keturunan semasa cipta watak, gelaran Tengku / Tunku / Raja / Syed, Hubungan Istana, pasangan & anak kerabat (Megat / Puteri Perak & Kedah) |
| `rizab.js`, `rizab-ui.js`, `sprm.js`, `pru.js` (v14.92) | Dana Rizab Kerajaan: selewengkan rizab negeri / MOF, bukti SPRM, Laporan Ketua Audit Negara, hukuman Seksyen 409 |
| `dhpp.js`, `dhpp-ui.js`, `pas.js`, `pru.js` (v14.91) | DHPP diperluas: keahlian & bonus undi, program, Pemilihan DHPP di tab Pemilihan, Timbalan Ketua Pusat, ucapan Muktamar, kuota calon, peristiwa istilah |
| `pas.js`, `pas-ui.js`, `index.html` (v14.90) | DHPP (Dewan Himpunan Pendukung PAS) dinamakan jelas & kelihatan kepada semua pemain PAS |
| `keluarga.js`, `keluarga-ui.js`, `kerusi-parti.js`, `kerusi-parti-ui.js` (v14.89) | Nama pasangan & anak ditetapkan pemain; kad Kerusi Parti (pembahagian gabungan BN / PH / PN daripada data demografi) & Rundingan Kerusi Gabungan |
| `populariti.js`, `populariti-ui.js`, `dewan.js` (v14.88) | Meter Populariti Parti nasional (tindakan, hanyut, Tadbir Urus, skandal; PRU guna meter); kerajaan parti tunggal (whip parti) |
| `gelaran.js`, `sampingan-ui.js` (v14.87) | Gelaran kekal walaupun digantung / dipecat parti; Istana menarik balik selepas sabitan mahkamah; simpanan lama dipulihkan |
| `pru.js`, `keluarga.js`, `prk.js`, `save.js`, `calendar.js`, `negeri.js`, `organisasi.js` (v14.86) | Pembetulan maklum balas: ADUN negeri lain bukan PRN Sarawak, kerusi anak, render lebih pantas, penyesuaian tunai, mod gelap Keluarga, Pengerusi Negeri AMANAH, anak dalam Struktur, Bersara dalam Menu |
| `pru.js`, `pru-ui.js` (v14.85) | Presiden parti yang juga ADUN di negeri yang dimenangi boleh memilih Menteri Besar / Ketua Menteri dalam rundingan nasional (termasuk majoriti sendiri) |
| `laluan.js`, `laluan-ui.js`, `kabinet.js`, `pru-ui.js` (v14.84) | Laluan PM & MB: calon MB ikut skor (mana-mana ADUN parti, perkenan Istana), Krisis Majoriti tengah penggal (Akuan Berkanun, menghadap Agong), calon kompromi PM selepas PRU, pencapaian Majoriti Akuan Berkanun |
| `gelaran.js`, `sampingan-ui.js` (v14.83) | Pembetulan: penarikan balik gelaran (dipecat) hanya bagi gelaran sedia ada; gelaran baharu selepas kembali aktif dipaparkan; senarai gelaran dilucut |
| `tools/semak-terjemahan.js`, `tools/jalan-ujian.js`, `tutorial.js` (v14.82) | Semakan kamus terjemahan (templat lemah / pemegang tempat / percanggahan baharu), pelari ujian dengan ulangan & laporan goyah, petua tutorial disekat dalam pelayar automatik |
| `prk.js`, `pru-ui.js`, `pendidikan.js`, `mesyuarat2.js`, `keluarga.js` (v14.81) | Kemas: kiraan semula 4%, pindaan hanya penentang Kuat, Pengajian Am, momentum Bahagian, keluarkan amanah, PRK dengan ciri v14.78 |
| `pru.js`, `tools/sim-imbangan.js` (v14.80) | Imbangan PRU: pulangan berkurang bagi bonus khas bertindih, angka tindakan v14.78 dikurangkan |
| `mesyuarat2.js`, `mesyuarat2-ui.js`, `meeting.js` (v14.79) | Mesyuarat diperluas: draf usul & penyokong, lobi perwakilan, bahas interaktif, pindaan, usul tergempar, resolusi 12 bulan, mesyuarat AJK bulanan, usul tidak percaya, minit |
| `pru.js`, `pru-ui.js`, `prk.js` (v14.78) | Pilihan raya diperluas: Hari Penamaan, had perbelanjaan & penyata 31 hari, debat calon, tokoh turun padang, undi awal, hari mengundi & keluar mengundi, PACA, kiraan langsung, kiraan semula, ucapan & petisyen |
| `keluarga.js`, `keluarga-ui.js` (v14.77) | Keluarga diperluas: Ketua Sayap Bahagian & serah kerusi DUN kepada anak, menantu / besan / cucu, pasangan bersayap & Yayasan, ibu bapa & adik-beradik, rumah / isytihar harta / amanah, wawancara, kempen digital, 7 peristiwa |
| `pendidikan.js`, `pendidikan-ui.js` (v14.76) | Pendidikan diperluas: 6 bidang, 10 institusi bernama, mod jarak jauh, alumni, peristiwa & tesis, ijazah kilang, kursus bahasa, gelaran akademik, biasiswa, pendidikan anak |
| `mca.js`, `mic.js`, `app.js` (v14.75) | Ketidakhadiran MCA (Perkara 157) / MIC: amaran awal 2 bulan, banner notis di semua tab, pengesahan Bulan seterusnya, mesej jawatan seterusnya yang terjejas |
| `pru.js`, `pru-ui.js` (v14.74) | Senarai pencalonan & Jawatankuasa Pemilihan Calon (semua parti): serah nama, senarai pendek 2 pesaing, lobi, Parlimen ikut tahap jawatan (bukan syarat mutlak Ketua Bahagian), bantu kempen |
| `election.js`, `umno.js`, `umno-ui.js`, `app.js` (v14.73) | UMNO: Pemilihan Pusat ikut kolej 191 Bahagian (satu Bahagian satu undi; Naib Presiden 3 teratas, MKT 25 teratas; pemenang paling banyak Bahagian) |
| `struktur.js`, `ppp.js`, `parti.js` (v14.72) | PPP ikut penyelidikan 2023–2026: Timbalan Presiden dipertandingkan, Majlis Tertinggi 18 kerusi dipilih, pemilihan setiap 5 tahun dari 2028 |
| `struktur.js`, `jawatan.js` (v14.71) | DAP: calon Setiausaha / Bendahari / Setiausaha Organisasi JPKP = anggota JPKP (Pengerusi Cawangan, Ketua DAPSY / Wanita kawasan, ADUN, Ahli Parlimen) |
| `app.js`, `riwayat.js`, `keluarga-ui.js` (v14.70) | Rumusan Kerjaya: istilah parti pada masa itu walaupun kerjaya tamat semasa bermain; pertukaran parti sentiasa dalam garis masa; baris Keluarga tidak terhimpit di telefon |
| `struktur.js`, `amanah.js`, `amanah-ui.js` (v14.69) | AMANAH: Pemilihan Pusat hanya Ahli JPN; Presiden, Timbalan & Naib Presiden dipilih Mesyuarat JPN; langkah JPN dalam tab Pemilihan |
| `dap.js`, `dap-ui.js`, `app.js` (v14.68) | DAP: semua langkah JTP (Pencalonan → Kongres → Mesyuarat Pertama JTP → Keputusan) dalam tab Pemilihan › Pemilihan Pusat; lencana "!" bulan 4 |
| `struktur.js`, `dap-ui.js` (v14.67) | DAP: Pemilihan Pusat hanya Ahli JTP; pegawai JTP dipilih Mesyuarat Pertama JTP |
| `integriti.js`, `lompat.js`, `prk.js` (v14.66) | DAP / AMANAH: ingkar arahan parti = keahlian terhenti, kerusi dikosongkan, PRK (Bebas / parti baharu / tidak bertanding) |
| `dap.js`, `lompat.js` (v14.65) | Perkara 49A: wakil rakyat yang dipecat kekal kerusi (Bebas) dan membawanya ke parti baharu; keluar parti terus = kerusi dikosongkan + PRK |
| `keluarga.js`, `keluarga-ui.js` (v14.64) | Subtab 👪 Keluarga: pasangan berlatar, Keharmonian (↔ Stres), Masa bersama anak, sifat / Pendidikan / kerjaya anak, 8 peristiwa keluarga, belanja rumah tangga & gaya hidup, Pegawai Khas, sokong kempen anak |
| `parti.js`, `i18n.js`, `riwayat.js` (v14.63) | Rekod sejarah dijenamakan ikut parti pada masa itu (`data-jenama-parti`, `data-jenama-skip`): Rumusan Kerjaya, log aktiviti, rekod lompat parti |
| `dewan.js`, `dewan-rakyat.js`, `dewan-ui.js` (v14.62) | Undian RUU ikut Whip, lobi +2..5 (had 4), Soalan Lisan MP, Defensif ikut KPI, susun atur tab Dewan (perkara mendesak di atas, carta dilipat, bar undian) |
| `meeting.js` (v14.61) | Ganjaran Sokongan tidak diredam, penalti diredam, label IP sebenar, blok penentang usul, penalti pengerusi tidak hadir |
| `election.js`, `jawatan.js`, `calendar.js` (v14.60) | Ayunan hari mengundi ±6, pesaing ikut takrif jawatan (Ahli MKT 45 calon), anggaran peluang dengan label + julat, susun atur tab Pemilihan |
| `kabinet.js`, `pm.js`, `pm-ui.js`, `mof.js` (v14.59) | PM / MB tidak dirombak (Tekanan Kepimpinan → kestabilan kerajaan), susutan rombakan ikut penarafan, isu kerajaan negeri, PM rangkap Menteri Kewangan |
| `meeting.js` (v14.58) | Pengaruh mesyuarat ikut peringkat (IP rujukan 100 / 400 / 1,500), ganjaran Pembawa ikut kesukaran + label Kesukaran, kolam usul 14 / 12 / 12 tanpa ulangan 2 tahun |
| `pru.js`, `pru-ui.js` (v14.57) | Kekuatan kerusi UMNO / AMANAH + lencana Selamat / Marginal / Sukar, kesan berkurang jika tindakan kempen berulang, 16 kejutan tanpa ulangan, kerusi nasional MCA / MIC / PPP |
| `sw.js`, `pwa.js`, `i18n.js` (v14.56) | Prestasi: cache dahulu setiap versi, semakan versi ringan, kamus EN dimuat ikut keperluan (`data-en`) |
| `gelaran.js` (v14.55) | Gelaran kebesaran: tangga sebenar setiap negeri (T1–T4, singkatan darjah), simpanan setiap negeri, Gelaran Utama (tertinggi / pilih sendiri), gelaran pasangan, WP |
| `lompat.js` (v14.54), `blok.js` (v14.54) | Lompat parti mengekalkan rekod peribadi (bank, pendapatan, keluarga, riwayat, SPRM, Senator / Duta), Imej Awam −10; janji blok sayap yang ditepati = +1 kerusi perwakilan sayap |
| `tutorial.js` (v14.53), `misi.js` (v14.53) | Tutorial teras 14 langkah, petua kontekstual sebulan sekali, Codex (Panduan Lanjutan, Pencabar, Simpanan); Misi Bulanan 4 misi setiap sayap + laluan Utama |
| `app.js` | Menggabungkan semua modul ke dalam dashboard |

Data permainan disimpan dalam pelayar (localStorage). Tiada pelayan atau akaun diperlukan.

## Latar belakang menu

Menu utama menggunakan ilustrasi asal `assets/images/menara-dato-onn.svg`. Untuk guna foto sebenar, simpan foto anda sebagai `assets/images/menara-dato-onn.jpg` (disyorkan menegak, lebar sekitar 1200 px atau lebih). Foto itu akan dipaparkan menggantikan ilustrasi secara automatik. Pastikan anda berhak menggunakan foto tersebut.

## Jalankan di komputer

Buka `index.html` terus dalam pelayar, atau jalankan pelayan ringkas supaya peta dimuat dengan betul:

```
python3 -m http.server 8000
```

Kemudian buka `http://localhost:8000`.

## Kemas kini kod

- Jika anda ubah fail dalam `css/`, jalankan `node tools/inline-css.js` supaya `index.html` dikemas kini.
- Jika anda ubah senarai fail JS, CSS atau imej, kemas kini senarai `ASAS` dan naikkan `VERSI` dalam `sw.js` supaya pemain menerima cache baharu.
- Untuk melaras kesukaran, ubah nilai ini:
  - `election.js`: `GANDA_KESUKARAN`, `ARAS_PESAING`, `IP_SKALA`
  - `jawatan.js`: `ipMin`, `pangkatMin` dan `kesukaran` pada setiap jawatan
  - `calendar.js`: `SUSUT_BULANAN`, `AP_BULANAN`, `DANA_ASAS`
  - `save.js`: `REDAMAN_IP`

## Ujian automatik

Logik permainan boleh diuji tanpa pelayar menggunakan Node.js (versi 16 atau lebih baharu). Tiada pakej perlu dipasang.

```
node tools/ujian.js          # ujian peraturan permainan (kos, pemilihan, cabaran, disiplin, PRU, simpanan)
node tools/ujian.js cabaran  # jalankan ujian yang namanya mengandungi "cabaran" sahaja
node tools/simulasi.js       # bot memainkan 12 kerjaya penuh (sehingga 40 tahun permainan setiap satu)
node tools/simulasi.js 30 600 1000   # 30 kerjaya, maksimum 600 bulan, benih rawak bermula 1000
```

```
node tools/ujian-bahasa.js       # ujian dwibahasa tanpa pelayar: kamus dan teks data permainan ada EN (-v untuk senarai penuh)
node tools/ujian-pelayar.js      # asap pelayar dalam EN (perlu Playwright; dilangkau jika tiada). BULAN=12 untuk lebih lama
node tools/ujian-pbb.js          # pelayar: daftar sebagai ahli PBB (penjenamaan, peta Sarawak, istilah, lobi dan Pejabat Menteri Sarawak)
PARTI=SUPP node tools/ujian-prs.js   # pelayar: parti mod ringan (PRS lalai; SUPP atau PDP)
node tools/ujian-indeks.js       # pelayar: halaman utama dan pendaftaran
node tools/ujian-jemaah.js       # pelayar: Jemaah Menteri (pilih TPM, 29 portfolio, calon struktur parti)
node tools/ujian-prk-luar.js     # pelayar: PRK luar kawasan (kad tab Pemilihan, bantu kempen, EN)
node tools/ujian-pembangkang.js  # pelayar: Ketua Pembangkang (kad tab Dewan, tindakan, Kabinet Bayangan, EN)
node tools/ujian-lompat.js       # pelayar: Lompat Parti hujung ke hujung (kad Profil, borang cawangan baharu, EN)
node tools/ujian-bebas.js        # pelayar: Calon Bebas PRU (pencalonan, kempen, EN)
node tools/ujian-tyt.js          # pelayar: Yang di-Pertua Negeri (tawaran, tab Istana, tugas, EN)
node tools/ujian-selepas.js      # pelayar: Pilihan Selepas Politik (modal Bersara, pos Duta, tab Kedutaan, EN)
node tools/ujian-sokong.js       # pelayar: Sokong Calon Pertandingan Lain (kad tab Pemilihan, EN)
node tools/ujian-gerakan.js      # pelayar: Gerakan Parti Negeri (kad tab Tindakan, EN)
node tools/ujian-peta-sentuh.js  # pelayar telefon: seret satu jari, zum cubit dan ketik pada tab Peta
node tools/ujian-peta-dun.js     # pelayar: peta Wilayah Persekutuan dipisahkan, aras DUN, peta satu DUN (EN)
node tools/ujian-kertas-undi.js  # pelayar: kertas undi dalam mesyuarat (halaman setiap jawatan, semak, masukkan undi, ringkasan, EN)
node tools/ujian-lantikan-negeri.js # pelayar: lantikan Ketua Sayap Negeri dalam satu senarai (sahkan sekali, EN)
node tools/ujian-status-ahli.js   # pelayar: lencana dan banner dipecat / digantung, Profil bukan ahli (BM dan EN)
node tools/ujian-exco.js         # pelayar: MB membentuk Barisan EXCO Negeri dalam satu senarai (EN)
node tools/ujian-dewan-rakyat.js # pelayar: Ahli Parlimen berbahas, sertai PAC, lobi Speaker di tab Dewan (EN)
node tools/ujian-pejabat-pm.js   # pelayar: PM di sub-tab Istana, Negeri, Menteri, Bajet, Kuasa (EN)
node tools/ujian-kewangan.js     # pelayar: tab Harta sub-tab Bank, Saham (maklumat dalaman), Pendapatan, SPRM (tawaran, pembelaan, penjara) (EN)
node tools/ujian-legasi.js       # pelayar: Rumusan Kerjaya baharu (cerita, puncak, garis masa, jalur parti) untuk kerjaya panjang (EN)
node tools/ujian-pendapatan.js   # pelayar: Penyata Pendapatan (Harta › Pendapatan + tetingkap Teruskan bulan), sejarah 12 bulan sebenar (EN / BM=1)
node tools/ujian-pencapaian.js   # pelayar: panel Pencapaian (kategori, tahap, penapis) dan trofi Rumusan Kerjaya (EN / BM=1)
node tools/ujian-acara.js        # pelayar: acara rawak berskala (chip pengganda, bayaran = paparan) untuk Menteri (EN / BM=1)
node tools/ujian-ph-sarawak.js   # pelayar: pendaftaran AMANAH/PKR Sarawak (petunjuk kuota PH Sarawak) dan jadual PRN Sarawak
node tools/ujian-tpm.js          # pelayar: Pejabat TPM (rangkap KKDW, tugas, Pemangku PM) dan lobi semua portfolio dengan cip tapis (EN)
node tools/ujian-senat.js        # pelayar: Dewan Negara (kad Senator, lantikan, undi RUU, tugas, EN)
node tools/ujian-keluarga.js     # pelayar: subtab Keluarga (v14.64), Masa bersama anak, gaya hidup, Teruskan Dinasti, Pokok Dinasti (BM / EN)
node tools/ujian-berjasa.js      # pelayar: menu Lain-lain, daftar BERJASA, kad Parti Kecil, kerusi, EN
node tools/ujian-grs.js          # pelayar: menu GRS, daftar Gagasan (Beliawanis), kad GRS, krisis, LDP, kerusi, EN
node tools/ujian-warisan.js      # pelayar: cip Warisan, daftar Sabah (Wira / Wirawati), kad Warisan, kerusi, EN
node tools/ujian-amanah.js       # pelayar: cip Amanah (PH), daftar (WARDA / AWAN), kad Amanah, Konvensyen Negeri, Mesyuarat JPN, EN
node tools/ujian-isu.js          # pelayar: Isu Semasa dan Sidang Media
node tools/sim-imbangan.js 400  # analisis imbangan PRU (kadar menang ikut mod bonus); KHAS=1.5,0.25 CADANGAN=1 untuk uji penalaan
node tools/jalan-ujian.js        # SEMUA ujian: unit + semakan terjemahan + pelayar (selari, ulang yang gagal sekali)
node tools/semak-terjemahan.js   # semakan kamus terjemahan (--kemaskini untuk kemas kini senarai asas)
node tools/ujian-prk81.js        # pelayar: PRK v14.81 (penamaan, hari mengundi, kiraan langsung, penyata, EN)
node tools/ujian-bebas.js            # pelayar: wakil Bebas pilih kedudukan, lencana, kad Profil, tukar (EN=1 untuk semakan BM bocor) v15.17
node tools/ujian-runding.js          # pelayar: mini game Rundingan Kerusi dari modal PRK (EN=1 untuk semakan BM bocor) v15.22
node tools/ujian-kemaskini.js       # pelayar: Apa yang baharu (EN=1) v16.22
node tools/ujian-telefon.js         # pelayar: paparan telefon, kerja lebih masa, tutorial telefon (EN=1) v16.19
node tools/ujian-pejuang.js         # pelayar: PEJUANG: daftar, kuota, minta kerusi, sayap, struktur (EN=1) v16.17
node tools/ujian-muda.js            # pelayar: MUDA: daftar, tindakan khas, undian JKEP, janji, struktur (EN=1) v16.16
node tools/ujian-bersama.js         # pelayar: BERSAMA: daftar, tugasan Kancil, temu duga, pemilihan, struktur (EN=1) v16.15
node tools/ujian-gabungan-ketua.js  # pelayar: tubuh gabungan, tuntutan, penentu kerajaan, bubar (EN=1) v16.14
node tools/ujian-gabungan-sendiri.js # pelayar: sertai gabungan, kad ahli, tuntut kerusi, keluar (EN=1) v16.13
node tools/ujian-reputasi.js        # pelayar: kotak Reputasi, butiran, gelap (EN=1) v16.12
node tools/ujian-parti-sendiri.js   # pelayar: borang, ROS, pelancaran, kad parti, jenama (EN=1) v16.11
node tools/ujian-berita.js           # pelayar: akhbar bulanan, keratan dan PNG (EN=1) v16.10
node tools/ujian-wakil.js            # pelayar: kerusi menteri, peta dan 222 Ahli Parlimen (EN=1) v16.09
node tools/ujian-prestasi-negeri.js  # pelayar: Prestasi Negeri: ringkasan, carta, projek mega hingga siap, kedudukan, ADUN (EN=1) v16.08
node tools/ujian-ikon.js             # pelayar: ikon tab, label dan lencana selepas render, tab aktif, banner Istana (EN=1) v16.07
node tools/ujian-gelaran3d.js        # pelayar: istiadat gelaran 3D: babak, langkau, nama, enjin gagal, togol (EN=1) v16.06
node tools/ujian-ceramah3d.js        # pelayar: Ceramah Perdana 3D: batal, tiga pilihan, keputusan, tutup di tengah, langkau, togol, enjin gagal (EN=1) v16.04
node tools/ujian-pejabat3d.js        # pelayar: Pejabat Anda 3D: tahap ikut jawatan, isi bilik, pintasan, babak pindah, enjin gagal (EN=1) v16.03
node tools/ujian-undi3d.js           # pelayar: Malam Pengiraan Undi 3D: jumlah kerusi & undi sama dengan permainan, langkau, tonton semula, padanan 222 kawasan (EN=1) v16.02
node tools/ujian-pilihan.js          # pelayar: lantikan politik, PA, pilihan keluarga (EN=1, SKRIN=awalan) v16.29
node tools/ujian-mini3d.js           # pelayar: enam mini game 3D Pemilihan dan Mesyuarat, termasuk tanpa WebGL (EN=1, SKRIN=awalan) v16.31
node tools/ujian-krisis-negara.js    # pelayar: Krisis Negara: PM, Pejabat PM dan peranan lain (EN=1, SKRIN=awalan) v16.33
node tools/ujian-gps-parlimen.js     # pelayar: GPS di Parlimen (PARTI=SUPP|PDP, EN=1, SKRIN=awalan) v16.34
node tools/ujian-susun.js            # pelayar: susun atur komputer, telefon dan skema gelap (EN=1, SKRIN=awalan) v16.35
node tools/ujian-bubar-sejarah.js    # pelayar: bubar Parlimen, sejarah pemimpin, laluan anak (EN=1, SKRIN=awalan) v16.36
node tools/ujian-kewangan-parti.js   # pelayar: Kewangan Parti (EN=1, SKRIN=awalan) v16.37
node tools/ujian-tukar-kerajaan.js   # pelayar: tukar kerajaan di tengah penggal (EN=1, SKRIN=awalan) v16.38
node tools/ujian-waris-jawatan.js   # pelayar: waris mengekalkan jawatan (EN=1, SKRIN=awalan) v16.39
node tools/ujian-letak-sambung.js   # pelayar: mesyuarat bersambung, letak jawatan, dana parti (EN=1, SKRIN=awalan) v16.40
node tools/ujian-mula-bebas.js   # pelayar: mula sebagai calon Bebas (EN=1, SWK=1, SKRIN=awalan) v16.41
node tools/ujian-projek-kawasan.js   # Projek Kawasan dan penyata gaji (pelayar)
node tools/ujian-ingat-dun.js   # Senarai ADUN dan peringatan mesyuarat (pelayar)
node tools/ujian-legasi-pm.js   # Legasi PM dan MB (pelayar; MB=1 untuk Menteri Besar)
node tools/ujian-tukar-gabungan.js      # tukar gabungan (v16.47)
node tools/ujian-siaran3d.js        # debat TV dan sidang ASEAN 3D (v16.48)
node tools/ujian-profesional.js     # pengajian dan kerjaya (v16.49; PRO=1, EN=1)
node tools/ujian-pencen.js        # pencen, nama lawan, peringatan Dewan (EN=1, SKRIN=awalan)
node tools/ujian-istana-prn.js    # urusan Istana, PRN satu negeri, panel sisi (EN=1, SKRIN=awalan)
node tools/ujian-usul-rapor.js      # usul Ahli Parlimen, rapor kerajaan, wakil Bebas (EN=1)
node tools/ujian-kahwin3d.js      # skala majlis, persandingan 3D, notis kelahiran (EN=1)
node tools/ujian-keluarga-politik.js      # ibu bapa dan adik-beradik ahli politik, cabaran keluarga (EN=1)
node tools/ujian-pentas-dunia.js   # majlis projek 3D, undian dan ucapan PBB
node tools/ujian-saudara.js   # hidup adik-beradik: 18 tahun, sakit, kes, penjara
node tools/ujian-laju-en.js   # kelajuan mod EN: bacaan simpanan bagi satu paparan
node tools/ujian-sumpah3d.js         # pelayar: istiadat angkat sumpah 3D (EN=1, SKRIN=awalan) v16.27
node tools/ujian-dewan3d.js          # pelayar: Dewan 3D: togol, blok, ketik, belah bahagi, DUN, sandaran 2D (EN=1 untuk BM bocor) v16.00
node tools/ujian-lencana.js          # pelayar: turutan lencana Profil ikut pangkat (Ketua Sayap Negeri > Bahagian > Cawangan) v15.24
node tools/ujian-sentuh.js           # pelayar (sentuh): toast sebab butang lumpuh, anak "Tengku ..." v15.07, ibu bapa & adik-beradik v15.11
node tools/ujian-badan.js            # pelayar: Badan UMNO (kelayakan, sertai, aktiviti, tawaran lantikan, barisan Presiden, lencana, Struktur, kes disiplin & badan bebas v15.06), EN v15.04
node tools/ujian-veteran.js          # pelayar: Veteran UMNO (sertai, aktiviti, pemilihan, lencana, Struktur, pencapaian), EN v15.03
node tools/ujian-psm.js          # pelayar: daftar PSM (Sungai Siput), kad Parti Kecil, istilah, EN v14.96
node tools/ujian-sosial.js       # pelayar: kad Media Sosial v14.95 (hantaran, kontroversi, EN)
node tools/ujian-putaran.js      # pelayar: putaran pemimpin sayap v14.94 (tag 🆕, notifikasi EN)
node tools/ujian-kerabat.js      # pelayar: cipta watak Kerabat Diraja, kad 👑, Majlis Istana v14.93 (EN)
node tools/ujian-rizab.js        # pelayar: kad Dana Rizab Kerajaan v14.92 (ambil, pulangkan, EN)
node tools/ujian-dhpp.js         # pelayar: kad DHPP & Pemilihan DHPP v14.91 (EN)
node tools/ujian-nama-kerusi.js  # pelayar: nama anak (input), kad Kerusi Parti & Rundingan v14.89 (EN)
node tools/ujian-populariti.js   # pelayar: kad Populariti Parti v14.88 (tindakan, EN)
node tools/ujian-laluan.js       # pelayar: Laluan PM & MB v14.84–85 (calon MB, krisis majoriti / Akuan Berkanun, calon kompromi, Presiden pilih MB, EN)
node tools/ujian-mesyuarat2.js   # pelayar: Mesyuarat v14.79 (draf usul, AJK bulanan, lobi, bahas interaktif, EN)
node tools/ujian-pilihanraya.js  # pelayar: Pilihan raya v14.78 (penamaan, hari mengundi, keputusan, penyata, EN)
node tools/ujian-keluarga2.js    # pelayar: Keluarga v14.77 (ibu bapa, adik-beradik, menantu, cucu, serah kerusi, amanah, EN)
node tools/ujian-pendidikan.js   # pelayar: kad Pendidikan, modal sambung belajar (bidang / institusi), peristiwa, topik tesis, kursus bahasa, EN
node tools/ujian-mca.js          # pelayar: daftar sebagai ahli MCA (istilah, kad MCA, Perlembagaan MCA, peta)
node tools/ujian-mic.js          # pelayar: daftar sebagai ahli MIC (sayap Putera, kad MIC, Perlembagaan MIC, EN)
node tools/ujian-umno.js         # pelayar: Fasa B UMNO 2025 (takwim, kad UMNO, tajuk Pusat di Bahagian, tangguh, EN)
node tools/ujian-gabungan.js     # pelayar: menu utama ikut gabungan (BN, GPS), panel parti, EN
node tools/ujian-maklumbalas.js  # pelayar: butang Maklum balas, pengesahan, pautan Google Form isi automatik, EN
node tools/ujian-ppp.js          # pelayar: daftar PPP melalui panel BN (Putera, kad PPP, lobi, krisis, EN)
node tools/ujian-laluan.js       # pelayar: Lobi Timbalan Perdana Menteri untuk Timbalan Presiden (pilihan TPM dalam dialog lobi, dilantik, EN)
node tools/ujian-dap.js          # pelayar: cip DAP, daftar DAP (Pulau Pinang, umur 17), istilah DAP, kad DAP, Penyelaras JPKP (pilihan b), Jelajah Kawasan, Mesyuarat Pertama JTP, lobi, peta Fasal VII, kad kerusi PH, hemisikal, EN
node tools/ujian-pkr.js          # pelayar: panel PH, daftar PKR (Selangor), istilah Ranting / Cabang / MPP / Kongres, AMK 35 tahun, kad PKR, Jelajah Cabang, Pasukan Perwakilan, Forum Reformasi, Kem Dalaman, peta Fasal disiplin, kad kerusi PH, hemisikal, EN
node tools/ujian-bersatu.js      # pelayar: daftar BERSATU (Ahli Biasa / Bersekutu), istilah MPT / Armada / Srikandi, kad BERSATU, Jelajah Bahagian, rundingan PAS, sekatan jawatan, EN
node tools/ujian-pas.js          # pelayar: panel PN, daftar PAS (Kelantan), istilah PAS, kad PAS, Jelajah Kawasan, kad kerusi PN, hemisikal, Restu, Ceramah, Dewan Ulamak, Ahli Bersekutu, EN
node tools/ujian-pbrs.js         # pelayar: daftar PBRS (Sabah sahaja, kad PBRS, Majlis Muhibah GRS, banner PRN Sabah, EN)
node tools/ujian-letak.js        # pelayar: kad Wakil Rakyat & Kerajaan, skrin Letak Jawatan, senarai semak MB, EN
node tools/ujian-exco.js         # pelayar: lobi 9 portfolio EXCO dengan bar IP, tab Pejabat EXCO / Portfolio Saya, EN
node tools/ujian-mof.js          # pelayar: tab Pejabat MOF, laras bajet, muktamad, tukar dasar cukai/subsidi, EN
node tools/ujian-kdn.js          # pelayar: tab Pejabat KDN, Operasi Khas, arahan agensi, dasar kebebasan sivil, EN
node tools/ujian-mindef.js       # pelayar: tab Pejabat MINDEF, insiden, kontrak perolehan, arahan, EN
node tools/ujian-kkdw.js         # pelayar: tab Pejabat KKDW, fokus agihan, kelulusan projek, aduan rakyat, EN
node tools/ujian-pm.js           # pelayar: tab Pejabat PM, tuntutan blok, agih portfolio, darurat, EN
node tools/ujian-kln.js          # pelayar: tab Wisma Putra, lawatan, isu, konsular, FTA, EN
node tools/ujian-kementerian.js  # pelayar: tab kementerian generik (Pendidikan, Kesihatan, Ekonomi, KPKT, KM Sabah, Premier Sarawak, MB / KM Semenanjung), EN
node tools/ujian-kempen.js       # pelayar: kad Kempen PRU dengan lencana kekuatan kerusi dan amaran ulangan tindakan, EN
node tools/ujian-mesyuarat.js    # pelayar: label Kesukaran usul dan ganjaran Pembawa pada kad Mesyuarat, EN
node tools/ujian-kerajaan.js     # pelayar: Tekanan Kepimpinan PM, rangkap Menteri Kewangan membuka tab Pejabat MOF, EN
node tools/ujian-pemilihan.js    # pelayar: peringkat musim seterusnya dibuka, Pertandingan Lain tertutup, julat Anggar Peluang, EN
node tools/ujian-terhenti.js     # pelayar: keahlian terhenti DAP, banner & PRK Bebas (BM / EN)
node tools/ujian-rekod-parti.js  # pelayar: UMNO → PKR → DAP, Rumusan Kerjaya ikut parti pada masa itu (BM / EN)
node tools/ujian-senarai-calon.js  # pelayar: senarai pencalonan PRU: Timbalan Ketua Bahagian serah nama Parlimen, lobi, tidak dipilih, bantu kempen (BM / EN)
node tools/ujian-rekod-tamat.js  # pelayar: DAP → UMNO, kerjaya tamat semasa bermain: garis masa guna istilah DAP bagi era DAP
node tools/ujian-prestasi.js     # pelayar: kamus EN tidak dimuat dalam BM, tukar ke EN, pemain EN tanpa kelipan, lawatan semula dari cache service worker
node tools/ujian-gelaran.js      # pelayar: daftar dengan PhD (Dr.), kad Pendidikan, kad Anugerah & Gelaran (Datuk, Tun, negeri), EN
node tools/ujian-fbn.js          # pelayar: Friends of BN (nota kuota, usul Majlis Tertinggi BN, menu, EN)
node tools/ujian-sabah-bn.js     # pelayar: daftar MCA di Sabah, kad MCA Sabah: Membina Semula, Khidmat Masyarakat Bandar, EN
node tools/ujian-import.js       # pelayar: import kod simpanan dari menu utama (peranti baharu tanpa watak)
node tools/ujian-npc.js          # pelayar: kad Lantikan (Kekalkan / Ubah), nama Struktur MCA bukan Melayu, EN
node tools/ujian-ucapan.js       # pelayar: Presiden memilih tema Ucapan Dasar di PAU, keputusan, EN
node tools/ujian-dana.js         # pelayar: keluhan dan Isu Tempatan diselesaikan dengan dana peribadi, had sebulan, EN
node tools/ujian-audio.js        # pelayar: muzik latar UMNO dimuat untuk pemain UMNO sahaja
node tools/ujian-rundingan.js    # pelayar: Presiden UMNO di Parlimen tergantung: dialog Rundingan Gabungan, pilih rakan, Bentuk Kerajaan, EN
node tools/ujian-hemisikal.js    # pelayar: carta hemisikal tab Dewan (222 / DUN), kerusi pemain, animasi + Langkau, perubahan kerusi, sejarah PRU, carta undian, EN
node tools/ujian-perlembagaan.js # pelayar: menu Perlembagaan UMNO bertab (6 dokumen), Struktur Organisasi Fasa A, EN
node tools/ujian-gelaran-negeri.js # pelayar: tangga gelaran Perak + darjah, gelaran Melaka kekal selepas pindah, Gelaran Utama, gelaran pasangan, EN
node tools/ujian-tutorial.js     # pelayar: tutorial teras 14 langkah, kad petua kontekstual, Codex Panduan Lanjutan / Pencabar / Simpanan, misi Utama, EN
node tools/ujian-simpanan.js     # pelayar: Kesihatan Simpanan di Menu, titik Menu, modal sandaran selepas PRU, fail sandaran membawa pingat, jalur gagal simpan, EN
```

Ujian pelayar memerlukan Playwright dan Chromium; ia dilangkau (kod keluar 0) jika tiada. `tools/simulasi.js` mengambil kira-kira setengah saat bagi setiap bulan permainan, jadi untuk semakan pantas guna bilangan kecil, contohnya `node tools/simulasi.js 3 120`. `PARTI=PBB` atau `PARTI=PRS` memainkan bot sebagai parti Sarawak, `PARTI=MCA` sebagai ahli MCA, `PARTI=MIC` sebagai ahli MIC, `PARTI=PPP` sebagai ahli PPP dan `PARTI=PBRS` sebagai ahli PBRS.

`tools/ujian-bahasa.js` gagal jika ada baris kamus tanpa EN, pemegang tempat `{x}` tidak sepadan, "Wing Wing", atau teks acara, latihan Amir, PRU, Kabinet dan Perlembagaan yang tiada terjemahan. `tools/ujian-pelayar.js` melaporkan ralat JavaScript dan teks BM yang bocor dalam mod EN. Nama misi dan tajuk sumber luar dikecualikan dengan sengaja.

`tools/simulasi.js` melaporkan ralat JavaScript, **langgaran invarian** (contohnya nombor tidak sah, butang aktif yang gagal apabila ditekan, pemain tersekat atau cabaran jawatan yang tidak pernah selesai) dan **liputan** ciri yang sempat dimainkan. Kedua-dua alat keluar dengan kod 1 jika ada masalah, jadi sesuai dijalankan sebelum setiap kemas kini. `tools/persekitaran.js` ialah pemuat bersama yang menyediakan `localStorage` tiruan dan memuatkan modul `js/` mengikut susunan `dashboard.html`.

## Rujukan

Peraturan pemilihan dirujuk kepada Perlembagaan UMNO (contoh Fasal 8.4.3 kuota perwakilan PAU, Fasal 14.4.4 kuota Cawangan, Fasal 15.5 tempoh keahlian, Fasal 20 disiplin) dan Tataetika Ahli. Teks dibaca daripada salinan imbasan dan mungkin mengandungi kesilapan kecil. Beberapa nilai seperti tempoh gantung 12 bulan dan larangan 36 bulan ialah andaian permainan.
