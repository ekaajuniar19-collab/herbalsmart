// HerbalSmart v3 Knowledge Base — 30 Tanaman Herbal, 90+ Resep Inti & 10.080 Kombinasi Pangan Fungsional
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
  "kemangi",
  "lidah_buaya",
  "serai",
  "daun_pandan",
  "daun_salam",
  "daun_mint",
  "daun_jambu_biji",
  "daun_sirsak",
  "daun_pepaya",
  "seledri",
  "jeruk_nipis",
  "daun_jeruk_purut",
  "bunga_telang",
  "rosella",
  "binahong",
  "meniran",
  "daun_katuk",
  "daun_beluntas",
  "bawang_putih",
  "bawang_merah",
  "bukan_herbal"
];

window.CLASS_DISPLAY_NAMES = {
  "kunyit": "Kunyit",
  "jahe": "Jahe / Jahe Merah",
  "temulawak": "Temulawak",
  "kencur": "Kencur",
  "lengkuas": "Lengkuas",
  "daun_kelor": "Daun Kelor",
  "daun_sirih": "Daun Sirih",
  "sambiloto": "Sambiloto",
  "kumis_kucing": "Kumis Kucing",
  "pegagan": "Pegagan",
  "kemangi": "Daun Kemangi",
  "lidah_buaya": "Lidah Buaya",
  "serai": "Serai / Sereh",
  "daun_pandan": "Daun Pandan",
  "daun_salam": "Daun Salam",
  "daun_mint": "Daun Mint",
  "daun_jambu_biji": "Daun Jambu Biji",
  "daun_sirsak": "Daun Sirsak",
  "daun_pepaya": "Daun Pepaya",
  "seledri": "Daun Seledri",
  "jeruk_nipis": "Jeruk Nipis",
  "daun_jeruk_purut": "Daun Jeruk Purut",
  "bunga_telang": "Bunga Telang",
  "rosella": "Bunga Rosella",
  "binahong": "Daun Binahong",
  "meniran": "Meniran",
  "daun_katuk": "Daun Katuk",
  "daun_beluntas": "Daun Beluntas",
  "bawang_putih": "Bawang Putih",
  "bawang_merah": "Bawang Merah",
  "bukan_herbal": "Bukan Herbal"
};

window.HERBAL_CONFIG = {
  apkDownloadUrl: "https://drive.google.com/file/d/1dddYjHJ7TNW4rb33hbaOgf0rTqq7E9cB/view?usp=drivesdk",
  apkDirectDownloadUrl: "https://drive.google.com/uc?export=download&id=1dddYjHJ7TNW4rb33hbaOgf0rTqq7E9cB",
  apkFileName: "HerbalSmart-release.apk",
  apkSizeText: "34,6 MB",
  modelPath: "assets/models/herbalsmart_mobilenetv2.onnx?v=9",
  confidenceThreshold: 0.50,
  softConfidenceThreshold: 0.40,
  nonHerbRejectThreshold: 0.35,
  totalComboRecommendations: 10080
};

window.COMBO_MATRIX = {
  "formats": [
    {
      "id": "teh",
      "nama": "Teh Seduhan Hangat",
      "suhu": "Air panas 85–90°C, seduh 5–7 menit",
      "porsi": "250 ml"
    },
    {
      "id": "jamu",
      "nama": "Jamu Rebusan Tradisional",
      "suhu": "Rebus api kecil 10–15 menit lalu saring",
      "porsi": "200 ml"
    },
    {
      "id": "infused",
      "nama": "Infused Water Segar",
      "suhu": "Rendam air dingin 2–3 jam di kulkas",
      "porsi": "500 ml"
    },
    {
      "id": "smoothie",
      "nama": "Smoothie Fungsional",
      "suhu": "Blender halus dengan cairan sehat",
      "porsi": "300 ml"
    },
    {
      "id": "sup",
      "nama": "Sup / Kaldu Rempah",
      "suhu": "Didihkan bersama kaldu sayur rendah garam",
      "porsi": "350 ml"
    },
    {
      "id": "puding",
      "nama": "Puding / Olahan Sehat",
      "suhu": "Campur sari herbal dengan agar-agar alami",
      "porsi": "150 g"
    }
  ],
  "targets": [
    {
      "id": "Imunitas",
      "fokus": "Penguatan daya tahan tubuh harian"
    },
    {
      "id": "Antioksidan",
      "fokus": "Penangkal radikal bebas & regenerasi sel"
    },
    {
      "id": "Antiinflamasi",
      "fokus": "Pereda pegal & peradangan ringan"
    },
    {
      "id": "Pencernaan",
      "fokus": "Kenyamanan lambung & mikrobiota usus"
    },
    {
      "id": "Hepatoprotektor",
      "fokus": "Dukungan kesehatan & detoks alami hati"
    },
    {
      "id": "Pernapasan",
      "fokus": "Pelega tenggorokan & saluran napas"
    },
    {
      "id": "Relaksasi",
      "fokus": "Ketenangan saraf & kualitas istirahat"
    },
    {
      "id": "Metabolisme",
      "fokus": "Stabilitas gula darah, lipid & energi"
    }
  ],
  "boosters": [
    {
      "id": "madu",
      "nama": "Madu Murni (1 sdm)",
      "peran": "Pemanis alami kaya enzim & antibakteri"
    },
    {
      "id": "lemon",
      "nama": "Perasan Lemon / Jeruk Nipis (1 sdt)",
      "peran": "Tambahan vitamin C & penyerapan antioksidan"
    },
    {
      "id": "serai",
      "nama": "Batang Serai Memar (1 btg)",
      "peran": "Aroma segar & dukungan relaksasi"
    },
    {
      "id": "kayumanis",
      "nama": "Kayu Manis (2 cm)",
      "peran": "Aroma hangat & stabilitas glukosa"
    },
    {
      "id": "gulaaren",
      "nama": "Gula Aren Organik (1 sdm)",
      "peran": "Indeks glikemik lebih rendah & mineral alami"
    },
    {
      "id": "pandan",
      "nama": "Daun Pandan (1 lbr)",
      "peran": "Pengharum alami & efek menenangkan"
    },
    {
      "id": "oat",
      "nama": "Susu Oat / Air Kelapa (200 ml)",
      "peran": "Hidrasi elektrolit & serat larut sehat"
    }
  ],
  "total": 10080
};

window.HERBAL_DB = [
  {
    "id_tanaman": 1,
    "kode_kelas": "kunyit",
    "nama_lokal": "Kunyit",
    "nama_ilmiah": "Curcuma longa",
    "senyawa_aktif": "Kurkuminoid (Kurkumin, Demetoksikurkumin), Minyak Atsiri (Turmeron, Zingiberen)",
    "kontraindikasi": "Hindari konsumsi dosis tinggi pada penderita batu empedu, penyumbatan saluran empedu, atau pengguna obat pengencer darah (antikoagulan). Batas aman harian: 1–3 g rimpang kering atau 5–10 g rimpang segar.",
    "kategori_utama": "Antiinflamasi",
    "bagian_digunakan": "Rimpang",
    "asset_gambar": "assets/images/herbs/kunyit.jpg?v=5",
    "deskripsi_singkat": "Rimpang kuning jingga cerah kaya kurkumin sebagai agen antiinflamasi dan antioksidan alami.",
    "manfaat": [
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Menghambat enzim inflamasi (COX-2 dan NF-kB) untuk meredakan nyeri sendi dan peradangan ringan."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Menangkal radikal bebas dan melindungi sel tubuh dari stres oksidatif."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Membantu meredakan gangguan lambung ringan, kembung, dan menjaga kesehatan mukosa pencernaan."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 1,
        "nama_olahan": "Jamu Kunyit Asam Segar",
        "bahan_takaran": "• 100 g kunyit segar\n• 30 g asam jawa\n• 60 g gula aren\n• 750 ml air matang\n• Sejumput garam",
        "cara_pengolahan": "1. Parut/blender kunyit dengan 150 ml air lalu peras sarinya.\n2. Rebus sisa air bersama asam jawa dan gula aren hingga larut.\n3. Masukkan sari kunyit dan garam, masak api kecil 5 menit.\n4. Saring dan sajikan hangat atau dingin (150–200 ml/hari)."
      },
      {
        "id_pangan": 2,
        "nama_olahan": "Golden Milk Kunyit Madu Hangat",
        "bahan_takaran": "• 1 sdt kunyit parut\n• 250 ml susu rendah lemak/oat\n• ¼ sdt lada hitam\n• 1 batang kecil kayu manis\n• 1 sdm madu murni",
        "cara_pengolahan": "1. Panaskan susu bersama kunyit, kayu manis, dan lada hitam dengan api kecil 5–7 menit.\n2. Saring ke cangkir, tunggu hangat (±50°C), tambahkan madu murni.\n3. Konsumsi 1 cangkir sore atau malam hari."
      },
      {
        "id_pangan": 3,
        "nama_olahan": "Infused Shot Kunyit Jahe Lemon",
        "bahan_takaran": "• 25 g kunyit segar\n• 15 g jahe segar\n• ½ buah lemon\n• 150 ml air matang\n• 1 sdt madu",
        "cara_pengolahan": "1. Blender kunyit, jahe, dan air matang lalu saring.\n2. Tambahkan perasan lemon dan madu.\n3. Minum 1 shot pagi hari setelah sarapan."
      }
    ]
  },
  {
    "id_tanaman": 2,
    "kode_kelas": "jahe",
    "nama_lokal": "Jahe / Jahe Merah",
    "nama_ilmiah": "Zingiber officinale",
    "senyawa_aktif": "Gingerol, Shogaol, Zingeron, Minyak Atsiri (Zingiberen, Cineol)",
    "kontraindikasi": "Batasi konsumsi maksimal 4 g jahe segar/hari pada penderita tukak lambung akut, GERD berat, serta pengguna antikoagulan.",
    "kategori_utama": "Imunitas",
    "bagian_digunakan": "Rimpang",
    "asset_gambar": "assets/images/herbs/jahe.jpg?v=5",
    "deskripsi_singkat": "Rimpang aromatik pedas hangat yang efektif meningkatkan imunitas tubuh dan meredakan mual serta masuk angin.",
    "manfaat": [
      {
        "kategori": "Imunitas",
        "deskripsi": "Bersifat imunomodulator yang meningkatkan respon sel imun dalam melawan infeksi saluran pernapasan ringan."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Mempercepat pengosongan lambung, mengurangi mual, kembung, dan menjaga kenyamanan saluran cerna."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Senyawa gingerol dan shogaol membantu meredakan pegal otot serta nyeri sendi."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 4,
        "nama_olahan": "Wedang Jahe Merah Serai Madu",
        "bahan_takaran": "• 40 g jahe segar memar\n• 2 batang serai memar\n• 1 lembar daun pandan\n• 400 ml air\n• 1–2 sdm madu",
        "cara_pengolahan": "1. Bakar ringan jahe 1 menit, kupas, lalu memarkan.\n2. Rebus bersama serai dan pandan 10–15 menit.\n3. Saring, tunggu hangat, tambahkan madu."
      },
      {
        "id_pangan": 5,
        "nama_olahan": "Bandrek Jahe Rempah Gula Aren",
        "bahan_takaran": "• 50 g jahe memar\n• 50 g gula aren sisir\n• 3 cengkeh & 3 cm kayu manis\n• 500 ml air",
        "cara_pengolahan": "1. Didihkan air bersama jahe, cengkeh, dan kayu manis 10 menit.\n2. Masukkan gula aren, aduk hingga larut.\n3. Saring dan sajikan hangat."
      },
      {
        "id_pangan": 6,
        "nama_olahan": "Teh Jahe Lemon Pelega Tenggorokan",
        "bahan_takaran": "• 20 g jahe iris tipis\n• 300 ml air\n• 1 sdm air lemon\n• 1 sdm madu",
        "cara_pengolahan": "1. Rebus irisan jahe dalam 300 ml air 8 menit.\n2. Saring ke gelas hangat, tambahkan lemon dan madu."
      }
    ]
  },
  {
    "id_tanaman": 3,
    "kode_kelas": "temulawak",
    "nama_lokal": "Temulawak",
    "nama_ilmiah": "Curcuma xanthorrhiza",
    "senyawa_aktif": "Kurkuminoid & Xanthorrhizol, Minyak Atsiri (Felandren, Kamfer, Turmerol)",
    "kontraindikasi": "Tidak dianjurkan bagi penderita obstruksi saluran empedu atau batu empedu aktif. Konsultasikan ke dokter bagi ibu hamil.",
    "kategori_utama": "Hepatoprotektor",
    "bagian_digunakan": "Rimpang",
    "asset_gambar": "assets/images/herbs/temulawak.jpg?v=5",
    "deskripsi_singkat": "Rimpang khas Nusantara beraroma tajam sebagai pelindung fungsi hati (hepatoprotektor) dan penambah nafsu makan.",
    "manfaat": [
      {
        "kategori": "Hepatoprotektor",
        "deskripsi": "Melindungi sel hepatosit hati dari kerusakan toksin dan mendukung detoksifikasi alami hati."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Merangsang sekresi empedu sehingga memperbaiki metabolisme lemak dan nafsu makan."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Xanthorrhizol dan kurkuminoid menekan respon peradangan kronis."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 7,
        "nama_olahan": "Wedang Temulawak Madu Hangat",
        "bahan_takaran": "• 30 g temulawak kupas iris tipis\n• 1 batang serai memar\n• 400 ml air\n• 1–2 sdm madu",
        "cara_pengolahan": "1. Rebus irisan temulawak dan serai dalam 400 ml air 15 menit api kecil.\n2. Saring ke gelas hangat lalu tambahkan madu."
      },
      {
        "id_pangan": 8,
        "nama_olahan": "Puding Sari Temulawak Jeruk Nipis",
        "bahan_takaran": "• 150 ml sari temulawak\n• 7 g agar-agar bening\n• 550 ml air\n• 60 g gula batu\n• 2 sdm air jeruk nipis",
        "cara_pengolahan": "1. Masak agar-agar, gula batu, dan air hingga mendidih.\n2. Masukkan sari temulawak, aduk 2 menit lalu matikan api.\n3. Setelah hangat tambahkan jeruk nipis, cetak dan dinginkan."
      },
      {
        "id_pangan": 9,
        "nama_olahan": "Jamu Temulawak Kunyit Asam",
        "bahan_takaran": "• 25 g temulawak\n• 25 g kunyit\n• 20 g asam jawa\n• 500 ml air\n• 40 g gula aren",
        "cara_pengolahan": "1. Rebus irisan temulawak, kunyit, asam jawa, dan gula aren 15 menit.\n2. Saring dan konsumsi hangat 1 gelas/hari."
      }
    ]
  },
  {
    "id_tanaman": 4,
    "kode_kelas": "kencur",
    "nama_lokal": "Kencur",
    "nama_ilmiah": "Kaempferia galanga",
    "senyawa_aktif": "Etil p-metoksisinamat (EPMS), Sineol, Borneol, Kamphena, Flavonoid",
    "kontraindikasi": "Konsumsi berlebihan dapat menyebabkan rasa hangat berlebih di lambung; hindari dosis pekat saat perut kosong pada maag berat.",
    "kategori_utama": "Pencernaan",
    "bagian_digunakan": "Rimpang",
    "asset_gambar": "assets/images/herbs/kencur.jpg?v=5",
    "deskripsi_singkat": "Rimpang kecil berdaging putih beraroma segar khas, bermanfaat melegakan tenggorokan, meredakan batuk, dan menambah stamina.",
    "manfaat": [
      {
        "kategori": "Pencernaan",
        "deskripsi": "Meredakan perut kembung, masuk angin, dan menjaga kenyamanan saluran cerna."
      },
      {
        "kategori": "Pernapasan",
        "deskripsi": "Senyawa EPMS melegakan tenggorokan dan membantu meredakan batuk berdahak ringan."
      },
      {
        "kategori": "Imunitas",
        "deskripsi": "Membantu pemulihan kelelahan fisik dan menjaga stamina harian."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 10,
        "nama_olahan": "Jamu Beras Kencur Tradisional",
        "bahan_takaran": "• 50 g kencur segar\n• 50 g beras rendam 3 jam\n• 15 g jahe\n• 50 g gula merah & 1 sdm asam jawa\n• 600 ml air",
        "cara_pengolahan": "1. Haluskan beras, kencur, dan jahe dengan sedikit air.\n2. Campurkan ke air rebusan gula merah dan asam jawa.\n3. Saring halus dan sajikan."
      },
      {
        "id_pangan": 11,
        "nama_olahan": "Permen Pelega Tenggorokan Kencur Madu",
        "bahan_takaran": "• 40 ml sari kencur\n• 100 g gula batu halus\n• 2 sdm madu\n• 1 sdm air lemon",
        "cara_pengolahan": "1. Masak semua bahan dengan api sangat kecil hingga mengental (soft-crack).\n2. Teteskan kecil di kertas baking, biarkan mengeras."
      },
      {
        "id_pangan": 12,
        "nama_olahan": "Wedang Kencur Hangat Madu",
        "bahan_takaran": "• 20 g kencur memar\n• 300 ml air\n• 1 sdm madu\n• Sejumput garam",
        "cara_pengolahan": "1. Rebus kencur dalam 300 ml air 10 menit.\n2. Saring, tunggu hangat, tambahkan madu."
      }
    ]
  },
  {
    "id_tanaman": 5,
    "kode_kelas": "lengkuas",
    "nama_lokal": "Lengkuas",
    "nama_ilmiah": "Alpinia galanga",
    "senyawa_aktif": "Galangin, Eugenol, Kaempferol, 1'-Asetoksikavikol Asetat (ACA), Minyak Atsiri",
    "kontraindikasi": "Hindari ekstrak berkonsentrasi tinggi pada penderita tukak lambung aktif atau ibu hamil tanpa pengawasan medis.",
    "kategori_utama": "Antioksidan",
    "bagian_digunakan": "Rimpang",
    "asset_gambar": "assets/images/herbs/lengkuas.jpg?v=5",
    "deskripsi_singkat": "Rimpang berserat harum kaya flavonoid galangin sebagai antioksidan, antimikroba, dan pereda peradangan.",
    "manfaat": [
      {
        "kategori": "Antioksidan",
        "deskripsi": "Polifenol galangin dan kaempferol melindungi sel tubuh dari stres oksidatif."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Membantu meredakan nyeri sendi ringan serta menekan mediator peradangan."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Mengatasi rasa begah dan membantu menghambat mikroba patogen usus."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 13,
        "nama_olahan": "Infused Tea Lengkuas Lemon Hangat",
        "bahan_takaran": "• 25 g lengkuas muda iris tipis\n• 350 ml air\n• 1 sdm air lemon\n• 1 sdm madu\n• 2 cm kayu manis",
        "cara_pengolahan": "1. Rebus air bersama lengkuas dan kayu manis 12 menit.\n2. Saring, tunggu hangat, tambahkan lemon dan madu."
      },
      {
        "id_pangan": 14,
        "nama_olahan": "Kaldu Rempah Lengkuas Antioksidan",
        "bahan_takaran": "• 30 g lengkuas memar\n• 2 serai, 3 daun salam, 3 bawang putih\n• 1 L kaldu sayur\n• 100 g wortel & jamur",
        "cara_pengolahan": "1. Didihkan kaldu bersama rempah 15 menit.\n2. Masukkan wortel dan jamur hingga empuk, sajikan hangat."
      },
      {
        "id_pangan": 15,
        "nama_olahan": "Sup Bening Ayam Lengkuas Jahe",
        "bahan_takaran": "• 20 g lengkuas memar\n• 15 g jahe\n• 200 g dada ayam\n• 800 ml air & sayuran",
        "cara_pengolahan": "1. Rebus ayam dengan lengkuas dan jahe hingga harum.\n2. Tambahkan sayuran, bumbui ringan, santap hangat."
      }
    ]
  },
  {
    "id_tanaman": 6,
    "kode_kelas": "daun_kelor",
    "nama_lokal": "Daun Kelor",
    "nama_ilmiah": "Moringa oleifera",
    "senyawa_aktif": "Kuersetin, Asam Klorogenat, Beta-Karoten, Vitamin C, Kalsium, Zat Besi, Isotiosianat",
    "kontraindikasi": "Hindari konsumsi akar/kulit batang kelor. Pantau gula darah & tekanan darah bila mengonsumsi obat diabetes/hipertensi.",
    "kategori_utama": "Imunitas",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/daun_kelor.jpg?v=5",
    "deskripsi_singkat": "Superfood lokal bergizi tinggi yang kaya vitamin, mineral esensial, serta antioksidan kuat kuersetin untuk daya tahan tubuh.",
    "manfaat": [
      {
        "kategori": "Imunitas",
        "deskripsi": "Vitamin C, beta-karoten, dan mineral mikro memperkuat sistem kekebalan tubuh."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Kuersetin dan asam klorogenat menangkal radikal bebas serta membantu stabilitas gula darah."
      },
      {
        "kategori": "Metabolisme",
        "deskripsi": "Mendukung kebutuhan zat besi, kalsium, dan energi seluler harian."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 16,
        "nama_olahan": "Teh Herbal Daun Kelor Madu",
        "bahan_takaran": "• 1 sdt kelor kering (atau 15 g segar)\n• 250 ml air panas 85°C\n• 1 sdm madu",
        "cara_pengolahan": "1. Seduh daun kelor dengan air ±85°C selama 5–7 menit.\n2. Saring dan tambahkan madu murni."
      },
      {
        "id_pangan": 17,
        "nama_olahan": "Smoothie Hijau Daun Kelor Pisang",
        "bahan_takaran": "• 15 g daun kelor muda\n• 1 pisang matang\n• 200 ml susu rendah lemak/yogurt\n• 1 sdt madu",
        "cara_pengolahan": "1. Blender daun kelor dan susu 30 detik.\n2. Tambahkan pisang dan madu, blender hingga halus."
      },
      {
        "id_pangan": 18,
        "nama_olahan": "Sayur Bening Daun Kelor Jagung Manis",
        "bahan_takaran": "• 100 g daun kelor\n• 1 jagung manis pipil\n• 3 bawang merah, 1 temu kunci\n• 800 ml air",
        "cara_pengolahan": "1. Didihkan air, bawang merah, temu kunci, dan jagung.\n2. Masukkan daun kelor 2 menit terakhir agar nutrisi terjaga."
      }
    ]
  },
  {
    "id_tanaman": 7,
    "kode_kelas": "daun_sirih",
    "nama_lokal": "Daun Sirih",
    "nama_ilmiah": "Piper betle",
    "senyawa_aktif": "Kavikol, Eugenol, Alilpirokatekol, Tanin, Flavonoid, Minyak Atsiri",
    "kontraindikasi": "Gunakan wajar (maksimal 3–5 lembar/hari untuk seduhan). Hindari mengunyah bersama pinang/tembakau.",
    "kategori_utama": "Antioksidan",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/daun_sirih.jpg?v=5",
    "deskripsi_singkat": "Daun berbentuk hati beraroma khas kaya kavikol dan eugenol sebagai antiseptik alami, antioksidan, dan pelindung pencernaan.",
    "manfaat": [
      {
        "kategori": "Antioksidan",
        "deskripsi": "Eugenol dan alilpirokatekol melindungi jaringan dari stres oksidatif serta menjaga kesehatan mulut."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Menjaga keseimbangan mikroflora usus dan meredakan gangguan pencernaan ringan."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Ekstrak daun sirih membantu menekan peradangan ringan serta bersifat antibakteri alami."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 19,
        "nama_olahan": "Seduhan Herbal Daun Sirih Kayu Manis",
        "bahan_takaran": "• 3 lembar daun sirih hijau\n• 3 cm kayu manis\n• 400 ml air\n• 1 sdm madu",
        "cara_pengolahan": "1. Rebus daun sirih sobek dan kayu manis 10 menit api kecil.\n2. Saring, tunggu hangat, tambahkan madu."
      },
      {
        "id_pangan": 20,
        "nama_olahan": "Minuman Segar Sirih Jeruk Nipis Madu",
        "bahan_takaran": "• 3 lembar daun sirih\n• 350 ml air\n• 1 sdm jeruk nipis\n• 1 sdm madu\n• 1 iris jahe",
        "cara_pengolahan": "1. Rebus daun sirih dan jahe 8–10 menit.\n2. Saring, dinginkan hangat kuku, tambahkan jeruk nipis dan madu."
      },
      {
        "id_pangan": 21,
        "nama_olahan": "Teh Sirih Serai Hangat",
        "bahan_takaran": "• 3 lembar daun sirih\n• 1 batang serai memar\n• 350 ml air\n• 1 sdt madu",
        "cara_pengolahan": "1. Rebus serai 5 menit, masukkan sirih 5 menit.\n2. Saring dan sajikan hangat."
      }
    ]
  },
  {
    "id_tanaman": 8,
    "kode_kelas": "sambiloto",
    "nama_lokal": "Sambiloto",
    "nama_ilmiah": "Andrographis paniculata",
    "senyawa_aktif": "Andrografolid, Neoandrografolid, Deoksiandrografolid, Flavonoid",
    "kontraindikasi": "TIDAK dianjurkan bagi ibu hamil, menyusui, penderita hipotensi, atau pengguna imunosupresan/antikoagulan. Konsumsi setelah makan.",
    "kategori_utama": "Imunitas",
    "bagian_digunakan": "Daun & Herba",
    "asset_gambar": "assets/images/herbs/sambiloto.jpg?v=5",
    "deskripsi_singkat": "Herba tropis berasa pahit khas ('King of Bitters') dengan andrografolid kuat untuk imunitas dan perlindungan hati.",
    "manfaat": [
      {
        "kategori": "Imunitas",
        "deskripsi": "Andrografolid menstimulasi aktivitas sel imun untuk membantu meredakan gejala flu dan ISPA ringan."
      },
      {
        "kategori": "Hepatoprotektor",
        "deskripsi": "Melindungi sel hati dari stres oksidatif dan mendukung fungsi detoksifikasi hati."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Menghambat sitokin pro-inflamasi untuk membantu meredakan demam ringan."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 22,
        "nama_olahan": "Seduhan Pahitan Sambiloto Madu Hutan",
        "bahan_takaran": "• 5–7 lembar daun sambiloto\n• 300 ml air\n• 1–2 sdm madu hutan\n• 1 sdt jeruk nipis",
        "cara_pengolahan": "1. Rebus daun sambiloto hingga tersisa ±200 ml.\n2. Saring, tunggu hangat, tambahkan madu dan jeruk nipis. Minum setelah makan."
      },
      {
        "id_pangan": 23,
        "nama_olahan": "Teh Kombinasi Sambiloto & Jahe Hangat",
        "bahan_takaran": "• 5 lembar sambiloto\n• 15 g jahe memar\n• 1 serai memar\n• 350 ml air\n• 1 sdm madu",
        "cara_pengolahan": "1. Rebus jahe dan serai 7 menit.\n2. Masukkan sambiloto 5 menit, saring, tambahkan madu."
      },
      {
        "id_pangan": 24,
        "nama_olahan": "Jamu Pahitan Sambiloto Temulawak",
        "bahan_takaran": "• 5 lembar sambiloto\n• 20 g temulawak iris\n• 400 ml air\n• 1 sdm madu",
        "cara_pengolahan": "1. Rebus temulawak 10 menit lalu masukkan sambiloto 5 menit.\n2. Saring dan konsumsi ½–1 gelas setelah makan."
      }
    ]
  },
  {
    "id_tanaman": 9,
    "kode_kelas": "kumis_kucing",
    "nama_lokal": "Kumis Kucing",
    "nama_ilmiah": "Orthosiphon aristatus",
    "senyawa_aktif": "Sinensetin, Eupatorin, Asam Rosmarinat, Ortosifonin Glikosida, Kalium",
    "kontraindikasi": "Hindari tanpa konsultasi dokter pada gagal ginjal kronis, edema jantung/ginjal, atau pengguna diuretik resep. Perbanyak minum air putih.",
    "kategori_utama": "Antioksidan",
    "bagian_digunakan": "Daun & Pucuk",
    "asset_gambar": "assets/images/herbs/kumis_kucing.jpg?v=5",
    "deskripsi_singkat": "Tanaman obat berbunga putih keunguan menyerupai kumis kucing, kaya sinensetin untuk kesehatan saluran kemih dan antioksidan.",
    "manfaat": [
      {
        "kategori": "Antioksidan",
        "deskripsi": "Sinensetin dan asam rosmarinat menangkal radikal bebas dan menjaga kesehatan pembuluh darah."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Membantu meredakan peradangan ringan saluran kemih dan penumpukan asam urat."
      },
      {
        "kategori": "Metabolisme",
        "deskripsi": "Mendukung keseimbangan cairan tubuh melalui efek diuretik alami ringan."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 25,
        "nama_olahan": "Teh Herbal Daun Kumis Kucing",
        "bahan_takaran": "• 10 g daun kumis kucing segar (atau 1 sdt kering)\n• 300 ml air panas 90°C\n• 1 sdt madu",
        "cara_pengolahan": "1. Seduh daun dengan air panas 5–7 menit.\n2. Saring dan minum pagi/siang hari disertai cukup air putih."
      },
      {
        "id_pangan": 26,
        "nama_olahan": "Infusi Detoks Kumis Kucing & Serai",
        "bahan_takaran": "• 8 g kumis kucing\n• 1 batang serai memar\n• 2 iris lemon\n• 400 ml air",
        "cara_pengolahan": "1. Rebus serai 5 menit, matikan api, masukkan kumis kucing dan tutup 7 menit.\n2. Saring dan beri irisan lemon."
      },
      {
        "id_pangan": 27,
        "nama_olahan": "Teh Kumis Kucing Daun Pandan",
        "bahan_takaran": "• 8 g kumis kucing\n• 1 lembar daun pandan\n• 350 ml air",
        "cara_pengolahan": "1. Rebus pandan 5 menit lalu seduh bersama daun kumis kucing 6 menit.\n2. Saring dan sajikan hangat."
      }
    ]
  },
  {
    "id_tanaman": 10,
    "kode_kelas": "pegagan",
    "nama_lokal": "Pegagan",
    "nama_ilmiah": "Centella asiatica",
    "senyawa_aktif": "Asiatikosida, Madekasosida, Asam Asiatik, Asam Madekasik (Triterpenoid), Flavonoid",
    "kontraindikasi": "Jangan dikonsumsi terus-menerus lebih dari 6 minggu tanpa jeda; konsultasikan ke dokter pada penyakit hati kronis atau ibu hamil.",
    "kategori_utama": "Antioksidan",
    "bagian_digunakan": "Daun & Herba",
    "asset_gambar": "assets/images/herbs/pegagan.jpg?v=5",
    "deskripsi_singkat": "Herba merambat berdaun bulat seperti kipas kaya triterpenoid asiatikosida untuk sirkulasi darah, kognisi, dan regenerasi sel.",
    "manfaat": [
      {
        "kategori": "Antioksidan",
        "deskripsi": "Asiatikosida dan madekasosida melindungi sel saraf serta mendukung regenerasi kolagen kulit."
      },
      {
        "kategori": "Relaksasi",
        "deskripsi": "Membantu ketenangan pikiran, fokus kognitif, dan kualitas istirahat."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Menekan peradangan jaringan dan mendukung kelancaran sirkulasi mikro."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 28,
        "nama_olahan": "Jus Segar Pegagan Madu Apel",
        "bahan_takaran": "• 20 g daun pegagan segar\n• ½ apel hijau\n• 200 ml air dingin\n• 1 sdm madu & 1 sdt jeruk nipis",
        "cara_pengolahan": "1. Cuci bersih pegagan, blender bersama apel dan air hingga halus.\n2. Saring bila perlu, tambahkan madu dan jeruk nipis."
      },
      {
        "id_pangan": 29,
        "nama_olahan": "Teh Herbal Daun Pegagan Kering",
        "bahan_takaran": "• 1 sdt (3 g) pegagan kering\n• 250 ml air panas 85°C\n• 1 sdt madu\n• 2 daun mint",
        "cara_pengolahan": "1. Seduh pegagan dan mint 5–8 menit dalam cangkir tertutup.\n2. Saring dan tambahkan madu."
      },
      {
        "id_pangan": 30,
        "nama_olahan": "Smoothie Pegagan Pisang Oat",
        "bahan_takaran": "• 15 g pegagan segar\n• 1 pisang\n• 2 sdm oat\n• 200 ml susu nabati",
        "cara_pengolahan": "1. Blender seluruh bahan hingga lembut.\n2. Sajikan segera untuk sarapan kaya antioksidan."
      }
    ]
  },
  {
    "id_tanaman": 11,
    "kode_kelas": "kemangi",
    "nama_lokal": "Daun Kemangi",
    "nama_ilmiah": "Ocimum × africanum / Ocimum basilicum",
    "senyawa_aktif": "Eugenol, Linalool, Sitral, Asam Rosmarinat, Orientin, Vicenin, Vitamin A & K",
    "kontraindikasi": "Aman sebagai pangan harian. Konsumsi ekstrak pekat dosis tinggi tidak dianjurkan bagi ibu hamil atau pasien pengguna obat pengencer darah karena kandungan eugenol dan vitamin K.",
    "kategori_utama": "Pencernaan",
    "bagian_digunakan": "Daun & Pucuk",
    "asset_gambar": "assets/images/herbs/kemangi.jpg?v=5",
    "deskripsi_singkat": "Daun herbal aromatik khas Nusantara beraroma segar sitrus-manis yang kaya eugenol dan flavonoid untuk pencernaan, antioksidan, dan relaksasi.",
    "manfaat": [
      {
        "kategori": "Pencernaan",
        "deskripsi": "Minyak atsiri eugenol dan linalool membantu meredakan perut kembung, begah, serta menjaga keseimbangan mikroflora usus."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Flavonoid orientin dan vicenin melindungi sel tubuh dari radikal bebas dan membantu kesegaran napas alami."
      },
      {
        "kategori": "Relaksasi",
        "deskripsi": "Aroma linalool dan sitral membantu mengurangi stres oksidatif ringan dan menenangkan tubuh."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Kandungan eugenol berperan menekan mediator peradangan ringan pada jaringan tubuh."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 31,
        "nama_olahan": "Infused Water Kemangi Lemon Madu",
        "bahan_takaran": "• 1 genggam (15 g) daun kemangi segar, cuci bersih\n• 4 iris tipis lemon segar\n• 500 ml air mineral dingin\n• 1 sdm madu murni (opsional)",
        "cara_pengolahan": "1. Remas ringan daun kemangi agar minyak atsiri aromatiknya keluar.\n2. Masukkan daun kemangi dan irisan lemon ke dalam botol berisi 500 ml air.\n3. Simpan di kulkas 2–3 jam agar meresap, tambahkan madu saat disajikan."
      },
      {
        "id_pangan": 32,
        "nama_olahan": "Teh Herbal Daun Kemangi Hangat",
        "bahan_takaran": "• 12–15 lembar daun kemangi segar\n• 250 ml air panas suhu ±85°C\n• 1 sdt madu murni\n• 1 iris tipis jahe (opsional)",
        "cara_pengolahan": "1. Bilas daun kemangi hingga bersih.\n2. Seduh daun kemangi (dan jahe) dengan air panas ±85°C selama 5–6 menit dalam gelas tertutup.\n3. Saring, tambahkan madu, dan minum hangat di sore hari untuk relaksasi dan pencernaan."
      },
      {
        "id_pangan": 33,
        "nama_olahan": "Smoothie Hijau Kemangi Nanas Segar",
        "bahan_takaran": "• 15 g daun kemangi segar\n• 120 g potongan nanas madu matang\n• 150 ml air kelapa muda atau air dingin\n• 1 sdt air perasan jeruk nipis",
        "cara_pengolahan": "1. Masukkan seluruh bahan ke dalam blender dan haluskan hingga lembut.\n2. Sajikan segera dingin sebagai minuman fungsional penyegar kaya bromelain dan antioksidan."
      },
      {
        "id_pangan": 34,
        "nama_olahan": "Pepes Tahu Kemangi Rendah Lemak",
        "bahan_takaran": "• 200 g tahu putih, haluskan\n• 2 genggam daun kemangi segar\n• 1 butir telur, 2 bawang putih, 3 bawang merah, 1 cm kunyit halus\n• Daun pisang untuk membungkus",
        "cara_pengolahan": "1. Campurkan tahu halus, bumbu halus, telur, dan daun kemangi hingga merata.\n2. Bungkus dengan daun pisang lalu kukus selama 20 menit hingga matang harum.\n3. Sajikan sebagai lauk pangan fungsional tinggi protein dan antioksidan."
      }
    ]
  },
  {
    "id_tanaman": 12,
    "kode_kelas": "lidah_buaya",
    "nama_lokal": "Lidah Buaya",
    "nama_ilmiah": "Aloe vera",
    "senyawa_aktif": "Acemannan (Polisakarida), Aloin (kulit luar), Vitamin A, C, E, Enzim Bradikinase, Asam Amino",
    "kontraindikasi": "WAJIB kupas tuntas kulit hijau dan bilas getah kuning (lateks/aloin) hingga bersih sebelum dikonsumsi karena getah kuning bersifat pencahar kuat dan tidak aman bagi ibu hamil serta penderita gangguan ginjal.",
    "kategori_utama": "Pencernaan",
    "bagian_digunakan": "Gel Daging Daun",
    "asset_gambar": "assets/images/herbs/lidah_buaya.jpg?v=5",
    "deskripsi_singkat": "Tanaman sukulen bergel bening kaya polisakarida acemannan yang menenangkan saluran pencernaan, menghidrasi, dan menjaga kesehatan kulit.",
    "manfaat": [
      {
        "kategori": "Pencernaan",
        "deskripsi": "Gel bening acemannan membantu menenangkan mukosa lambung ringan dan menjaga hidrasi saluran cerna."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Enzim bradikinase dan polisakarida membantu meredakan peradangan ringan serta mendukung penyembuhan jaringan."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Vitamin C, E, dan polifenol membantu menangkal radikal bebas dan menjaga elastisitas kulit."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 35,
        "nama_olahan": "Es Lidah Buaya Pandan Madu",
        "bahan_takaran": "• 150 g daging gel lidah buaya (kupas bersih & rendam air garam 15 menit lalu bilas)\n• 2 lembar daun pandan\n• 400 ml air bersih\n• 2 sdm madu atau gula batu",
        "cara_pengolahan": "1. Potong dadu gel lidah buaya bening, rebus sebentar 3 menit bersama daun pandan lalu tiriskan.\n2. Sajikan dalam air matang dingin/hangat bersama madu dan sedikit perasan jeruk nipis."
      },
      {
        "id_pangan": 36,
        "nama_olahan": "Jus Lidah Buaya Timun Jeruk Nipis",
        "bahan_takaran": "• 80 g gel lidah buaya matang bersih\n• ½ buah mentimun kupas\n• 200 ml air dingin\n• 1 sdm madu & 1 sdm jeruk nipis",
        "cara_pengolahan": "1. Blender seluruh bahan hingga halus dan menyegarkan.\n2. Konsumsi segera sebagai minuman hidrasi fungsional."
      },
      {
        "id_pangan": 37,
        "nama_olahan": "Setup Lidah Buaya Selasih",
        "bahan_takaran": "• 120 g gel lidah buaya rebus\n• 1 sdt biji selasih rendam\n• 300 ml air kelapa muda\n• 1 sdt madu",
        "cara_pengolahan": "1. Campurkan seluruh bahan dalam gelas saji.\n2. Nikmati dingin di siang hari."
      }
    ]
  },
  {
    "id_tanaman": 13,
    "kode_kelas": "serai",
    "nama_lokal": "Serai / Sereh",
    "nama_ilmiah": "Cymbopogon citratus",
    "senyawa_aktif": "Sitral (Geranial & Neral), Geraniol, Sitronelal, Flavonoid, Asam Klorogenat",
    "kontraindikasi": "Aman sebagai rempah dan teh harian (1–2 cangkir/hari). Ibu hamil sebaiknya tidak mengonsumsi ekstrak pekat dalam jumlah berlebihan.",
    "kategori_utama": "Relaksasi",
    "bagian_digunakan": "Batang & Daun",
    "asset_gambar": "assets/images/herbs/serai.jpg?v=5",
    "deskripsi_singkat": "Rumput aromatik beraroma lemon segar yang kaya sitral untuk relaksasi, pencernaan, dan antioksidan harian.",
    "manfaat": [
      {
        "kategori": "Relaksasi",
        "deskripsi": "Aroma sitral dan geraniol membantu menenangkan sistem saraf dan memperbaiki kualitas tidur."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Membantu meredakan perut kembung, kram ringan, dan mual."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Asam klorogenat dan flavonoid membantu melindungi sel serta mendukung metabolisme."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 38,
        "nama_olahan": "Teh Serai Madu Lemon Hangat",
        "bahan_takaran": "• 2 batang serai segar memar\n• 350 ml air\n• 1 sdm air lemon\n• 1 sdm madu",
        "cara_pengolahan": "1. Rebus batang serai dalam 350 ml air selama 10 menit.\n2. Saring ke cangkir hangat, tambahkan lemon dan madu."
      },
      {
        "id_pangan": 39,
        "nama_olahan": "Wedang Serai Pandan Jahe",
        "bahan_takaran": "• 2 batang serai memar\n• 20 g jahe memar\n• 2 lembar pandan\n• 500 ml air & 30 g gula aren",
        "cara_pengolahan": "1. Rebus seluruh bahan 12–15 menit hingga harum.\n2. Saring dan sajikan hangat."
      },
      {
        "id_pangan": 40,
        "nama_olahan": "Infused Water Serai Mint",
        "bahan_takaran": "• 1 batang serai iris serong\n• 8 lembar daun mint\n• 500 ml air dingin",
        "cara_pengolahan": "1. Rendam serai dan mint dalam air dingin 2 jam di kulkas.\n2. Sajikan segar."
      }
    ]
  },
  {
    "id_tanaman": 14,
    "kode_kelas": "daun_pandan",
    "nama_lokal": "Daun Pandan",
    "nama_ilmiah": "Pandanus amaryllifolius",
    "senyawa_aktif": "2-Asetil-1-pirolina, Alkaloid, Flavonoid, Saponin, Tanin, Polifenol",
    "kontraindikasi": "Umumnya sangat aman sebagai bahan pangan. Hindari konsumsi ekstrak pekat berlebihan pada penderita diare aktif.",
    "kategori_utama": "Relaksasi",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/daun_pandan.jpg?v=5",
    "deskripsi_singkat": "Daun aromatik hijau khas Asia Tenggara yang harum alami, membantu relaksasi, meredakan nyeri ringan, dan menyegarkan minuman herbal.",
    "manfaat": [
      {
        "kategori": "Relaksasi",
        "deskripsi": "Aroma khas 2-asetil-1-pirolina membantu meredakan ketegangan saraf dan membuat tubuh rileks."
      },
      {
        "kategori": "Metabolisme",
        "deskripsi": "Senyawa polifenol secara tradisional membantu menjaga kestabilan gula darah setelah makan."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Flavonoid dan tanin membantu melindungi jaringan dari radikal bebas."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 41,
        "nama_olahan": "Teh Pandan Hangat Gula Aren",
        "bahan_takaran": "• 3 lembar daun pandan simpul\n• 400 ml air\n• 1 sdm gula aren atau madu",
        "cara_pengolahan": "1. Rebus daun pandan dalam 400 ml air 10 menit hingga hijau kekuningan dan harum.\n2. Saring, tambahkan gula aren/madu."
      },
      {
        "id_pangan": 42,
        "nama_olahan": "Wedang Pandan Jahe Serai",
        "bahan_takaran": "• 2 lembar pandan\n• 20 g jahe memar\n• 1 batang serai\n• 450 ml air",
        "cara_pengolahan": "1. Rebus seluruh bahan 12 menit, saring, minum hangat."
      },
      {
        "id_pangan": 43,
        "nama_olahan": "Puding Susu Sari Pandan Rendah Gula",
        "bahan_takaran": "• 5 lembar daun pandan (blender & saring 100 ml sarinya)\n• 7 g agar-agar\n• 500 ml susu rendah lemak\n• 40 g gula kelapa",
        "cara_pengolahan": "1. Masak agar-agar, susu, gula, dan sari pandan hingga mendidih.\n2. Tuang ke cetakan dan dinginkan."
      }
    ]
  },
  {
    "id_tanaman": 15,
    "kode_kelas": "daun_salam",
    "nama_lokal": "Daun Salam",
    "nama_ilmiah": "Syzygium polyanthum",
    "senyawa_aktif": "Eugenol, Flavonoid (Kuersetin, Mirisetin), Tanin, Saponin, Minyak Atsiri",
    "kontraindikasi": "Bagi penderita diabetes yang mengonsumsi obat penurun gula darah, pantau kadar glukosa agar tidak turun terlalu rendah.",
    "kategori_utama": "Metabolisme",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/daun_salam.jpg?v=5",
    "deskripsi_singkat": "Daun rempah khas masakan Indonesia yang kaya flavonoid dan tanin untuk membantu menjaga kadar asam urat, kolesterol, dan gula darah.",
    "manfaat": [
      {
        "kategori": "Metabolisme",
        "deskripsi": "Flavonoid daun salam membantu mendukung kestabilan kadar gula darah dan profil lipid."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Secara tradisional dimanfaatkan membantu meredakan keluhan nyeri sendi ringan dan asam urat."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Kandungan kuersetin dan eugenol melindungi sel dari kerusakan oksidatif."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 44,
        "nama_olahan": "Air Rebusan Daun Salam Kayu Manis",
        "bahan_takaran": "• 5 lembar daun salam segar/kering bersih\n• 3 cm kayu manis\n• 500 ml air bersih",
        "cara_pengolahan": "1. Rebus daun salam dan kayu manis dengan api kecil hingga air tersisa ±300 ml.\n2. Saring dan minum ½ gelas 1–2 kali sehari setelah makan."
      },
      {
        "id_pangan": 45,
        "nama_olahan": "Teh Daun Salam Serai Hangat",
        "bahan_takaran": "• 4 lembar daun salam\n• 1 batang serai memar\n• 350 ml air\n• 1 sdt madu",
        "cara_pengolahan": "1. Rebus daun salam dan serai 10 menit.\n2. Saring, tunggu hangat, tambahkan madu."
      },
      {
        "id_pangan": 46,
        "nama_olahan": "Kaldu Sayur Rempah Daun Salam",
        "bahan_takaran": "• 4 lembar daun salam\n• 1 L air kaldu sayur\n• Wortel, brokoli, buncis, bawang putih",
        "cara_pengolahan": "1. Masak kaldu bersama daun salam dan bawang putih hingga harum.\n2. Masukkan sayuran, santap hangat."
      }
    ]
  },
  {
    "id_tanaman": 16,
    "kode_kelas": "daun_mint",
    "nama_lokal": "Daun Mint",
    "nama_ilmiah": "Mentha spicata / Mentha × piperita",
    "senyawa_aktif": "Mentol, Menton, Asam Rosmarinat, Limonena, Flavonoid",
    "kontraindikasi": "Hindari konsumsi berlebihan pada penderita GERD berat karena mentol dapat melemaskan katup kerongkongan bawah.",
    "kategori_utama": "Pernapasan",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/daun_mint.jpg?v=5",
    "deskripsi_singkat": "Daun herbal beraroma dingin segar tinggi mentol yang melegakan napas, menyegarkan pencernaan, dan meningkatkan fokus.",
    "manfaat": [
      {
        "kategori": "Pernapasan",
        "deskripsi": "Mentol memberikan sensasi sejuk yang membantu melegakan saluran pernapasan dan hidung tersumbat."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Membantu meredakan kembung, mual ringan, dan rasa tidak nyaman di perut."
      },
      {
        "kategori": "Relaksasi",
        "deskripsi": "Aroma mentol membantu menyegarkan pikiran dan mengurangi kelelahan ringan."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 47,
        "nama_olahan": "Teh Daun Mint Madu Lemon",
        "bahan_takaran": "• 10–12 lembar daun mint segar\n• 250 ml air panas 85°C\n• 1 sdt madu & 1 iris lemon",
        "cara_pengolahan": "1. Seduh daun mint dalam air panas 5 menit.\n2. Saring dan tambahkan lemon serta madu."
      },
      {
        "id_pangan": 48,
        "nama_olahan": "Infused Water Mint Timun Lemon",
        "bahan_takaran": "• 10 lembar mint\n• 5 iris mentimun\n• 3 iris lemon\n• 600 ml air dingin",
        "cara_pengolahan": "1. Rendam seluruh bahan di kulkas 2 jam, nikmati dingin."
      },
      {
        "id_pangan": 49,
        "nama_olahan": "Smoothie Mint Semangka Segar",
        "bahan_takaran": "• 10 lembar mint\n• 200 g semangka tanpa biji\n• 1 sdt jeruk nipis",
        "cara_pengolahan": "1. Blender seluruh bahan hingga halus, sajikan dingin."
      }
    ]
  },
  {
    "id_tanaman": 17,
    "kode_kelas": "daun_jambu_biji",
    "nama_lokal": "Daun Jambu Biji",
    "nama_ilmiah": "Psidium guajava",
    "senyawa_aktif": "Kuersetin, Tanin, Polifenol, Avikularin, Minyak Atsiri",
    "kontraindikasi": "Hindari konsumsi berlebihan jika sedang mengalami sembelit (konstipasi) karena kandungan tanin bersifat astringen.",
    "kategori_utama": "Pencernaan",
    "bagian_digunakan": "Daun Muda",
    "asset_gambar": "assets/images/herbs/daun_jambu_biji.jpg?v=5",
    "deskripsi_singkat": "Daun herbal kaya tanin dan kuersetin yang terkenal secara tradisional membantu meredakan diare ringan serta menjaga daya tahan tubuh.",
    "manfaat": [
      {
        "kategori": "Pencernaan",
        "deskripsi": "Kuersetin dan tanin membantu mengurangi kontraksi usus berlebih dan meredakan diare ringan."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Polifenol daun jambu biji menangkal radikal bebas dan membantu melindungi sel tubuh."
      },
      {
        "kategori": "Metabolisme",
        "deskripsi": "Ekstrak teh daun jambu biji membantu memperlambat lonjakan gula darah pasca makan."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 50,
        "nama_olahan": "Teh Herbal Daun Jambu Biji Muda",
        "bahan_takaran": "• 5 lembar daun jambu biji muda bersih\n• 350 ml air\n• 1 sdt madu (opsional)",
        "cara_pengolahan": "1. Rebus daun jambu biji dalam 350 ml air 10 menit api kecil.\n2. Saring dan minum hangat 1 cangkir setelah makan."
      },
      {
        "id_pangan": 51,
        "nama_olahan": "Seduhan Daun Jambu Biji & Jahe",
        "bahan_takaran": "• 4 lembar daun jambu biji\n• 10 g jahe iris\n• 350 ml air\n• 1 sdt madu",
        "cara_pengolahan": "1. Rebus jahe dan daun jambu biji 10 menit.\n2. Saring, tunggu hangat, tambahkan madu."
      },
      {
        "id_pangan": 52,
        "nama_olahan": "Teh Daun Jambu Biji Kayu Manis",
        "bahan_takaran": "• 4 lembar daun jambu biji\n• 2 cm kayu manis\n• 350 ml air",
        "cara_pengolahan": "1. Rebus bersama 10 menit, saring, minum hangat."
      }
    ]
  },
  {
    "id_tanaman": 18,
    "kode_kelas": "daun_sirsak",
    "nama_lokal": "Daun Sirsak",
    "nama_ilmiah": "Annona muricata",
    "senyawa_aktif": "Asetogenin Annonaceous, Flavonoid, Tanin, Alkaloid, Fitosterol",
    "kontraindikasi": "Konsumsi dalam takaran wajar dan tidak terus-menerus jangka panjang. Tidak dianjurkan bagi ibu hamil, menyusui, penderita hipotensi, atau gangguan saraf (Parkinson).",
    "kategori_utama": "Antioksidan",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/daun_sirsak.jpg?v=5",
    "deskripsi_singkat": "Daun hijau mengilap khas tanaman sirsak yang kaya flavonoid dan antioksidan untuk membantu meredakan peradangan ringan dan menjaga kesehatan sel.",
    "manfaat": [
      {
        "kategori": "Antioksidan",
        "deskripsi": "Polifenol dan fitosterol membantu melawan radikal bebas dan stres oksidatif seluler."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Membantu meredakan nyeri sendi ringan dan peradangan."
      },
      {
        "kategori": "Relaksasi",
        "deskripsi": "Seduhan hangat daun sirsak secara tradisional dimanfaatkan untuk membantu relaksasi malam hari."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 53,
        "nama_olahan": "Teh Rebusan Daun Sirsak Madu",
        "bahan_takaran": "• 5 lembar daun sirsak tua bersih\n• 500 ml air bersih\n• 1 sdt madu murni",
        "cara_pengolahan": "1. Rebus daun sirsak dengan api kecil hingga air tersisa ±250 ml.\n2. Saring, biarkan hangat, tambahkan madu. Minum maks 1 gelas/hari."
      },
      {
        "id_pangan": 54,
        "nama_olahan": "Seduhan Daun Sirsak Serai",
        "bahan_takaran": "• 4 lembar daun sirsak\n• 1 batang serai memar\n• 450 ml air",
        "cara_pengolahan": "1. Rebus bersama hingga menyusut menjadi ±250 ml.\n2. Saring dan sajikan hangat."
      },
      {
        "id_pangan": 55,
        "nama_olahan": "Teh Daun Sirsak Daun Pandan",
        "bahan_takaran": "• 4 lembar daun sirsak\n• 1 lembar pandan\n• 450 ml air",
        "cara_pengolahan": "1. Rebus 12 menit, saring, nikmati hangat."
      }
    ]
  },
  {
    "id_tanaman": 19,
    "kode_kelas": "daun_pepaya",
    "nama_lokal": "Daun Pepaya",
    "nama_ilmiah": "Carica papaya",
    "senyawa_aktif": "Enzim Papain, Kimopapain, Alkaloid Karpain, Flavonoid, Vitamin A, C, E",
    "kontraindikasi": "TIDAK dianjurkan dalam dosis ekstrak bagi ibu hamil. Konsumsi terukur karena rasa pahit alami.",
    "kategori_utama": "Pencernaan",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/daun_pepaya.jpg?v=5",
    "deskripsi_singkat": "Daun menjari kaya enzim papain dan flavonoid yang mendukung pemecahan protein pencernaan, nafsu makan, dan daya tahan tubuh.",
    "manfaat": [
      {
        "kategori": "Pencernaan",
        "deskripsi": "Enzim papain dan kimopapain membantu mencerna protein serta meringankan rasa kembung."
      },
      {
        "kategori": "Imunitas",
        "deskripsi": "Vitamin C, E, dan flavonoid mendukung pemulihan stamina dan daya tahan tubuh."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Senyawa bioaktif daun pepaya membantu menekan peradangan ringan."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 56,
        "nama_olahan": "Tumis Daun Pepaya Bawang Putih (Tidak Pahit)",
        "bahan_takaran": "• 150 g daun pepaya muda (rebus bersama daun jambu biji/asam jawa lalu peras)\n• 3 bawang putih, 4 bawang merah, sedikit teri/tempe\n• 1 sdm minyak zaitun",
        "cara_pengolahan": "1. Rebus daun pepaya untuk mengurangi pahit, tiriskan dan iris.\n2. Tumis bumbu dan daun pepaya 5 menit, sajikan hangat."
      },
      {
        "id_pangan": 57,
        "nama_olahan": "Jamu Seduhan Daun Pepaya Madu",
        "bahan_takaran": "• 1 lembar daun pepaya muda kecil (haluskan & peras 30 ml sarinya)\n• 100 ml air matang hangat\n• 1 sdm madu murni",
        "cara_pengolahan": "1. Campurkan sari daun pepaya bersih dengan air hangat dan madu.\n2. Konsumsi takaran kecil setelah makan."
      },
      {
        "id_pangan": 58,
        "nama_olahan": "Buntil Daun Pepaya Isi Tahu Kelapa",
        "bahan_takaran": "• 4 lembar daun pepaya rebus\n• 100 g tahu + 3 sdm kelapa parut muda + bumbu kuning",
        "cara_pengolahan": "1. Isi daun pepaya dengan adonan tahu kelapa, ikat, kukus 20 menit."
      }
    ]
  },
  {
    "id_tanaman": 20,
    "kode_kelas": "seledri",
    "nama_lokal": "Daun Seledri",
    "nama_ilmiah": "Apium graveolens",
    "senyawa_aktif": "Apigenin, Luteolin, Phthalide (3-n-butilftalida), Kalium, Vitamin K, Folat",
    "kontraindikasi": "Hindari konsumsi jus dalam jumlah sangat besar bagi penderita tekanan darah rendah atau gagal ginjal kronis yang membatasi kalium.",
    "kategori_utama": "Metabolisme",
    "bagian_digunakan": "Daun & Batang",
    "asset_gambar": "assets/images/herbs/seledri.jpg?v=5",
    "deskripsi_singkat": "Sayuran herbal aromatik kaya apigenin dan phthalide yang membantu menjaga kelenturan pembuluh darah dan tekanan darah sehat.",
    "manfaat": [
      {
        "kategori": "Metabolisme",
        "deskripsi": "Senyawa phthalide dan kalium membantu mendukung kestabilan tekanan darah normal."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Apigenin dan luteolin melindungi sel pembuluh darah dari peradangan oksidatif."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Serat dan kandungan air tinggi mendukung hidrasi dan kelancaran pencernaan."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 59,
        "nama_olahan": "Jus Hijau Seledri Apel Lemon",
        "bahan_takaran": "• 2 batang daun seledri segar\n• 1 buah apel hijau\n• ½ buah mentimun\n• 150 ml air dingin & 1 sdt lemon",
        "cara_pengolahan": "1. Cuci bersih seluruh bahan dan potong kecil.\n2. Blender halus, saring bila suka, segera minum pagi hari."
      },
      {
        "id_pangan": 60,
        "nama_olahan": "Sup Bening Seledri Wortel Bawang Putih",
        "bahan_takaran": "• 3 tangkai seledri\n• 1 wortel, 2 bawang putih geprek\n• 600 ml kaldu rendah garam",
        "cara_pengolahan": "1. Didihkan kaldu dan wortel hingga empuk.\n2. Masukkan seledri 2 menit sebelum diangkat."
      },
      {
        "id_pangan": 61,
        "nama_olahan": "Smoothie Seledri Nanas Mint",
        "bahan_takaran": "• 2 tangkai seledri\n• 100 g nanas\n• 5 daun mint\n• 150 ml air dingin",
        "cara_pengolahan": "1. Blender seluruh bahan hingga lembut dan segar."
      }
    ]
  },
  {
    "id_tanaman": 21,
    "kode_kelas": "jeruk_nipis",
    "nama_lokal": "Jeruk Nipis",
    "nama_ilmiah": "Citrus × aurantiifolia",
    "senyawa_aktif": "Vitamin C (Asam Askorbat), Asam Sitrat, Hesperidin, Limonena, Flavonoid",
    "kontraindikasi": "Hindari minum air perasan murni tanpa pengenceran pada penderita maag/GERD akut agar tidak mengiritasi lambung.",
    "kategori_utama": "Imunitas",
    "bagian_digunakan": "Buah & Sari",
    "asset_gambar": "assets/images/herbs/jeruk_nipis.jpg?v=5",
    "deskripsi_singkat": "Buah sitrus tropis kaya vitamin C dan hesperidin yang menyegarkan, meningkatkan daya tahan tubuh, dan membantu melegakan tenggorokan.",
    "manfaat": [
      {
        "kategori": "Imunitas",
        "deskripsi": "Vitamin C tinggi dan flavonoid hesperidin memperkuat sistem imun harian."
      },
      {
        "kategori": "Pernapasan",
        "deskripsi": "Perasan hangat bersama madu membantu mengencerkan dahak dan melegakan tenggorokan."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Asam sitrat dan limonena membantu menangkal radikal bebas dan penyerapan zat besi."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 62,
        "nama_olahan": "Wedang Jeruk Nipis Madu Hangat",
        "bahan_takaran": "• 1 buah jeruk nipis peras\n• 250 ml air hangat (±50°C)\n• 1 sdm madu murni",
        "cara_pengolahan": "1. Campurkan air perasan jeruk nipis dan madu ke dalam air hangat.\n2. Aduk rata dan minum setelah sarapan."
      },
      {
        "id_pangan": 63,
        "nama_olahan": "Infused Water Jeruk Nipis Kemangi",
        "bahan_takaran": "• 4 iris jeruk nipis\n• 10 lembar daun kemangi\n• 500 ml air dingin",
        "cara_pengolahan": "1. Rendam dalam air dingin 2 jam di kulkas, nikmati segar."
      },
      {
        "id_pangan": 64,
        "nama_olahan": "Wedang Jahe Jeruk Nipis",
        "bahan_takaran": "• 20 g jahe memar\n• ½ jeruk nipis\n• 300 ml air & 1 sdm madu",
        "cara_pengolahan": "1. Rebus jahe 10 menit, saring hangat, tambahkan jeruk nipis dan madu."
      }
    ]
  },
  {
    "id_tanaman": 22,
    "kode_kelas": "daun_jeruk_purut",
    "nama_lokal": "Daun Jeruk Purut",
    "nama_ilmiah": "Citrus hystrix",
    "senyawa_aktif": "Sitronelal, Limonena, Linalool, Flavonoid, Minyak Atsiri",
    "kontraindikasi": "Aman sebagai rempah dan teh herbal ringan. Hindari minyak esensial murni untuk diminum langsung.",
    "kategori_utama": "Relaksasi",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/daun_jeruk_purut.jpg?v=5",
    "deskripsi_singkat": "Daun berlekuk angka 8 khas Nusantara beraroma sitrus kuat, bermanfaat menyegarkan napas, meredakan stres ringan, dan menyedapkan pangan sehat.",
    "manfaat": [
      {
        "kategori": "Relaksasi",
        "deskripsi": "Minyak atsiri sitronelal dan linalool memberi efek aromaterapi yang menyegarkan pikiran."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Membantu meredakan rasa mual dan memperbaiki aroma serta selera makan."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Flavonoid dan limonena membantu melawan radikal bebas dan mikroba mulut."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 65,
        "nama_olahan": "Teh Aromatik Daun Jeruk Purut & Serai",
        "bahan_takaran": "• 4 lembar daun jeruk purut (buang tulang tengah)\n• 1 batang serai memar\n• 350 ml air\n• 1 sdm madu",
        "cara_pengolahan": "1. Rebus serai 6 menit lalu masukkan daun jeruk purut 4 menit.\n2. Saring, tunggu hangat, tambahkan madu."
      },
      {
        "id_pangan": 66,
        "nama_olahan": "Infused Water Daun Jeruk Purut Madu",
        "bahan_takaran": "• 5 lembar daun jeruk purut sobek\n• 3 iris lemon\n• 500 ml air dingin",
        "cara_pengolahan": "1. Rendam seluruh bahan di kulkas 2 jam, sajikan dingin."
      },
      {
        "id_pangan": 67,
        "nama_olahan": "Sup Ikan Rempah Daun Jeruk Purut",
        "bahan_takaran": "• 5 lembar daun jeruk purut\n• 200 g fillet ikan\n• 1 serai, 15 g jahe, tomat, 700 ml air",
        "cara_pengolahan": "1. Rebus air dengan rempah, masukkan ikan dan tomat hingga matang harum."
      }
    ]
  },
  {
    "id_tanaman": 23,
    "kode_kelas": "bunga_telang",
    "nama_lokal": "Bunga Telang",
    "nama_ilmiah": "Clitoria ternatea",
    "senyawa_aktif": "Antosianin (Ternatin), Kaempferol, Kuersetin, Siklotida, Asam p-Kumarat",
    "kontraindikasi": "Aman sebagai teh harian (1–2 cangkir). Hindari konsumsi biji/akarnya; ibu hamil sebaiknya konsumsi wajar saja.",
    "kategori_utama": "Antioksidan",
    "bagian_digunakan": "Bunga",
    "asset_gambar": "assets/images/herbs/bunga_telang.jpg?v=5",
    "deskripsi_singkat": "Bunga biru keunguan pekat kaya antioksidan antosianin ternatin untuk kesehatan mata, otak, relaksasi, dan pewarna pangan fungsional alami.",
    "manfaat": [
      {
        "kategori": "Antioksidan",
        "deskripsi": "Kadar antosianin ternatin tinggi melindungi sel tubuh, mata, dan kulit dari penuaan dini."
      },
      {
        "kategori": "Relaksasi",
        "deskripsi": "Teh biru bunga telang bebas kafein yang membantu menenangkan pikiran dan meredakan stres."
      },
      {
        "kategori": "Metabolisme",
        "deskripsi": "Polifenol bunga telang mendukung stabilitas gula darah dan fungsi kognitif."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 68,
        "nama_olahan": "Teh Biru Bunga Telang Lemon (Ungu Ajaib)",
        "bahan_takaran": "• 6–8 kuntum bunga telang segar/kering\n• 250 ml air panas 90°C\n• 1 sdt air lemon (mengubah warna biru menjadi ungu)\n• 1 sdm madu",
        "cara_pengolahan": "1. Seduh bunga telang dengan air panas 5 menit hingga biru pekat.\n2. Saring, tambahkan madu dan teteskan lemon."
      },
      {
        "id_pangan": 69,
        "nama_olahan": "Latte Susu Oat Bunga Telang",
        "bahan_takaran": "• 8 kuntum bunga telang (seduh 80 ml air panas)\n• 180 ml susu oat/almond hangat\n• 1 sdm madu",
        "cara_pengolahan": "1. Tuang susu hangat ke gelas, tambahkan seduhan teh biru telang dan madu."
      },
      {
        "id_pangan": 70,
        "nama_olahan": "Puding Biru Bunga Telang Kelapa",
        "bahan_takaran": "• 15 kuntum bunga telang (rebus 500 ml air & saring)\n• 7 g agar-agar\n• 50 g gula batu & 100 ml santan encer",
        "cara_pengolahan": "1. Masak semua bahan hingga mendidih, tuang ke cetakan dan dinginkan."
      }
    ]
  },
  {
    "id_tanaman": 24,
    "kode_kelas": "rosella",
    "nama_lokal": "Bunga Rosella",
    "nama_ilmiah": "Hibiscus sabdariffa",
    "senyawa_aktif": "Antosianin (Delfinidin, Sianidin), Asam Hibiskat, Vitamin C, Asam Protokatekuat",
    "kontraindikasi": "Hindari konsumsi berlebihan pada penderita tekanan darah rendah (hipotensi) atau maag sensitif terhadap asam.",
    "kategori_utama": "Metabolisme",
    "bagian_digunakan": "Kelopak Bunga",
    "asset_gambar": "assets/images/herbs/rosella.jpg?v=5",
    "deskripsi_singkat": "Kelopak bunga merah delima berasa asam segar tinggi vitamin C dan antosianin yang mendukung kesehatan jantung dan tekanan darah.",
    "manfaat": [
      {
        "kategori": "Metabolisme",
        "deskripsi": "Antosianin dan asam hibiskat membantu menjaga tekanan darah dan profil kolesterol sehat."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Kaya vitamin C dan polifenol merah untuk melawan radikal bebas."
      },
      {
        "kategori": "Imunitas",
        "deskripsi": "Membantu menjaga daya tahan tubuh dan kesegaran metabolisme."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 71,
        "nama_olahan": "Teh Merah Rosella Madu Hangat",
        "bahan_takaran": "• 3–4 kelopak rosella kering/segar\n• 250 ml air panas 90°C\n• 1 sdm madu murni",
        "cara_pengolahan": "1. Seduh kelopak rosella 5–7 menit hingga merah ruby.\n2. Saring, tunggu hangat, tambahkan madu."
      },
      {
        "id_pangan": 72,
        "nama_olahan": "Es Rosella Kayu Manis Jeruk Nipis",
        "bahan_takaran": "• 5 kelopak rosella\n• 2 cm kayu manis\n• 350 ml air panas\n• 1 sdm madu & es batu",
        "cara_pengolahan": "1. Seduh rosella dan kayu manis 8 menit.\n2. Dinginkan, beri madu dan es batu."
      },
      {
        "id_pangan": 73,
        "nama_olahan": "Sirup Herbal Rosella Gula Batu",
        "bahan_takaran": "• 30 g kelopak rosella\n• 500 ml air\n• 80 g gula batu",
        "cara_pengolahan": "1. Rebus hingga merah pekat dan sedikit mengental, saring dan simpan di kulkas."
      }
    ]
  },
  {
    "id_tanaman": 25,
    "kode_kelas": "binahong",
    "nama_lokal": "Daun Binahong",
    "nama_ilmiah": "Anredera cordifolia",
    "senyawa_aktif": "Flavonoid, Saponin, Asam Oleanolat, Asam Askorbat, Alkaloid",
    "kontraindikasi": "Hindari konsumsi bersamaan dengan kopi/teh berkafein tinggi atau pada penderita gangguan ginjal kronis tanpa konsultasi dokter.",
    "kategori_utama": "Antiinflamasi",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/binahong.jpg?v=5",
    "deskripsi_singkat": "Daun merambat berbentuk hati berdaging tebal yang kaya saponin dan asam oleanolat untuk pemulihan jaringan dan antiinflamasi.",
    "manfaat": [
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Asam oleanolat dan flavonoid membantu meredakan peradangan serta mempercepat pemulihan luka jaringan."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Melindungi sel tubuh dan mendukung regenerasi kolagen alami."
      },
      {
        "kategori": "Metabolisme",
        "deskripsi": "Secara tradisional dimanfaatkan membantu menjaga stamina dan kesehatan pembuluh darah."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 74,
        "nama_olahan": "Seduhan Daun Binahong Madu",
        "bahan_takaran": "• 5–7 lembar daun binahong segar bersih\n• 400 ml air bersih\n• 1 sdm madu murni",
        "cara_pengolahan": "1. Rebus daun binahong dengan api kecil hingga tersisa ±250 ml.\n2. Saring, tunggu hangat, tambahkan madu."
      },
      {
        "id_pangan": 75,
        "nama_olahan": "Jus Segar Binahong Pir Madu",
        "bahan_takaran": "• 5 lembar daun binahong\n• ½ buah pir\n• 200 ml air matang\n• 1 sdt madu",
        "cara_pengolahan": "1. Blender seluruh bahan hingga halus, segera nikmati."
      },
      {
        "id_pangan": 76,
        "nama_olahan": "Teh Binahong Jahe Hangat",
        "bahan_takaran": "• 5 lembar binahong\n• 10 g jahe iris\n• 350 ml air",
        "cara_pengolahan": "1. Rebus bersama 10 menit, saring, minum hangat."
      }
    ]
  },
  {
    "id_tanaman": 26,
    "kode_kelas": "meniran",
    "nama_lokal": "Meniran",
    "nama_ilmiah": "Phyllanthus niruri",
    "senyawa_aktif": "Filantin, Hipofilantin, Flavonoid (Kuersetin, Rutin), Tanin, Lignan",
    "kontraindikasi": "TIDAK dianjurkan bagi ibu hamil, penderita penyakit autoimun aktif, atau pengguna obat imunosupresan. Jangan konsumsi berlebihan jangka panjang.",
    "kategori_utama": "Imunitas",
    "bagian_digunakan": "Daun & Herba",
    "asset_gambar": "assets/images/herbs/meniran.jpg?v=5",
    "deskripsi_singkat": "Herba tropis berdaun kecil tersusun rapi dengan senyawa filantin yang terkenal sebagai imunomodulator alami dan pelindung hati serta ginjal.",
    "manfaat": [
      {
        "kategori": "Imunitas",
        "deskripsi": "Ekstrak meniran dikenal luas sebagai imunomodulator yang meningkatkan respons sistem kekebalan tubuh."
      },
      {
        "kategori": "Hepatoprotektor",
        "deskripsi": "Filantin dan hipofilantin melindungi sel hati dari toksin dan stres oksidatif."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Flavonoid kuersetin dan rutin membantu menjaga kesehatan saluran kemih dan ginjal."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 77,
        "nama_olahan": "Rebusan Herbal Meniran Madu",
        "bahan_takaran": "• 15 g herba meniran segar bersih\n• 400 ml air bersih\n• 1 sdm madu murni",
        "cara_pengolahan": "1. Rebus herba meniran dengan api kecil hingga tersisa ±250 ml.\n2. Saring, tunggu hangat, tambahkan madu. Minum 1 gelas/hari."
      },
      {
        "id_pangan": 78,
        "nama_olahan": "Teh Imun Meniran Jahe Temulawak",
        "bahan_takaran": "• 10 g meniran\n• 15 g temulawak iris\n• 10 g jahe\n• 450 ml air & madu",
        "cara_pengolahan": "1. Rebus temulawak dan jahe 10 menit, masukkan meniran 5 menit.\n2. Saring dan tambahkan madu."
      },
      {
        "id_pangan": 79,
        "nama_olahan": "Seduhan Meniran Serai",
        "bahan_takaran": "• 10 g meniran\n• 1 serai memar\n• 350 ml air",
        "cara_pengolahan": "1. Rebus 10 menit, saring, sajikan hangat."
      }
    ]
  },
  {
    "id_tanaman": 27,
    "kode_kelas": "daun_katuk",
    "nama_lokal": "Daun Katuk",
    "nama_ilmiah": "Breynia androgyna (Sauropus androgynus)",
    "senyawa_aktif": "Klorofil, Beta-Karoten, Vitamin C, Kalsium, Zat Besi, Sterol, Flavonoid",
    "kontraindikasi": "WAJIB dimasak/direbus terlebih dahulu (hindari jus mentah dalam jumlah besar jangka panjang untuk mencegah risiko papaverin pada paru).",
    "kategori_utama": "Imunitas",
    "bagian_digunakan": "Daun",
    "asset_gambar": "assets/images/herbs/daun_katuk.jpg?v=5",
    "deskripsi_singkat": "Sayuran herbal hijau gelap bergizi tinggi yang kaya vitamin A, C, zat besi, dan sterol untuk kesehatan ibu menyusui dan daya tahan tubuh.",
    "manfaat": [
      {
        "kategori": "Imunitas",
        "deskripsi": "Kaya vitamin C, beta-karoten, dan klorofil yang mendukung kekebalan tubuh serta kesehatan mata."
      },
      {
        "kategori": "Metabolisme",
        "deskripsi": "Secara tradisional populer mendukung kelancaran produksi ASI dan asupan zat besi alami."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "Flavonoid daun katuk membantu menangkal radikal bebas harian."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 80,
        "nama_olahan": "Sayur Bening Daun Katuk Jagung Manis",
        "bahan_takaran": "• 120 g daun katuk petik bersih\n• 1 buah jagung manis\n• 3 bawang merah, 1 temu kunci\n• 800 ml air & sedikit garam",
        "cara_pengolahan": "1. Rebus air, jagung, bawang merah, dan temu kunci hingga jagung matang.\n2. Masukkan daun katuk, masak 3–4 menit hingga matang sempurna, sajikan hangat."
      },
      {
        "id_pangan": 81,
        "nama_olahan": "Sup Telur Puyuh Daun Katuk",
        "bahan_takaran": "• 100 g daun katuk\n• 6 butir telur puyuh rebus\n• 1 wortel iris\n• 700 ml kaldu ayam",
        "cara_pengolahan": "1. Didihkan kaldu dan wortel, masukkan telur puyuh dan daun katuk hingga matang."
      },
      {
        "id_pangan": 82,
        "nama_olahan": "Omelet Sehat Daun Katuk",
        "bahan_takaran": "• 2 butir telur\n• 40 g daun katuk rebus cincang\n• 1 bawang putih cincang",
        "cara_pengolahan": "1. Kocok semua bahan, masak di teflon anti lengket hingga matang merata."
      }
    ]
  },
  {
    "id_tanaman": 28,
    "kode_kelas": "daun_beluntas",
    "nama_lokal": "Daun Beluntas",
    "nama_ilmiah": "Pluchea indica",
    "senyawa_aktif": "Flavonoid, Tanin, Minyak Atsiri, Alkaloid, Asam Klorogenat, Sterol",
    "kontraindikasi": "Konsumsi dalam porsi pangan/seduhan wajar (1–2 gelas/hari). Ibu hamil sebaiknya berkonsultasi sebelum konsumsi rutin.",
    "kategori_utama": "Antioksidan",
    "bagian_digunakan": "Daun & Pucuk",
    "asset_gambar": "assets/images/herbs/daun_beluntas.jpg?v=5",
    "deskripsi_singkat": "Daun herbal pagar bertepi bergerigi halus beraroma khas yang kaya asam klorogenat untuk antioksidan, pencernaan, dan kesegaran tubuh alami.",
    "manfaat": [
      {
        "kategori": "Antioksidan",
        "deskripsi": "Asam klorogenat dan flavonoid kuat menangkal radikal bebas serta bersifat antibakteri alami."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Membantu menjaga nafsu makan dan kenyamanan saluran pencernaan."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Membantu meredakan pegal dan peradangan ringan."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 83,
        "nama_olahan": "Teh Herbal Daun Beluntas Hangat",
        "bahan_takaran": "• 10 lembar daun beluntas muda (atau 1 sdt kering)\n• 300 ml air panas 90°C\n• 1 sdt madu",
        "cara_pengolahan": "1. Seduh daun beluntas 6–8 menit dalam cangkir tertutup.\n2. Saring dan tambahkan madu."
      },
      {
        "id_pangan": 84,
        "nama_olahan": "Urap Sayur Pucuk Beluntas Kelapa Muda",
        "bahan_takaran": "• 100 g pucuk daun beluntas rebus\n• 50 g tauge & kacang panjang rebus\n• 60 g kelapa parut muda kukus berbumbu kencur-bawang putih",
        "cara_pengolahan": "1. Campurkan sayuran rebus dengan bumbu kelapa kukus, santap segar."
      },
      {
        "id_pangan": 85,
        "nama_olahan": "Seduhan Beluntas Daun Pandan",
        "bahan_takaran": "• 8 lembar beluntas\n• 1 lembar pandan\n• 350 ml air",
        "cara_pengolahan": "1. Rebus bersama 8 menit, saring, minum hangat."
      }
    ]
  },
  {
    "id_tanaman": 29,
    "kode_kelas": "bawang_putih",
    "nama_lokal": "Bawang Putih",
    "nama_ilmiah": "Allium sativum",
    "senyawa_aktif": "Alisin, Aliin, Ajoena, S-Alil Sistein, Selenium, Vitamin B6 & C",
    "kontraindikasi": "Hindari konsumsi mentah berlebihan pada penderita maag berat, GERD, pengguna pengencer darah (warfarin/aspirin), atau 1 minggu sebelum operasi.",
    "kategori_utama": "Imunitas",
    "bagian_digunakan": "Umbi Siung",
    "asset_gambar": "assets/images/herbs/bawang_putih.jpg?v=5",
    "deskripsi_singkat": "Umbi rempah berkhasiat tinggi kaya senyawa alisin untuk daya tahan tubuh, kesehatan jantung, dan antimikroba alami.",
    "manfaat": [
      {
        "kategori": "Imunitas",
        "deskripsi": "Alisin meningkatkan aktivitas sel imun alami dan membantu melindungi tubuh dari flu ringan."
      },
      {
        "kategori": "Metabolisme",
        "deskripsi": "Mendukung kesehatan pembuluh darah, tekanan darah normal, dan keseimbangan kolesterol."
      },
      {
        "kategori": "Antioksidan",
        "deskripsi": "S-alil sistein dan selenium melindungi sel tubuh dari stres oksidatif."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 86,
        "nama_olahan": "Madu Bawang Putih Fermentasi Ringan",
        "bahan_takaran": "• 3 siung bawang putih kupas geprek (diamkan 10 menit agar alisin terbentuk)\n• 3 sdm madu murni\n• 150 ml air hangat",
        "cara_pengolahan": "1. Campurkan 1 sdt campuran bawang putih madu ke dalam air hangat.\n2. Konsumsi setelah makan saat daya tahan menurun."
      },
      {
        "id_pangan": 87,
        "nama_olahan": "Sup Kaldu Bawang Putih Jahe",
        "bahan_takaran": "• 5 siung bawang putih geprek\n• 15 g jahe iris\n• 700 ml kaldu ayam/sayur\n• Daun bawang & seledri",
        "cara_pengolahan": "1. Didihkan kaldu bersama bawang putih dan jahe 15 menit.\n2. Santap hangat sebagai sup pemulih stamina."
      },
      {
        "id_pangan": 88,
        "nama_olahan": "Tumis Brokoli Bawang Putih Zaitun",
        "bahan_takaran": "• 200 g brokoli\n• 4 siung bawang putih cincang\n• 1 sdm minyak zaitun",
        "cara_pengolahan": "1. Tumis bawang putih harum, masukkan brokoli 3–4 menit agar tetap renyah."
      }
    ]
  },
  {
    "id_tanaman": 30,
    "kode_kelas": "bawang_merah",
    "nama_lokal": "Bawang Merah",
    "nama_ilmiah": "Allium cepa",
    "senyawa_aktif": "Kuersetin, Antosianin, Senyawa Organosulfur, Inulin (Prebiotik), Vitamin C",
    "kontraindikasi": "Konsumsi mentah berlebihan dapat memicu gas/kembung pada penderita IBS sensitif FODMAP.",
    "kategori_utama": "Antioksidan",
    "bagian_digunakan": "Umbi",
    "asset_gambar": "assets/images/herbs/bawang_merah.jpg?v=5",
    "deskripsi_singkat": "Umbi merah keunguan kaya kuersetin dan prebiotik inulin yang mendukung kesehatan jantung, mikrobiota usus, dan imunitas.",
    "manfaat": [
      {
        "kategori": "Antioksidan",
        "deskripsi": "Kaya kuersetin dan antosianin yang melindungi pembuluh darah dan melawan radikal bebas."
      },
      {
        "kategori": "Pencernaan",
        "deskripsi": "Prebiotik inulin menutrisi bakteri baik di saluran usus."
      },
      {
        "kategori": "Antiinflamasi",
        "deskripsi": "Senyawa organosulfur membantu meredakan peradangan ringan."
      }
    ],
    "pangan_fungsional": [
      {
        "id_pangan": 89,
        "nama_olahan": "Acar Bawang Merah Timun Nanas",
        "bahan_takaran": "• 6 butir bawang merah kupas belah\n• 1 mentimun potong dadu\n• 80 g nanas\n• 1 sdm cuka apel & 1 sdm madu",
        "cara_pengolahan": "1. Campurkan seluruh bahan dalam wadah kaca.\n2. Diamkan 30 menit di kulkas sebagai pendamping makanan kaya prebiotik."
      },
      {
        "id_pangan": 90,
        "nama_olahan": "Sup Bening Bawang Merah Rempah",
        "bahan_takaran": "• 6 butir bawang merah iris\n• 2 bawang putih, 1 tomat, 1 wortel\n• 700 ml kaldu sayur",
        "cara_pengolahan": "1. Didihkan kaldu bersama seluruh bahan hingga matang harum."
      },
      {
        "id_pangan": 91,
        "nama_olahan": "Sambal Matah Sehat Bawang Merah Serai",
        "bahan_takaran": "• 8 butir bawang merah iris tipis\n• 2 batang serai iris halus\n• 3 daun jeruk purut, 1 jeruk nipis, 1 sdm minyak kelapa",
        "cara_pengolahan": "1. Campurkan seluruh bahan segar, siram sedikit minyak kelapa hangat dan perasan jeruk nipis."
      }
    ]
  }
];
