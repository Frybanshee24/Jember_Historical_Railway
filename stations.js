// =====================================================================
//  stations.js  -  THE ONLY FILE YOU EDIT for the green side panel
//  (the dark green panel that opens when you click a point from your
//  "Arsitektur" layer: churches, offices, plantations, stations, etc.)
//
//  The automatic OpenStreetMap railway stations are NOT affected.
//  They keep their normal small popup.
// =====================================================================
//
//  HOW IT WORKS
//  Every place is one block that looks like this:
//
//      "Place name": {
//          title:      "Big title shown on the panel",
//          photo:      "foto-stasiun/file-name.jpg",
//          text:       `Your description...`,
//          buttonText: "Words on the button",
//          buttonLink: "https://the-other-website.com",
//      },
//
//  RULES (very important, they are easy):
//  1. To add a new place: copy a whole block (from its first line to the
//     "}," line) and paste it under the last block. Then change the words.
//  2. The name in quotes at the start ("GKJW rejoagung") must be the same
//     as the value in the "name" column of your Arsitektur layer in QGIS
//     (open the attribute table with F6 and copy it from there).
//     Capital letters do not matter. For stations you may leave out the
//     word "Stasiun". If clicking a point does nothing new, this name is
//     the first thing to check.
//  3. Never delete the quote marks " ", the commas at the end of each line,
//     or the curly brackets { }. Every block ends with "},"
//  4. Your description goes between the two backtick marks `like this`.
//     - Press Enter twice (a blank line) to start a new paragraph.
//     - To make a clickable link:  [the words](https://the-link.com)
//     - Do not type a backtick mark ` inside your description.
//  5. PHOTO: put the picture inside the folder called  foto-stasiun
//     (next to index.html), then write its exact file name here.
//     Tips: use .jpg, no spaces in the name, small file (under 1 MB).
//     No photo yet? Write  photo: "",
//  6. BUTTON: buttonLink must start with https://
//     No button wanted for this place? Write  buttonLink: "",
// =====================================================================


// Which QGIS layer(s) open the green panel when you click their points.
// Only change this if you rename the layer in QGIS, or split it into
// several layers (then list every layer name, like ["Gereja", "Kantor"]).
var panelLayerNames = ["Arsitektur"];


// Words on the button when a place has no buttonText of its own
var stationButtonDefaultText = "Baca lebih Lanjut";


var stationContent = {

    // ---------- PLACE 1 (a station) ----------
    "Rambipuji": {
        title: "Stasiun Rambipuji",
        photo: "foto-stasiun/rambipuji.jpg",
        text: `Replace this with your own description of the station: when it was built, what kind of station it is, and which railway lines served it.

Press Enter twice to start a second paragraph. You can add a link like this: [Wikipedia](https://id.wikipedia.org/wiki/Stasiun_Rambipuji)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/f4397f828f.html",
    },

    // ================= GEREJA =================
    "Gereja Katolik Paroki Santo Yusup": {
        title: "Gereja Katolik Paroki Santo Yusup",
        photo: "",   // e.g. "foto-stasiun/gereja-katolik-paroki-santo-yusup.jpg"  (leave "" for no photo yet)
        text: `Berdiri sejak masa kolonial, Gereja Katolik Santo Yohanes Penginjil menjadi saksi perjalanan iman dan perkembangan umat Katolik di Bondowoso. Temukan kisah sejarahnya dalam setiap sudut bangunan gereja yang bersejarah.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/6c8ae3f37b.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Gereja Katolik Paroki Santo Yohanes Penginjil": {
        title: "Gereja Katolik Paroki Santo Yohanes Penginjil",
        photo: "",   // e.g. "foto-stasiun/gereja-katolik-paroki-santo-yohanes-penginjil.jpg"  (leave "" for no photo yet)
        text: `Write the description of Gereja Katolik Paroki Santo Yohanes Penginjil here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/113b0530d4.html cek rek",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "GKJW rejoagung": {
        title: "GKJW rejoagung",
        photo: "",   // e.g. "foto-stasiun/gkjw-rejoagung.jpg"  (leave "" for no photo yet)
        text: `GKJW Jemaat Rejoagung merupakan salah satu gereja bersejarah di Kabupaten Jember yang memiliki keterkaitan erat dengan sejarah terbentuknya Desa Rejoagung. Sejarahnya bermula pada tahun 1907, ketika tujuh keluarga dari Desa Kertorejo, Kabupaten Jombang, datang untuk membuka kawasan hutan yang kemudian berkembang menjadi permukiman. Seiring bertambahnya jumlah penduduk, kegiatan peribadatan mulai dilaksanakan secara bergiliran di rumah warga. Pada tahun 1913, jemaat mulai membangun tempat ibadah sederhana sebagai pusat kegiatan keagamaan masyarakat.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/a1cc37c98b.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },


    // ================= STASIUN =================
    "Stasiun Bondowoso": {
        title: "Stasiun Bondowoso",
        photo: "",   // e.g. "foto-stasiun/stasiun-bondowoso.jpg"  (leave "" for no photo yet)
        text: `Write the description of Stasiun Bondowoso here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://online.fliphtml5.com/gbept/Flipbook-Museum-Stasiun-Bondowoso/",   // paste a link starting with https:// to show the button; leave "" to hide it
    },


    // ================= KANTOR =================
    "Kantor Pos Jember": {
        title: "Kantor Pos Jember",
        photo: "",   // e.g. "foto-stasiun/kantor-pos-jember.jpg"  (leave "" for no photo yet)
        text: `Kantor Pos Jember merupakan salah satu bangunan bersejarah yang memiliki peran penting dalam perkembangan komunikasi dan pelayanan masyarakat di Kabupaten Jember. Keberadaannya berkaitan dengan perkembangan administrasi pemerintahan dan sistem komunikasi pada masa kolonial Belanda, ketika layanan pos menjadi sarana utama untuk mengirim surat, dokumen, serta informasi antardaerah. Seiring berkembangnya Kota Jember sebagai pusat perdagangan dan perkebunan, keberadaan kantor pos semakin dibutuhkan untuk menunjang aktivitas ekonomi, pemerintahan, dan kehidupan sosial masyarakat.
Setelah Indonesia merdeka, Kantor Pos Jember terus mengalami perkembangan dan menjadi bagian dari layanan pos nasional yang dikelola oleh PT Pos Indonesia. Fungsinya tidak lagi terbatas pada pengiriman surat, tetapi juga berkembang mencakup pengiriman paket, layanan keuangan, serta berbagai kebutuhan administrasi masyarakat. Hingga saat ini, Kantor Pos Jember menjadi salah satu saksi perjalanan sejarah perkembangan komunikasi di Jember sekaligus bukti perubahan pelayanan publik dari masa kolonial hingga era modern.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/70fce16f56.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Kantor Pos Prajekan": {
        title: "Kantor Pos Prajekan",
        photo: "",   // e.g. "foto-stasiun/kantor-pos-prajekan.jpg"  (leave "" for no photo yet)
        text: `Bangunan bersejarah menyimpan cerita panjang tentang perkembangan komunikasi pada masa kolonial. Kantor Pos Bondowoso dan Kantor Pos Pembantu Prajekan menjadi dua jejak sejarah yang memperlihatkan perjalanan pelayanan pos di wilayah Bondowoso. Melalui foto arsip, surat kabar, dan dokumentasi bangunan masa kini, flipbook ini mengajak pembaca mengenal sejarah kedua kantor pos, keterkaitannya dengan aktivitas masyarakat, serta hubungannya dengan perkembangan industri gula di Prajekan. Tidak hanya menjadi pengingat masa lalu, kedua bangunan tersebut juga menyimpan potensi sebagai warisan sejarah lokal yang menarik untuk diperkenalkan dan dikembangkan menjadi wisata sejarah.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/6806e953cc.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Kantor Pos Bondowoso": {
        title: "Kantor Pos Bondowoso",
        photo: "",   // e.g. "foto-stasiun/kantor-pos-bondowoso.jpg"  (leave "" for no photo yet)
        text: `Bangunan bersejarah menyimpan cerita panjang tentang perkembangan komunikasi pada masa kolonial. Kantor Pos Bondowoso dan Kantor Pos Pembantu Prajekan menjadi dua jejak sejarah yang memperlihatkan perjalanan pelayanan pos di wilayah Bondowoso. Melalui foto arsip, surat kabar, dan dokumentasi bangunan masa kini, flipbook ini mengajak pembaca mengenal sejarah kedua kantor pos, keterkaitannya dengan aktivitas masyarakat, serta hubungannya dengan perkembangan industri gula di Prajekan. Tidak hanya menjadi pengingat masa lalu, kedua bangunan tersebut juga menyimpan potensi sebagai warisan sejarah lokal yang menarik untuk diperkenalkan dan dikembangkan menjadi wisata sejarah.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/6806e953cc.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Kantor Bupati Bondowoso": {
        title: "Kantor Bupati Bondowoso",
        photo: "",   // e.g. "foto-stasiun/kantor-bupati-bondowoso.jpg"  (leave "" for no photo yet)
        text: `Rumah Asisten Residen Besuki merupakan bangunan peninggalan kolonial Belanda yang dahulu digunakan sebagai kediaman sekaligus tempat menjalankan tugas Asisten Residen Besuki. Seiring perkembangan pemerintahan dan perubahan administrasi wilayah, bangunan ini kemudian beralih fungsi menjadi Kantor Bupati Bondowoso. Perubahan fungsi tersebut menjadi bukti bahwa bangunan bersejarah tidak hanya menyimpan jejak pemerintahan kolonial, tetapi juga menjadi bagian dari perjalanan pemerintahan daerah setelah masa kolonial.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://www.canva.com/design/DAHc2Mbwhws/K0lFMwILAqzd7fNOEYpnMA/edit",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Pendapa Raden Bagus Assra Bupati": {
        title: "Pendapa Raden Bagus Assra Bupati",
        photo: "",   // e.g. "foto-stasiun/pendapa-raden-bagus-assra-bupati.jpg"  (leave "" for no photo yet)
        text: `Pendopo Raden Bagus Asra merupakan salah satu bangunan bersejarah yang berkaitan erat dengan perkembangan pemerintahan Kabupaten Bondowoso pada masa kolonial. Pembangunan pendopo baru pada tahun 1901 berlangsung pada masa pemerintahan Bupati K.R.T.A.A. Kertosoebroto Ismail (1891–1908), seiring dengan perkembangan tata ruang pemerintahan Bondowoso yang mengikuti pola tata kota kolonial. Menurut Olivier Johannes Raap, tata ruang pusat pemerintahan kolonial di Jawa menempatkan kediaman bupati di sisi utara alun-alun, kantor asisten residen di sisi selatan, masjid di sisi barat, dan penjara di sisi timur. Susunan tersebut memperlihatkan hubungan antara pendopo, rumah bupati, dan alun-alun sebagai bagian dari pusat pemerintahan.  Pembangunan pendopo pada 1901 juga diberitakan oleh Pangistu sebagai bagian dari perkembangan bangunan pemerintahan Bondowoso pada masa Bupati K.R.T.A.A. Kertosoebroto Ismail.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://lynx-y3j972.my.canva.site/salinan-dari-tanpa-judul",   // paste a link starting with https:// to show the button; leave "" to hide it
    },


    // ================= PERKEBUNAN =================
    "Pabrik Utama PDP Sumber Wadung": {
        title: "Pabrik Utama PDP Sumber Wadung",
        photo: "",   // e.g. "foto-stasiun/pabrik-utama-pdp-sumber-wadung.jpg"  (leave "" for no photo yet)
        text: `Rumah Asap (Rookhuis) di Rubberfabriek Soember Wadoeng
Rumah asap ini berukuran 12 × 29 meter dan dirancang pada 1948–1949 oleh Lindeteves untuk Koloniale Bank. Blueprint arsipnya masih tersimpan, lengkap dengan denah, potongan atap, dan detail saluran asap. Di bawah lantainya ada lima tungku bata. Tiap tungku tersambung ke dua saluran asap, dan di atasnya ada saluran udara yang ditutup pelat beton setebal 5 cm. Dengan susunan ini asap dari tungku dicampur udara dalam perbandingan yang bisa diatur, jadi lembaran karet diasapi tanpa terkena api langsung.
Menurut Blueprint, pengasapan berlangsung empat hari. Dua kamar diisi tiap hari, masing-masing 1.500 kg lembaran, dan hasilnya menjadi karet mutu RSS (Ribbed Smoked Sheet). Lebih dari tujuh puluh tahun kemudian rumah asap ini masih bekerja. Cerobong bersungkup masih berjajar di bubungan atapnya, rel lori masih membentang di depannya, dan pintu-pintu kamarnya kini dicat kuning, biru, merah, dan hijau.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/589c18c4c7.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "PTPN XII (Perkebunan Pancur Anggrek)": {
        title: "PTPN XII (Perkebunan Pancur Anggrek)",
        photo: "",   // e.g. "foto-stasiun/ptpn-xii-perkebunan-pancur-anggrek.jpg"  (leave "" for no photo yet)
        text: `Pabrik Kopi Pancur Angkrek di Bondowoso merupakan bagian dari sejarah panjang industri perkebunan kopi sejak era kolonial Hindia Belanda. Awalnya dikelola oleh perusahaan swasta Belanda, N.V. Maatschappij van Landen Pantjoer Angkrek dengan komoditas utama kopi Arabika, pabrik ini dinasionalisasi pemerintah Indonesia pada tahun 1957.
Sejak saat itu, mengalami reorganisasi mulai dari PPN, PNP XXIII, PTPN XII pada 1996, hingga berada di bawah naungan PT Perkebunan Nusantara I Regional 5 tahun 2023. Perjalanan panjang tersebut menjadikan Pancur Angkrek sebagai saksi sejarah perkembangan perkebunan kopi yang ada di Bondowoso`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/f8c7be6501.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Pabrik Gula Goenoengsari": {
        title: "Pabrik Gula Goenoengsari",
        photo: "",   // e.g. "foto-stasiun/pabrik-gula-goenoengsari.jpg"  (leave "" for no photo yet)
        text: `Rumah Dinas Tipe B merupakan salah satu bangunan peninggalan Pabrik Gula Gunungsari yang berada di Kecamatan Kencong, Kabupaten Jember, Jawa Timur. Kawasan perumahan PG Gunungsari telah terdokumentasi dalam arsip foto pembangunan tahun 1926-1927. Rumah ini dahulu diperuntukkan bagi pejabat HT/HTO (Hoofd Tuin Opziener), yaitu kepala pengawas tanaman atau kebun yang bertugas mengawasi kegiatan perkebunan dan mengoordinasikan pekerjaan pengawasan kebun. Dalam struktur perkebunan, jabatan HT/HTO berada di bawah CA (Chef Aanplant) dan di atas Sinder.
Saat ini, Rumah Dinas Tipe B sudah tidak digunakan sebagai tempat tinggal dan kondisinya kurang terawat. Meskipun demikian, bangunan ini masih memperlihatkan beberapa bentuk aslinya, terutama pada bagian atap, pintu, dan jendela. Keberadaannya menjadi bukti peninggalan kolonial yang menggambarkan pembagian jabatan dan fasilitas tempat`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/61aa19564d.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Pabrik Gula Tangarang": {
        title: "Pabrik Gula Tangarang",
        photo: "",   // e.g. "foto-stasiun/pabrik-gula-tangarang.jpg"  (leave "" for no photo yet)
        text: `         KOMPI 3 BATALYON B merupakan bangunan markas Brimob diwilayah Bondowoso. Wilayah ini pada masa kolonial merupakan wilayah Pabrik Gula Tenggaran. Dimana di wilayah tersebut masih bisa ditemukan beberapa peninggalan Pabrik Gula Tenggaran, namun bentuk asli dari pabrik gula sudah tidak ada. 
        Beberapa peninggalan yang masih bisa dilihat di Brimob yaitu corong asap, rel kereta, kolam pendinginan limbah, saluran irigasi/limbah, rumah manajer pabrik (hanya tinggal struktur bangunan berupa tembok dan atapnya sudah tidak ada), rumah pekerja
`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://canva.link/js8s4fa5w8n3o80",   // paste a link starting with https:// to show the button; leave "" to hide it
    },


    // ================= REKREASI =================
    "Pemandian Kebon Agung": {
        title: "Pemandian Kebon Agung",
        photo: "",   // e.g. "foto-stasiun/pemandian-kebon-agung.jpg"  (leave "" for no photo yet)
        text: `Hotel dan Pemandian Kebon Agung merupakan salah satu tempat rekreasi di Kabupaten Jember yang memiliki perjalanan sejarah cukup panjang. Jejak keberadaan tempat pemandian di kawasan Gebang telah ditemukan dalam surat kabar De Indische Courant tahun 1931. Seiring berjalannya waktu, kawasan ini berkembang menjadi tempat yang tidak hanya dimanfaatkan untuk berenang, tetapi juga menyediakan fasilitas penginapan dan ruang pertemuan. Dokumentasi foto dari tahun 1961 hingga sekitar 1970-an turut memperlihatkan keberadaan Hotel dan Pemandian Kebon Agung sebagai bagian dari kehidupan masyarakat Jember.
Hingga saat ini, Kebon Agung masih dimanfaatkan sebagai tempat rekreasi dan kegiatan masyarakat. Kolam renangnya menjadi salah satu fasilitas yang digunakan oleh pengunjung umum, murid sekolah, maupun klub renang. Selain itu, keberadaan kawasan ini juga memberikan ruang bagi masyarakat untuk menjalankan kegiatan ekonomi melalui aktivitas perdagangan. Meskipun sejumlah fasilitas telah mengalami perbaikan dan perubahan, Kebon Agung tetap menjadi salah satu tempat yang menyimpan kenangan serta bagian dari perjalanan pariwisata lokal Jember.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/752863f6fd.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Pemandian Tasnan": {
        title: "Pemandian Tasnan",
        photo: "",   // e.g. "foto-stasiun/pemandian-tasnan.jpg"  (leave "" for no photo yet)
        text: `Pemandian Tasnan merupakan salah satu wisata alam di Desa Taman, Kecamatan Grujugan, Kabupaten Bondowoso, yang telah dikenal sejak masa kolonial Belanda. Pada masa dahulu, pemandian ini dimanfaatkan sebagai tempat peristirahatan dan rekreasi orang-orang Belanda karena memiliki sumber mata air alami serta lingkungan yang sejuk dan rindang. Seiring perkembangan zaman, Pemandian Tasnan mengalami perubahan fungsi menjadi objek wisata yang terbuka untuk masyarakat umum. Saat ini, kawasan tersebut telah dilengkapi berbagai fasilitas, seperti kolam renang, gazebo, musala, dan kantin. Meskipun telah mengalami pembaruan, Pemandian Tasnan tetap mempertahankan suasana alam yang menjadi daya tarik utamanya.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/9a770c4803.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Kolam Renang Rembangan": {
        title: "Kolam Renang Rembangan",
        photo: "",   // e.g. "foto-stasiun/kolam-renang-rembangan.jpg"  (leave "" for no photo yet)
        text: `Kolam Renang Rembangan di Jember berawal dari kawasan dataran tinggi yang semula dikenal sebagai peternakan modern milik keluarga Hofstede dengan kandang bersih dan teknologi pemerahan susu, sebelum dibangunnya kolam renang pada tahun 1938. Letaknya yang berada di kawasan pegunungan dengan udara sejuk dan pemandangan indah.menjadikannya tempat peristirahatan yang tenang jauh dari hiruk-pikuk kota, sekaligus menjawab kebutuhan pemandian dan rekreasi bagi masyarakat Eropa serta anak-anak di Jember. Seiring berkembangnya fasilitas seperti penginapan (badhotel), restoran, dan bungalow, kawasan ini mendapat julukan Selecta van het Oosten dan ramai dikunjungi pada akhir pekan maupun hari Minggu. Pada masa kolonial, kolam renang dan kawasan Rembangan menjadi pusat berbagai kegiatan olahraga, pendidikan, dan sosial, mulai dari perlombaan renang yang diadakan Djemberche Sport Vereeniging (DSV) termasuk penggalangan dana Spitfire pada 1940 hingga kunjungan murid setelah ujian, serta kunjungan rombongan Gubernur Jenderal dan pertemuan Asosiasi Mantan Petani. Sampai kini, keberadaannya tetap terawat sebagai salah satu jejak wisata sejarah di Jember yang memadukan nuansa alam dataran tinggi dengan kisah masa lalu.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/admin/view?n=f0e7283684e62691c70d663a6cc2908c1af83b84.pdf&adminKey=cd4007530ad17f1d#page/1",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Hotel Palm Bondowoso": {
        title: "Hotel Palm Bondowoso",
        photo: "",   // e.g. "foto-stasiun/hotel-palm-bondowoso.jpg"  (leave "" for no photo yet)
        text: `Hotel Palm merupakan salah satu bangunan lama yang berada di pusat Kota Bondowoso. Sebelum digunakan sebagai hotel, bangunan ini bernama Palm House yang diperkirakan merupakan rumah tinggal keluarga seorang dokter Belanda yang bertugas di Bondowoso sekitar tahun 1930. Bangunannya masih memperlihatkan ciri arsitektur kolonial, seperti bentuk fasad yang simetris, jendela berukuran besar, dan beberapa detail klasik. 
Pada 18 Maret 1989, bangunan ini mulai beroperasi sebagai Hotel Palm. Seiring berjalannya waktu, bangunan mengalami beberapa perubahan dan renovasi untuk menyesuaikan fungsinya sebagai hotel. Meskipun demikian, karakter bangunan lamanya masih dapat dilihat hingga sekarang.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/c9581ebba9.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "New Catimore Heritage": {
        title: "New Catimore Heritage",
        photo: "",   // e.g. "foto-stasiun/new-catimore-heritage.jpg"  (leave "" for no photo yet)
        text: `Pada masa kolonial Belanda, Loji Blawan ini digunakan sebagai tempat tinggal administratur perkebunan kopi.  Keberadaan bangunan tersebut tidak dapat dilepaskan dari perkembangan perkebunan kopi Blawan. Perkebunan ini mulai ditanami kopi Arabika pada 1894 dan pada awalnya berada di bawah pengelolaan perusahaan perkebunan Belanda, David Birnie Administratie Kantoor (DBAK). Setelah Indonesia merdeka, bangunan Loji Blawan tidak langsung berubah menjadi penginapan. Bangunan tersebut mengalami perubahan fungsi menjadi rumah tinggal administratur perkebunan. pada 2010 bangunan ini dimanfaatkan sebagai penginapan wisata dengan nama Catimor Homestay atau Catimor Heritage 1894 Hotel & Resto. Bangunan ini menjadi salah satu daya tarik wisata sejarah di kawasan Perkebunan Blawan karena masih mempertahankan karakter bangunan peninggalan masa kolonial Belanda.`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/13be9eef0a.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },


    // ================= PENDIDIKAN =================
    "SMP Negeri 10 Jember": {
        title: "SMP Negeri 10 Jember",
        photo: "",   // e.g. "foto-stasiun/smp-negeri-10-jember.jpg"  (leave "" for no photo yet)
        text: `Gedung baru sekolah Meer Uitgebreid Lager Onderwijs (MULO) di Jember diresmikan pada Sabtu pagi, 6 Januari 1940. Peristiwa ini diberitakan pada surat kabar De Indische Courant edisi 9 Januari 1940 dengan judul “Opening nieuw Mulo-gebouw”. Berdasarkan berita tersebut, upacara peresmian sekolah MULO bertempat di gedung sekolah baru yang berlokasi di Hospitaalweg.1 Hospitaalweg yaitu nama jalan pada masa kolonial, yang sekarang dikenal sebagai Jalan Nusa Indah, Jember. `,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/e32c0aca3a.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },


    // ================= LAINNYA =================
    "Menara Air Pasar Tanjung": {
        title: "Menara Air Pasar Tanjung",
        photo: "",   // e.g. "foto-stasiun/menara-air-pasar-tanjung.jpg"  (leave "" for no photo yet)
        text: `Menara Air Pasar Tanjung atau dikenal dengan nama Watertoren te Djember merupakan salah satu bangunan bersejarah peninggalan kolonial Belanda yang terletak di kawasan Pasar Tanjung, Jember. Dibangun pada 1931 mulai digunakan pada 1 November 1931, dan di resmikan 1932 menara ini menjadi bagian penting dari pembangunan sistem penyediaan air bersih bagi masyarakat Jember pada masa itu. Kini, meskipun tidak lagi berfungsi sebagai penampung air, bangunan ini tetap berdiri kokoh sebagai saksi bisu perjalanan sejarah kota. Di balik bentuknya yang sederhana dan menjulang, tersimpan kisah tentang masa lalu, perubahan zaman, serta kehidupan masyarakat yang terus bergerak. Sebab, sejarah tidak selalu hadir dalam lembaran buku, terkadang ia tetap tinggal dalam bangunan tua yang diam-diam menjaga ingatan sebuah kota. PPID Kabupaten Jember`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://online.fliphtml5.com/Akhdan_Akbari/menara-air-pasar-tanjung-jember-aQMu/",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

};
