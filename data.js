// HerbalSmart Knowledge Base — 10 Tanaman Herbal & 20 Resep Pangan Fungsional
// Diekstrak langsung dari HerbalDatabaseHelper.kt (ERD 4 Tabel)

window.HERBAL_LABELS = [
  "jahe",
  "kunyit",
  "temulawak",
  "kencur",
  "lengkuas",
  "daun_kelor",
  "daun_sirih",
  "sambiloto",
  "kumis_kucing",
  "pegagan",
  "bukan_herbal"
];

window.CLASS_DISPLAY_NAMES = {
  jahe: "Jahe / Jahe Merah",
  kunyit: "Kunyit",
  temulawak: "Temulawak",
  kencur: "Kencur",
  lengkuas: "Lengkuas",
  daun_kelor: "Daun Kelor",
  daun_sirih: "Daun Sirih",
  sambiloto: "Sambiloto",
  kumis_kucing: "Kumis Kucing",
  pegagan: "Pegagan",
  bukan_herbal: "Bukan Herbal"
};

window.HERBAL_CONFIG = {
  apkDownloadUrl: "https://drive.google.com/file/d/1dddYjHJ7TNW4rb33hbaOgf0rTqq7E9cB/view?usp=drivesdk",
  apkDirectDownloadUrl: "https://drive.google.com/uc?export=download&id=1dddYjHJ7TNW4rb33hbaOgf0rTqq7E9cB",
  apkFileName: "HerbalSmart-release.apk",
  apkSizeText: "63,2 MB",
  modelPath: "assets/models/herbalsmart_mobilenetv2.onnx",
  confidenceThreshold: 0.75,
  nonHerbRejectThreshold: 0.35
};

window.HERBAL_DB = [
  {
    id_tanaman: 1,
    kode_kelas: "kunyit",
    nama_lokal: "Kunyit",
    nama_ilmiah: "Curcuma longa",
    senyawa_aktif: "Kurkuminoid (Kurkumin, Demetoksikurkumin), Minyak Atsiri (Turmeron, Zingiberen)",
    kontraindikasi: "Hindari konsumsi dosis tinggi pada penderita batu empedu, penyumbatan saluran empedu, atau pengguna obat pengencer darah (antikoagulan). Batas aman harian: 1–3 gram rimpang kering atau 5–10 gram rimpang segar.",
    kategori_utama: "Antiinflamasi",
    bagian_digunakan: "Rimpang",
    asset_gambar: "assets/images/herbs/kunyit.jpg",
    deskripsi_singkat: "Rimpang berwarna kuning jingga cerah yang kaya kurkumin sebagai agen antiinflamasi dan antioksidan alami.",
    manfaat: [
      { kategori: "Antiinflamasi", deskripsi: "Menghambat enzim inflamasi (COX-2 dan NF-kB) untuk meredakan nyeri sendi dan peradangan ringan." },
      { kategori: "Antioksidan", deskripsi: "Menangkal radikal bebas dan melindungi sel tubuh dari stres oksidatif." },
      { kategori: "Pencernaan", deskripsi: "Membantu meredakan gangguan lambung ringan, kembung, dan menjaga kesehatan mukosa pencernaan." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 1,
        nama_olahan: "Jamu Kunyit Asam Segar",
        bahan_takaran: "• 100 gram rimpang kunyit segar (kupas & cuci bersih)\n• 30 gram asam jawa tanpa biji\n• 60 gram gula aren sisir\n• 750 ml air matang\n• Sejumput garam himalaya / dapur",
        cara_pengolahan: "1. Parut atau blender rimpang kunyit bersama 150 ml air lalu peras sarinya menggunakan saringan halus.\n2. Rebus sisa 600 ml air bersama asam jawa dan gula aren hingga mendidih dan larut.\n3. Masukkan sari perasan kunyit dan sejumput garam, aduk rata lalu masak dengan api kecil selama 5 menit.\n4. Saring kembali, dinginkan, dan sajikan hangat atau dingin (takaran konsumsi: 1 gelas 150–200 ml/hari)."
      },
      {
        id_pangan: 2,
        nama_olahan: "Golden Milk Kunyit Madu Hangat",
        bahan_takaran: "• 1 sendok teh kunyit segar parut (atau ½ sdt bubuk kunyit murni)\n• 250 ml susu sapi rendah lemak atau susu nabati (almond/oat)\n• ¼ sendok teh lada hitam bubuk (meningkatkan absorpsi kurkumin)\n• 1 batang kecil kayu manis\n• 1 sendok makan madu murni",
        cara_pengolahan: "1. Panaskan susu bersama kunyit parut, kayu manis, dan lada hitam dengan api kecil (jangan sampai mendidih kuat).\n2. Aduk perlahan selama 5–7 menit hingga aroma harum keluar dan warna keemasan merata.\n3. Saring ke dalam cangkir, tunggu hingga suhu hangat (±50°C), lalu tambahkan madu murni.\n4. Konsumsi 1 cangkir di sore atau malam hari sebelum tidur."
      }
    ]
  },
  {
    id_tanaman: 2,
    kode_kelas: "jahe",
    nama_lokal: "Jahe / Jahe Merah",
    nama_ilmiah: "Zingiber officinale",
    senyawa_aktif: "Gingerol, Shogaol, Zingeron, Minyak Atsiri (Zingiberen, Cineol)",
    kontraindikasi: "Batasi konsumsi maksimal 4 gram jahe segar per hari pada penderita tukak lambung akut, GERD berat, serta pasien pengguna obat antikoagulan atau menjelang operasi.",
    kategori_utama: "Imunitas",
    bagian_digunakan: "Rimpang",
    asset_gambar: "assets/images/herbs/jahe.jpg",
    deskripsi_singkat: "Rimpang aromatik berasa pedas hangat yang efektif meningkatkan imunitas tubuh dan meredakan mual serta masuk angin.",
    manfaat: [
      { kategori: "Imunitas", deskripsi: "Bersifat imunomodulator yang meningkatkan respon sel imun tubuh dalam melawan infeksi saluran pernapasan ringan." },
      { kategori: "Pencernaan", deskripsi: "Mempercepat pengosongan lambung, mengurangi rasa mual, kembung, dan menjaga kenyamanan saluran cerna." },
      { kategori: "Antiinflamasi", deskripsi: "Senyawa gingerol dan shogaol membantu meredakan pegal otot serta nyeri sendi." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 3,
        nama_olahan: "Wedang Jahe Merah Serai Madu",
        bahan_takaran: "• 40 gram rimpang jahe (atau jahe merah) segar, bakar sebentar lalu memarkan\n• 2 batang serai segar, memarkan bagian putihnya\n• 1 lembar daun pandan, ikat simpul\n• 400 ml air bersih\n• 1–2 sendok makan madu murni",
        cara_pengolahan: "1. Cuci bersih jahe, bakar ringan di atas api selama 1 menit agar aroma keluar, kupas kulit luarnya lalu geprek.\n2. Rebus air bersama jahe memar, serai, dan daun pandan dengan api sedang selama 10–15 menit hingga menyusut menjadi ±300 ml.\n3. Saring ke dalam gelas saji dan biarkan hingga hangat.\n4. Tambahkan madu murni, aduk rata, dan minum selagi hangat (1–2 kali sehari)."
      },
      {
        id_pangan: 4,
        nama_olahan: "Bandrek Jahe Rempah Gula Aren",
        bahan_takaran: "• 50 gram jahe segar, memarkan\n• 50 gram gula aren sisir\n• 3 butir cengkeh & 3 cm kayu manis\n• 500 ml air bersih\n• 2 sendok makan kelapa muda parut (opsional)",
        cara_pengolahan: "1. Didihkan air bersama jahe memar, cengkeh, dan kayu manis selama 10 menit.\n2. Masukkan gula aren sisir, aduk hingga larut sempurna dan aroma rempah tercium kuat.\n3. Saring air rebusan ke dalam gelas hangat, tambahkan irisan kelapa muda bila suka.\n4. Sajikan hangat pada malam hari atau saat cuaca dingin untuk menghangatkan tubuh."
      }
    ]
  },
  {
    id_tanaman: 3,
    kode_kelas: "temulawak",
    nama_lokal: "Temulawak",
    nama_ilmiah: "Curcuma xanthorrhiza",
    senyawa_aktif: "Kurkuminoid & Xanthorrhizol, Minyak Atsiri (Felandren, Kamfer, Turmerol)",
    kontraindikasi: "Tidak dianjurkan bagi penderita obstruksi saluran empedu, batu empedu aktif, atau alergi tanaman famili Zingiberaceae. Konsultasikan ke dokter bagi ibu hamil sebelum konsumsi rutin.",
    kategori_utama: "Hepatoprotektor",
    bagian_digunakan: "Rimpang",
    asset_gambar: "assets/images/herbs/temulawak.jpg",
    deskripsi_singkat: "Rimpang khas Nusantara beraroma tajam yang dikenal luas sebagai pelindung fungsi hati (hepatoprotektor) dan penambah nafsu makan.",
    manfaat: [
      { kategori: "Hepatoprotektor", deskripsi: "Menjaga fungsi hati, melindungi sel hepatosit dari kerusakan toksin, dan mendukung detoksifikasi alami hati." },
      { kategori: "Pencernaan", deskripsi: "Merangsang sekresi empedu sehingga memperbaiki metabolisme lemak dan meningkatkan nafsu makan." },
      { kategori: "Antiinflamasi", deskripsi: "Kandungan xanthorrhizol dan kurkuminoid membantu menekan respon peradangan kronis." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 5,
        nama_olahan: "Wedang Temulawak Madu Hangat",
        bahan_takaran: "• 30 gram rimpang temulawak segar, kupas dan iris tipis\n• 15 gram asam jawa atau 1 batang serai memar\n• 400 ml air bersih\n• 1–2 sendok makan madu murni\n• 1 iris kecil jeruk nipis (opsional)",
        cara_pengolahan: "1. Cuci bersih rimpang temulawak, kupas kulit tipisnya lalu iris melintang setebal ±2 mm.\n2. Rebus irisan temulawak dan serai dalam 400 ml air dengan api kecil selama 15 menit hingga air berwarna kuning keemasan.\n3. Saring air rebusan ke dalam gelas dan biarkan hingga suhu hangat (±50°C).\n4. Tambahkan madu murni dan sedikit perasan jeruk nipis untuk menyeimbangkan rasa getir alami. Minum 1 gelas sehari setelah makan."
      },
      {
        id_pangan: 6,
        nama_olahan: "Puding Sari Temulawak Jeruk Nipis",
        bahan_takaran: "• 40 gram temulawak segar (parut & ambil 150 ml sarinya)\n• 1 bungkus (7 gram) bubuk agar-agar bening tanpa rasa\n• 550 ml air matang\n• 60 gram gula batu atau gula kelapa rendah glikemik\n• 2 sendok makan perasan air jeruk nipis segar",
        cara_pengolahan: "1. Campurkan bubuk agar-agar, gula batu, dan 550 ml air di dalam panci, aduk hingga rata sebelum dinyalakan.\n2. Masak dengan api sedang sambil terus diaduk hingga mendidih sempurna.\n3. Kecilkan api, tuangkan 150 ml sari temulawak, aduk 2 menit lalu matikan kompor.\n4. Setelah uap panas berkurang, masukkan air perasan jeruk nipis, aduk rata, tuang ke cetakan, dan dinginkan di kulkas hingga mengeras."
      }
    ]
  },
  {
    id_tanaman: 4,
    kode_kelas: "kencur",
    nama_lokal: "Kencur",
    nama_ilmiah: "Kaempferia galanga",
    senyawa_aktif: "Etil p-metoksisinamat (EPMS), Sineol, Borneol, Kamphena, Flavonoid",
    kontraindikasi: "Konsumsi berlebihan dapat menyebabkan rasa hangat berlebih di lambung. Hindari pemakaian dosis pekat pada penderita maag berat saat perut kosong.",
    kategori_utama: "Pencernaan",
    bagian_digunakan: "Rimpang",
    asset_gambar: "assets/images/herbs/kencur.jpg",
    deskripsi_singkat: "Rimpang berukuran kecil dengan daging putih beraroma segar khas, bermanfaat melegakan tenggorokan, meredakan batuk, dan menambah stamina.",
    manfaat: [
      { kategori: "Pencernaan", deskripsi: "Membantu meredakan perut kembung, masuk angin, serta mendukung kesehatan saluran pencernaan." },
      { kategori: "Antiinflamasi", deskripsi: "Senyawa etil p-metoksisinamat berfungsi sebagai antiinflamasi alami dan pereda nyeri tenggorokan." },
      { kategori: "Imunitas", deskripsi: "Membantu pemulihan kelelahan fisik dan menjaga kebugaran saluran pernapasan." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 7,
        nama_olahan: "Jamu Beras Kencur Tradisional",
        bahan_takaran: "• 50 gram rimpang kencur segar, cuci bersih\n• 50 gram beras putih (rendam air bersih selama 3 jam)\n• 15 gram jahe segar\n• 50 gram gula merah & 1 sdm asam jawa\n• 600 ml air matang",
        cara_pengolahan: "1. Sangrai sebentar beras yang telah direndam lalu tiriskan, kemudian haluskan bersama kencur dan jahe dengan sedikit air matang.\n2. Rebus sisa air bersama gula merah dan asam jawa hingga larut dan mendidih.\n3. Campurkan hasil blenderan beras kencur ke dalam air gula hangat, aduk rata.\n4. Saring menggunakan kain bersih/saringan halus, sajikan hangat atau dingin (150 ml/porsi)."
      },
      {
        id_pangan: 8,
        nama_olahan: "Permen Pelega Tenggorokan Kencur Madu",
        bahan_takaran: "• 30 gram rimpang kencur segar, parut dan peras sarinya (±40 ml)\n• 100 gram gula pasir / gula batu halus\n• 2 sendok makan madu murni\n• 1 sendok makan air perasan lemon\n• Sedikit tepung maizena sangrai untuk taburan",
        cara_pengolahan: "1. Campurkan sari kencur, gula, madu, dan air lemon dalam panci kecil anti lengket.\n2. Masak dengan api sangat kecil sambil diaduk perlahan hingga mengental dan mencapai tahap soft-crack (tetesan mengeras saat dimasukkan ke air dingin).\n3. Tuang tetesan kecil ke atas kertas baking yang ditaburi tipis maizena sangrai.\n4. Biarkan dingin dan mengeras, simpan dalam toples kedap udara sebagai lozenges pelega tenggorokan alami."
      }
    ]
  },
  {
    id_tanaman: 5,
    kode_kelas: "lengkuas",
    nama_lokal: "Lengkuas",
    nama_ilmiah: "Alpinia galanga",
    senyawa_aktif: "Galangin, Eugenol, Kaempferol, 1'-Asetoksikavikol Asetat (ACA), Minyak Atsiri",
    kontraindikasi: "Hindari konsumsi ekstrak lengkuas berkonsentrasi tinggi pada penderita tukak lambung aktif atau wanita hamil tanpa pengawasan tenaga kesehatan.",
    kategori_utama: "Antioksidan",
    bagian_digunakan: "Rimpang",
    asset_gambar: "assets/images/herbs/lengkuas.jpg",
    deskripsi_singkat: "Rimpang berserat harum yang kaya flavonoid galangin sebagai antioksidan, antimikroba, dan pereda peradangan.",
    manfaat: [
      { kategori: "Antioksidan", deskripsi: "Kaya senyawa polifenol galangin dan kaempferol yang melindungi sel dari kerusakan oksidatif." },
      { kategori: "Antiinflamasi", deskripsi: "Membantu meredakan nyeri sendi ringan serta menekan produksi mediator peradangan." },
      { kategori: "Pencernaan", deskripsi: "Membantu mengatasi rasa begah, memperbaiki nafsu makan, dan menghambat pertumbuhan mikroba patogen usus." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 9,
        nama_olahan: "Infused Tea Lengkuas Lemon Hangat",
        bahan_takaran: "• 25 gram rimpang lengkuas muda segar, iris tipis\n• 350 ml air bersih\n• 1 sendok makan air perasan lemon segar\n• 1 sendok makan madu murni\n• 2 cm kayu manis",
        cara_pengolahan: "1. Cuci bersih lengkuas muda, kupas kulit luarnya, lalu iris tipis agar minyak atsiri mudah terekstraksi.\n2. Rebus air bersama irisan lengkuas dan kayu manis dengan api kecil selama 12 menit.\n3. Saring ke dalam cangkir, biarkan hangat, lalu tambahkan air lemon dan madu murni.\n4. Minum hangat 1 kali sehari setelah makan siang."
      },
      {
        id_pangan: 10,
        nama_olahan: "Kaldu Rempah Lengkuas Antioksidan",
        bahan_takaran: "• 30 gram lengkuas segar, memarkan\n• 2 batang serai, 3 lembar daun salam, 3 siung bawang putih geprek\n• 1 liter air kaldu sayur / ayam rendah lemak\n• 100 gram wortel dan jamur tiram segar\n• Garam dan lada putih secukupnya",
        cara_pengolahan: "1. Didihkan kaldu bersama lengkuas memar, serai, daun salam, dan bawang putih selama 15 menit hingga kaldu harum.\n2. Masukkan potongan wortel dan jamur tiram, masak hingga sayuran empuk.\n3. Bumbui dengan sedikit garam dan lada putih, angkat rempah utuhnya sebelum disajikan.\n4. Santap hangat sebagai sup pangan fungsional harian kaya antioksidan."
      }
    ]
  },
  {
    id_tanaman: 6,
    kode_kelas: "daun_kelor",
    nama_lokal: "Daun Kelor",
    nama_ilmiah: "Moringa oleifera",
    senyawa_aktif: "Kuersetin, Asam Klorogenat, Beta-Karoten, Vitamin C, Kalsium, Zat Besi, Isotiosianat",
    kontraindikasi: "Hindari konsumsi bagian akar dan kulit batang kelor. Bagi pengguna obat penurun tekanan darah atau diabetes, pantau kadar gula dan tekanan darah secara berkala agar tidak terjadi hipoglikemia/hipotensi.",
    kategori_utama: "Imunitas",
    bagian_digunakan: "Daun",
    asset_gambar: "assets/images/herbs/daun_kelor.jpg",
    deskripsi_singkat: "Superfood lokal bergizi tinggi yang kaya vitamin, mineral esensial, serta antioksidan kuat kuersetin untuk daya tahan tubuh.",
    manfaat: [
      { kategori: "Imunitas", deskripsi: "Kandungan vitamin C, beta-karoten, dan mineral mikro membantu memperkuat sistem kekebalan tubuh." },
      { kategori: "Antioksidan", deskripsi: "Kuersetin dan asam klorogenat menangkal radikal bebas serta membantu menstabilkan kadar gula darah." },
      { kategori: "Antiinflamasi", deskripsi: "Senyawa isotiosianat membantu meredakan peradangan seluler dan mendukung pemulihan jaringan." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 11,
        nama_olahan: "Teh Herbal Daun Kelor Madu",
        bahan_takaran: "• 1 sendok teh daun kelor kering (atau 1 genggam / 15 gram daun kelor segar)\n• 250 ml air panas suhu 80–85°C (hindari air mendidih 100°C agar vitamin terjaga)\n• 1 sendok makan madu murni\n• 1 iris lemon (opsional)",
        cara_pengolahan: "1. Bilas daun kelor segar di bawah air mengalir (atau siapkan daun kelor kering yang bersih).\n2. Seduh daun kelor dengan 250 ml air panas suhu ±85°C di dalam cangkir tertutup selama 5–7 menit.\n3. Saring air seduhan yang berwarna hijau jernih ke gelas saji.\n4. Tambahkan madu murni dan irisan lemon, minum 1–2 cangkir per hari."
      },
      {
        id_pangan: 12,
        nama_olahan: "Smoothie Hijau Daun Kelor Pisang",
        bahan_takaran: "• 15 gram daun kelor segar (petik daun mudanya saja, cuci bersih)\n• 1 buah pisang ambon / cavendish matang beku\n• 200 ml susu rendah lemak atau yogurt tawar\n• 1 sendok teh madu atau 2 butir kurma tanpa biji\n• 3–4 kotak es batu",
        cara_pengolahan: "1. Masukkan daun kelor segar dan susu/yogurt ke dalam blender, haluskan terlebih dahulu selama 30 detik hingga daun tercampur lembut.\n2. Tambahkan potongan pisang matang, kurma/madu, dan es batu.\n3. Blender kembali hingga tekstur halus dan creamy.\n4. Segera konsumsi sebagai sarapan fungsional tinggi antioksidan dan zat besi."
      }
    ]
  },
  {
    id_tanaman: 7,
    kode_kelas: "daun_sirih",
    nama_lokal: "Daun Sirih",
    nama_ilmiah: "Piper betle",
    senyawa_aktif: "Kavikol, Eugenol, Alilpirokatekol, Tanin, Flavonoid, Minyak Atsiri",
    kontraindikasi: "Gunakan sesuai takaran wajar (maksimal 3–5 lembar per hari untuk konsumsi seduhan). Hindari mengunyah sirih bersama pinang/tembakau. Ibu hamil dan menyusui sebaiknya berkonsultasi terlebih dahulu.",
    kategori_utama: "Antioksidan",
    bagian_digunakan: "Daun",
    asset_gambar: "assets/images/herbs/daun_sirih.jpg",
    deskripsi_singkat: "Daun berbentuk hati beraroma khas yang kaya minyak atsiri kavikol dan eugenol sebagai antiseptik, antioksidan, dan pelindung pencernaan.",
    manfaat: [
      { kategori: "Antioksidan", deskripsi: "Eugenol dan alilpirokatekol melindungi jaringan tubuh dari stres oksidatif serta menjaga kesehatan rongga mulut." },
      { kategori: "Pencernaan", deskripsi: "Membantu menjaga keseimbangan mikroflora usus dan meredakan gangguan pencernaan ringan." },
      { kategori: "Antiinflamasi", deskripsi: "Ekstrak daun sirih membantu menekan peradangan ringan serta bersifat antibakteri alami." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 13,
        nama_olahan: "Seduhan Herbal Daun Sirih Kayu Manis",
        bahan_takaran: "• 3 lembar daun sirih hijau segar, cuci bersih dan sobek kasar\n• 3 cm batang kayu manis\n• 400 ml air bersih\n• 1 sendok makan madu murni",
        cara_pengolahan: "1. Cuci daun sirih di air mengalir hingga bersih lalu robek menjadi beberapa bagian.\n2. Rebus air bersama daun sirih dan kayu manis menggunakan api kecil selama 10 menit hingga aroma segar keluar.\n3. Angkat, saring ke dalam cangkir, dan biarkan hangat.\n4. Tambahkan madu murni dan konsumsi 1 cangkir (200 ml) maksimal 1 kali sehari."
      },
      {
        id_pangan: 14,
        nama_olahan: "Minuman Segar Sirih Jeruk Nipis Madu",
        bahan_takaran: "• 3 lembar daun sirih segar\n• 350 ml air bersih\n• 1 sendok makan perasan jeruk nipis\n• 1 sendok makan madu murni\n• 1 iris tipis jahe",
        cara_pengolahan: "1. Rebus daun sirih dan irisan jahe dalam 350 ml air selama 8–10 menit hingga mendidih ringan.\n2. Saring rebusan dan dinginkan hingga suhu ruang atau hangat kuku.\n3. Tambahkan perasan jeruk nipis dan madu, aduk rata.\n4. Sajikan segar untuk membantu menjaga kesehatan mulut dan kesegaran tubuh."
      }
    ]
  },
  {
    id_tanaman: 8,
    kode_kelas: "sambiloto",
    nama_lokal: "Sambiloto",
    nama_ilmiah: "Andrographis paniculata",
    senyawa_aktif: "Andrografolid, Neoandrografolid, Deoksiandrografolid, Flavonoid",
    kontraindikasi: "TIDAK dianjurkan bagi ibu hamil, menyusui, serta pasien hipotensi (tekanan darah rendah) atau pengguna obat imunosupresan dan antikoagulan. Rasa sangat pahit; konsumsi setelah makan dalam takaran terukur.",
    kategori_utama: "Imunitas",
    bagian_digunakan: "Daun & Herba",
    asset_gambar: "assets/images/herbs/sambiloto.jpg",
    deskripsi_singkat: "Herba tropis berasa pahit khas ('King of Bitters') dengan senyawa andrografolid yang kuat meningkatkan imunitas dan melindungi hati.",
    manfaat: [
      { kategori: "Imunitas", deskripsi: "Andrografolid menstimulasi aktivitas sel limfosit dan makrofag guna membantu tubuh meredakan gejala flu dan infeksi saluran napas atas." },
      { kategori: "Hepatoprotektor", deskripsi: "Membantu melindungi sel hati dari stres oksidatif dan mendukung fungsi detoksifikasi hati." },
      { kategori: "Antiinflamasi", deskripsi: "Menghambat sitokin pro-inflamasi untuk membantu menurunkan demam dan peradangan ringan." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 15,
        nama_olahan: "Seduhan Pahitan Sambiloto Madu Hutan",
        bahan_takaran: "• 5–7 lembar daun sambiloto segar (atau ½ sendok teh herba kering)\n• 300 ml air bersih\n• 1–2 sendok makan madu hutan murni\n• 1 sendok teh perasan jeruk nipis",
        cara_pengolahan: "1. Cuci bersih daun sambiloto lalu rebus dalam 300 ml air dengan api kecil hingga tersisa ±200 ml.\n2. Saring air rebusan ke dalam gelas dan biarkan hingga hangat.\n3. Tambahkan madu hutan dan perasan jeruk nipis untuk membantu menyeimbangkan rasa pahit.\n4. Konsumsi ½ hingga 1 gelas setelah makan (maksimal 1 kali sehari, tidak untuk jangka panjang terus-menerus)."
      },
      {
        id_pangan: 16,
        nama_olahan: "Teh Kombinasi Sambiloto & Jahe Hangat",
        bahan_takaran: "• 5 lembar daun sambiloto segar\n• 15 gram jahe segar, memarkan\n• 1 batang serai, memarkan\n• 350 ml air bersih\n• 1 sendok makan madu murni",
        cara_pengolahan: "1. Rebus air bersama jahe memar dan serai selama 7 menit hingga harum.\n2. Masukkan daun sambiloto, lanjutkan perebusan selama 5 menit dengan api kecil.\n3. Saring ke dalam gelas saji, tunggu hangat lalu campurkan madu.\n4. Minum hangat setelah makan saat daya tahan tubuh terasa menurun."
      }
    ]
  },
  {
    id_tanaman: 9,
    kode_kelas: "kumis_kucing",
    nama_lokal: "Kumis Kucing",
    nama_ilmiah: "Orthosiphon aristatus",
    senyawa_aktif: "Sinensetin, Eupatorin, Asam Rosmarinat, Ortosifonin Glikosida, Kalium",
    kontraindikasi: "Hindari konsumsi tanpa konsultasi medis bagi penderita gagal ginjal kronis, edema akibat gangguan jantung/ginjal, atau pengguna obat diuretik resep. Imbangi konsumsi dengan asupan air putih yang cukup.",
    kategori_utama: "Antioksidan",
    bagian_digunakan: "Daun & Pucuk",
    asset_gambar: "assets/images/herbs/kumis_kucing.jpg",
    deskripsi_singkat: "Tanaman obat berbunga putih keunguan menyerupai kumis kucing, kaya flavonoid sinensetin dan asam rosmarinat untuk kesehatan ginjal dan antioksidan.",
    manfaat: [
      { kategori: "Antioksidan", deskripsi: "Kandungan sinensetin dan asam rosmarinat berperan aktif menangkal radikal bebas dan menjaga kesehatan pembuluh darah." },
      { kategori: "Antiinflamasi", deskripsi: "Membantu meredakan peradangan ringan pada saluran kemih serta nyeri sendi terkait penumpukan asam urat." },
      { kategori: "Pencernaan", deskripsi: "Mendukung keseimbangan cairan tubuh dan pembuangan sisa metabolisme secara alami (efek diuretik ringan)." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 17,
        nama_olahan: "Teh Herbal Daun Kumis Kucing",
        bahan_takaran: "• 10 gram daun kumis kucing segar (atau 1 sendok teh daun kering)\n• 300 ml air bersih\n• 1 sendok teh madu murni (opsional)",
        cara_pengolahan: "1. Cuci bersih daun kumis kucing segar di bawah air mengalir.\n2. Seduh daun dengan 300 ml air panas (±90°C) atau rebus ringan selama 5–7 menit.\n3. Saring ke dalam cangkir dan biarkan hangat.\n4. Minum 1 cangkir pada pagi atau siang hari (hindari menjelang tidur karena sifat diuretik ringan) disertai minum air putih cukup."
      },
      {
        id_pangan: 18,
        nama_olahan: "Infusi Detoks Kumis Kucing & Serai",
        bahan_takaran: "• 8 gram daun kumis kucing segar\n• 1 batang serai segar, memarkan\n• 2 iris tipis lemon\n• 400 ml air bersih",
        cara_pengolahan: "1. Rebus air bersama batang serai memar selama 5 menit.\n2. Matikan kompor, masukkan daun kumis kucing, tutup panci dan diamkan (infusi) selama 7 menit.\n3. Saring ke gelas saji lalu tambahkan irisan lemon segar.\n4. Nikmati hangat atau dingin sebagai minuman fungsional penyegar harian."
      }
    ]
  },
  {
    id_tanaman: 10,
    kode_kelas: "pegagan",
    nama_lokal: "Pegagan",
    nama_ilmiah: "Centella asiatica",
    senyawa_aktif: "Asiatikosida, Madekasosida, Asam Asiatik, Asam Madekasik (Triterpenoid), Flavonoid",
    kontraindikasi: "Tidak disarankan dikonsumsi terus-menerus lebih dari 6 minggu tanpa jeda; konsultasikan kepada dokter bagi penderita penyakit hati kronis, ibu hamil, atau pasien yang mengonsumsi obat penenang (sedatif).",
    kategori_utama: "Antioksidan",
    bagian_digunakan: "Daun & Herba",
    asset_gambar: "assets/images/herbs/pegagan.jpg",
    deskripsi_singkat: "Herba merambat berdaun bulat menyerupai kipas yang kaya triterpenoid asiatikosida untuk mendukung sirkulasi darah, kognisi, dan regenerasi sel.",
    manfaat: [
      { kategori: "Antioksidan", deskripsi: "Triterpenoid asiatikosida dan madekasosida melindungi sel saraf serta mempercepat regenerasi kolagen kulit." },
      { kategori: "Antiinflamasi", deskripsi: "Membantu menekan peradangan jaringan dan mendukung kelancaran sirkulasi mikro pembuluh darah." },
      { kategori: "Pencernaan", deskripsi: "Secara tradisional dimanfaatkan untuk menenangkan gangguan lambung ringan dan membantu penyembuhan mukosa." }
    ],
    pangan_fungsional: [
      {
        id_pangan: 19,
        nama_olahan: "Jus Segar Pegagan Madu Apel",
        bahan_takaran: "• 20 gram daun pegagan segar, cuci bersih dengan air mengalir\n• ½ buah apel hijau atau pir, potong dadu\n• 200 ml air matang dingin\n• 1 sendok makan madu murni\n• 1 sendok teh air perasan jeruk nipis",
        cara_pengolahan: "1. Pastikan daun pegagan dicuci bersih dan direndam sebentar dalam air garam tipis lalu bilas air matang.\n2. Masukkan daun pegagan, potongan apel, dan 200 ml air matang ke dalam blender.\n3. Proses hingga halus, saring bila menginginkan tekstur yang lebih ringan.\n4. Tambahkan madu dan jeruk nipis, aduk rata, dan nikmati segera."
      },
      {
        id_pangan: 20,
        nama_olahan: "Teh Herbal Daun Pegagan Kering",
        bahan_takaran: "• 1 sendok teh (3 gram) daun pegagan kering (atau 10 lembar daun segar)\n• 250 ml air panas suhu ±85°C\n• 1 sendok teh madu murni\n• 2 lembar daun mint segar (opsional)",
        cara_pengolahan: "1. Masukkan daun pegagan dan daun mint ke dalam teko atau cangkir tahan panas.\n2. Tuangkan 250 ml air panas (±85°C), tutup rapat dan diamkan selama 5–8 menit.\n3. Saring teh ke cangkir saji dan tambahkan madu murni sesuai selera.\n4. Minum hangat 1 cangkir per hari pada pagi atau sore hari untuk membantu fokus dan relaksasi."
      }
    ]
  }
];
