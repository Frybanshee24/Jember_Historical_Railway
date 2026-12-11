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
        text: `Write the description of Gereja Katolik Paroki Santo Yusup here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/6c8ae3f37b.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Gereja Katolik Paroki Santo Yohanes Penginjil": {
        title: "Gereja Katolik Paroki Santo Yohanes Penginjil",
        photo: "",   // e.g. "foto-stasiun/gereja-katolik-paroki-santo-yohanes-penginjil.jpg"  (leave "" for no photo yet)
        text: `Write the description of Gereja Katolik Paroki Santo Yohanes Penginjil here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "GKJW rejoagung": {
        title: "GKJW rejoagung",
        photo: "",   // e.g. "foto-stasiun/gkjw-rejoagung.jpg"  (leave "" for no photo yet)
        text: `Write the description of GKJW rejoagung here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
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
        text: `Write the description of Kantor Pos Jember here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/f176beb662.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Kantor Pos Prajekan": {
        title: "Kantor Pos Prajekan",
        photo: "",   // e.g. "foto-stasiun/kantor-pos-prajekan.jpg"  (leave "" for no photo yet)
        text: `Write the description of Kantor Pos Prajekan here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/6806e953cc.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Kantor Pos Bondowoso": {
        title: "Kantor Pos Bondowoso",
        photo: "",   // e.g. "foto-stasiun/kantor-pos-bondowoso.jpg"  (leave "" for no photo yet)
        text: `Write the description of Kantor Pos Bondowoso here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/6806e953cc.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Kantor Bupati Bondowoso": {
        title: "Kantor Bupati Bondowoso",
        photo: "",   // e.g. "foto-stasiun/kantor-bupati-bondowoso.jpg"  (leave "" for no photo yet)
        text: `Write the description of Kantor Bupati Bondowoso here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "",   // paste a link starting with https:// to show the button; leave "" to hide it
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
        text: `Write the description of PTPN XII (Perkebunan Pancur Anggrek) here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/42ce55039e.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Pabrik Gula Goenoengsari": {
        title: "Pabrik Gula Goenoengsari",
        photo: "",   // e.g. "foto-stasiun/pabrik-gula-goenoengsari.jpg"  (leave "" for no photo yet)
        text: `Write the description of Pabrik Gula Goenoengsari here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/61aa19564d.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Pabrik Gula Tangarang": {
        title: "Pabrik Gula Tangarang",
        photo: "",   // e.g. "foto-stasiun/pabrik-gula-tangarang.jpg"  (leave "" for no photo yet)
        text: `Write the description of Pabrik Gula Tangarang here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "",   // paste a link starting with https:// to show the button; leave "" to hide it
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
        text: `Write the description of Pemandian Tasnan here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/9a770c4803.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Kolam Renang Rembangan": {
        title: "Kolam Renang Rembangan",
        photo: "",   // e.g. "foto-stasiun/kolam-renang-rembangan.jpg"  (leave "" for no photo yet)
        text: `Write the description of Kolam Renang Rembangan here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/560fc50ded.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "Hotel Palm Bondowoso": {
        title: "Hotel Palm Bondowoso",
        photo: "",   // e.g. "foto-stasiun/hotel-palm-bondowoso.jpg"  (leave "" for no photo yet)
        text: `Write the description of Hotel Palm Bondowoso here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/c9581ebba9.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

    "New Catimore Heritage": {
        title: "New Catimore Heritage",
        photo: "",   // e.g. "foto-stasiun/new-catimore-heritage.jpg"  (leave "" for no photo yet)
        text: `Write the description of New Catimore Heritage here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://heyzine.com/flip-book/13be9eef0a.html",   // paste a link starting with https:// to show the button; leave "" to hide it
    },


    // ================= PENDIDIKAN =================
    "SMP Negeri 10 Jember": {
        title: "SMP Negeri 10 Jember",
        photo: "",   // e.g. "foto-stasiun/smp-negeri-10-jember.jpg"  (leave "" for no photo yet)
        text: `Write the description of SMP Negeri 10 Jember here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "",   // paste a link starting with https:// to show the button; leave "" to hide it
    },


    // ================= LAINNYA =================
    "Menara Air Pasar Tanjung": {
        title: "Menara Air Pasar Tanjung",
        photo: "",   // e.g. "foto-stasiun/menara-air-pasar-tanjung.jpg"  (leave "" for no photo yet)
        text: `Write the description of Menara Air Pasar Tanjung here.

Press Enter twice for a new paragraph. Link example: [Wikipedia](https://id.wikipedia.org)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://online.fliphtml5.com/Akhdan_Akbari/menara-air-pasar-tanjung-jember-aQMu/",   // paste a link starting with https:// to show the button; leave "" to hide it
    },

};
