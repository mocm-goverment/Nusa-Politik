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
