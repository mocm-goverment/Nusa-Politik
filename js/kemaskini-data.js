/* ==========================================================================
   Nusa Politik — js/kemaskini-data.js   (v16.22)
   Catatan kemas kini untuk PEMAIN (bahasa mudah, BM dan EN). Paparan: js/kemaskini-ui.js.
   SETIAP versi baharu WAJIB menambah satu catatan di atas senarai (diuji dalam tools/ujian.js).
     v: versi (sama dengan sw.js) · t: tarikh YYYY-MM-DD · r: [ringkasan BM, EN]
     b: perkara baharu  [{ i: ikon, t: [tajuk], d: [penerangan], ke: destinasi butang Lihat, p: 1 = permintaan pemain,
                           w: kepentingan 1-5 (tiga tertinggi dibuka dalam tetingkap), tel: 1 = telefon sahaja }]
     f: pembetulan      [[BM, EN]]
   Versi yang hanya mengandungi f tidak memunculkan tetingkap (label merah di menu sahaja).
   ke: 'tab:sub' (tindakan:utama, profil:kerjaya ...), 'dewan' atau 'reputasi'.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.NusaKemasKiniData = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';
  return [
    { v:'v16.66', t:'2026-12-25', r:['Mod Inggeris lebih laju','English mode is faster'], b:[], f:[
      ['Klik butang dalam mod Inggeris tidak lagi tersekat beberapa saat.','Clicking buttons in English mode no longer freezes for several seconds.']
    ] },
    { v:'v16.65', t:'2026-12-25', r:['Hidup adik-beradik, had IP 45','Your siblings\' lives, IP cap 45'], b:[
      { i:'🎓', w:1, ke:'profil:keluarga', t:['Adik-beradik ada jalan sendiri','Siblings follow their own path'], d:['Umur 18: belajar, bekerja atau politik. Mereka boleh tukar kerjaya dan naik melalui sayap.','At 18: study, work or politics. They can change careers and rise through the wings.'] },
      { i:'🏥', w:2, ke:'profil:keluarga', t:['Berita sedih dan kes mahkamah','Sad news and court cases'], d:['Keluarga boleh sakit, meninggal dunia atau didakwa. Keputusan anda memberi kesan.','Family can fall ill, pass away or be charged. Your decisions matter.'] },
      { i:'🔓', w:5, ke:'profil:keluarga', t:['Bebaskan dengan kuasa?','Free them with power?'], d:['PM dan Menteri boleh guna pengaruh. Jika bocor, SPRM membuka siasatan terhadap anda.','PMs and Ministers can use influence. If it leaks, the MACC investigates you.'] },
      { i:'⭐', w:3, ke:'tindakan:utama', t:['Had IP jawatan naik ke 45','Post IP cap up to 45'], d:['PM yang juga Presiden dan Ahli Parlimen kini menerima 42 IP sebulan.','A PM who is also President and MP now gets 42 IP a month.'] }
    ], f:[] },
    { v:'v16.64', t:'2026-12-25', r:['Penyata kewangan parti dibetulkan','Party finance statement fixed'], b:[], f:[
      ['Hasil jualan barangan parti kini muncul dalam penyata bulan ia diterima.','Party merchandise sales now show in the statement for the month they arrive.'],
      ['Tekan "Bersih bulan lepas" untuk melihat pecahannya.','Tap "Last month net" to see the breakdown.']
    ] },
    { v:'v16.63', t:'2026-12-25', r:['Majlis projek 3D dan undian PBB','3D project ceremonies and UN votes'], b:[
      { i:'🏗️', w:2, ke:'tindakan:kerajaan', t:['Lancar dan rasmikan projek dalam 3D','Launch and open projects in 3D'], d:['PM dan ketua kerajaan negeri: majlis pecah tanah, kemudian potong reben apabila projek siap.','PMs and state leaders: a groundbreaking ceremony, then a ribbon cutting when the project is done.'] },
      { i:'🗳️', w:3, ke:'tindakan:kerajaan', t:['Malaysia mengundi di PBB','Malaysia votes at the UN'], d:['Perang antara negara rekaan. Pujuk, pinda usul, kemudian undi. Kesannya kepada dagangan dan hubungan.','A war between fictional countries. Persuade, amend, then vote. It affects trade and relations.'] },
      { i:'🎙️', w:5, ke:'tindakan:kerajaan', t:['PM berucap di pentas PBB','The PM speaks at the UN'], d:['Setiap September: pilih mesej, nada dan janji anda. Tepukan dewan menentukan kesannya.','Every September: choose your message, tone and promise. The applause decides the effect.'] }
    ], f:[] },
    { v:'v16.62', t:'2026-12-25', r:['IP bulanan daripada jawatan, had AP 25','Monthly IP from posts, AP cap 25'], b:[
      { i:'⭐', w:3, ke:'tindakan:utama', t:['Jawatan memberi IP setiap bulan','Posts give IP every month'], d:['Cawangan +1, Bahagian +2, Pusat +4, Presiden +8, ADUN +3, MP +4. Had 30 sebulan.','Branch +1, Division +2, National +4, President +8, State +3, MP +4. Cap 30 a month.'] },
      { i:'⚡', w:1, ke:'tindakan:utama', t:['Simpan lebih banyak AP','Save up more AP'], d:['Had simpanan AP naik daripada 20 kepada 25. Hardcore: 15 kepada 18.','The AP cap rises from 20 to 25. Hardcore: from 15 to 18.'] }
    ], f:[] },
    { v:'v16.61', t:'2026-12-25', r:['Adik-beradik lebih realistik','More realistic siblings'], b:[], f:[
      ['Adik-beradik bawah 18 tahun kini masih belajar, bukan ahli politik.','Siblings under 18 are now still in school, not politicians.'],
      ['Tidak semua adik-beradik jadi ahli politik: satu, atau dua dalam keluarga besar.','Not every sibling is a politician: one, or two in a large family.'],
      ['Jawatan parti adik-beradik kini mengikut umur, contohnya Ketua Cawangan mulai 25 tahun.','Sibling party posts now depend on age, for example Branch Head from age 25.']
    ] },
    { v:'v16.60', t:'2026-12-25', r:['Banyak jawatan, lebih AP; dipecat tetap Ahli Parlimen','More posts, more AP; expelled but still an MP'], b:[
      { i:'⚡', w:1, ke:'tindakan:utama', t:['AP ikut bilangan jawatan','AP follows your number of posts'], d:['+1 AP sebulan bagi setiap dua jawatan, sehingga +3. Setiap AP itu menambah Stres +1 sebulan.','+1 AP a month for every two posts, up to +3. Each of those AP adds +1 Stress a month.'] }
    ], f:[
      ['Wakil rakyat yang dipecat boleh menyertai parti lain. Hanya kerusi yang dimenangi sebagai Bebas hilang.','Expelled representatives can join another party. Only seats won as an Independent are lost.']
    ] },
    { v:'v16.59', t:'2026-12-25', r:['Keluarga politik','Political family'], b:[
      { i:'🏛️', w:1, p:'cadangan', ke:'profil:keluarga', t:['Ibu atau bapa ahli politik','A politician parent'], d:['Watak baharu: peluang 1 dalam 6. Pilih parti yang sama atau bina haluan sendiri.','New characters: a 1 in 6 chance. Join the same party or take your own path.'] },
      { i:'👥', w:2, p:'cadangan', ke:'profil:keluarga', t:['Kerjaya politik adik-beradik','Siblings in politics'], d:['Mereka ada parti, jawatan, kerusi dan gelaran yang berubah setiap tahun.','They have a party, posts, seats and titles that change every year.'] },
      { i:'⚔️', w:5, p:'cadangan', t:['Cabaran sesama keluarga','Family challenge'], d:['Adik-beradik separti boleh mencabar anda. Pujuk, bertanding, beri laluan atau tawar jawatan.','A sibling in your party may challenge you. Persuade, contest, give way or offer a post.'] }], f:[] },
    { v:'v16.58', t:'2026-12-25', r:['Majlis kahwin 3D dan notis kelahiran','3D wedding and birth notice'], b:[
      { i:'💍', w:1, p:'cadangan', ke:'profil:keluarga', t:['Majlis kahwin 3D','3D wedding'], d:['Pilih akad, kenduri kampung atau majlis besar. Pakaian dan pelamin ikut kaum watak.','Choose a solemnisation, village feast or grand reception. Outfits and dais follow your ethnicity.'] },
      { i:'👶', w:2, p:'cadangan', ke:'profil:keluarga', t:['Notis kelahiran','Birth notice'], d:['Beri nama sebaik anak lahir, kemudian pilih cuti bersama bayi atau terus bekerja.','Name your baby at birth, then choose time off or keep working.'] }],
      f:[['Kos perkahwinan tidak lagi dikira dua kali pada tahap sukar.','Wedding cost is no longer scaled twice on harder levels.']] },
    { v:'v16.57', t:'2026-12-25', r:['Umur calon, tugas pembantu dan bendera parti','Candidate age, assistant tasks and party flag'], b:[
      { i:'🚩', w:1, p:'cadangan', t:['Bendera parti sendiri','Your own party flag'], d:['Reka bendera atau muat naik gambar semasa menubuhkan parti. Ia muncul di pentas dan pejabat 3D.','Design a flag or upload a picture when founding a party. It shows on the 3D stage and office.'] },
      { i:'🧑‍💼', w:2, p:'cadangan', ke:'tindakan:kerajaan', t:['Kerja Pembantu Peribadi','What your assistant does'], d:['Beri satu tugas setiap bulan dan baca laporannya. Pengalaman membuat dia lebih cekap.','Give one task a month and read the report. Experience makes them better.'] },
      { i:'💍', w:5, p:'cadangan', ke:'profil:keluarga', t:['Pilih umur calon','Choose the candidate age'], d:['Lihat calon 20-an, 30-an, 40-an atau 50-an. Beza lebih 20 tahun menjejaskan Imej Awam.','See candidates in their 20s, 30s, 40s or 50s. A gap over 20 years hurts Public Image.'] }], f:[] },
    { v:'v16.56', t:'2026-12-25', r:['Usul Ahli Parlimen dan rapor kerajaan','MP motions and the government report card'], b:[
      { i:'📜', w:1, p:'cadangan', ke:'dewan', t:['Usul Ahli Parlimen','Member of Parliament motions'], d:['Kemukakan usul percaya atau tidak percaya terhadap PM atau seorang Menteri. Kumpul undi dalam tiga hari.','Move a confidence or no-confidence motion on the PM or a Minister. Gather votes within three days.'] },
      { i:'📊', w:2, p:'cadangan', ke:'tindakan:kerajaan', t:['Rapor kerajaan','Government report card'], d:['Gred setiap penggal: ekonomi, kesihatan, pendidikan, integriti, projek dan janji.','A grade for every term: economy, health, education, integrity, projects and promises.'] },
      { i:'🏢', w:3, p:'cadangan', ke:'profil:jawatan', t:['Lantikan untuk wakil Bebas','Appointments for independents'], d:['Mohon jawatan lembaga pengarah ikut kedudukan anda: menyokong, berkecuali atau pembangkang.','Apply for board posts based on your position: supporting, neutral or opposition.'] },
      { i:'🧍', w:5, p:'cadangan', ke:'profil:kerjaya', t:['Paparan Bebas','Independent view'], d:['Notis pecat hilang selepas dibaca. Sejarahnya ada di Profil › Kerjaya.','The expulsion notice disappears once read. Its history is in Profile › Career.'] }], f:[] },
    { v:'v16.55', t:'2026-12-25', r:['Enam pembetulan kerusi, gelaran dan profil','Six fixes for seats, titles and profile'], b:[
      { i:'🎤', w:3, p:'cadangan', ke:'dewan', t:['Sidang DUN untuk semua ADUN','State Assembly sittings for every assemblyman'], d:['ADUN pembangkang boleh bertanya soalan, menyokong atau membangkang usul bulan 4, 9 dan 11.','Opposition members can ask questions and support or oppose motions in months 4, 9 and 11.'] },
      { i:'👑', w:2, t:['Kerabat diraja','Royal family'], d:['Khidmat anda dikira untuk gelaran negeri kerabat, dan gelaran itu diterima dahulu.','Your service counts towards your royal state, and its title now comes first.'] }],
      f:[['Kerusi DUN bertukar selepas menang PRK, termasuk Sarawak.','State seats now change after a by-election win, including in Sarawak.'],
        ['Senarai ADUN Sarawak sama dengan carta kerusi.','The Sarawak assemblyman list now matches the seat chart.'],
        ['Lencana kerusi Dewan mengira semua perubahan sejak PRU.','Seat badges in the Chamber now count every change since the GE.'],
        ['Nama Premier sama di Istana dan Siapa memerintah.','The Premier has the same name in the Palace and Who governs.'],
        ['Datuk persekutuan dipapar sebelum gelaran negeri yang setara.','A federal Datuk title now shows before an equal state title.'],
        ['Pelajar dan profesional: jawatan parti "Tiada", pejabat disembunyikan.','Students and professionals: party post shows "None" and the office is hidden.']] },
    { v:'v16.54', t:'2026-12-25', r:['Bertanding dua kerusi berfungsi semula dan akhbar lebih pelbagai','Contesting two seats works again, and more varied newspapers'], b:[
      { i:'📰', w:1, p:'cadangan', t:['Akhbar lebih pelbagai','More varied newspapers'], d:['Lawatan PM, sidang ASEAN, projek mega siap dan dasar baharu kini masuk akhbar.','PM visits, ASEAN summits, completed mega projects and new policies now make the news.'], ke:'tindakan:utama' },
      { i:'⏳', w:2, t:['Kerajaan sementara','Caretaker government'], d:['Semasa PRU, Kabinet lama ditanda sebagai kerajaan sementara sehingga kerajaan baharu dibentuk.','During an election the old Cabinet is marked as a caretaker until a new government is formed.'] }
    ], f:[['Butang "Dengar keputusan" tidak lagi tersekat apabila memohon kerusi Parlimen dan DUN serentak','"Hear the decision" no longer gets stuck when applying for Parliament and State seats together'],['Orang lain tidak lagi muncul sebagai PM semasa anda berkempen','Someone else no longer appears as PM while you are campaigning'],['Notis penggantungan keahlian kini menyatakan sebabnya','The membership suspension notice now states the reason']] },
    { v:'v16.53', t:'2026-12-25', r:['Politik kampus, konvokesyen 3D dan PRN satu negeri','Campus politics, 3D convocation and single-state elections'], b:[
      { i:'🗳️', w:1, p:'cadangan', t:['Politik kampus','Campus politics'], d:['Bertanding Ahli, Exco, Timbalan dan Presiden MPP. Sertai persatuan, debat dan 14 peristiwa kampus.','Run for Student Council posts up to President. Join societies, debates and 14 campus events.'], ke:'tindakan:utama' },
      { i:'🎓', w:3, p:'cadangan', t:['Konvokesyen 3D','3D convocation'], d:['Naik pentas dengan jubah dan skrol bagi Diploma, Sarjana Muda, Sarjana dan PhD.','Walk on stage in your robe for a Diploma, Bachelor\'s, Master\'s or PhD.'] },
      { i:'🚩', w:5, t:['Politik luar kampus','Politics outside campus'], d:['Sertai sayap pemuda dan kempen parti, tetapi jaga mata disiplin. Terlalu tinggi, anda digantung.','Join a youth wing and party campaigns, but watch your discipline points or you will be suspended.'], ke:'tindakan:utama' },
      { i:'🏛️', w:2, p:'cadangan', t:['PRN satu negeri','Single-state elections'], d:['ADUN pembangkang boleh mengemukakan usul tidak percaya. Jika lulus, hanya negeri itu mengundi.','Opposition assembly members can table a no-confidence motion. If it passes, only that state votes.'], ke:'dewan' },
      { i:'👑', w:2, p:'cadangan', t:['Urusan Istana untuk TYT','Palace duties for the TYT'], d:['14 urusan bulanan: pentadbiran negeri, Majlis Raja-Raja dan rakyat. TYT Sarawak bergelar Pehin Sri.','14 monthly matters on state affairs, the Rulers and the people. Sarawak\'s TYT becomes Pehin Sri.'] },
      { i:'🖥️', w:5, p:'cadangan', t:['Paparan komputer lebih ringkas','A cleaner desktop layout'], d:['Panel sokongan dan log kini dilipat. Bersara dan Reset berada dalam Menu.','Support and log panels are now folded. Retire and Reset moved into the Menu.'] }
    ], f:[['Pembubaran DUN tidak lagi mencetuskan pilihan raya umum seluruh negara','Dissolving a State Assembly no longer triggers a nationwide general election'],['Pengajian Sarjana Muda lebih panjang: giliran dua bulan dan 6 AP','Bachelor\'s studies last longer: two-month turns with 6 AP'],['Ahli Parlimen dan Menteri persekutuan Sarawak kini layak untuk Datuk dan Dato Sri','Sarawak MPs and federal ministers now qualify for Datuk and Dato Sri']] },
    { v:'v16.52', t:'2026-12-25', r:['Tangga kerjaya sehingga CEO dan jemputan parti','Career ladder up to CEO, and party invitations'], b:[
      { i:'🪜', w:1, p:'cadangan', t:['Naik pangkat sehingga CEO','Get promoted all the way to CEO'], d:['Lima aras: eksekutif, Pengurus, Pengarah, CEO dan Ahli Lembaga Pengarah. Penjawat awam ada tangga sendiri.','Five levels: executive, Manager, Director, CEO and Board Member. Civil servants have their own ladder.'], ke:'tindakan:utama' },
      { i:'🔁', w:2, t:['Tukar syarikat','Change company'], d:['Gaji naik sehingga 20%, tetapi prestasi kerja bermula semula.','Your salary rises by up to 20%, but work performance starts again.'], ke:'tindakan:utama' },
      { i:'🤝', w:3, t:['Jemputan parti','Party invitations'], d:['Sertai sebagai ahli biasa, atau terus menjadi calon jika Reputasi 65. Calon terus kehilangan 10 Akar Umbi.','Join as an ordinary member, or stand right away with Reputation 65. Doing so costs 10 Grassroots.'], ke:'tindakan:utama' },
      { i:'💼', w:5, t:['Kerjaya membantu portfolio','Your career helps with portfolios'], d:['Pengalaman dalam bidang sepadan menambah 12% peluang portfolio. Bekas CEO mendapat 10% untuk ekonomi.','Matching experience adds 12% to portfolio odds. Former CEOs get 10% for economic posts.'] }
    ], f:[['Senarai kerja dan pendapatan memaparkan nama jawatan sebenar anda','The job list and income statement show your actual post']] },
    { v:'v16.51', t:'2026-12-25', r:['Pencen jawatan awam dan nama lawan yang betul','Public office pensions and correct opponent names'], b:[
      { i:'🏅', w:1, p:'cadangan', t:['Pencen wakil rakyat dan menteri','Pensions for representatives and ministers'], d:['Layak selepas 36 bulan, dibayar mulai umur 50 selepas anda tidak lagi berjawatan. Maksimum 60% gaji.','Eligible after 36 months, paid from age 50 once you leave office. Maximum 60% of salary.'], ke:'profil:peribadi' },
      { i:'🏛️', w:2, p:'cadangan', t:['Peringatan sidang Dewan','House sitting reminders'], d:['Jalur peringatan muncul apabila Dewan Rakyat atau DUN bersidang, ada usul atau soalan untuk anda.','A reminder appears when Parliament or the State Assembly sits, or has a motion or question for you.'], ke:'dewan' }
    ], f:[['Nama parti lawan tidak lagi bertukar menjadi parti anda sendiri semasa pilihan raya','Opponent party names no longer change to your own party during elections']] },
    { v:'v16.50', t:'2026-12-24', r:['Akhbar kembali di atas menu Tindakan; had penggal Presiden parti sendiri boleh bermula semula','The newspaper is back above the Actions menu; own-party presidential term limits can reset'], b:[
      { i:'🗞️', w:1, p:'cadangan', t:['Akhbar mudah dicari','Newspaper easy to find'], d:['Berita bulan lalu muncul di atas menu Tindakan. Projek kawasan yang siap kini masuk akhbar.','Last month\'s news sits above the Actions menu. Finished local projects now make the paper.'], ke:'tindakan:utama' }
    ], f:[['Had 3 penggal Presiden parti sendiri kini dikira berturut-turut dan dibuka semula selepas satu penggal.','The 3-term limit in your own party now counts terms in a row and reopens after one term.']] },
    { v:'v16.49', t:'2026-12-24', r:['Bermula sebagai pelajar atau profesional sebelum masuk politik','Start as a student or a professional before entering politics'], b:[
      { i:'🎓', w:1, p:'cadangan', t:['Pengajian','Studies'], d:['12 kursus dan 18 universiti dengan syarat PNGK, biasiswa atau pinjaman. Ulang kaji menentukan PNGK anda.','12 courses and 18 universities with CGPA requirements, scholarships or loans. Revision shapes your CGPA.'] },
      { i:'💼', w:3, p:'cadangan', t:['Kerja awam dan swasta','Public and private jobs'], d:['Doktor, jurutera, peguam, bank, guru dan lain-lain. Peluang ikut PNGK, pengalaman dan kenalan.','Doctor, engineer, lawyer, banker, teacher and more. Chances follow CGPA, experience and contacts.'] },
      { i:'🗳️', w:5, p:'cadangan', t:['Masuk politik apabila bersedia','Enter politics when ready'], d:['Satu giliran ialah tiga bulan. Ijazah dan pengalaman memberi Reputasi dan IP permulaan.','One turn is three months. Degrees and experience give starting Reputation and IP.'] }
    ], f:[] },
    { v:'v16.48', t:'2026-12-24', r:['Dua mini game 3D baharu: Debat calon di TV dan Sidang Kemuncak ASEAN','Two new 3D mini games: Candidate debate on TV and the ASEAN Summit'], b:[
      { i:'📺', w:1, t:['Debat calon di TV','Candidate debate on TV'], d:['Semasa kempen PRU atau PRK, pilih studio TV. Balas tiga topik dan habiskan ucapan sebelum loceng.','During a campaign, choose the TV studio. Answer three topics and finish before the bell.'] },
      { i:'🌏', w:3, t:['Sidang Kemuncak ASEAN','ASEAN Summit'], d:['Perdana Menteri memujuk sepuluh negara di meja bulat. Padankan tawaran dengan kebimbangan mereka.','The Prime Minister persuades ten countries at a round table. Match offers to their concerns.'], ke:'tindakan:kerajaan' }
    ], f:[] },
    { v:'v16.47', t:'2026-12-24', r:['Presiden parti boleh keluar atau menyertai gabungan lain','Party Presidents can leave or join another coalition'], b:[
      { i:'🔀', w:1, p:'cadangan', t:['Tukar gabungan','Change coalition'], d:['MUDA, PSM, MCA, AMANAH, BERSATU dan lain-lain: kekal, bersendirian, atau sertai BN, PH atau PN.','MUDA, PSM, MCA, AMANAH, BERSATU and others: stay, go solo, or join BN, PH or PN.'], ke:'tindakan:parti' },
      { i:'🏛️', w:3, p:'cadangan', t:['Undian Majlis Tertinggi','Supreme Council vote'], d:['Pilih hujah, dapatkan lebih 50% sokongan, kemudian runding kuota kerusi. Sekali setiap penggal.','Choose an argument, win more than 50%, then negotiate a seat quota. Once per term.'], ke:'tindakan:parti' }
    ], f:[] },
    { v:'v16.46', t:'2026-12-24', r:['Lebih banyak keluhan rakyat, usul dan bentuk pindaan; calon pasangan muda, sebaya atau tua; gaji GLC lama dinaikkan','More public complaints, motions and amendment types; younger, same-age or older partners; old GLC pay raised'], b:[
      { i:'📣', w:1, p:'cadangan', t:['Keluhan dan usul lebih pelbagai','More varied complaints and motions'], d:['17 keluhan baharu ikut bandar, luar bandar dan musim, serta 24 usul mesyuarat baharu.','17 new complaints by city, rural area and season, plus 24 new meeting motions.'], ke:'tindakan:kawasan' },
      { i:'📝', w:3, p:'cadangan', t:['Enam bentuk pindaan','Six amendment types'], d:['Penentang kini boleh meminta percubaan, audit, pelaksanaan berperingkat, perluasan dan lain-lain.','Opponents can now ask for a pilot, an audit, phasing in, a wider scope and more.'], ke:'tindakan:parti' },
      { i:'💍', w:2, p:'cadangan', t:['Pilihan umur pasangan dan poligami','Partner age choices and polygamy'], d:['Tiga calon: lebih muda, sebaya, lebih tua. Poligami perlu kebenaran mahkamah dan menjejaskan imej.','Three candidates: younger, same age, older. Polygamy needs court permission and hurts your image.'], ke:'profil:keluarga' }
    ], f:[['Lantikan GLC lama kini dibayar mengikut kadar baharu.','Old GLC appointments are now paid at the new rates.']] },
    { v:'v16.45', t:'2026-12-24', r:['Pembetulan paparan komputer.','Computer layout fix.'], b:[], f:[['Tab Tindakan di komputer tidak lagi memaparkan semua sub-tab serentak.','The Actions tab on a computer no longer shows every sub-tab at once.']] },
    { v:'v16.44', t:'2026-12-24', r:['Legasi PM dan MB: pentas dunia, pelabur asing, projek negara, kedudukan ASEAN dan rekod penggal.','PM and MB legacy: world stage, foreign investors, national projects, ASEAN ranking and term records.'], b:[
      { i:'🌏', w:5, p:1, t:['Pentas dunia untuk PM','A world stage for the PM'], d:['Sidang ASEAN, OIC, PBB, lawatan rasmi dan rundingan pelabur asing dalam Pejabat PM.','ASEAN, OIC and UN meetings, official visits and foreign investor talks in the PM Office.'], ke:'tindakan:kerajaan' },
      { i:'🏗️', w:5, p:1, t:['Projek mega baharu','New mega projects'], d:['Lapan projek negara untuk PM dan lima projek negeri tambahan untuk MB dan EXCO.','Eight national projects for the PM and five more state projects for the MB and EXCO.'], ke:'tindakan:kerajaan' },
      { i:'🏅', w:4, p:1, t:['Kedudukan dan rekod penggal','Ranking and term records'], d:['Malaysia dinilai bersama negara ASEAN. Setiap penggal PM atau MB mendapat gred.','Malaysia is ranked within ASEAN. Every PM or MB term earns a grade.'], ke:'tindakan:kerajaan' }], f:[] },
    { v:'v16.43', t:'2026-12-24', r:['Peringatan mesyuarat dan pencalonan, senarai ADUN, dan tempoh Presiden lebih lama untuk parti sendiri.','Meeting and nomination reminders, an ADUN list, and longer Presidential terms for your own party.'], b:[
      { i:'🔔', w:5, p:1, t:['Mesyuarat tidak lagi terlepas','Never miss a meeting'], d:['Mesyuarat dan pendaftaran calon yang dibuka kini muncul di atas setiap tab.','Open meetings and candidate registration now show at the top of every tab.'], ke:'tindakan:utama' },
      { i:'🏛️', w:4, p:1, t:['Senarai ADUN','ADUN list'], d:['Lihat pemenang setiap kerusi DUN negeri anda, dengan carian dan tapisan parti.','See who won every state seat, with search and a party filter.'] },
      { i:'📜', w:2, p:1, t:['Tempoh Presiden 5 tahun','Five-year Presidential term'], d:['Parti sendiri: tempoh asal kini 5 tahun. Parti sedia ada boleh meminda perlembagaan (2 AP).','Own party: the default term is now 5 years. Existing parties can amend the constitution (2 AP).'], ke:'tindakan:parti' }], f:[] },
    { v:'v16.42', t:'2026-12-24', r:['Gaji jawatan ikut kadar sebenar, dan projek besar untuk kawasan anda.','Office salaries follow real rates, plus major projects for your constituency.'], b:[
      { i:'💼', w:5, p:1, t:['Gaji ikut kadar sebenar','Real salary rates'], d:['Ahli Parlimen RM 16,000; ADUN dan MB ikut negeri. Caruman parti, pusat khidmat dan cukai dipotong.','MPs earn RM 16,000; ADUN and MB pay varies by state. Party, office and tax costs are deducted.'], ke:'profil:kerjaya' },
      { i:'🏗️', w:5, p:1, t:['Projek Kawasan','Constituency Projects'], d:['Bina taman, dewan, jalan, pasar, klinik atau tebatan banjir dengan baki peruntukan.','Build a park, hall, road, market, clinic or flood works with your remaining allocation.'], ke:'tindakan:kawasan' }],
      f:[['Calon di kerusi lain tidak lagi berdepan parti atau gabungan sendiri.','Candidates in other seats no longer face their own party or coalition.']] },
    { v:'v16.41', t:'2026-12-24', r:['Kini anda boleh bermula sebagai calon Bebas, tanpa parti.','You can now start as an Independent, without a party.'],
      b:[{ i:'🧍', w:5, p:1, t:['Mula sebagai calon Bebas','Start as an Independent'], d:['Pilih Calon Bebas dalam borang pendaftaran. Tiada parti, tiada ketua, tiada jentera.','Choose Independent in the registration form. No party, no boss, no machinery.'] },
         { i:'🏠', w:4, p:1, t:['Pejabat Khidmat','Service Office'], d:['Ziarah, selesaikan aduan dan kumpul sukarelawan supaya undi anda naik. Pemain yang dipecat parti turut mendapatnya.','Visit homes, resolve complaints and recruit volunteers to raise your vote. Expelled players get it too.'], ke:'tindakan:kawasan' },
         { i:'⚖️', w:3, p:1, t:['Penentu kerajaan','Kingmaker'], d:['Jika tiada gabungan mencapai majoriti, wakil Bebas boleh meminta peruntukan atau jawatan.','If no coalition has a majority, Independent members can ask for funding or a post.'] }], f:[] },
    { v:'v16.40', t:'2026-12-24', r:['PAU tidak lagi terlangkau, dan jawatan Duta, Senator serta TYT boleh dilepaskan.','The PAU is no longer skipped, and Ambassador, Senator and Governor posts can be given up.'],
      b:[{ i:'🏛️', w:4, p:1, t:['Mesyuarat sayap terus ke PAU','Wing meeting leads to the PAU'], d:['Selepas menutup mesyuarat sayap, mesyuarat utama bermula sendiri. Sama untuk Cawangan dan Bahagian.','After the wing meeting closes, the main meeting starts by itself. Same for Branch and Division.'] },
         { i:'🚪', w:3, p:1, t:['Letak jawatan selepas politik','Resign after politics'], d:['Duta, Senator dan TYT boleh meletak jawatan lalu kembali ke politik sebagai ahli biasa.','Ambassadors, Senators and Governors can resign and return to politics as ordinary members.'], ke:'profil:kerjaya' },
         { i:'🏦', w:3, p:1, t:['Dana parti untuk cawangan','Party funds for branches'], d:['Presiden boleh membayar program Gerakan Parti Negeri dengan dana parti.','The President can pay for State Party Drive programmes with party funds.'], ke:'tindakan:parti' }], f:[] },
    { v:'v16.39', t:'2026-12-24', r:['Waris kini mengekalkan jawatan yang sudah dipegangnya.','Heirs now keep the posts they already hold.'],
      b:[{ i:'👪', w:4, p:1, t:['Waris kekal ADUN atau MB','Heirs stay ADUN or MB'], d:['Anak yang sudah menjadi ADUN, MB atau Menteri kekal dalam jawatan itu apabila anda bersara dan bermain sebagai dia.','A child who is already an ADUN, MB or Minister keeps that post when you retire and play as them.'] },
         { i:'🌏', w:2, t:['Dunia politik diteruskan','The political world carries on'], d:['Kerusi Parlimen, jadual PRU, sejarah pemimpin dan dana parti tidak lagi bermula semula.','Parliament seats, the election schedule, past leaders and party funds no longer restart.'] }], f:[] },
    { v:'v16.38', t:'2026-12-24', r:['Presiden parti boleh menarik sokongan dan menukar kerajaan di tengah penggal.','Party Presidents can withdraw support and change the government mid-term.'],
      b:[{ i:'🔀', w:5, p:1, t:['Tukar kerajaan','Change the government'], d:['Berunding secara senyap, kumpul 112 akuan, kemudian menghadap Istana. Sekali sahaja setiap penggal.','Hold secret talks, gather 112 declarations, then go to the Palace. Only once each term.'], ke:'tindakan:kerajaan' },
         { i:'👑', w:3, t:['Berjaya: anda jadi PM','Succeed: you become PM'], d:['Tunaikan janji kepada rakan dalam 3 bulan. Populariti turun dan kerajaan bermula kurang stabil.','Keep promises to partners within 3 months. Popularity drops and the government starts less stable.'] },
         { i:'❌', w:3, t:['Gagal: harga yang mahal','Fail: a heavy price'], d:['Reputasi −12 dan jawatan hilang. PM kekal, Parlimen dibubarkan, atau anda berdamai.','Reputation −12 and your post is lost. The PM stays, Parliament dissolves, or you make peace.'] }], f:[] },
    { v:'v16.37', t:'2026-12-24', r:['Parti kini ada dana sendiri: yuran, derma, barangan, program dan audit.','Parties now have their own funds: fees, donations, merchandise, programmes and audits.'],
      b:[{ i:'🏦', w:5, p:1, t:['Kewangan Parti','Party Finances'], d:['Presiden mengurus dana parti, berasingan daripada wang sendiri. Naib Presiden ke atas boleh melihat penyata.','Presidents manage party funds, separate from their own money. Vice Presidents and above can view them.'], ke:'tindakan:parti' },
         { i:'👕', w:3, p:1, t:['Kedai parti','Party shop'], d:['Jual baju, topi, bendera dan poster. Permintaan naik ketika musim pilihan raya dan perhimpunan agung.','Sell shirts, caps, flags and posters. Demand rises in election and general assembly seasons.'], ke:'tindakan:parti' },
         { i:'🧾', w:3, t:['Audit Disember','December audit'], d:['Derma tanpa resit akan dipersoalkan. Dedahkan, sembunyikan atau salahkan Bendahari.','Donations without receipts will be questioned. Disclose, hide or blame the Treasurer.'] }], f:[] },
    { v:'v16.36', t:'2026-12-24', r:['PM boleh membubarkan Parlimen, dan sejarah pemimpin boleh dilihat.','The PM can dissolve Parliament, and past leaders can be viewed.'],
      b:[{ i:'🗳️', w:4, p:1, t:['Bubar Parlimen','Dissolve Parliament'], d:['PM boleh memanggil PRU awal dalam Pejabat PM, tab Kuasa. Perlu perkenan Istana dan 12 bulan selepas PRU lalu.','The PM can call an early election in the PM\'s Office, Powers tab. Needs Palace consent and 12 months since the last.'] },
         { i:'🕰️', w:3, p:1, t:['Sejarah pemimpin','Past leaders'], d:['Senarai PM, ketua kerajaan negeri dan Presiden parti dalam kad Siapa memerintah. Semua nama ialah watak rekaan.','PMs, state leaders and your party Presidents, in the Who governs card. All names are fictional.'] },
         { i:'🤝', w:3, p:1, t:['PBB: mohon Timbalan PM','PBB: apply for Deputy PM'], d:['Ahli Parlimen PBB yang memegang Naib Presiden Kanan atau lebih boleh memohon jawatan Timbalan PM.','PBB MPs who are Senior Vice President or higher can apply to be Deputy PM.'] }],
      f:[['Nilai laluan Peniaga dan Aktivis setiap anak kini dipaparkan dalam kad Keluarga.','Each child\'s Business and Activist path values are now shown in the Family card.']] },
    { v: 'v16.35', t: '2026-12-24', r: ['Susun atur lebih kemas', 'A tidier layout'], b: [
      { i: '🖥️', w: 4, t: ['Komputer: semua dalam satu skrin', 'Computer: everything on one screen'], d: ['Watak dan butang bulan kekal di kiri. Tindakan terus kelihatan di tengah.', 'Your character and the month button stay on the left. Actions show right away.'] },
      { i: '📱', w: 4, t: ['Telefon: menu Tindakan baharu', 'Phone: new Actions menu'], d: ['Perkara mendesak di atas, selebihnya dalam kumpulan. Ketik Tindakan sekali lagi untuk kembali ke menu.', 'Urgent items first, the rest in groups. Tap Actions again to return to the menu.'] },
      { i: '🎨', w: 3, t: ['Gaya lebih tenang', 'A calmer look'], d: ['Satu gaya kad, latar lembut dan Profil dalam bentuk senarai.', 'One card style, a soft background and Profile as a list.'] },
      { i: '👪', w: 2, p: 1, t: ['Keluarga dalam Struktur Organisasi', 'Family in the Organisation Structure'], d: ['Nama pasangan, anak dan adik-beradik ditanda (isteri), (abang) dan sebagainya.', 'Your spouse, children and siblings are marked, such as (wife) or (elder brother).'] }], f: [
      ['Pemain Sabah tidak lagi memegang dua jawatan ADUN serentak. Simpanan lama dibaiki sendiri.', 'Sabah players no longer hold two assemblyman posts at once. Old saves fix themselves.']] },
    { v: 'v16.34', t: '2026-12-24', r: ['Parti GPS di Parlimen', 'GPS parties in Parliament'], b: [
      { i: '🪑', w: 4, p: 1, t: ['Kuota 31 kerusi Parlimen', 'Quota for 31 parliamentary seats'], d: ['PRS, SUPP dan PDP berunding kerusi sebelum PRU: kekal, tuntut atau tukar.', 'PRS, SUPP and PDP negotiate seats before the GE: keep, claim or swap.'] },
      { i: '📜', w: 4, p: 1, t: ['Tuntutan Sarawak', 'Sarawak\'s demands'], d: ['Ahli Parlimen GPS mendesak jalan pedalaman, hospital dan hak MA63.', 'GPS MPs press for rural roads, hospitals and MA63 rights.'] },
      { i: '🗂️', w: 3, t: ['Jawatan persekutuan GPS', 'Federal posts for GPS'], d: ['Mohon jawatan Menteri atau Timbalan Menteri daripada bahagian parti anda.', 'Apply for a Minister or Deputy Minister post from your party\'s share.'] },
      { i: '🤝', w: 3, t: ['Undi Majlis Tertinggi GPS', 'GPS Supreme Council votes'], d: ['Presiden PRS, SUPP dan PDP menentukan sokongan kepada PM.', 'PRS, SUPP and PDP Presidents decide on support for the PM.'] }], f: [] },
    { v: 'v16.33', t: '2026-12-24', r: ['Krisis Negara', 'National crises'], b: [
      { i: '🚨', w: 4, t: ['Krisis Negara', 'National crises'], d: ['Banjir, wabak, serangan siber dan enam lagi. PM memanggil Kabinet dan memilih dua langkah sebulan.', 'Floods, outbreaks, cyber attacks and six more. The PM calls the Cabinet and picks two measures a month.'] },
      { i: '🌧️', w: 3, t: ['Amaran awal', 'Early warnings'], d: ['Bersedia awal lebih murah daripada mengurus krisis kemudian.', 'Preparing early costs less than handling the crisis later.'] },
      { i: '🤝', w: 3, t: ['Bukan PM? Anda tetap terlibat', 'Not the PM? You still have a role'], d: ['Menteri mencadangkan langkah, MB mengurus negeri, wakil rakyat turun padang, pembangkang membantu atau mengkritik.', 'Ministers propose, state leaders manage aid, representatives go to the ground, the opposition helps or criticises.'] },
      { i: '📚', w: 2, t: ['Rekod krisis PM', 'The PM\'s crisis record'], d: ['Setiap krisis diberi gred A hingga D. Lihat di Pejabat PM › Krisis.', 'Each crisis is graded A to D. See PM\'s Office › Crisis.'] }], f: [] },
    { v: 'v16.32', t: '2026-12-24', r: ['PAS kini di seluruh Malaysia', 'PAS is now across Malaysia'], b: [
      { i: '🟢', w: 4, t: ['PAS di Sabah, Labuan dan Sarawak', 'PAS in Sabah, Labuan and Sarawak'], d: ['Daftar sebagai ahli PAS di Borneo. Karambunai ialah kubu kuat; kawasan lain lebih sukar.', 'Register as a PAS member in Borneo. Karambunai is a stronghold; other seats are harder.'] }], f: [] },
    { v: 'v16.31', t: '2026-12-24', r: ['Enam mini game 3D: Pemilihan dan Mesyuarat', 'Six 3D mini games: Elections and Meetings'], b: [
      { i: '🎤', w: 4, t: ['Pidato Calon', 'Candidate Speech'], d: ['Sebut tiga ayat tepat pada masanya untuk 6 hingga 16 mata kempen.', 'Time three lines well for 6 to 16 campaign points.'] },
      { i: '🤝', w: 3, t: ['Santuni Perwakilan', 'Meet the Delegates'], d: ['Jawab isu lima perwakilan sebelum masa tamat.', 'Answer five delegates before time runs out.'] },
      { i: '🗳️', w: 3, t: ['Malam kira undi', 'Vote count night'], d: ['Keputusan jawatan anda kini diumumkan di pentas 3D.', 'Your party election results are now announced on a 3D stage.'] },
      { i: '🏠', w: 3, t: ['Pengerusi Mesyuarat', 'Meeting Chair'], d: ['Ketua memilih siapa bercakap dan menjaga suasana.', 'The chair picks who speaks and keeps the mood under control.'] },
      { i: '⚔️', w: 3, t: ['Perbahasan Usul', 'Motion Debate'], d: ['Fakta, Emosi atau Serangan: tiga pusingan menentang lawan.', 'Facts, Emotion or Attack: three rounds against an opponent.'] },
      { i: '🏟️', w: 3, t: ['Pujuk blok perwakilan', 'Persuade delegate blocs'], d: ['Usul perhimpunan agung lulus jika lebih tiga blok menyokong.', 'A general assembly motion passes if more than three blocs support it.'] }], f: [
      ['Setiap mini game boleh dilangkau dengan hasil purata.', 'Every mini game can be skipped for an average result.']] },
    { v: 'v16.30', t: '2026-12-24', r: ['Dana permulaan, sandaran dan siasatan SPRM', 'Starting money, backups and MACC investigations'], b: [
      { i: '💰', w: 4, t: ['Pilih dana permulaan', 'Choose your starting money'], d: ['Sederhana, Selesa atau Berada. Lebih kaya bermakna sokongan Akar Umbi lebih rendah.', 'Modest, Comfortable or Wealthy. Richer means lower Grassroots support.'] },
      { i: '🗑️', w: 4, p: 1, t: ['Halang siasatan SPRM', 'Obstruct an MACC investigation'], d: ['Musnahkan bukti atau guna orang dalam. Jika gagal, penjara lebih lama.', 'Destroy evidence or use an insider. If it fails, the jail term is longer.'] },
      { i: '💾', w: 3, t: ['Peringatan sandaran mingguan', 'Weekly backup reminder'], d: ['Permainan mengingatkan anda menyalin kod simpanan setiap 7 hari.', 'The game reminds you to copy your save code every 7 days.'] },
      { i: '👪', w: 3, p: 1, t: ['Keluarga dalam carta parti', 'Family in the party chart'], d: ['Tab Pemilihan menunjukkan isteri, suami, anak dan adik-beradik yang memegang jawatan.', 'The Elections tab shows which family members hold party posts.'] },
      { i: '🕌', w: 2, t: ['Ustaz, Ustazah dan Tuan Guru', 'Ustaz, Ustazah and Tuan Guru'], d: ['Untuk lulusan Pengajian Islam. Pilih dalam kad Gelaran.', 'For Islamic Studies graduates. Choose it in the Titles card.'] }], f: [
      ['Pembantu Peribadi kini memberi AP +1 pada bulan yang sama.', 'The Personal Assistant now gives AP +1 in the same month.'],
      ['Harga banglo turun kepada RM 800,000.', 'The bungalow price drops to RM 800,000.']] },
    { v: 'v16.29', t: '2026-12-24', r: ['Lantikan politik, pilihan keluarga dan gelaran Sarawak', 'Political appointments, family options and Sarawak titles'], b: [
      { i: '🗂️', w: 5, p: 1, ke: 'tindakan:kerajaan', t: ['Jawatan lantikan politik', 'Political appointments'], d: ['Jadi Pegawai Khas atau Setiausaha Politik sebelum anda menjadi wakil rakyat.', 'Become a Special Officer or Political Secretary before you are elected.'] },
      { i: '🧑‍💼', w: 3, p: 1, ke: 'tindakan:kerajaan', t: ['Pembantu Peribadi', 'Personal Assistant'], d: ['AP +1 sebulan dengan gaji RM 1,500. Untuk Ketua Bahagian ke atas.', 'AP +1 a month for a RM 1,500 salary. For Division Chiefs and above.'] },
      { i: '👪', w: 5, p: 1, ke: 'profil:keluarga', t: ['Pilihan keluarga', 'Family options'], d: ['Tetapkan nama ibu bapa dan adik-beradik, dan rancang bila mahu anak.', 'Set the names of parents and siblings, and plan when to have children.'] },
      { i: '🏛️', w: 4, p: 1, ke: 'profil:keluarga', t: ['Cadangkan anak', 'Nominate your child'], d: ['Presiden boleh mencadangkan anak sebagai MB, Menteri atau Pengerusi negeri.', 'A President can nominate a child as Menteri Besar, Minister or state chairman.'] },
      { i: '🎖️', w: 3, p: 1, t: ['Gelaran Sarawak dan tolak gelaran', 'Sarawak titles and declining titles'], d: ['Dato Sri, Timbalan Premier dan Timbalan Menteri ditambah. Gelaran baharu boleh ditolak.', 'Dato Sri, Deputy Premier and Deputy Ministers added. New titles can be declined.'] }], f: [
      ['Timbalan Premier Sarawak kini dikira untuk gelaran Datuk Amar.', 'Sarawak Deputy Premiers now count towards the Datuk Amar title.']] },
    { v: 'v16.28', t: '2026-12-24', r: ['Rundingan membentuk kerajaan negeri', 'State government coalition talks'], b: [
      { i: '🏛️', w: 5, p: 1, ke: 'tindakan:kerajaan', t: ['DUN tergantung', 'Hung State Assembly'], d: ['Pengerusi Badan Perhubungan Negeri ada 3 hari untuk mencari rakan dan membentuk kerajaan negeri.', 'The State Liaison Committee Chairman has 3 days to find partners and form the state government.'] },
      { i: '📜', w: 3, p: 1, t: ['Kerusi EXCO dan janji negeri', 'EXCO seats and state promises'], d: ['Tawaran anda mesti ditunaikan selepas kerajaan dibentuk.', 'Your offers must be honoured after the government is formed.'] }], f: [] },
    { v: 'v16.27', t: '2026-12-24', r: ['Istiadat angkat sumpah 3D', '3D swearing-in ceremony'], b: [
      { i: '👑', w: 5, t: ['Istiadat angkat sumpah 3D', '3D swearing-in ceremony'], d: ['Dimainkan selepas kerajaan dibentuk. Jika bukan ketua, anda duduk menyaksikannya.', 'It plays after a government is formed. If you are not the leader, you watch from your seat.'] },
      { i: '🏛️', w: 5, p: 1, ke: 'tindakan:kerajaan', t: ['Siapa memerintah', 'Who is in power'], d: ['Lihat PM, Menteri Besar, kabinet, EXCO dan pemimpin terdahulu, walaupun anda pembangkang.', 'See the PM, Menteri Besar, Cabinet, EXCO and former leaders, even in opposition.'] },
      { i: '📊', w: 3, p: 1, t: ['Carta kepimpinan terkini', 'Current leadership chart'], d: ['Ada dalam tab Pemilihan. Berubah setiap kali jawatan bertukar.', 'Found in the Elections tab. It changes whenever a post changes hands.'] },
      { i: '💺', w: 2, p: 1, t: ['Kerusi ikut jawatan', 'Seats follow your post'], d: ['Pemimpin duduk di barisan hadapan dalam carta Dewan.', 'Leaders sit in the front rows of the chamber chart.'] }], f: [
      ['Tambahan IP yang dipaparkan kini sama dengan IP yang anda terima.', 'The IP gain shown now matches the IP you receive.']] },
    { v: 'v16.26', t: '2026-12-24', r: ['Berunding untuk membentuk kerajaan', 'Negotiate to form the government'], b: [
      { i: '🤝', w: 5, p: 1, ke: 'tindakan:utama', t: ['Berunding membentuk kerajaan', 'Negotiate to form the government'], d: ['Presiden ada 5 hari selepas PRU untuk memikat rakan. Setiap tawaran ada harganya.', 'A party President has 5 days after the election to win partners. Every offer has a price.'] },
      { i: '🎖️', w: 4, p: 1, ke: 'tindakan:utama', t: ['Jadi wakil runding', 'Become a negotiator'], d: ['Timbalan dan Naib Presiden boleh ditugaskan mendapatkan rakan gabungan.', 'Deputy and Vice Presidents can be asked to win over coalition partners.'] },
      { i: '📜', w: 3, ke: 'tindakan:kerajaan', t: ['Janji gabungan', 'Coalition promises'], d: ['Janji dasar perlu ditunaikan dalam 24 bulan, atau gabungan menjadi goyah.', 'Policy promises must be delivered within 24 months, or the coalition weakens.'] }] },
    { v: 'v16.25', t: '2026-12-23', r: ['Empat pembetulan daripada laporan pemain', 'Four fixes from player reports'], f: [
      ['Soalan di Dewan tidak lagi datang daripada pembangkang gabungan anda sendiri.', 'Questions in the House no longer come from an opposition MP of your own coalition.'],
      ['Jadual Gerakan Parti Negeri kini menunjukkan Asas, Gerakan dan Jumlah.', 'The State Party Drive table now shows Basic, Drive and Total.'],
      ['Gelaran Tengku pada nama anak kini sama bagi semua, iaitu ikut bapa.', 'The Tengku title is now the same for all children: it follows the father.'],
      ['Menteri, Timbalan Menteri dan EXCO Hal Ehwal Agama kini orang Islam.', 'Religious Affairs ministers, deputies and EXCO members are now Muslim.']] },
    { v: 'v16.24', t: '2026-12-23', r: ['Senator boleh menjadi menteri', 'Senators can become ministers'], b: [
      { i: '🎯', w: 5, p: 1, ke: 'profil:jawatan', t: ['Senator boleh menjadi menteri', 'Senators can become ministers'], d: ['PM menilai Senator setiap Julai. Anda juga boleh melobi sekali setahun.', 'The PM reviews Senators every July. You can also lobby once a year.'] },
      { i: '📜', w: 5, p: 1, ke: 'profil:jawatan', t: ['Tawaran selepas kalah PRU', 'An offer after losing an election'], d: ['Pemimpin kanan dan ahli lama boleh ditawarkan Senator dan jawatan Kabinet.', 'Senior leaders and long-time members can be offered a Senate and Cabinet post.'] },
      { i: '🏛️', w: 4, p: 1, t: ['Tab Dewan Negara baharu', 'New Senate tab'], d: ['Senator kini ada sub-tab, carta 70 kerusi dan paparan 3D seperti Dewan Rakyat.', 'Senators now get sub-tabs, a 70-seat chart and a 3D view, just like the Dewan Rakyat.'] }] },
    { v: 'v16.23', t: '2026-12-23', r: ['Tiga projek mega setahun', 'Three mega projects a year'], b: [
      { i: '🏗️', w: 5, p: 1, ke: 'tindakan:kerajaan', t: ['Tiga projek mega setahun', 'Three mega projects a year'], d: ['Menteri Besar, Ketua Menteri dan Premier boleh menjalankan tiga projek serentak.', 'A Menteri Besar, Chief Minister or Premier can run three projects at the same time.'] }], f: [
      ['Bank kini memaklumkan apabila ansuran pinjaman diambil daripada akaun simpanan.', 'The bank now tells you when a loan instalment is taken from your savings.']] },
    { v: 'v16.22', t: '2026-12-23', r: ['Catatan kemas kini dalam permainan', 'Update notes inside the game'], b: [
      { i: '📣', w: 2, p: 1, t: ['Apa yang baharu', 'What\'s new'], d: ['Lihat perubahan setiap versi di sini. Buka semula bila-bila masa dari Menu.', 'See what changed in each version here. Reopen it any time from the Menu.'] }] },
    { v: 'v16.21', t: '2026-12-23', r: ['Kekuatan negeri dan aktiviti anak lebih jelas', 'Clearer state strength and children\'s activities'], f: [
      ['Kekuatan parti di setiap negeri kini termasuk cawangan baharu yang anda buka.', 'Party strength in each state now includes the new branches you open.'],
      ['Kegunaan setiap aktiviti bersama anak kini diterangkan.', 'Each activity with your children now explains what it does.']] },
    { v: 'v16.20', t: '2026-12-23', r: ['Notifikasi tidak lagi bertindan pada telefon', 'Notifications no longer pile up on phones'], b: [
      { i: '🔔', w: 2, tel: 1, t: ['Notifikasi tidak lagi bertindan', 'Notifications no longer pile up'], d: ['Paling banyak dua serentak. Mesej lain disimpan dalam loceng.', 'Two at most at a time. Other messages are kept in the bell.'] }] },
    { v: 'v16.19', t: '2026-12-23', r: ['Kerja lebih masa dan paparan telefon ringkas', 'Overtime and a simpler phone view'], b: [
      { i: '📱', w: 5, p: 1, tel: 1, ke: 'tindakan:utama', t: ['Paparan telefon lebih ringkas', 'Simpler phone view'], d: ['Ketik kad untuk baca penerangan. Tekan butang merah AP untuk melakukannya.', 'Tap a card to read about it. Press the red AP button to do it.'] },
      { i: '🌙', w: 5, p: 1, ke: 'tindakan:utama', t: ['Kerja lebih masa', 'Work overtime'], d: ['Tambah AP sehingga 3 kali sebulan. Harganya Stress.', 'Gain extra AP up to 3 times a month. The price is Stress.'] }] },
    { v: 'v16.18', t: '2026-12-23', r: ['Tempoh pengajian jarak jauh dibetulkan', 'Distance learning duration fixed'], f: [
      ['Tempoh pengajian jarak jauh kini tepat, contohnya 38 / 54 bulan.', 'Distance learning now shows the right duration, such as 38 / 54 months.']] },
    { v: 'v16.17', t: '2026-12-23', r: ['Parti PEJUANG', 'PEJUANG party'], b: [
      { i: '🗳️', w: 4, p: 1, t: ['Parti baharu: PEJUANG', 'New party: PEJUANG'], d: ['Parti kecil dalam PN. Kuatkan parti, kemudian runding kerusi tambahan.', 'A small party in PN. Build it up, then negotiate for more seats.'] }], f: [
      ['Musim Cawangan bagi Amanah dan BERSATU kini memaparkan bulan yang betul.', 'The Branch season for Amanah and BERSATU now shows the right month.']] },
    { v: 'v16.16', t: '2026-12-23', r: ['Parti MUDA', 'MUDA party'], b: [
      { i: '🗳️', w: 4, p: 1, t: ['Parti baharu: MUDA', 'New party: MUDA'], d: ['Presiden dipilih dalam dua peringkat. Kumpul 13 undi melalui janji kepada kumpulan wilayah.', 'The President is chosen in two rounds. Gather 13 votes through pledges to regional groups.'] }] },
    { v: 'v16.15', t: '2026-12-23', r: ['Parti BERSAMA', 'BERSAMA party'], b: [
      { i: '🗳️', w: 4, p: 1, t: ['Parti baharu: BERSAMA', 'New party: BERSAMA'], d: ['Naik pangkat melalui tugasan aplikasi Kancil. Semua ahli mengundi secara digital.', 'Rise through tasks in the Kancil app. Every member votes digitally.'] }], f: [
      ['Parti kecil dalam kerajaan tidak lagi mendapat Perdana Menteri secara tiba-tiba.', 'Small parties in government no longer end up with the Prime Minister unexpectedly.']] },
    { v: 'v16.14', t: '2026-12-23', r: ['Tubuh gabungan sendiri', 'Form your own coalition'], b: [
      { i: '🤝', w: 3, t: ['Tubuh gabungan sendiri', 'Form your own coalition'], d: ['Jika parti sendiri cukup kuat, ajak 2 atau 3 rakan dan bertanding sebagai blok baharu.', 'When your own party is strong enough, invite 2 or 3 partners and run as a new bloc.'] }] },
    { v: 'v16.13', t: '2026-12-23', r: ['Parti sendiri boleh sertai gabungan', 'Your own party can join a coalition'], b: [
      { i: '🧩', w: 2, t: ['Sertai gabungan', 'Join a coalition'], d: ['Parti sendiri kini boleh memohon masuk BN, PH atau PN.', 'Your own party can now apply to join BN, PH or PN.'] }] },
    { v: 'v16.12', t: '2026-12-23', r: ['Kotak Reputasi', 'Reputation box'], b: [
      { i: '⭐', w: 2, ke: 'reputasi', t: ['Kotak Reputasi', 'Reputation box'], d: ['Tekan Reputasi di atas untuk melihat kesannya dan cara menaikkannya.', 'Press Reputation at the top to see its effects and how to raise it.'] }] },
    { v: 'v16.11', t: '2026-12-22', r: ['Tubuh parti sendiri', 'Start your own party'], b: [
      { i: '🏛️', w: 5, p: 1, ke: 'profil:kerjaya', t: ['Tubuh parti sendiri', 'Start your own party'], d: ['Reka nama, logo dan dasar, cari penaja, kemudian tunggu kelulusan ROS.', 'Design the name, logo and policies, find sponsors, then wait for ROS approval.'] }] },
    { v: 'v16.10', t: '2026-12-22', r: ['Berita dalam permainan', 'In-game news'], b: [
      { i: '📰', w: 4, p: 1, ke: 'tindakan:utama', t: ['Akhbar bulanan', 'Monthly newspapers'], d: ['Tiga akhbar rekaan melaporkan kejadian dalam kerjaya anda dari sudut berbeza.', 'Three fictional newspapers report on your career from different angles.'] }] },
    { v: 'v16.09', t: '2026-12-22', r: ['Kerusi menteri dan 222 Ahli Parlimen', 'Ministers\' seats and all 222 MPs'], b: [
      { i: '🪑', w: 3, p: 1, t: ['Lihat 222 Ahli Parlimen', 'See all 222 MPs'], d: ['Cari kerusi, undi dan majoriti setiap Ahli Parlimen, termasuk menteri.', 'Look up the seat, votes and majority of every MP, ministers included.'] }], f: [
      ['Nama menteri kini kekal sepanjang penggal.', 'Ministers\' names now stay the same for the whole term.']] },
    { v: 'v16.08', t: '2026-12-22', r: ['Prestasi Negeri dan Projek Mega', 'State Performance and Mega Projects'], b: [
      { i: '🏗️', w: 4, p: 1, ke: 'tindakan:kerajaan', t: ['Prestasi Negeri dan Projek Mega', 'State Performance and Mega Projects'], d: ['EXCO dan Menteri Besar boleh membina projek besar dan menaikkan kedudukan negeri.', 'EXCO members and Menteri Besar can build major projects and lift the state\'s ranking.'] }] },
    { v: 'v16.07', t: '2026-12-22', r: ['Ikon tab gaya komik', 'Comic-style tab icons'], b: [
      { i: '🎨', w: 1, t: ['Ikon tab baharu', 'New tab icons'], d: ['Ikon gaya komik yang sama pada semua peranti.', 'Comic-style icons that look the same on every device.'] }] },
    { v: 'v16.06', t: '2026-12-22', r: ['Istiadat gelaran 3D', '3D title ceremony'], b: [
      { i: '🎖️', w: 3, p: 1, t: ['Istiadat gelaran 3D', '3D title ceremony'], d: ['Naik ke pentas setiap kali anda dikurniakan gelaran seperti Datuk atau Tan Sri.', 'Walk on stage whenever you receive a title such as Datuk or Tan Sri.'] }] },
    { v: 'v16.05', t: '2026-12-22', r: ['Gelaran lebih jelas', 'Clearer titles'], f: [
      ['Kad Gelaran kini menyatakan syarat yang belum cukup.', 'The Titles card now shows which conditions you have not met yet.'],
      ['Anda boleh memilih untuk memaparkan gelaran persekutuan sahaja pada nama.', 'You can choose to show only your federal title in your name.']] },
    { v: 'v16.04', t: '2026-12-22', r: ['Ceramah Perdana 3D', '3D major rally'], b: [
      { i: '🎤', w: 3, t: ['Ceramah Perdana 3D', '3D major rally'], d: ['Berucap di pentas semasa kempen PRU dan lihat reaksi hadirin.', 'Speak on stage during the general election campaign and watch the crowd react.'] }] },
    { v: 'v16.03', t: '2026-12-22', r: ['Pejabat Anda 3D', 'Your Office in 3D'], b: [
      { i: '🏢', w: 3, ke: 'profil:ringkasan', t: ['Pejabat Anda 3D', 'Your Office in 3D'], d: ['Bilik anda membesar apabila jawatan naik. Ketik barang untuk pintasan.', 'Your room grows as you rise. Tap objects for shortcuts.'] }] },
    { v: 'v16.02', t: '2026-12-22', r: ['Malam pengiraan undi 3D', '3D election night'], b: [
      { i: '📺', w: 3, t: ['Malam pengiraan undi 3D', '3D election night'], d: ['Tonton 222 kerusi diumumkan satu demi satu selepas PRU.', 'Watch 222 seats called one by one after a general election.'] }] },
    { v: 'v16.01', t: '2026-12-22', r: ['Avatar PKR baharu', 'New PKR avatars'], b: [
      { i: '👕', w: 1, t: ['Avatar PKR baharu', 'New PKR avatars'], d: ['Baju korporat rasmi parti bagi enam avatar.', 'Official party corporate wear for six avatars.'] }] },
    { v: 'v16.00', t: '2026-12-22', r: ['Dewan 3D', '3D Parliament'], b: [
      { i: '🏟️', w: 3, ke: 'dewan', t: ['Dewan 3D', '3D Parliament'], d: ['Lihat Dewan Rakyat dan DUN dalam 3D, termasuk belah bahagi.', 'See the Dewan Rakyat and state assemblies in 3D, including divisions.'] }] }
  ];
});
