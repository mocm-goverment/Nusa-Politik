/* ==========================================================================
   Nusa Politik — js/berita.js   (v16.10)
   Berita bulanan (maklum balas baris 93, mockup v16-berita dipersetujui): akhbar daripada kejadian SEBENAR dalam permainan.
     - susun(p): baca log bulan yang tamat (p.log) + rekod PRU / PRK, pilih tajuk utama ikut skor, dua berita sampingan dan ringkasan.
       Tiada kejadian besar: isu kawasan rekaan. Dipanggil calendar.majuBulan sebelum bulan bertukar; terbit() menyimpannya di hujung.
     - teks(x, akhbar, bahasa): tajuk dan isi. Suara Nusa = neutral; Warta Perdana = menyokong kerajaan; Lensa Rakyat = mengkritik kerajaan
       (pemain pembangkang: Warta mengkritik pemain, Lensa menyebelahi pemain).
     - Paparan sahaja: TIADA kesan pada IP, undi, Imej Awam atau AP. Nama akhbar, petikan dan watak lain rekaan.
   State: p.berita = { edisi:[3 terkini], keratan:[≤ 24 muka depan penting] };
          edisi = { t, b, kj (pemain di pihak kerajaan), nama, tempat, negeri, parti, av:{kod,jantina,rasmi}, u:{k,d,s}, s:[...], r:[...] }.
   Teks BM dan EN disimpan di sini (bukan kamus) kerana ayat dibina daripada nama kerusi dan orang.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBerita = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function salin(x) { return JSON.parse(JSON.stringify(x)); }
  var CONFIG = { EDISI: 3, KERATAN: 24, PENTING: 68, SAMPING: 2, RINGKAS: 3 };
  var AKHBAR = { suara: { nama: 'Suara Nusa', gaya: ['Neutral', 'Neutral'] }, warta: { nama: 'Warta Perdana', gaya: ['Pro-kerajaan', 'Pro-government'] }, lensa: { nama: 'Lensa Rakyat', gaya: ['Kritikal', 'Critical'] } };

  /* K[kod] = { s: skor, g: latar, j: jenis [BM, EN], n / p / k: tajuk neutral / puji / kritik, f: fakta, tp / tk: ayat tambahan puji / kritik, q: petikan pemain, c: kapsyen }.
     {o} pemain, {x} {y} butiran, {k} tempat, {m} majoriti, {u} peratus undi, {w} negeri, {z} parti. */
  var K = {
    pru_menang: { s: 100, g: 'menang', j: ['Menang pilihan raya', 'Election win'], n: ['{o} menang di {x}', '{o} wins {x}'], p: ['Rakyat {x} beri mandat kepada {o}', '{x} gives {o} its mandate'], k: ['{o} menang, tetapi ramai pilih calon lain', '{o} wins, but many voted for others'],
      f: ['{o} ({z}) memenangi kerusi {x} dengan majoriti {m} undi.', '{o} ({z}) won the {x} seat with a majority of {m} votes.'], tp: ['Penyokong menyifatkan keputusan ini bukti kepercayaan rakyat.', 'Supporters call the result proof of public trust.'], tk: ['Beliau memperoleh {u}% undi. Pengkritik mahu janji manifesto ditunaikan segera.', 'The winner took {u}% of the vote. Critics want manifesto promises kept soon.'],
      q: ['Kemenangan ini milik rakyat {x}.', 'This victory belongs to the people of {x}.'], c: ['{o} disambut penyokong selepas keputusan diumumkan.', '{o} greets supporters after the result.'] },
    pru_kalah: { s: 99, g: 'kalah', j: ['Tewas pilihan raya', 'Election loss'], n: ['{o} tewas di {x}', '{o} loses in {x}'], p: ['{o} tewas selepas saingan sengit', '{o} falls after a hard fight'], k: ['Pengundi {x} tolak {o}', '{x} voters reject {o}'],
      f: ['{o} ({z}) tewas di {x} dengan beza {m} undi.', '{o} ({z}) lost {x} by {m} votes.'], tp: ['Beliau memperoleh {u}% undi dan berjanji untuk terus berkhidmat.', 'The candidate took {u}% of the vote and promised to keep serving.'], tk: ['Pemerhati mempersoalkan strategi kempen beliau.', 'Observers question the campaign strategy.'],
      q: ['Saya terima keputusan rakyat {x}.', 'I accept the decision of the people of {x}.'], c: ['{o} bercakap kepada penyokong selepas keputusan diumumkan.', '{o} speaks to supporters after the result.'] },
    prk_menang: { s: 90, g: 'menang', j: ['Menang PRK', 'By-election win'], n: ['{o} menang PRK {x}', '{o} wins {x} by-election'], p: ['PRK {x}: kemenangan bergaya {o}', '{x} by-election: strong win for {o}'], k: ['PRK {x}: {o} menang, banyak kerja menanti', '{x} by-election: {o} wins, hard work ahead'],
      f: ['{o} memenangi pilihan raya kecil {x} dengan majoriti {m} undi.', '{o} won the {x} by-election with a majority of {m} votes.'], tp: ['Jentera parti menyifatkan keputusan itu sebagai petanda baik.', 'The party machinery calls it a good sign.'], tk: ['Penduduk mahu melihat hasil kerja, bukan sekadar kempen.', 'Residents want results, not just campaigning.'],
      q: ['Kerja bermula esok pagi.', 'The work starts tomorrow morning.'], c: ['{o} meraikan kemenangan bersama jentera parti.', '{o} celebrates with the party machinery.'] },
    prk_kalah: { s: 89, g: 'kalah', j: ['Tewas PRK', 'By-election loss'], n: ['{o} tewas PRK {x}', '{o} loses {x} by-election'], p: ['PRK {x}: {o} berjuang hingga akhir', '{x} by-election: {o} fought to the end'], k: ['PRK {x}: tamparan buat {o}', '{x} by-election: a blow to {o}'],
      f: ['{o} tewas dalam pilihan raya kecil {x} dengan beza {m} undi.', '{o} lost the {x} by-election by {m} votes.'], tp: ['Beliau mengucapkan terima kasih kepada semua petugas parti.', 'The candidate thanked all party workers.'], tk: ['Keputusan ini menimbulkan persoalan tentang masa depan politik beliau.', 'The result raises questions about the candidate\'s political future.'],
      q: ['Kami akan belajar daripada keputusan ini.', 'We will learn from this result.'], c: ['{o} menemui media selepas penjumlahan undi.', '{o} meets the media after the count.'] },
    lantik: { s: 86, g: 'parlimen', j: ['Jawatan baharu', 'New post'], n: ['{o} dilantik {x}', '{o} appointed {x}'], p: ['{o} pilihan tepat sebagai {x}', '{o} the right choice as {x}'], k: ['Mampukah {o} galas tugas {x}?', 'Can {o} handle the job of {x}?'],
      f: ['{o} dilantik sebagai {x}.', '{o} has been appointed {x}.'], tp: ['Pelantikan itu disambut baik oleh rakan separti.', 'Party colleagues welcomed the appointment.'], tk: ['Pengkritik mahu melihat hasil dalam 100 hari pertama.', 'Critics want results within the first 100 days.'],
      q: ['Saya akan mulakan tugas dengan segera.', 'I will start work at once.'], c: ['{o} selepas pelantikan diumumkan.', '{o} after the appointment was announced.'] },
    gugur: { s: 85, g: 'kalah', j: ['Hilang jawatan', 'Lost post'], n: ['{o} hilang jawatan {x}', '{o} loses post of {x}'], p: ['{o} tinggalkan jawatan {x} dengan tenang', '{o} leaves post of {x} calmly'], k: ['{o} digugurkan sebagai {x}', '{o} dropped as {x}'],
      f: ['{o} tidak lagi memegang jawatan {x}.', '{o} no longer holds the post of {x}.'], tp: ['Beliau mengucapkan terima kasih kepada kakitangan.', 'Staff were thanked for their service.'], tk: ['Prestasi beliau menjadi bualan sejak beberapa bulan lalu.', 'Performance in the post had been under discussion for months.'],
      q: ['Saya akan terus berkhidmat dengan cara lain.', 'I will keep serving in other ways.'], c: ['{o} menjawab soalan wartawan.', '{o} answers reporters.'] },
    letak: { s: 84, g: 'kalah', j: ['Letak jawatan', 'Resignation'], n: ['{o} letak jawatan {x}', '{o} resigns as {x}'], p: ['{o} undur diri secara terhormat', '{o} steps down with dignity'], k: ['Kenapa {o} letak jawatan?', 'Why did {o} resign?'],
      f: ['{o} meletakkan jawatan {x}.', '{o} has resigned as {x}.'], tp: ['Keputusan itu dihormati oleh rakan seperjuangan.', 'Colleagues respect the decision.'], tk: ['Sebab sebenar peletakan jawatan itu masih dipersoalkan.', 'The real reason is still being questioned.'],
      q: ['Ini keputusan saya sendiri.', 'This is my own decision.'], c: ['{o} mengumumkan peletakan jawatan.', '{o} announces the resignation.'] },
    jemaah: { s: 87, g: 'parlimen', j: ['Kabinet baharu', 'New cabinet'], n: ['PM {o} umum Jemaah Menteri', 'PM {o} names Cabinet'], p: ['Kabinet {o} sedia berkhidmat', '{o}\'s Cabinet ready to serve'], k: ['Kabinet {o}: siapa untung, siapa tercicir?', '{o}\'s Cabinet: who gained, who missed out?'],
      f: ['Perdana Menteri {o} mengumumkan barisan Jemaah Menteri. {x} dilantik Timbalan Perdana Menteri.', 'Prime Minister {o} announced the Cabinet. {x} becomes Deputy Prime Minister.'], tp: ['Barisan itu disifatkan seimbang antara parti dan wilayah.', 'The line-up is described as balanced across parties and regions.'], tk: ['Beberapa pemimpin parti dikatakan kecewa kerana tidak tersenarai.', 'Some party leaders are said to be disappointed at being left out.'],
      q: ['Setiap menteri akan dinilai melalui hasil kerja.', 'Every minister will be judged on results.'], c: ['{o} pada sidang media pengumuman Kabinet.', '{o} at the Cabinet announcement.'] },
    exco: { s: 72, g: 'parlimen', j: ['Barisan EXCO', 'State EXCO'], n: ['Barisan EXCO {x} diumumkan', '{x} EXCO line-up announced'], p: ['EXCO {x} sedia bekerja', '{x} EXCO ready to work'], k: ['EXCO {x}: muka baharu, masalah lama?', '{x} EXCO: new faces, old problems?'],
      f: ['{o} mengumumkan barisan EXCO {x}.', '{o} announced the {x} EXCO line-up.'], tp: ['Pelantikan itu menggabungkan muka baharu dan berpengalaman.', 'The line-up mixes new and experienced faces.'], tk: ['Penduduk mahu isu jalan dan air diselesaikan dahulu.', 'Residents want roads and water fixed first.'],
      q: ['Pasukan ini bekerja untuk semua rakyat {x}.', 'This team works for everyone in {x}.'], c: ['{o} bersama barisan EXCO baharu.', '{o} with the new EXCO line-up.'] },
    tumbang: { s: 98, g: 'parlimen', j: ['Kerajaan tumbang', 'Government falls'], n: ['Kerajaan tumbang: undi tidak percaya lulus', 'Government falls: no-confidence vote passes'], p: ['Negara hadapi krisis politik baharu', 'Country faces a new political crisis'], k: ['Kerajaan hilang kepercayaan Dewan', 'Government loses the confidence of the House'],
      f: ['Usul undi tidak percaya diluluskan. {o} antara tokoh yang menjadi tumpuan.', 'The no-confidence motion passed. {o} is among those in the spotlight.'], tp: ['Semua pihak diminta bertenang.', 'All sides are urged to stay calm.'], tk: ['Kegagalan menjaga majoriti menjadi punca utama.', 'Failing to protect the majority was the main cause.'],
      q: ['Kita hormati keputusan Dewan.', 'We respect the decision of the House.'], c: ['{o} meninggalkan Dewan selepas undian.', '{o} leaves the House after the vote.'] },
    selamat: { s: 83, g: 'parlimen', j: ['Undi tidak percaya', 'No-confidence vote'], n: ['Usul undi tidak percaya gagal', 'No-confidence motion fails'], p: ['Kerajaan kekal kukuh', 'Government stands firm'], k: ['Kerajaan terselamat, soalan masih ada', 'Government survives, questions remain'],
      f: ['Usul undi tidak percaya tidak mendapat sokongan mencukupi. {o} hadir semasa undian.', 'The no-confidence motion did not get enough support. {o} was present for the vote.'], tp: ['Keputusan itu memberi ruang untuk menumpukan kerja.', 'The result lets the government focus on its work.'], tk: ['Beza undi menunjukkan sokongan tidak sekukuh dahulu.', 'The margin shows support is not as firm as before.'],
      q: ['Sekarang masa untuk bekerja.', 'Now it is time to work.'], c: ['{o} di lobi Dewan selepas undian.', '{o} in the lobby after the vote.'] },
    pru_isytihar: { s: 80, g: 'prk', bebas: 1, j: ['Pilihan raya', 'Election called'], n: ['Pilihan raya diisytiharkan', 'Election called'], p: ['Kerajaan sedia hadapi pilihan raya', 'Government ready for the election'], k: ['Pilihan raya: masa rakyat menilai', 'Election: time for the people to judge'],
      f: ['Pilihan raya diisytiharkan. Parti politik mula memuktamadkan senarai calon.', 'An election has been called. Parties are finalising their candidates.'], tp: ['Jentera kerajaan dikatakan sudah bersedia.', 'The government machinery is said to be ready.'], tk: ['Kos sara hidup dijangka menjadi isu utama.', 'Cost of living is expected to be the main issue.'],
      q: ['Kami sedia berkhidmat jika diberi mandat.', 'We are ready to serve if given the mandate.'], c: ['Bendera parti mula dipasang di {k}.', 'Party flags go up in {k}.'] },
    calon: { s: 73, g: 'prk', j: ['Pencalonan', 'Candidacy'], n: ['{o} calon di {x}', '{o} to contest {x}'], p: ['{o} calon pilihan di {x}', '{o} the favourite in {x}'], k: ['{x}: adakah {o} calon terbaik?', '{x}: is {o} the best candidate?'],
      f: ['{o} ({z}) disahkan sebagai calon di {x}.', '{o} ({z}) is confirmed as a candidate in {x}.'], tp: ['Beliau dikenali kerana kerja di akar umbi.', 'The candidate is known for grassroots work.'], tk: ['Pencalonan itu dikatakan tidak disenangi sesetengah pihak dalam parti.', 'Some in the party are said to be unhappy with the choice.'],
      q: ['Saya mahu dengar suara setiap pengundi.', 'I want to hear every voter.'], c: ['{o} bertemu penduduk di {x}.', '{o} meets residents in {x}.'] },
    lompat: { s: 88, g: 'skandal', j: ['Tukar parti', 'Party switch'], n: ['{o} sertai {x}', '{o} joins {x}'], p: ['{o} pilih haluan baharu bersama {x}', '{o} takes a new path with {x}'], k: ['{o} tinggalkan {y}: prinsip atau kuasa?', '{o} leaves {y}: principle or power?'],
      f: ['{o} meninggalkan {y} dan menyertai {x}.', '{o} has left {y} to join {x}.'], tp: ['Beliau berkata keputusan itu dibuat untuk rakyat.', 'The move was made for the people, according to a statement.'], tk: ['Bekas rakan separti menyifatkan tindakan itu mengecewakan.', 'Former party colleagues call the move disappointing.'],
      q: ['Perjuangan saya tidak berubah.', 'My struggle has not changed.'], c: ['{o} menerima borang keahlian {x}.', '{o} receives a {x} membership form.'] },
    ps_mohon: { s: 87, g: 'prk', j: ['Parti baharu', 'New party'], n: ['{o} mahu tubuh parti sendiri', '{o} seeks to form own party'], p: ['{o} buka lembaran baharu', '{o} opens a new chapter'], k: ['{o} tubuh parti: mampukah bertahan?', '{o} forms party: can it last?'],
      f: ['{o} keluar parti dan memohon mendaftarkan {x} dengan ROS.', '{o} left the party and applied to register {x} with the ROS.'], tp: ['Penyokong menyifatkan langkah itu berani.', 'Supporters call it a bold move.'], tk: ['Pengkritik berkata negara sudah ada terlalu banyak parti.', 'Critics say the country already has too many parties.'],
      q: ['Rakyat perlukan pilihan baharu.', 'The people need a new choice.'], c: ['{o} menunjukkan dokumen permohonan.', '{o} shows the application documents.'] },
    ps_lulus: { s: 81, g: 'menang', j: ['Parti baharu', 'New party'], n: ['ROS luluskan {x}', 'ROS approves {x}'], p: ['{x} sah: pilihan baharu untuk rakyat', '{x} official: a new choice for voters'], k: ['{x} lulus, ujian sebenar baru bermula', '{x} approved, the real test begins'],
      f: ['Jabatan Pendaftaran Pertubuhan meluluskan pendaftaran {x} yang diketuai {o}.', 'The Registrar of Societies approved the registration of {x}, led by {o}.'], tp: ['Pendaftaran ahli dijangka dibuka segera.', 'Membership is expected to open soon.'], tk: ['Parti itu belum mempunyai jentera di kebanyakan negeri.', 'The party has no machinery in most states yet.'],
      q: ['Hari ini kita mula dari bawah.', 'Today we start from the ground up.'], c: ['{o} bersama penaja parti.', '{o} with the party\'s founding members.'] },
    ps_tolak: { s: 76, g: 'kalah', j: ['Parti baharu', 'New party'], n: ['ROS tolak {x}', 'ROS rejects {x}'], p: ['{o} tidak putus asa selepas ROS tolak permohonan', '{o} undeterred after ROS rejection'], k: ['{x} gagal di ROS', '{x} fails at the ROS'],
      f: ['Permohonan {x} ditolak kerana perlembagaannya belum lengkap.', 'The application for {x} was rejected because its constitution was incomplete.'], tp: ['Permohonan itu boleh dipinda dan dihantar semula.', 'It can be amended and resubmitted.'], tk: ['Penolakan itu menimbulkan soalan tentang persediaan {o}.', 'The rejection raises questions about how prepared {o} is.'],
      q: ['Kami akan perbaiki dan kembali.', 'We will fix it and come back.'], c: ['{o} keluar dari pejabat ROS.', '{o} leaves the ROS office.'] },
    ps_lancar: { s: 94, g: 'menang', j: ['Parti baharu', 'New party'], n: ['{o} lancar {x}', '{o} launches {x}'], p: ['Ribuan hadir pelancaran {x}', 'Thousands attend {x} launch'], k: ['{x} dilancarkan: satu lagi parti serpihan?', '{x} launched: just another splinter party?'],
      f: ['{x} dilancarkan dengan {o} sebagai Presiden pengasas.', '{x} was launched with {o} as founding President.'], tp: ['Majlis itu dihadiri penyokong dari beberapa negeri.', 'Supporters came from several states.'], tk: ['Pemerhati berkata parti baharu sukar memenangi kerusi.', 'Observers say new parties struggle to win seats.'],
      q: ['Parti ini milik rakyat.', 'This party belongs to the people.'], c: ['{o} melancarkan logo parti.', '{o} unveils the party logo.'] },
    ps_gab_masuk: { s: 90, g: 'menang', j: ['Gabungan parti', 'Coalition'], n: ['{x} sertai {y}', '{x} joins {y}'], p: ['{y} makin kuat dengan {x}', '{y} grows stronger with {x}'], k: ['{x} jual prinsip untuk kerusi?', 'Did {x} trade principles for seats?'],
      f: ['{y} menerima {x} pimpinan {o} sebagai parti komponen.', '{y} has accepted {x}, led by {o}, as a component party.'], tp: ['Kedua-dua pihak bersetuju tentang kuota kerusi.', 'Both sides agreed on a seat quota.'], tk: ['Sebahagian ahli bimbang identiti parti akan hilang.', 'Some members fear the party will lose its identity.'],
      q: ['Kami masuk untuk membawa suara rakyat.', 'We are joining to bring the people\'s voice.'], c: ['{o} selepas mesyuarat gabungan.', '{o} after the coalition meeting.'] },
    ps_gab_tolak: { s: 74, g: 'kalah', j: ['Gabungan parti', 'Coalition'], n: ['{y} tolak permohonan {x}', '{y} rejects {x}'], p: ['{x} terus bergerak sendiri', '{x} carries on alone'], k: ['{x} tidak laku di mata {y}', '{x} fails to impress {y}'],
      f: ['{y} memutuskan untuk tidak menerima {x} buat masa ini.', '{y} has decided not to accept {x} for now.'], tp: ['Permohonan baharu boleh dibuat kemudian.', 'A new application can be made later.'], tk: ['Parti komponen bimbang tentang pembahagian kerusi.', 'Component parties worry about seat allocation.'],
      q: ['Kami hormati keputusan itu.', 'We respect the decision.'], c: ['{o} selepas keputusan diumumkan.', '{o} after the decision was announced.'] },
    ps_gab_keluar: { s: 88, g: 'gugur', j: ['Gabungan parti', 'Coalition'], n: ['{x} keluar daripada {y}', '{x} leaves {y}'], p: ['{x} pilih jalan sendiri', '{x} chooses its own path'], k: ['Perpecahan: {x} tinggalkan {y}', 'Split: {x} walks out on {y}'],
      f: ['{x} pimpinan {o} tidak lagi menjadi parti komponen {y}.', '{x}, led by {o}, is no longer a component of {y}.'], tp: ['Parti itu kini bebas menentukan calonnya.', 'The party is now free to choose its candidates.'], tk: ['Pemerhati menjangka parti itu sukar mempertahankan kerusi.', 'Observers expect it to struggle to hold its seats.'],
      q: ['Prinsip lebih penting daripada jawatan.', 'Principles matter more than posts.'], c: ['{o} mengumumkan keputusan parti.', '{o} announces the party\'s decision.'] },
    ps_gs_tubuh: { s: 93, g: 'menang', j: ['Gabungan parti', 'Coalition'], n: ['{o} ketuai gabungan baharu {x}', '{o} leads new coalition {x}'], p: ['{x}: kuasa ketiga sudah lahir', '{x}: a third force is born'], k: ['{x}: gabungan parti kecil, cabaran besar', '{x}: small parties, big challenge'],
      f: ['{x} didaftarkan ROS dengan {o} sebagai Pengerusi.', '{x} has been registered by the ROS with {o} as Chairman.'], tp: ['Gabungan itu menyasarkan pengundi yang mahukan pilihan baharu.', 'The coalition targets voters who want a new choice.'], tk: ['Pemerhati meragui parti kecil boleh kekal bersatu.', 'Observers doubt small parties can stay united.'],
      q: ['Kami kecil, tetapi kami bersama.', 'We are small, but we are together.'], c: ['{o} bersama ketua parti rakan.', '{o} with partner party leaders.'] },
    ps_gs_pecah: { s: 83, g: 'gugur', j: ['Gabungan parti', 'Coalition'], n: ['{x} keluar daripada {y}', '{x} quits {y}'], p: ['{y} terus kukuh walaupun {x} keluar', '{y} stands firm despite {x} exit'], k: ['Retak: {y} hilang {x}', 'Cracks: {y} loses {x}'],
      f: ['{x} tidak lagi bersama gabungan pimpinan {o}.', '{x} is no longer part of the coalition led by {o}.'], tp: ['Parti rakan lain menyatakan sokongan kepada {o}.', 'Other partners voiced support for {o}.'], tk: ['Tuntutan parti rakan didakwa tidak dilayan.', 'Partner demands were allegedly ignored.'],
      q: ['Pintu kami sentiasa terbuka.', 'Our door is always open.'], c: ['{o} selepas mesyuarat gabungan.', '{o} after the coalition meeting.'] },
    ps_gs_bubar: { s: 87, g: 'gugur', j: ['Gabungan parti', 'Coalition'], n: ['{x} dibubarkan', '{x} dissolved'], p: ['{o} buka lembaran baharu selepas {x}', '{o} turns a new page after {x}'], k: ['Berakhirnya {x}', 'The end of {x}'],
      f: ['{x} yang diketuai {o} tidak lagi wujud.', '{x}, led by {o}, no longer exists.'], tp: ['Parti {o} akan bergerak sendiri.', '{o}\'s party will move on alone.'], tk: ['Kegagalan itu menjejaskan nama {o}.', 'The failure hurts {o}\'s standing.'],
      q: ['Perjuangan parti kami diteruskan.', 'Our party\'s struggle continues.'], c: ['{o} mengumumkan pembubaran.', '{o} announces the dissolution.'] },
    disiplin: { s: 78, g: 'skandal', j: ['Tindakan disiplin', 'Disciplinary action'], n: ['Parti kenakan tindakan ke atas {o}', 'Party takes action against {o}'], p: ['{o} akur tindakan parti', '{o} accepts party decision'], k: ['{o} dihukum parti sendiri', '{o} punished by own party'],
      f: ['Lembaga Disiplin {z} mengenakan tindakan terhadap {o}: {x}.', 'The {z} Disciplinary Board took action against {o}: {x}.'], tp: ['Beliau dijangka mengemukakan penjelasan.', 'An explanation is expected.'], tk: ['Kes itu menjejaskan imej parti di peringkat akar umbi.', 'The case hurts the party\'s image at the grassroots.'],
      q: ['Saya hormati proses parti.', 'I respect the party process.'], c: ['{o} keluar dari ibu pejabat parti.', '{o} leaves party headquarters.'] },
    parti_menang: { s: 70, g: 'menang', j: ['Pemilihan parti', 'Party election'], n: ['{o} menang jawatan {x}', '{o} wins post of {x}'], p: ['Perwakilan pilih {o} sebagai {x}', 'Delegates choose {o} as {x}'], k: ['{o} menang {x}, parti masih berpecah?', '{o} wins {x}, is the party still split?'],
      f: ['{o} memenangi jawatan {x} dalam pemilihan {z}.', '{o} won the post of {x} in the {z} party election.'], tp: ['Kemenangan itu mengukuhkan kedudukan beliau dalam parti.', 'The win strengthens the leader\'s position in the party.'], tk: ['Penyokong calon yang tewas dikatakan belum berpuas hati.', 'Supporters of the losing side are said to be unhappy.'],
      q: ['Pertandingan sudah selesai. Kita satu pasukan.', 'The contest is over. We are one team.'], c: ['{o} selepas keputusan pemilihan parti.', '{o} after the party election result.'] },
    parti_kalah: { s: 64, g: 'kalah', j: ['Pemilihan parti', 'Party election'], n: ['{o} tewas jawatan {x}', '{o} loses contest for {x}'], p: ['{o} terima keputusan pemilihan parti', '{o} accepts party election result'], k: ['Perwakilan tolak {o} sebagai {x}', 'Delegates reject {o} as {x}'],
      f: ['{o} tewas dalam pertandingan jawatan {x} {z}.', '{o} lost the {z} contest for {x}.'], tp: ['Beliau berjanji menyokong pimpinan baharu.', 'Support was pledged to the new leadership.'], tk: ['Pengaruh beliau dalam parti dikatakan semakin berkurang.', 'The leader\'s influence in the party is said to be shrinking.'],
      q: ['Saya akan terus bekerja untuk parti.', 'I will keep working for the party.'], c: ['{o} mengucapkan tahniah kepada pemenang.', '{o} congratulates the winner.'] },
    sprm: { s: 79, g: 'skandal', j: ['Siasatan SPRM', 'MACC probe'], n: ['SPRM teliti kes {o}', 'MACC looks into {o}\'s case'], p: ['{o} beri kerjasama kepada SPRM', '{o} cooperates with MACC'], k: ['SPRM: apa yang {o} sembunyikan?', 'MACC: what is {o} hiding?'],
      f: ['Suruhanjaya Pencegahan Rasuah Malaysia menghubungi {o} berkaitan satu semakan.', 'The Malaysian Anti-Corruption Commission contacted {o} over a review.'], tp: ['Beliau belum didapati bersalah atas apa-apa kesalahan.', 'No wrongdoing has been found.'], tk: ['Orang ramai mahu semua dokumen didedahkan.', 'The public wants all documents disclosed.'],
      q: ['Saya sedia menjawab semua soalan.', 'I am ready to answer every question.'], c: ['{o} tiba untuk memberi keterangan.', '{o} arrives to give a statement.'] },
    sprm_kes: { s: 91, g: 'skandal', j: ['Kes mahkamah', 'Court case'], n: ['Kes {o} di mahkamah', '{o}\'s case in court'], p: ['{o} pertahankan diri di mahkamah', '{o} mounts a defence in court'], k: ['{o} di kandang tertuduh', '{o} in the dock'],
      f: ['{o} membela diri di mahkamah dalam kes yang dibawa SPRM.', '{o} is defending a case brought by the MACC.'], tp: ['Peguam beliau yakin dengan hujah pembelaan.', 'The defence lawyers are confident of their case.'], tk: ['Kes itu mendapat perhatian besar di {k}.', 'The case has drawn wide attention in {k}.'],
      q: ['Biar mahkamah yang menentukan.', 'Let the court decide.'], c: ['{o} di pekarangan mahkamah.', '{o} outside the courthouse.'] },
    tular: { s: 74, g: 'skandal', j: ['Krisis tular', 'Viral crisis'], n: ['Dakwaan tular: {o} jawab', 'Viral claims: {o} responds'], p: ['{o} mangsa fitnah media sosial', '{o} a victim of online slander'], k: ['Dakwaan tular: jawapan {o} belum memuaskan', 'Viral claims: {o}\'s answers fall short'],
      f: ['Satu dakwaan terhadap {o} tersebar di media sosial. Beliau menafikannya.', 'A claim about {o} spread on social media and was denied.'], tp: ['Pasukan beliau berkata kandungan itu palsu.', 'The leader\'s team says the content is fake.'], tk: ['Beberapa persoalan masih belum dijawab.', 'Some questions remain unanswered.'],
      q: ['Dakwaan itu tidak benar.', 'The claim is not true.'], c: ['{o} menjawab soalan wartawan.', '{o} answers reporters.'] },
    tular_diam: { s: 74, g: 'skandal', j: ['Krisis tular', 'Viral crisis'], n: ['Dakwaan tular: {o} belum mengulas', 'Viral claims: no comment from {o}'], p: ['{o} pilih tumpu kerja, abaikan fitnah', '{o} focuses on work, ignores slander'], k: ['Kenapa {o} berdiam diri?', 'Why is {o} silent?'],
      f: ['Satu dakwaan terhadap {o} tersebar di media sosial. Tiada ulasan diberikan.', 'A claim about {o} spread on social media. No comment was given.'], tp: ['Pasukan beliau berkata kerja lebih penting daripada fitnah.', 'The team says work matters more than slander.'], tk: ['Pengguna media sosial terus menuntut jawapan.', 'Social media users keep demanding answers.'],
      q: ['Tiada ulasan buat masa ini.', 'No comment for now.'], c: ['{o} meninggalkan majlis tanpa mengulas.', '{o} leaves an event without comment.'] },
    gelaran: { s: 71, g: 'istana', j: ['Anugerah', 'Honours'], n: ['{o} dikurniakan {x}', '{o} conferred {x}'], p: ['Jasa {o} diiktiraf', '{o}\'s service recognised'], k: ['{o} terima {x}: berbaloikah?', '{o} receives {x}: deserved?'],
      f: ['{o} menerima {x} dalam satu istiadat.', '{o} received {x} at an investiture.'], tp: ['Pengurniaan itu mengiktiraf khidmat beliau.', 'The honour recognises years of service.'], tk: ['Ada pihak mahu tumpuan diberi kepada kerja di kawasan.', 'Some would rather see more focus on constituency work.'],
      q: ['Saya menerimanya bagi pihak semua yang membantu.', 'I accept it on behalf of everyone who helped.'], c: ['{o} selepas istiadat pengurniaan.', '{o} after the investiture.'] },
    projek: { s: 69, g: 'projek', j: ['Projek siap', 'Project completed'], n: ['{x} {w} siap', '{x} in {w} completed'], p: ['{x}: kejayaan buat {w}', '{x}: a win for {w}'], k: ['{x} siap: siapa yang untung?', '{x} done: who benefits?'],
      f: ['Projek {x} di {w} siap sepenuhnya. {o} hadir ke majlis perasmian.', 'The {x} project in {w} is complete. {o} attended the opening.'], tp: ['Projek itu dijangka membuka peluang pekerjaan.', 'It is expected to create jobs.'], tk: ['Kos projek itu masih menjadi persoalan.', 'The cost is still being questioned.'],
      q: ['Projek ini untuk rakyat {w}.', 'This project is for the people of {w}.'], c: ['{o} merasmikan projek itu.', '{o} opens the project.'] },
    projek_lulus: { s: 58, g: 'projek', j: ['Projek mega', 'Mega project'], n: ['{w} luluskan {x}', '{w} approves {x}'], p: ['{x} bakal ubah wajah {w}', '{x} set to transform {w}'], k: ['{x}: perlukah projek ini?', '{x}: is it needed?'],
      f: ['Kerajaan negeri {w} meluluskan projek {x}.', 'The {w} state government approved the {x} project.'], tp: ['Projek itu dijangka merancakkan ekonomi setempat.', 'It is expected to boost the local economy.'], tk: ['Penduduk mahu kajian kesan didedahkan.', 'Residents want the impact study released.'],
      q: ['Kami akan pastikan projek ini telus.', 'We will make sure this project is transparent.'], c: ['{o} meneliti pelan projek.', '{o} studies the project plan.'] },
    ruu_lulus: { s: 66, g: 'parlimen', j: ['Undian Dewan', 'House vote'], n: ['Dewan luluskan {x}', 'House passes {x}'], p: ['{x} lulus, langkah besar kerajaan', '{x} passes, a big step by the government'], k: ['{x} lulus: apa kesannya kepada rakyat?', '{x} passes: what does it mean for the people?'],
      f: ['{x} diluluskan selepas perbahasan. {o} hadir semasa undian.', '{x} was passed after debate. {o} was present for the vote.'], tp: ['Kerajaan berkata langkah itu memberi manfaat kepada rakyat.', 'The government says it will benefit the people.'], tk: ['Ada pihak berkata perbahasan terlalu singkat.', 'Some say the debate was too short.'],
      q: ['Undang-undang mesti berpihak kepada rakyat.', 'The law must be on the side of the people.'], c: ['{o} di Dewan semasa perbahasan.', '{o} in the House during debate.'] },
    ruu_gagal: { s: 67, g: 'parlimen', j: ['Undian Dewan', 'House vote'], n: ['{x} gagal di Dewan', '{x} fails in the House'], p: ['{x} ditangguh untuk diperbaiki', '{x} held back for improvement'], k: ['{x} gagal: tamparan kepada kerajaan', '{x} fails: a blow to the government'],
      f: ['{x} tidak mendapat sokongan mencukupi. {o} hadir semasa undian.', '{x} did not get enough support. {o} was present for the vote.'], tp: ['Cadangan itu dijangka dibentang semula.', 'It is expected to be tabled again.'], tk: ['Kekalahan itu menunjukkan majoriti yang rapuh.', 'The defeat shows how fragile the majority is.'],
      q: ['Kita akan perbaiki dan cuba lagi.', 'We will improve it and try again.'], c: ['{o} di Dewan selepas undian.', '{o} in the House after the vote.'] },
    bajet: { s: 68, g: 'parlimen', j: ['Bajet', 'Budget'], n: ['{o} muktamadkan {x}', '{o} finalises {x}'], p: ['{x}: fokus kepada rakyat', '{x}: focus on the people'], k: ['{x}: cukupkah untuk rakyat?', '{x}: is it enough for the people?'],
      f: ['{o} memuktamadkan {x}.', '{o} has finalised {x}.'], tp: ['Peruntukan itu dijangka membantu isi rumah.', 'The allocations are expected to help households.'], tk: ['Pakar mahu perincian perbelanjaan didedahkan.', 'Experts want spending details released.'],
      q: ['Setiap ringgit mesti sampai kepada rakyat.', 'Every ringgit must reach the people.'], c: ['{o} bersama dokumen bajet.', '{o} with the budget documents.'] },
    prk_luar: { s: 60, g: 'prk', bebas: 1, j: ['Pilihan raya kecil', 'By-election'], n: ['PRK {x}: keputusan diumumkan', '{x} by-election: result announced'], p: ['PRK {x}: jentera kerajaan dipuji', '{x} by-election: government machinery praised'], k: ['PRK {x}: isyarat kepada kerajaan', '{x} by-election: a signal to the government'],
      f: ['Calon {y} dalam pilihan raya kecil {x}, dengan {u}% undi.', 'The candidate backed by {z} {y} the {x} by-election with {u}% of the vote.'], tp: ['Keluar mengundi berjalan lancar.', 'Polling went smoothly.'], tk: ['Pengundi muda dikatakan menjadi penentu.', 'Young voters are said to have been decisive.'],
      q: ['Terima kasih kepada semua petugas.', 'Thank you to all the workers.'], c: ['Pengundi beratur di {x}.', 'Voters queue in {x}.'] },
    krisis: { s: 56, g: 'biasa', j: ['Krisis tempatan', 'Local crisis'], n: ['{x} di {y}: {o} bertindak', '{x} in {y}: {o} steps in'], p: ['{o} pantas bantu {y}', '{o} quick to help {y}'], k: ['{x} di {y}: kenapa baru sekarang?', '{x} in {y}: why only now?'],
      f: ['{o} turun ke {y} untuk menangani {x}.', '{o} went to {y} to deal with {x}.'], tp: ['Penduduk menghargai tindakan segera itu.', 'Residents appreciated the quick action.'], tk: ['Penduduk berkata masalah itu sudah lama berlaku.', 'Residents say the problem is an old one.'],
      q: ['Keselamatan penduduk diutamakan.', 'Residents\' safety comes first.'], c: ['{o} meninjau keadaan di {y}.', '{o} inspects the situation in {y}.'] },
    krisis_abai: { s: 56, g: 'biasa', j: ['Krisis tempatan', 'Local crisis'], n: ['{x} di {y} belum selesai', '{x} in {y} still unresolved'], p: ['{y} tunggu bantuan tambahan', '{y} awaits more help'], k: ['{o} abaikan {x} di {y}', '{o} ignores {x} in {y}'],
      f: ['Penduduk {y} masih menunggu penyelesaian bagi {x}.', 'Residents of {y} are still waiting for a solution to {x}.'], tp: ['Pihak berkuasa sedang memantau keadaan.', 'The authorities are monitoring the situation.'], tk: ['Mereka mendakwa aduan tidak dijawab.', 'They claim their complaints were not answered.'],
      q: ['Kami akan lihat perkara ini.', 'We will look into it.'], c: ['Penduduk {y} berkumpul menuntut tindakan.', '{y} residents gather to demand action.'] },
    krisis_neg: { s: 79, g: 'biasa', j: ['Krisis negara', 'National crisis'], n: ['{x}: negara berdepan krisis', '{x}: nation faces a crisis'], p: ['{x}: kerajaan bertindak pantas', '{x}: government moves quickly'], k: ['{x}: adakah kerajaan bersedia?', '{x}: is the government ready?'],
      f: ['{x} kini menjadi krisis negara dan Kabinet dijangka bermesyuarat.', '{x} is now a national crisis and the Cabinet is expected to meet.'], tp: ['Agensi berkaitan sudah digerakkan.', 'The agencies involved have been mobilised.'], tk: ['Pengkritik mempersoalkan persediaan awal kerajaan.', 'Critics question how well the government prepared.'],
      q: ['Keselamatan rakyat didahulukan.', 'The people\'s safety comes first.'], c: ['Petugas agensi membuat persediaan.', 'Agency staff make preparations.'] },
    krisis_neg_t: { s: 74, g: 'menang', j: ['Krisis negara', 'National crisis'], n: ['{x}: krisis tamat', '{x}: crisis over'], p: ['{x}: negara bangkit semula', '{x}: nation recovers'], k: ['{x} tamat, siapa bertanggungjawab?', '{x} is over, who is responsible?'],
      f: ['Krisis {x} diisytiharkan tamat.', 'The {x} crisis has been declared over.'], tp: ['Kerja pemulihan kini bermula.', 'Recovery work now begins.'], tk: ['Mangsa berkata bantuan sampai lewat.', 'Victims say aid arrived late.'],
      q: ['Terima kasih kepada semua petugas.', 'Thank you to everyone on duty.'], c: ['Penduduk kembali ke rumah masing-masing.', 'Residents return to their homes.'] },
    isu: { s: 53, g: 'parlimen', j: ['Isu semasa', 'Current issue'], n: ['{x}: {o} nyatakan pendirian', '{x}: {o} takes a stand'], p: ['{x}: pendirian {o} dipuji', '{x}: {o}\'s stand praised'], k: ['{x}: {o} cuba selamatkan diri?', '{x}: is {o} playing it safe?'],
      f: ['{o} memberi pendirian tentang isu {x}.', '{o} has taken a position on {x}.'], tp: ['Kenyataan itu disifatkan jelas dan tegas.', 'The statement is described as clear and firm.'], tk: ['Pengkritik berkata kenyataan itu terlalu berhati-hati.', 'Critics say the statement is too cautious.'],
      q: ['Isu ini perlu dibincang dengan jujur.', 'This issue needs an honest discussion.'], c: ['{o} bercakap kepada media.', '{o} speaks to the media.'] },
    sidang: { s: 47, g: 'parlimen', j: ['Sidang media', 'Press conference'], n: ['{o} jawab soalan media', '{o} takes media questions'], p: ['{o} yakin di hadapan media', '{o} confident before the media'], k: ['{o} elak soalan sukar?', 'Did {o} dodge the hard questions?'],
      f: ['{o} mengadakan sidang media tentang isu semasa.', '{o} held a press conference on current issues.'], tp: ['Beliau menjawab setiap soalan.', 'Every question was answered.'], tk: ['Wartawan mahu lebih banyak butiran.', 'Reporters wanted more detail.'],
      q: ['Tanya apa sahaja, saya jawab.', 'Ask me anything.'], c: ['{o} dalam sidang media.', '{o} at the press conference.'] },
    keluhan: { s: 45, g: 'biasa', j: ['Isu kawasan', 'Local issue'], n: ['{k}: aduan penduduk selesai', '{k}: residents\' complaint resolved'], p: ['{o} selesaikan masalah penduduk', '{o} solves residents\' problem'], k: ['{k}: satu selesai, banyak lagi menunggu', '{k}: one solved, many more waiting'],
      f: ['{o} menyelesaikan satu aduan penduduk di {k}: {x}.', '{o} resolved a residents\' complaint in {k}: {x}.'], tp: ['Penduduk mengucapkan terima kasih.', 'Residents expressed their thanks.'], tk: ['Penduduk berkata masih ada aduan lama yang belum dijawab.', 'Residents say older complaints are still open.'],
      q: ['Aduan rakyat mesti dijawab.', 'Residents\' complaints must be answered.'], c: ['{o} bersama penduduk {k}.', '{o} with residents of {k}.'] },
    aktiviti: { s: 42, g: 'biasa', j: ['Isu kawasan', 'Local news'], n: ['{o} bersama rakyat {k}', '{o} joins residents of {k}'], p: ['{o} dekat di hati rakyat {k}', '{o} close to the people of {k}'], k: ['{o} turun padang: ikhlas atau gimik?', '{o} on the ground: sincere or a gimmick?'],
      f: ['{o} menyertai aktiviti rakyat di {k}: {x}.', '{o} joined a community event in {k}: {x}.'], tp: ['Orang ramai menyambut baik kehadiran beliau.', 'The crowd welcomed the visit.'], tk: ['Ada penduduk mahu bantuan yang lebih kekal.', 'Some residents want longer-lasting help.'],
      q: ['Saya mahu mendengar sendiri suara rakyat.', 'I want to hear from the people myself.'], c: ['{o} beramah mesra dengan penduduk.', '{o} chats with residents.'] },
    /* isu kawasan rekaan (bulan tanpa kejadian besar); tiada pemain */
    sekolah: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Penduduk {k} minta sekolah dibaiki', '{k} residents ask for school repairs'], p: ['Sekolah di {k} bakal dibaiki', 'Schools in {k} to be repaired'], k: ['Sekolah bocor di {k}, penduduk hilang sabar', 'Leaking school in {k}, residents lose patience'],
      f: ['Penduduk {k} menghadiri dialog tentang keadaan sekolah.', 'Residents of {k} attended a dialogue on the state of their school.'], tp: ['Kerja membaiki dijangka bermula tidak lama lagi.', 'Repairs are expected to start soon.'], tk: ['Mereka mendakwa aduan tidak dijawab sejak tahun lalu.', 'They say complaints have gone unanswered since last year.'], q: ['Kami perlukan bilik darjah, bukan janji.', 'We need classrooms, not promises.'], c: ['Penduduk menghadiri dialog.', 'Residents attend the dialogue.'] },
    jalan: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Jalan berlubang di {k} dibaiki berperingkat', 'Potholes in {k} fixed in stages'], p: ['Jalan di {k} semakin selamat', 'Roads in {k} getting safer'], k: ['Jalan {k}: tampal hari ini, berlubang esok', '{k} roads: patched today, broken tomorrow'],
      f: ['Kerja menurap jalan bermula di beberapa taman di {k}.', 'Resurfacing work has begun in several neighbourhoods in {k}.'], tp: ['Pemandu menyambut baik kerja itu.', 'Drivers welcomed the work.'], tk: ['Penduduk mahu kontraktor dipantau.', 'Residents want the contractors monitored.'], q: ['Saya sudah dua kali tukar tayar.', 'I have changed my tyres twice.'], c: ['Kerja menurap jalan di {k}.', 'Road works in {k}.'] },
    pasar: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Harga barang jadi bualan di {k}', 'Prices the talk of {k}'], p: ['Jualan murah bantu penduduk {k}', 'Discount sale helps {k} residents'], k: ['Harga naik, dapur {k} terhimpit', 'Prices up, {k} kitchens squeezed'],
      f: ['Peniaga dan pembeli di pasar {k} bercakap tentang harga barang bulan ini.', 'Traders and shoppers at the {k} market talked about prices this month.'], tp: ['Program jualan murah menarik ramai pengunjung.', 'The discount programme drew a crowd.'], tk: ['Pembeli berkata bantuan sedia ada tidak mencukupi.', 'Shoppers say current aid is not enough.'], q: ['Semua barang perlu dikira dua kali.', 'Everything has to be counted twice.'], c: ['Suasana di pasar {k}.', 'The scene at the {k} market.'] },
    klinik: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Klinik {k} tambah waktu operasi', '{k} clinic extends hours'], p: ['Klinik {k} semakin mudah untuk rakyat', '{k} clinic easier for the public'], k: ['Klinik {k}: menunggu berjam-jam', '{k} clinic: hours of waiting'],
      f: ['Klinik di {k} menambah waktu operasi untuk mengurangkan kesesakan.', 'The clinic in {k} extended its hours to ease crowding.'], tp: ['Pesakit warga emas paling mendapat manfaat.', 'Elderly patients benefit the most.'], tk: ['Kakitangan pula dikatakan tidak cukup.', 'Staff numbers are said to be too low.'], q: ['Saya datang sebelum subuh untuk ambil nombor.', 'I came before dawn to take a number.'], c: ['Pesakit menunggu giliran di klinik {k}.', 'Patients wait at the {k} clinic.'] },
    internet: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Capaian internet {k} dipertingkat', '{k} internet access upgraded'], p: ['Internet {k} semakin laju', 'Faster internet for {k}'], k: ['Internet {k} masih putus-putus', '{k} internet still patchy'],
      f: ['Menara baharu mula beroperasi di pinggir {k}.', 'A new tower is now operating on the edge of {k}.'], tp: ['Pelajar dan peniaga kecil paling gembira.', 'Students and small traders are the happiest.'], tk: ['Beberapa kampung masih tiada isyarat.', 'Several villages still have no signal.'], q: ['Dulu anak saya belajar di tepi jalan besar.', 'My child used to study by the main road.'], c: ['Menara baharu di pinggir {k}.', 'The new tower on the edge of {k}.'] },
    bas: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Laluan bas baharu di {k}', 'New bus route in {k}'], p: ['Bas baharu mudahkan penduduk {k}', 'New buses help {k} residents'], k: ['Bas {k}: laluan ada, bas tak sampai', '{k} buses: a route, but no bus'],
      f: ['Laluan bas baharu menghubungkan {k} dengan pusat bandar.', 'A new bus route links {k} to the town centre.'], tp: ['Tambang diskaun ditawarkan pada bulan pertama.', 'Discounted fares are offered in the first month.'], tk: ['Penumpang berkata masa menunggu terlalu lama.', 'Passengers say the wait is too long.'], q: ['Saya harap bas sampai ikut jadual.', 'I hope the bus comes on time.'], c: ['Penumpang menunggu bas di {k}.', 'Passengers wait for a bus in {k}.'] },
    belia: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Belia {k} minta lebih banyak kerja', '{k} youth ask for more jobs'], p: ['Karnival kerjaya bantu belia {k}', 'Career fair helps {k} youth'], k: ['Belia {k}: ijazah ada, kerja tiada', '{k} youth: degrees but no jobs'],
      f: ['Ratusan belia menghadiri karnival kerjaya di {k}.', 'Hundreds of young people attended a career fair in {k}.'], tp: ['Beberapa syarikat menjalankan temu duga terbuka.', 'Several companies held open interviews.'], tk: ['Kebanyakan tawaran dikatakan bergaji rendah.', 'Most offers were said to be low-paid.'], q: ['Saya mahu bekerja dekat dengan keluarga.', 'I want to work close to my family.'], c: ['Belia di karnival kerjaya {k}.', 'Young people at the {k} career fair.'] },
    sawah: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Pekebun kecil {k} bincang hasil musim ini', '{k} smallholders discuss this season\'s yield'], p: ['Hasil pekebun kecil {k} meningkat', '{k} smallholders see better yields'], k: ['Pekebun kecil {k}: kos naik, untung hilang', '{k} smallholders: costs up, profits gone'],
      f: ['Pekebun kecil di {k} berbincang tentang hasil dan kos baja.', 'Smallholders in {k} discussed yields and fertiliser costs.'], tp: ['Bantuan baja dijangka diagihkan tidak lama lagi.', 'Fertiliser aid is expected soon.'], tk: ['Mereka mahu orang tengah dipantau.', 'They want middlemen monitored.'], q: ['Kami jual murah, orang beli mahal.', 'We sell cheap, people buy dear.'], c: ['Pekebun kecil berkumpul di {k}.', 'Smallholders gather in {k}.'] },
    air: { s: 10, g: 'biasa', isi: 1, j: ['Isu kawasan', 'Local issue'], n: ['Bekalan air {k} pulih selepas gangguan', '{k} water supply restored after disruption'], p: ['Bekalan air {k} dipulihkan segera', '{k} water supply quickly restored'], k: ['Paip kering lagi di {k}', 'Taps run dry again in {k}'],
      f: ['Bekalan air di beberapa kampung di {k} kembali pulih.', 'Water supply has returned to several villages in {k}.'], tp: ['Pasukan teknikal bekerja sepanjang malam.', 'Technical teams worked through the night.'], tk: ['Penduduk mahu paip lama diganti.', 'Residents want the old pipes replaced.'], q: ['Kami simpan air dalam setiap baldi.', 'We store water in every bucket.'], c: ['Lori tangki menghantar air ke {k}.', 'A tanker delivers water to {k}.'] }
  };
  var LAIN = [                                                                          // berita ringkas pengisi: [BM, EN]
    ['Pasukan bola sepak {w} menang 2-1 di tempat sendiri.', 'The {w} football team won 2-1 at home.'], ['Hujan lebat dijangka di beberapa kawasan {w}.', 'Heavy rain is expected in parts of {w}.'],
    ['Pesta buku {w} menarik ramai pengunjung.', 'The {w} book fair drew a big crowd.'], ['Pasar tani {k} menambah tapak niaga.', 'The {k} farmers\' market added new stalls.'],
    ['Perpustakaan di {k} dibuka semula.', 'The library in {k} has reopened.'], ['Gotong-royong di {k} disertai penduduk pelbagai umur.', 'Residents of all ages joined a clean-up in {k}.'],
    ['Pelajar {w} menang pertandingan robotik.', 'Students from {w} won a robotics contest.'], ['Laluan basikal baharu dicadangkan di {k}.', 'A new cycling route is proposed in {k}.']
  ];
  var PETA_BULAN = [['Januari', 'January'], ['Februari', 'February'], ['Mac', 'March'], ['April', 'April'], ['Mei', 'May'], ['Jun', 'June'], ['Julai', 'July'], ['Ogos', 'August'], ['September', 'September'], ['Oktober', 'October'], ['November', 'November'], ['Disember', 'December']];
  var HUKUM = { 'Amaran': 'a warning', 'Gantung hak keahlian': 'membership suspended', 'Dilarang bertanding': 'barred from contesting', 'Dipecat daripada parti': 'expelled from the party' };

  /** Nama pendek untuk tajuk: tanpa gelaran dan nama bapa. */
  function pendek(n) {
    var s = String(n || '').trim(), s0 = s, i; for (i = 0; i < 4; i++) { s = s.replace(/^(YB|YAB|Tun|Toh Puan|Tan Sri|Puan Sri|Pehin Sri|Datuk Patinggi|Datuk Amar|Dato Sri|Tuan Guru|Datin Paduka|Datuk Seri|Dato' Sri|Dato' Seri|Dato' Paduka|Datuk|Dato'|Datin|Haji|Hajah|Dr\.?|Ir\.?|Ts\.?|Prof\.?|Ustaz|Ustazah)\s+/i, ''); }
    s = s.split(/\s+(?:bin|binti|bt\.?|b\.|a\/l|a\/p|anak)\s+/i)[0].trim(); return s || s0;
  }
  function pihakKerajaan(p) {
    var k = p.kerusiNasional; if (k && typeof k.kerajaan === 'boolean') { var B = modul('MyPolitikBebas', 'bebas.js'), sk = B && B.sikap ? B.sikap(p) : null; return sk ? sk === 'kerajaan' : k.kerajaan; }
    return !/^(PAS|BERSATU|PSM|BERJASA|WARISAN|PSB|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test((modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js') || { wakilKod: function (z) { return z.parti; } }).wakilKod(p) || 'UMNO');
  }
  function skorJawatan(x) { return /^Presiden/.test(x) ? 93 : /Timbalan Presiden|Naib Presiden/.test(x) ? 84 : /Perwakilan/.test(x) ? 41 : /Majlis|MKT|Pusat|Malaysia|Kebangsaan|Jawatankuasa Kerja/.test(x) ? 78 : /Negeri|Perhubungan/.test(x) ? 72 : /Cawangan|Ranting/.test(x) ? 48 : /Ketua/.test(x) ? 71 : 55; }

  /** Tafsir satu entri log kepada kejadian { k, d, s } atau null. */
  function tafsir(e, p) {
    var t = String(e.tindakan || ''), n = String(e.nama || ''), m, x;
    function hasil(k, d, s) { return { k: k, d: d || {}, s: s || K[k].s }; }
    function rekod(l, nama) { return (l || []).filter(function (r) { return r && r.tahun === p.tahun && r.bulan === p.bulan && /^(menang|kalah)$/.test(r.hasil) && (!nama || r.kerusi === nama); }); }
    if (t === 'pru_keputusan') {
      var r = rekod(p.pru && p.pru.sejarah), u = r.filter(function (z) { return z.hasil === 'menang'; }).sort(function (a, b) { return (b.jenis === 'PARLIMEN') - (a.jenis === 'PARLIMEN'); })[0] || r[0]; if (!u || !u.kerusi) { return null; }
      return hasil(u.hasil === 'menang' ? 'pru_menang' : 'pru_kalah', { x: u.kerusi, m: u.majoriti, u: u.anda });
    }
    if (t === 'prk_keputusan') { m = /^(MENANG|KALAH) PRK (.+)$/.exec(n); if (!m) { return null; } x = rekod(p.prk && p.prk.sejarah, m[2]).pop() || {}; return hasil(m[1] === 'MENANG' ? 'prk_menang' : 'prk_kalah', { x: m[2], m: x.majoriti, u: x.anda }); }
    if (t === 'prk_luar_keputusan') { m = /^PRK (.+): (menang|kalah)$/.exec(n); x = m && ((p.prkLuar && p.prkLuar.sejarah) || []).filter(function (z) { return z.kerusi === m[1]; }).pop(); return x ? hasil('prk_luar', { x: m[1], y: m[2] === 'menang' ? 'M' : 'K', r: x.calon === 'RAKAN' ? 1 : 0, u: x.undi }) : null; }
    if (/^(lobi_jaya|kabinet_senator|lantik_kanan|duta_lantik|tyt_lantik|krisis_pm|pm_kompromi|senat_lantik)$/.test(t) && (m = /^Dilantik(?: \(Senator\))?:? ([^:(]+)/.exec(n))) { x = m[1].trim(); return hasil('lantik', { x: x }, /^Perdana Menteri/.test(x) ? 97 : /Timbalan Perdana|Menteri Besar|Ketua Menteri|Premier|Yang di-Pertua/.test(x) ? 95 : 0); }
    if (t === 'rombakan' && (m = /digugurkan daripada (.+)$/.exec(n))) { return hasil('gugur', { x: m[1] }); }
    if (t === 'kabinet_lucut' && (m = /^Jawatan kerajaan dilucutkan: (.+)$/.exec(n))) { return hasil('gugur', { x: m[1] }); }
    if ((t === 'letak_kerajaan' || t === 'letak_kerusi' || t === 'letak_parti') && (m = /^Letak jawatan(?: parti)?:? (.+)$/.exec(n))) { return hasil('letak', { x: m[1] }, t === 'letak_parti' ? 70 : 0); }
    if (t === 'jemaah_umum') { m = /\(TPM: (.+)\)/.exec(n); return m ? hasil('jemaah', { x: m[1] }) : null; }
    if (t === 'exco_lantik') { m = /^Barisan EXCO (.*?) ?dilantik/.exec(n); return m && m[1] ? hasil('exco', { x: m[1] }) : null; }
    if (t === 'dewan_tp' || t === 'dun_tp' || t === 'pembangkang_tp_undi') { return hasil(/tumbang/.test(n) ? 'tumbang' : 'selamat', {}, t === 'dun_tp' ? (/tumbang/.test(n) ? 94 : 76) : 0); }
    if (t === 'pru_isytihar') { return hasil('pru_isytihar'); }
    if ((t === 'pru_calon' || t === 'pru_bebas' || t === 'prk_calon') && (m = /(?:Dicalonkan(?: serentak)?:?|Calon Bebas(?: PRK)?:?)(?: PRK)? ([^(+]+)/.exec(n))) { return hasil('calon', { x: m[1].trim() }); }
    if (t === 'lompat_parti' && (m = /: (\S+) → (\S+)/.exec(n))) { return hasil('lompat', { x: m[2], y: m[1] }); }
    if (/^ps_(mohon|lulus|tolak|lancar)$/.test(t) && (m = /(?:mendaftarkan|meluluskan|permohonan|Melancarkan) ([^(]+?)(?: \(\w+\))?$/.exec(n))) { return hasil(t, { x: m[1] }); }   // v16.11
    if (t === 'ps_gs_tubuh' && (m = /^(.+) ditubuhkan$/.exec(n))) { return hasil(t, { x: m[1] }); }   // v16.14
    if (t === 'ps_gs_bubar' && (m = /^(.+) dibubarkan$/.exec(n))) { return hasil(t, { x: m[1] }); }
    if (t === 'ps_gs_pecah' && (m = /^(\S+) keluar daripada (.+)$/.exec(n))) { return hasil(t, { x: m[1], y: m[2] }); }
    if (t === 'ps_gab_masuk' && (m = /^(\S+) menyertai (.+)$/.exec(n))) { return hasil(t, { x: m[1], y: m[2] }); }   // v16.13
    if (t === 'ps_gab_keluar' && (m = /^(\S+) keluar daripada (.+)$/.exec(n))) { return hasil(t, { x: m[1], y: m[2] }); }
    if ((t === 'ps_gab_tolak' || t === 'ps_gab_singkir') && (m = /^(.+) (?:menolak|menyingkirkan) (\S+)$/.exec(n))) { return hasil(t === 'ps_gab_tolak' ? t : 'ps_gab_keluar', { x: m[2], y: m[1] }); }
    if (t === 'disiplin' && (m = /^(Amaran|Gantung hak keahlian|Dilarang bertanding|Dipecat daripada parti):/.exec(n))) { return hasil('disiplin', { x: m[1] }, /Dipecat/.test(m[1]) ? 92 : m[1] === 'Amaran' ? 62 : 0); }
    if (/^pemilihan_/.test(t) && (m = /^(Menang|Kalah) (.+)$/.exec(n))) { return hasil(m[1] === 'Menang' ? 'parti_menang' : 'parti_kalah', { x: m[2] }, skorJawatan(m[2]) - (m[1] === 'Menang' ? 0 : 6)); }
    if (t === 'sprm_bela') { return hasil('sprm_kes'); } if (t === 'sprm_surat' || t === 'sprm_audit') { return hasil('sprm'); }
    if (t === 'tular_diam') { return hasil('tular_diam'); } if (t === 'tular_kontra' || t === 'tular_sidang') { return hasil('tular'); }
    if (t === 'gelaran') { m = /gelaran (?:negeri )?(.+?) (?:oleh|atas|\(fiksyen)/.exec(n); if (m && /dikurniakan/.test(n)) { return hasil('gelaran', { x: m[1], g: 1 }, /Tun|Tan Sri/.test(m[1]) ? 82 : 0); } m = /^Anugerah diterima: \S+ (.+?)\. Reputasi/.exec(n); return m ? hasil('gelaran', { x: m[1] }, 57) : null; }
    if (t === 'prestasi_siap') { m = /^Projek siap: (.+)$/.exec(n); return m ? hasil('projek', { x: m[1] }) : null; }
    if (t === 'prestasi_cadang') { m = /^Projek diluluskan: (.+)$/.exec(n); return m ? hasil('projek_lulus', { x: m[1] }) : null; }
    if ((t === 'dewan_undi' || t === 'dun_undi') && (m = /^(Lulus|Gagal): (.+)$/.exec(n))) { return hasil(m[1] === 'Lulus' ? 'ruu_lulus' : 'ruu_gagal', { x: m[2] }); }
    if (t === 'mof_bajet' && (m = /^(Bajet \d+)/.exec(n))) { return hasil('bajet', { x: m[1] }); }
    if (t === 'krisis_peta' && (m = /^(Mengabaikan|Menyelesaikan) (.+) di (.+)$/.exec(n))) { return hasil(m[1] === 'Mengabaikan' ? 'krisis_abai' : 'krisis', { x: m[2], y: m[3] }); }
    if ((t === 'krisis_neg_mula' || t === 'krisis_neg_tamat') && (m = /^Krisis (?:bermula|tamat): ([^|]+?)(?: \| (.+))?$/.exec(n))) { return hasil(t === 'krisis_neg_mula' ? 'krisis_neg' : 'krisis_neg_t', { x: m[1] }); }   // v16.33
    if (t === 'isu_semasa' && (m = /^Isu Semasa: (.+) \([^()]*\)$/.exec(n))) { return hasil('isu', { x: m[1] }); }
    if (t === 'media_sidang') { return hasil('sidang'); }
    if ((t === 'kawasan_selesai' || t === 'kawasan_dana') && (m = /: (.+)$/.exec(n))) { return hasil('keluhan', { x: m[1] }); }
    if (t === 'kawasan_aktiviti' && (m = /: (.+)$/.exec(n))) { return hasil('aktiviti', { x: m[1] }); }
    return null;
  }
  /** Edisi bagi bulan semasa p (dipanggil sebelum bulan bertukar). Tidak menyimpan. */
  function susun(p) {
    if (!p || p.tamat || !p.nama) { return null; }
    var Sv = S(), rng = Sv.rngBerbenih(String(p.id || p.nama) + '|berita|' + p.tahun + '|' + p.bulan), L = [], ada = {};
    (p.log || []).filter(function (e) { return e && Number(e.tahun) === Number(p.tahun) && Number(e.bulan) === Number(p.bulan); }).forEach(function (e, i) {
      var x = null; try { x = tafsir(e, p); } catch (er) { x = null; } if (!x) { return; }
      var kunci = x.k.replace(/_diam$/, '') + '|' + (/^(aktiviti|keluhan|sidang|sprm|calon)$/.test(x.k) ? '' : x.d.x || ''); if (ada[kunci]) { return; } ada[kunci] = 1; x.i = i; L.push(x);
    });
    if (L.some(function (x) { return /^pru_(menang|kalah)$/.test(x.k); })) {
      L = L.filter(function (x) { return x.k !== 'calon' && x.k !== 'pru_isytihar'; }); var kn = p.kerusiNasional;
      if (kn && kn.tahun === p.tahun && kn.bulan === p.bulan && (p.pru.sejarah || []).some(function (r) { return r.tahun === p.tahun && r.bulan === p.bulan && r.jenis === 'PARLIMEN'; })) { L.push({ k: 'nasional', d: { x: kn.parti + (kn.rakan || 0), y: kn.kerajaan ? 1 : 0 }, s: 98 }); }
    }
    L.sort(function (a, b) { return b.s - a.s || (a.i || 0) - (b.i || 0); });
    var isi = Object.keys(K).filter(function (k) { return K[k].isi && !(k === 'sawah' && /Kuala Lumpur|Putrajaya|Labuan|Pinang|Selangor/.test(p.negeri || '')); }), mula = (p.tahun * 12 + p.bulan) * 4 % isi.length, n = 0, lain = Math.floor(rng() * LAIN.length);
    function pengisi() { return { k: isi[(mula + n++) % isi.length], d: {}, s: 10 }; }
    var utama = L.filter(function (x) { return x.k !== 'nasional'; })[0] || pengisi(), baki = L.filter(function (x) { return x !== utama; }), samping = baki.slice(0, CONFIG.SAMPING); while (samping.length < CONFIG.SAMPING) { samping.push(pengisi()); }
    var ringkas = baki.slice(CONFIG.SAMPING, CONFIG.SAMPING + CONFIG.RINGKAS); for (var q = 0; ringkas.length < 2; q++) { ringkas.push({ k: 'lain', d: { n: (lain + q * 3) % LAIN.length } }); }
    function bersih(x) { return { k: x.k, d: x.d }; }
    var A = modul('MyPolitikAvatar', 'avatar.js');
    return { t: p.tahun, b: p.bulan, kj: pihakKerajaan(p), nama: pendek(p.nama), tempat: p.bahagian || p.dun || p.negeri || 'Malaysia', negeri: p.negeri || 'Malaysia', parti: p.parti === 'PSENDIRI' && p.partiSendiri ? p.partiSendiri.sk : p.parti || 'UMNO', skor: utama.s,
      av: { kod: p.avatar || (p.demografik && p.demografik.kategoriKod) || 'pemuda', jantina: p.demografik && p.demografik.jantina, rasmi: A && A.rasmiDari ? A.rasmiDari(p) : null }, u: bersih(utama), s: samping.map(bersih), r: ringkas.map(bersih) };
  }
  function getB(p) { var b = p && p.berita && typeof p.berita === 'object' ? p.berita : {}; return { edisi: Array.isArray(b.edisi) ? b.edisi : [], keratan: Array.isArray(b.keratan) ? b.keratan : [] }; }
  /** Simpan edisi (calendar.js, hujung majuBulan). */
  function terbit(ed) {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!ed || !p) { return { ok: false }; }
    var b = salin(getB(p)), lain = function (x) { return !(x.t === ed.t && x.b === ed.b); };
    b.edisi = [ed].concat(b.edisi.filter(lain)).slice(0, CONFIG.EDISI); if (ed.skor >= CONFIG.PENTING) { b.keratan = [ed].concat(b.keratan.filter(lain)).slice(0, CONFIG.KERATAN); }
    return Sv.applyEffects({}, { kiraTindakan: false, patch: { berita: b } });
  }

  /* ---------- teks ---------- */
  function istilah(s, en) { if (!en || !s) { return s; } var I = root.MyPolitikI18n, r = null; try { r = I && I.terjemah ? I.terjemah(String(s)) : null; } catch (e) { r = null; } return r || s; }
  function sisi(ed, akhbar) { return akhbar === 'suara' ? 'n' : (akhbar === 'warta') === !!ed.kj ? 'p' : 'k'; }
  function sudut(x, ed, akhbar) { return K[x.k] && (K[x.k].isi || /^(ruu_|tumbang|selamat|pru_isytihar|prk_luar)/.test(x.k)) ? (akhbar === 'suara' ? 'n' : akhbar === 'warta' ? 'p' : 'k') : sisi(ed, akhbar); }   // berita tentang kerajaan / kawasan: ikut akhbar, bukan pemain
  function isiTempat(s, x, ed, en) {
    var d = x.d || {}, v = { o: ed.nama, k: ed.tempat, w: ed.negeri, z: ed.parti, m: d.m == null ? '0' : Number(d.m).toLocaleString('en'), u: d.u == null ? '0' : d.u, x: d.x == null ? '' : d.x, y: d.y == null ? '' : d.y };
    if (x.k === 'disiplin') { v.x = en ? HUKUM[d.x] || d.x : String(d.x).toLowerCase(); } else if (x.k === 'gelaran') { v.x = d.g ? (en ? 'the title ' : 'gelaran ') + d.x : istilah(d.x, en); }
    else if (x.k === 'prk_luar') { v.y = en ? (d.y === 'M' ? 'won' : 'lost') : (d.r ? 'rakan gabungan' : ed.parti) + (d.y === 'M' ? ' menang' : ' tewas'); }
    else if (/^(lantik|gugur|letak|parti_|projek|ruu_|bajet|isu|keluhan|aktiviti|krisis)/.test(x.k)) { v.x = istilah(d.x, en); }
    return s.replace(/\{(\w)\}/g, function (_, h) { return v[h]; });
  }
  /** { tajuk, isi, petikan, kapsyen, jenis, latar, pemain } bagi satu berita. */
  function teks(x, ed, akhbar, bahasa) {
    var en = bahasa === 'EN' ? 1 : 0, t = K[x.k], a = function (q) { return isiTempat(q[en], x, ed, en); };
    if (x.k === 'lain') { return { tajuk: '', isi: a(LAIN[x.d.n] || LAIN[0]), jenis: '' }; }
    if (x.k === 'nasional') { var g = !!x.d.y; return { jenis: en ? 'National' : 'Nasional', tajuk: a(g ? ['{z} dan rakan bentuk kerajaan', '{z} and partners form government'] : ['{z} dan rakan gagal capai majoriti', '{z} and partners miss majority']), isi: a(['Mereka memperoleh {x} daripada 222 kerusi. Majoriti mudah ialah 112.', 'They won {x} of 222 seats. A simple majority is 112.']) }; }
    if (!t) { return { tajuk: '', isi: '', jenis: '' }; }
    var s = sudut(x, ed, akhbar), F = x.k === 'pru_menang' && !x.d.m ? ['{o} ({z}) menang di {x} tanpa bertanding.', '{o} ({z}) won {x} unopposed.'] : t.f;
    return { jenis: t.j[en], latar: t.g, pemain: !t.isi && !t.bebas, tajuk: a(t[s]), fakta: a(F), isi: a(F) + (s === 'n' ? '' : ' ' + (x.k === 'pru_menang' && !x.d.m && s === 'k' ? '' : a(s === 'p' ? t.tp : t.tk))), petikan: a(t.q), kapsyen: a(t.c) };
  }
  function masa(ed, bahasa) { return PETA_BULAN[(ed.b || 1) - 1][bahasa === 'EN' ? 1 : 0] + ' ' + ed.t; }

  return { CONFIG: CONFIG, AKHBAR: AKHBAR, K: K, LAIN: LAIN, susun: susun, terbit: terbit, getB: getB, teks: teks, masa: masa, pendek: pendek, tafsir: tafsir };
});
