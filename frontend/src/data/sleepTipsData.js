// Dataset Rekomendasi & Tips Tidur Sehat Berdasarkan Profil Pengguna
// Golongan Usia: dewasa (18 - 59 tahun) | lansia (≥ 60 tahun)
// Golongan Kesibukan: luar_rumah (mobilitas tinggi / lapangan) | dalam_rumah (kantor / WFH / dominan indoor)

export const SLEEP_TIPS_DATA = [
  // 1. Dewasa - Luar Rumah
  {
    id: 'tip-dl-1',
    title: 'Cut-Off Kafein Pukul 15:00',
    category: 'Nutrisi & Kafein',
    ageGroup: 'dewasa',
    activityGroup: 'luar_rumah',
    tag: 'Mobilitas Luar',
    icon: 'Coffee',
    summary: 'Hindari kopi atau minuman berenergi 6-8 jam sebelum target jam tidur.',
    detail: 'Aktivitas lapangan atau perjalanan komuter sering memicu keinginan minum kopi sore. Namun, waktu paruh kafein dalam tubuh adalah 5–7 jam, yang menghambat adenosin dan memangkas fase tidur nyenyak (deep sleep).'
  },
  {
    id: 'tip-dl-2',
    title: 'Mandi Hangat Pembilas Polusi',
    category: 'Relaksasi & Suhu Tubuh',
    ageGroup: 'dewasa',
    activityGroup: 'luar_rumah',
    tag: 'Pekerja Lapangan',
    icon: 'Sparkles',
    summary: 'Mandi air hangat 60-90 menit sebelum tidur untuk menurunkan suhu inti tubuh.',
    detail: 'Setelah terpapar panas jalanan dan polusi, mandi air hangat membantu melebarkan pembuluh darah tepi (vasodilatasi). Saat keluar dari kamar mandi, suhu inti tubuh akan turun drastis, memicu sinyal kantuk alami ke otak.'
  },
  {
    id: 'tip-dl-3',
    title: 'Peregangan Meredakan Otot Pegal',
    category: 'Pemulihan Fisik',
    ageGroup: 'dewasa',
    activityGroup: 'luar_rumah',
    tag: 'Mobilitas Luar',
    icon: 'Activity',
    summary: 'Lakukan peregangan statis ringan 5-10 menit untuk otot punggung dan kaki.',
    detail: 'Mobilitas luar ruangan memberi beban berat pada pinggang, betis, dan pundak. Peregangan lembut meredakan ketegangan asam laktat sehingga Anda tidak mengalami kram atau gelisah saat berbaring.'
  },
  {
    id: 'tip-dl-4',
    title: 'Kamar Gelap Total dari Lampu Kota',
    category: 'Kondisi Kamar',
    ageGroup: 'dewasa',
    activityGroup: 'luar_rumah',
    tag: 'Area Urban',
    icon: 'Moon',
    summary: 'Gunakan tirai blackout atau masker mata untuk memblokir cahaya jalanan.',
    detail: 'Paparan cahaya lampu jalanan, billboard, atau kendaraan luar ruangan menekan produksi hormon melatonin hingga 50%. Kamar gelap total membuat tidur lebih lelap dan stabil.'
  },

  // 2. Dewasa - Dalam Rumah
  {
    id: 'tip-dd-1',
    title: 'Jemur Cahaya Alami Pagi Hari',
    category: 'Ritme Sirkadian',
    ageGroup: 'dewasa',
    activityGroup: 'dalam_rumah',
    tag: 'Indoor / WFH',
    icon: 'Sun',
    summary: 'Dapatkan 15-20 menit sinar matahari pagi langsung sebelum mulai bekerja.',
    detail: 'Orang yang bekerja di dalam ruangan sering mengalami "social jetlag" karena kekurangan cahaya alami. Sinar matahari pagi mengatur jam biologis master (suprachiasmatic nucleus) agar tubuh tahu kapan harus terjaga dan kapan harus lelap.'
  },
  {
    id: 'tip-dd-2',
    title: 'Pisahkan Ruang Kerja dari Tempat Tidur',
    category: 'Psikologi Tidur',
    ageGroup: 'dewasa',
    activityGroup: 'dalam_rumah',
    tag: 'Pekerja WFH',
    icon: 'ShieldCheck',
    summary: 'Jangan bekerja, mengetik laptop, atau makan di atas kasur tidur.',
    detail: 'Prinsip stimulus control: Otak harus mengasosiasikan kasur hanya untuk tidur dan istirahat. Menggunakan kasur sebagai meja kerja memicu stres kognitif dan kesulitan memejamkan mata di malam hari.'
  },
  {
    id: 'tip-dd-3',
    title: 'Puasa Layar (Digital Sunset) 45 Menit',
    category: 'Kebersihan Tidur',
    ageGroup: 'dewasa',
    activityGroup: 'dalam_rumah',
    tag: 'Screen-time Tinggi',
    icon: 'SmartphoneOff',
    summary: 'Matikan laptop dan jauhkan ponsel dari jangkauan 45 menit sebelum tidur.',
    detail: 'Bekerja seharian di depan monitor membebani mata. Blue light dari layar menghambat sekresi melatonin, membuat otak mengira hari masih siang benderang.'
  },
  {
    id: 'tip-dd-4',
    title: 'Ventilasi & Sirkulasi Udara Segar',
    category: 'Kondisi Kamar',
    ageGroup: 'dewasa',
    activityGroup: 'dalam_rumah',
    tag: 'Dalam Ruangan',
    icon: 'Wind',
    summary: 'Buka jendela sore hari untuk mengganti CO2 yang terperangkap seharian.',
    detail: 'Kadar CO2 tinggi di ruangan tertutup menyebabkan tidur gelisah dan sakit kepala saat bangun. Pastikan ada aliran udara atau gunakan kipas angin berputar perlahan.'
  },

  // 3. Lansia - Luar Rumah
  {
    id: 'tip-ll-1',
    title: 'Atur Hidrasi Sebelum Pukul 18:00',
    category: 'Pola Minum & Nokturia',
    ageGroup: 'lansia',
    activityGroup: 'luar_rumah',
    tag: 'Lansia Aktif',
    icon: 'Droplets',
    summary: 'Minum cukup selama kegiatan luar, lalu batasi cairan 2 jam sebelum tidur.',
    detail: 'Kapasitas kandung kemih menurun seiring usia. Membatasi cairan menjelang malam mengurangi frekuensi bangun buang air kecil (nokturia), sehingga siklus tidur tidak terputus-putus.'
  },
  {
    id: 'tip-ll-2',
    title: 'Jalan Kaki Sore Santai di Taman',
    category: 'Aktivitas Fisik',
    ageGroup: 'lansia',
    activityGroup: 'luar_rumah',
    tag: 'Lansia Bugar',
    icon: 'Footprints',
    summary: 'Jalan santai 20-30 menit di bawah sinar matahari sore yang teduh.',
    detail: 'Gerak ringan di luar ruangan merangsang produksi serotonin dan melatonin alami, sekaligus mempertahankan kelenturan sendi tanpa menimbulkan beban jantung berlebih.'
  },
  {
    id: 'tip-ll-3',
    title: 'Jalur Redup Aman Menuju Toilet',
    category: 'Keamanan Lingkungan',
    ageGroup: 'lansia',
    activityGroup: 'luar_rumah',
    tag: 'Pencegahan Cedera',
    icon: 'Lightbulb',
    summary: 'Pasang lampu tidur remang warna kuning di lorong menuju kamar mandi.',
    detail: 'Setelah lelah beraktivitas di luar, bangun malam dalam kondisi gelap gulita sangat berisiko memicu jatuh. Lampu tidur lembut menjaga visibilitas tanpa menyilaukan mata.'
  },

  // 4. Lansia - Dalam Rumah
  {
    id: 'tip-ld-1',
    title: 'Batasi Tidur Siang Maksimal 30 Menit',
    category: 'Pola Siang Hari',
    ageGroup: 'lansia',
    activityGroup: 'dalam_rumah',
    tag: 'Lansia Indoor',
    icon: 'Clock',
    summary: 'Tidur siang secukupnya (power nap) antara jam 12:30 - 13:30 saja.',
    detail: 'Tidur siang terlalu lama atau mendekati waktu sore akan "mencuri" rasa kantuk malam hari, menyebabkan lansia terjaga berjam-jam di tengah malam (insomnia senilis).'
  },
  {
    id: 'tip-ld-2',
    title: 'Bantal Penyangga Tulang & Sendi',
    category: 'Kenyamanan Postur',
    ageGroup: 'lansia',
    activityGroup: 'dalam_rumah',
    tag: 'Kenyamanan Tidur',
    icon: 'Smile',
    summary: 'Gunakan bantal kecil di antara kedua lutut saat tidur menyamping.',
    detail: 'Menopang panggul dan tulang belakang dengan bantal di sela lutut meredakan nyeri rematik, pegal pinggang, dan kekakuan sendi yang kerap kambuh di malam hari.'
  },
  {
    id: 'tip-ld-3',
    title: 'Relaksasi Suara Alami atau Doa/Zikir',
    category: 'Ketenangan Mental',
    ageGroup: 'lansia',
    activityGroup: 'dalam_rumah',
    tag: 'Ketenangan Jiwa',
    icon: 'Heart',
    summary: 'Dengarkan gemericik air, suara hujan lembut, atau bacaan zikir yang menenangkan.',
    detail: 'Aktivitas yang menenangkan pikiran menurunkan denyut nadi dan tekanan darah, mempermudah otak lansia memasuki fase gelombang delta (tidur lelap).'
  },

  // 5. Tips Umum untuk Semua
  {
    id: 'tip-gen-1',
    title: 'Konsistensi Jam Bangun Setiap Hari',
    category: 'Kebiasaan Utama',
    ageGroup: 'all',
    activityGroup: 'all',
    tag: 'Standar Emas',
    icon: 'CheckCircle2',
    summary: 'Bangun di jam yang sama setiap pagi, bahkan di akhir pekan atau hari libur.',
    detail: 'Jam bangun yang konstan adalah jangkar utama ritme sirkadian tubuh. Ini membuat tubuh otomatis mengantuk di jam yang tepat pada malam berikutnya.'
  },
  {
    id: 'tip-gen-2',
    title: 'Hindari Makan Berat 2 Jam Sebelum Tidur',
    category: 'Pencernaan',
    ageGroup: 'all',
    activityGroup: 'all',
    tag: 'Pencernaan Sehat',
    icon: 'Utensils',
    summary: 'Beri jeda minimal 2 jam setelah santap malam sebelum merebahkan diri.',
    detail: 'Proses mencerna makanan berlemak atau pedas memicu asam lambung naik (GERD) dan meningkatkan suhu metabolisme tubuh saat tidur, memicu terbangun tengah malam.'
  }
];

export const getTipsForUser = (ageGroup = 'dewasa', activityGroup = 'luar_rumah') => {
  return SLEEP_TIPS_DATA.filter(tip => {
    const matchAge = tip.ageGroup === 'all' || tip.ageGroup === ageGroup;
    const matchActivity = tip.activityGroup === 'all' || tip.activityGroup === activityGroup;
    return matchAge && matchActivity;
  });
};
