import axios from 'axios';

// Base API configuration
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 4000,
});

// Interceptor to attach JWT token if present
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('sehatharian_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Fallback Local Storage Data Storage to ensure 100% smooth standalone offline / dev execution
const STORAGE_KEYS = {
  USER: 'sehatharian_user',
  ATTENDANCE: 'sehatharian_attendance',
  SLEEP: 'sehatharian_sleep',
  WATER: 'sehatharian_water',
  WORKOUT_LOGS: 'sehatharian_workout_logs',
  NOTIFICATIONS: 'sehatharian_notifications',
  RECIPES: 'sehatharian_recipes',
  WORKOUTS: 'sehatharian_workouts',
  WORKOUT_CATEGORIES: 'sehatharian_workout_categories',
  REGISTERED_USERS: 'sehatharian_registered_users',
};

// Initial dataset matching reference documents
export const DEFAULT_USER = {
  id: 'u1',
  username: 'Nadia Candra',
  email: 'nadia.candra@example.com',
  birthDate: '1998-05-15',
  age: 28,
  gender: 'perempuan',
  weight: 56,
  height: 165,
  activityLevel: 'moderate', // 'sedentary' | 'light' | 'moderate' | 'very_active'
  freeTimePerDay: '15-30m', // '<15m' | '15-30m' | '30-60m' | '>60m'
  preferredLocation: 'outdoor', // 'indoor' | 'outdoor'
  ageGroup: 'dewasa', // 'dewasa' | 'lansia' (computed from birthDate >= 60 yrs)
  activityGroup: 'luar_rumah', // 'luar_rumah' | 'dalam_rumah'
  recommendedWaterMl: 1960,
  bmi: '20.6',
  avatar: '/assets/gambar1.jpg',
  theme: 'light',
  role: 'admin', // Hak Admin penuh
  onboardingCompleted: true,
  joinedDate: '2026-08-25',
};

export const ADMIN_USER = {
  id: 'u_admin_default',
  username: 'Admin SehatHarian',
  email: 'admin@sehatharian.com',
  birthDate: '1995-01-01',
  age: 31,
  gender: 'laki-laki',
  weight: 70,
  height: 175,
  activityLevel: 'moderate',
  freeTimePerDay: '30-60m',
  preferredLocation: 'outdoor',
  ageGroup: 'dewasa',
  activityGroup: 'luar_rumah',
  recommendedWaterMl: 2450,
  bmi: '22.9',
  avatar: '/assets/gambar1.jpg',
  theme: 'light',
  role: 'admin',
  onboardingCompleted: true,
  joinedDate: '2026-01-01',
};

export const INITIAL_USERS = [
  DEFAULT_USER,
  ADMIN_USER,
  {
    id: 'u2',
    username: 'Budi Santoso',
    email: 'budi.santoso@example.com',
    birthDate: '1992-03-10',
    ageGroup: 'dewasa',
    activityGroup: 'luar_rumah',
    avatar: '/assets/dashboard/work2.png',
    theme: 'light',
    role: 'user',
    joinedDate: '2026-09-01',
  },
  {
    id: 'u3',
    username: 'Siti Rahma',
    email: 'siti.rahma@example.com',
    birthDate: '1985-11-22',
    ageGroup: 'dewasa',
    activityGroup: 'dalam_rumah',
    avatar: '/assets/dashboard/work1.png',
    theme: 'light',
    role: 'user',
    joinedDate: '2026-09-12',
  },
  {
    id: 'u4',
    username: 'Pak Joko Susilo',
    email: 'joko.susilo@example.com',
    birthDate: '1961-07-04',
    ageGroup: 'lansia',
    activityGroup: 'dalam_rumah',
    avatar: '/assets/dashboard/work3.png',
    theme: 'light',
    role: 'user',
    joinedDate: '2026-09-18',
  },
];

export const MOTIVATIONAL_QUOTES = [
  'Satu langkah kecil hari ini lebih baik daripada menunggu waktu yang sempurna.',
  'Kesehatan adalah investasi terbaik untuk masa depanmu, mulailah dari sekarang.',
  'Konsistensi adalah kunci. Tubuhmu berterima kasih atas setiap tetes air dan keringat hari ini.',
  'Jangan tunggu besok untuk merasa bugar. Setiap menit bergerak adalah kemenangan.',
  'Tidur berkualitas malam ini adalah pondasi energi produktifmu esok hari.',
  'Makan sehat bukan berarti hambar, tapi bentuk rasa sayang pada tubuhmu.',
  'Jadikan senggangmu sehat, bukan sekadar santai tanpa arti.'
];

export const RECIPES_DATA = [
  {
    id: 'r1',
    name: 'Buddha Bowl',
    firstName: 'Buddha',
    lastName: 'Bowl',
    image: '/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png',
    calories: 420,
    ageGroup: 'dewasa',
    activityGroup: 'luar_rumah',
    costCategory: 'sedang',
    costTier: 'Sedang',
    costPerServing: 'Rp 22.000',
    description: 'Kombinasi kaya serat, vitamin, dan protein nabati yang memberi rasa kenyang stabil.',
    ingredients: [
      '1 porsi nasi putih hangat (±150 g)',
      '1 butir telur ayam',
      '½ buah alpukat matang',
      '4 buah tomat ceri',
      '30 g keju, potong dadu',
      '1 genggam arugula dan selada keriting',
      '1 sdm tauge kecil',
      '1 sdm minyak zaitun',
      '1 sdt perasan lemon atau jeruk nipis',
      'Sedikit garam dan lada hitam'
    ],
    instructions: [
      'Rebus telur selama 8-9 menit sampai matang dengan kuning yang masih sedikit lembut. Dinginkan di air es, kupas, lalu belah dua.',
      'Masak nasi seperti biasa, lalu sisihkan agar tidak terlalu panas saat disajikan.',
      'Cuci arugula dan selada, tiriskan sampai benar-benar kering.',
      'Belah tomat ceri jadi dua, iris alpukat tipis memanjang, dan potong keju dadu.',
      'Campur minyak zaitun, perasan lemon, garam, dan lada. Aduk rata.',
      'Letakkan nasi di satu sisi, lalu atur sayuran hijau, telur, alpukat (kipas di tengah), tomat, dan keju secara terpisah agar tampil seperti di foto.',
      'Siram dressing tipis-tipis, taburi wijen dan microgreens, lalu tambahkan sedikit saus sambal di atas alpukat.'
    ]
  },
  {
    id: 'r2',
    name: 'Salad Prosciutto',
    firstName: 'Salad',
    lastName: 'Prosciutto',
    image: '/assets/ResepSehat/DatasetMakanan/Salad_Prosciutto.png',
    calories: 360,
    ageGroup: 'dewasa',
    activityGroup: 'luar_rumah',
    costCategory: 'premium',
    costTier: 'Premium',
    costPerServing: 'Rp 45.000',
    description: 'Perpaduan segar sayuran renyah dan buncis dengan aroma gurih memikat.',
    ingredients: [
      '100 g buncis segar (baby beans), potong ±5 cm',
      '1 genggam selada romaine atau selada keriting',
      '1 genggam arugula atau baby spinach',
      '60 g prosciutto atau smoked beef iris tipis',
      '1 butir telur ayam (opsional)',
      '1 buah jeruk nipis atau lemon, potong baji',
      '1½ sdm minyak zaitun extra virgin',
      '1 sdt cuka apel atau perasan lemon',
      'Garam laut dan lada hitam'
    ],
    instructions: [
      'Didihkan air dengan sedikit garam, rebus buncis selama 2-3 menit sampai hijau cerah tapi masih renyah. Tiriskan ke air es, lalu keringkan.',
      'Cuci bersih selada dan arugula, tiriskan sampai kering.',
      'Jika menggunakan smoked beef tebal, panggang sebentar di teflon tanpa minyak selama 1-2 menit.',
      'Campur minyak zaitun, cuka apel, garam, dan lada hitam dalam botol kecil, kocok hingga emulsi rata.',
      'Tata selada dan arugula di piring, sebar buncis dan tata lembaran prosciutto meliuk-liuk.',
      'Siram dressing merata sebelum disajikan dan hias potongan jeruk nipis.'
    ]
  },
  {
    id: 'r3',
    name: 'Greek Salad',
    firstName: 'Greek',
    lastName: 'Salad',
    image: '/assets/ResepSehat/DatasetMakanan/Greek_Salad.png',
    calories: 310,
    ageGroup: 'lansia',
    activityGroup: 'dalam_rumah',
    costCategory: 'hemat',
    costTier: 'Hemat',
    costPerServing: 'Rp 14.000',
    description: 'Salad mediterania segar ramah pencernaan dan tinggi antioksidan alami.',
    ingredients: [
      '1 buah mentimun jepang, potong dadu tebal',
      '2 buah tomat merah besar, potong baji',
      '½ buah bawang bombay merah, iris tipis melingkar',
      '½ buah paprika hijau, potong kotak',
      '60 g keju feta, potong dadu atau balok besar',
      '8-10 butir buah zaitun hitam (kalamata)',
      '2 sdm minyak zaitun extra virgin',
      '½ sdt oregano kering',
      'Garam dan lada secukupnya'
    ],
    instructions: [
      'Potong mentimun, tomat, dan paprika ukuran seragam agar mudah disantap.',
      'Rendam irisan bawang merah di air dingin selama 5 menit untuk mengurangi rasa pedas tajam.',
      'Campurkan mentimun, tomat, paprika, dan zaitun dalam mangkuk.',
      'Letakkan potongan keju feta di atasnya.',
      'Siram dengan minyak zaitun murni, taburi oregano kering, garam, dan lada hitam.'
    ]
  },
  {
    id: 'r4',
    name: 'Chicken Bowl',
    firstName: 'Chicken',
    lastName: 'Bowl',
    image: '/assets/ResepSehat/DatasetMakanan/Chicken_Bowl.png',
    calories: 480,
    ageGroup: 'dewasa',
    activityGroup: 'dalam_rumah',
    costCategory: 'sedang',
    costTier: 'Sedang',
    costPerServing: 'Rp 25.000',
    description: 'Dada ayam bakar juicy dengan brokoli tumis gurih dan nasi hangat.',
    ingredients: [
      '200 g dada ayam fillet tanpa kulit',
      '150 g brokoli, potong kuntum',
      '1 porsi nasi putih atau merah hangat (±150 g)',
      '1 siung bawang putih, cincang halus',
      '1 sdm minyak zaitun',
      '1 sdt kecap asin rendah natrium',
      'Garam dan lada hitam'
    ],
    instructions: [
      'Lumuri dada ayam dengan minyak zaitun, kecap asin, lada, dan sedikit garam. Diamkan 15 menit.',
      'Panggang ayam di wajan grill selama 5-6 menit tiap sisi hingga matang sempurna dan juicy.',
      'Diamkan ayam 5 menit, lalu iris serong setebal ±1 cm.',
      'Rebus brokoli sebentar 1-2 menit, tiriskan, lalu tumis dengan minyak zaitun dan bawang putih.',
      'Tata nasi di satu sisi, brokoli di sisi lain, dan irisan ayam lezat di bagian depan.'
    ]
  },
  {
    id: 'r5',
    name: 'Avocado Toast',
    firstName: 'Avocado',
    lastName: 'Toast',
    image: '/assets/ResepSehat/DatasetMakanan/Avocado_Toast.png',
    calories: 340,
    ageGroup: 'dewasa',
    activityGroup: 'luar_rumah',
    costCategory: 'hemat',
    costTier: 'Hemat',
    costPerServing: 'Rp 12.000',
    description: 'Roti gandum renyah dengan alpukat lembut dan poached egg lumer.',
    ingredients: [
      '1 butir telur ayam segar',
      '½ buah alpukat matang',
      '2 lembar roti gandum (whole grain)',
      '80 g snow peas (kacang polong gula)',
      '1 batang daun bawang, iris tipis',
      '1 sdt minyak zaitun & perasan lemon',
      '1 sdt cuka putih untuk poaching'
    ],
    instructions: [
      'Didihkan air kecil dalam panci, beri cuka putih. Buat pusaran halus lalu masukkan telur 3-4 menit sampai putih set dan kuning lembut.',
      'Tumis snow peas 2-3 menit hingga hijau cerah dan renyah.',
      'Panggang roti gandum hingga renyah keemasan.',
      'Iris alpukat tipis, beri lemon, garam, dan lada.',
      'Susun roti, alpukat, snow peas, dan poached egg di atasnya. Taburi daun bawang dan cabai flakes.'
    ]
  },
  {
    id: 'r6',
    name: 'Breakfast Hash',
    firstName: 'Breakfast',
    lastName: 'Hash',
    image: '/assets/ResepSehat/DatasetMakanan/Breakfast_Hash.png',
    calories: 390,
    ageGroup: 'dewasa',
    activityGroup: 'dalam_rumah',
    costCategory: 'sedang',
    costTier: 'Sedang',
    costPerServing: 'Rp 20.000',
    description: 'Tumisan daging asap lembut kaya paprika, kale, dan telur mata sapi setengah matang.',
    ingredients: [
      '2 butir telur ayam',
      '100 g daging asap atau corned beef, potong kotak',
      '3 buah paprika mini, iris',
      '½ buah bawang bombay, iris tipis',
      '1 genggam kale atau bayam segar',
      '1 siung bawang putih, cincang',
      '1 sdm minyak zaitun'
    ],
    instructions: [
      'Tumis daging asap 3-4 menit sampai harum dan pinggiran agak garing.',
      'Masukkan bawang bombay dan bawang putih selama 2 menit, lalu paprika selama 3 menit.',
      'Tambahkan kale, aduk 1 menit hingga layu.',
      'Masak telur mata sapi di wajan terpisah dengan kuning lembut.',
      'Sajikan hash di piring dan letakkan telur di atasnya dengan taburan parsley.'
    ]
  },
  {
    id: 'r7',
    name: 'Chicken Stir-Fry',
    firstName: 'Chicken',
    lastName: 'Stir-Fry',
    image: '/assets/ResepSehat/DatasetMakanan/Chicken_Stir-Fry.png',
    calories: 440,
    ageGroup: 'lansia',
    activityGroup: 'luar_rumah',
    costCategory: 'sedang',
    costTier: 'Sedang',
    costPerServing: 'Rp 24.000',
    description: 'Tumis warna-warni dada ayam, kubis brussel, wortel, dan kentang baby lembut.',
    ingredients: [
      '250 g dada ayam fillet, potong dadu 2 cm',
      '100 g kubis brussel belah dua & 100 g brokoli',
      '80 g buncis & 1 buah wortel iris serong',
      '4 buah kentang baby, rebus lalu potong',
      '2 siung bawang putih, 1½ sdm minyak zaitun',
      '1 sdt kecap asin, oregano, garam, dan lada'
    ],
    instructions: [
      'Lumuri ayam dengan minyak zaitun, kecap asin, rempah, dan diamkan 15 menit.',
      'Rebus sebentar sayuran 2 menit lalu tiriskan ke air es.',
      'Tumis ayam 5-6 menit hingga matang kecokelatan, angkat.',
      'Tumis bawang putih, masukkan kubis brussel dan kentang hingga karamelisasi.',
      'Masukkan sisa sayuran dan campurkan ayam kembali. Aduk rata hingga matang harum.'
    ]
  },
  {
    id: 'r8',
    name: 'French Toast',
    firstName: 'French',
    lastName: 'Toast',
    image: '/assets/ResepSehat/DatasetMakanan/French_Toast.png',
    calories: 380,
    ageGroup: 'lansia',
    activityGroup: 'dalam_rumah',
    costCategory: 'hemat',
    costTier: 'Hemat',
    costPerServing: 'Rp 13.000',
    description: 'Sarapan manis bernutrisi tinggi dengan aneka buah berry segar dan madu murni.',
    ingredients: [
      '4 lembar roti tawar tebal gandum',
      '2 butir telur ayam & 100 ml susu cair rendah lemak',
      '1 sdt ekstrak vanila & ½ sdt kayu manis bubuk',
      '1 sdm madu murni & 1 sdm mentega',
      'Stroberi, blueberry, blackberry, kiwi, nanas',
      'Madu alami untuk siraman'
    ],
    instructions: [
      'Kocok telur, susu, vanila, kayu manis, dan madu dalam piring datar.',
      'Celupkan roti 15-20 detik per sisi hingga meresap merata.',
      'Panggang di wajan anti lengket dengan sedikit mentega 2-3 menit tiap sisi sampai keemasan.',
      'Tata French toast di piring dan susun buah-buahan segar di sekitarnya.',
      'Beri tetesan madu murni sebelum dinikmati.'
    ]
  }
];

export const WORKOUTS_DATA = [
  // Dalam Rumah
  {
    id: 'w_dr_1',
    name: 'Sumo Squat',
    category: 'didalam_rumah',
    categoryLabel: 'Didalam Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Paha & Gluteus',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4',
    thumbnail: '/assets/dashboard/work1.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_dr_2',
    name: 'Push Up',
    category: 'didalam_rumah',
    categoryLabel: 'Didalam Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Dada & Tricep',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Push_Up.mp4',
    thumbnail: '/assets/dashboard/work1.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_dr_3',
    name: 'Sit Up',
    category: 'didalam_rumah',
    categoryLabel: 'Didalam Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Perut (Core)',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Sit_Up.mp4',
    thumbnail: '/assets/dashboard/work1.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_dr_4',
    name: 'Bicycle Kick',
    category: 'didalam_rumah',
    categoryLabel: 'Didalam Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Perut Samping (Obliques)',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Bycycle_Kick.mp4',
    thumbnail: '/assets/dashboard/work1.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_dr_5',
    name: 'Flutter Kicks',
    category: 'didalam_rumah',
    categoryLabel: 'Didalam Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Perut Bawah',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Flutter_kicks.mp4',
    thumbnail: '/assets/dashboard/work1.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_dr_6',
    name: 'Mountain Climbers',
    category: 'didalam_rumah',
    categoryLabel: 'Didalam Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Kardio & Perut',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Mountain_Climbers.mp4',
    thumbnail: '/assets/dashboard/work1.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_dr_7',
    name: 'Jumping Jacks',
    category: 'didalam_rumah',
    categoryLabel: 'Didalam Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Kardio Tubuh Total',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Jumping_Jacks.mp4',
    thumbnail: '/assets/dashboard/work1.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_dr_8',
    name: 'Tricep Dip',
    category: 'didalam_rumah',
    categoryLabel: 'Didalam Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Tricep & Lengan',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Tricep_Dip.mp4',
    thumbnail: '/assets/dashboard/work1.png',
    ageGroup: 'dewasa',
  },

  // Luar Rumah
  {
    id: 'w_lr_1',
    name: 'Jalan Kaki Cepat',
    category: 'diluar_rumah',
    categoryLabel: 'Diluar Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Kardio & Stamina',
    video: '/assets/Workout/DatasetAktivitas/LuarRumah/Jalan_Kaki.mp4',
    thumbnail: '/assets/dashboard/work2.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_lr_2',
    name: 'Jogging Ringan',
    category: 'diluar_rumah',
    categoryLabel: 'Diluar Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Kardio & Paru-paru',
    video: '/assets/Workout/DatasetAktivitas/LuarRumah/Jogging.mp4',
    thumbnail: '/assets/dashboard/work2.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_lr_3',
    name: 'Lompat Jongkok',
    category: 'diluar_rumah',
    categoryLabel: 'Diluar Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Paha & Daya Ledak',
    video: '/assets/Workout/DatasetAktivitas/LuarRumah/Lompat_Jongkok.mp4',
    thumbnail: '/assets/dashboard/work2.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_lr_4',
    name: 'Outdoor Jumping Jacks',
    category: 'diluar_rumah',
    categoryLabel: 'Diluar Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Full Body Aerobik',
    video: '/assets/Workout/DatasetAktivitas/LuarRumah/Jumping_Jacks.mp4',
    thumbnail: '/assets/dashboard/work2.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_lr_5',
    name: 'Outdoor Push Up',
    category: 'diluar_rumah',
    categoryLabel: 'Diluar Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Dada & Bahu',
    video: '/assets/Workout/DatasetAktivitas/LuarRumah/Push_Up.mp4',
    thumbnail: '/assets/dashboard/work2.png',
    ageGroup: 'dewasa',
  },
  {
    id: 'w_lr_6',
    name: 'Sit Up V-Hold',
    category: 'diluar_rumah',
    categoryLabel: 'Diluar Rumah',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Inti Perut',
    video: '/assets/Workout/DatasetAktivitas/LuarRumah/Sit_UpV.mp4',
    thumbnail: '/assets/dashboard/work2.png',
    ageGroup: 'dewasa',
  },

  // Khusus Lansia
  {
    id: 'w_ls_1',
    name: 'Jalan Santai Teratur',
    category: 'khusus_lansia',
    categoryLabel: 'Khusus Lansia',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Kebugaran Jantung Rendah Tekanan',
    video: '/assets/Workout/DatasetAktivitas/LuarRumah/Jalan_Kaki.mp4',
    thumbnail: '/assets/dashboard/work3.png',
    ageGroup: 'lansia',
  },
  {
    id: 'w_ls_2',
    name: 'Peregangan Leher & Bahu',
    category: 'khusus_lansia',
    categoryLabel: 'Khusus Lansia',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Fleksibilitas Sendi Atas',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Tricep_Dip.mp4',
    thumbnail: '/assets/dashboard/work3.png',
    ageGroup: 'lansia',
  },
  {
    id: 'w_ls_3',
    name: 'Angkat Lutut Duduk',
    category: 'khusus_lansia',
    categoryLabel: 'Khusus Lansia',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Penguatan Pinggul Aman',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Flutter_kicks.mp4',
    thumbnail: '/assets/dashboard/work3.png',
    ageGroup: 'lansia',
  },
  {
    id: 'w_ls_4',
    name: 'Berdiri-Duduk Kursi',
    category: 'khusus_lansia',
    categoryLabel: 'Khusus Lansia',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Kekuatan Kaki Harian',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4',
    thumbnail: '/assets/dashboard/work3.png',
    ageGroup: 'lansia',
  },
  {
    id: 'w_ls_5',
    name: 'Memutar Pergelangan & Lengan',
    category: 'khusus_lansia',
    categoryLabel: 'Khusus Lansia',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Fleksibilitas & Sirkulasi Darah',
    video: '/assets/Workout/DatasetAktivitas/DalamRumah/Jumping_Jacks.mp4',
    thumbnail: '/assets/dashboard/work3.png',
    ageGroup: 'lansia',
  },
  {
    id: 'w_ls_6',
    name: 'Latihan Keseimbangan & Postur',
    category: 'khusus_lansia',
    categoryLabel: 'Khusus Lansia',
    duration: 45,
    formattedDuration: '00:45',
    targetMuscle: 'Keseimbangan Tubuh Lansia',
    video: '/assets/Workout/DatasetAktivitas/LuarRumah/Jogging.mp4',
    thumbnail: '/assets/dashboard/work3.png',
    ageGroup: 'lansia',
  }
];

export const RINGTONE_OPTIONS = [
  { id: 'gentle_chime', name: 'Gentle Chime (Lonceng Lembut)', freq: [520, 660, 780] },
  { id: 'morning_melody', name: 'Morning Melody (Pagi Ceria)', freq: [440, 554, 659, 880] },
  { id: 'calm_waves', name: 'Calm Waves (Suara Tenang)', freq: [330, 392, 523] },
  { id: 'forest_bell', name: 'Forest Bell (Harmoni Alam)', freq: [493, 587, 740] },
];

export const WORKOUT_CATEGORIES_DATA = [
  {
    id: 'cat_dr',
    slug: 'didalam_rumah',
    name: 'Didalam Rumah',
    cardTitle: 'WORKOUT Didalam RUMAH',
    description: 'Latihan Kardio & Beban',
    image: '/assets/Workout/DalamRumah.jpg',
    isDefault: true,
  },
  {
    id: 'cat_lr',
    slug: 'diluar_rumah',
    name: 'Diluar Rumah',
    cardTitle: 'WORKOUT Diluar RUMAH',
    description: 'Latihan Kardio & Paru-paru',
    image: '/assets/Workout/LuarRumah.jpg',
    isDefault: true,
  },
  {
    id: 'cat_ls',
    slug: 'khusus_lansia',
    name: 'Khusus Lansia',
    cardTitle: 'WORKOUT Khusus LANSIA',
    description: 'Gerakan Sendi Lembut',
    image: '/assets/Workout/lansia.jpg',
    isDefault: true,
  },
];

// Helper to format 3-line typography for workout banner cards
export const getBannerInfo = (cat) => {
  const catId = cat?.slug || cat?.id || '';
  const name = cat?.name || '';
  if (catId === 'didalam_rumah' || name.toLowerCase().includes('didalam') || name.toLowerCase().includes('dalam')) {
    return { top: 'WORKOUT', highlight: 'Didalam', bottom: 'RUMAH' };
  }
  if (catId === 'diluar_rumah' || name.toLowerCase().includes('diluar') || name.toLowerCase().includes('luar')) {
    return { top: 'WORKOUT', highlight: 'Diluar', bottom: 'RUMAH' };
  }
  if (catId === 'khusus_lansia' || name.toLowerCase().includes('lansia')) {
    return { top: 'WORKOUT', highlight: 'Khusus', bottom: 'LANSIA' };
  }
  
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return { top: 'WORKOUT', highlight: parts[0], bottom: parts.slice(1).join(' ').toUpperCase() };
  }
  return { top: 'WORKOUT', highlight: name, bottom: '' };
};

// Helper to resolve the correct photo for workout banner cards
export const getCategoryBannerImage = (cat) => {
  const catId = cat?.slug || cat?.id || '';
  const name = cat?.name || '';
  if (catId === 'didalam_rumah' || name.toLowerCase().includes('didalam') || name.toLowerCase().includes('dalam')) {
    return '/assets/Workout/DalamRumah.jpg';
  }
  if (catId === 'diluar_rumah' || name.toLowerCase().includes('diluar') || name.toLowerCase().includes('luar')) {
    return '/assets/Workout/LuarRumah.jpg';
  }
  if (catId === 'khusus_lansia' || name.toLowerCase().includes('lansia')) {
    return '/assets/Workout/lansia.jpg';
  }
  return cat?.image || '/assets/Workout/DalamRumah.jpg';
};

// Helper functions for persistent local storage & API synchronization
export const getStoredRecipes = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.RECIPES);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Merge with RECIPES_DATA to ensure all 8 recipes from dataset are always present
        const existingIds = new Set(parsed.map(p => p.id));
        const merged = [...parsed];
        let hasNew = false;
        for (const def of RECIPES_DATA) {
          if (!existingIds.has(def.id)) {
            merged.push(def);
            hasNew = true;
          }
        }
        if (hasNew) {
          localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(merged));
        }
        return merged;
      }
    }
  } catch (e) {
    console.error('Error reading recipes from localStorage:', e);
  }
  localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(RECIPES_DATA));
  return RECIPES_DATA;
};

export const getStoredWorkouts = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.WORKOUTS);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Merge with WORKOUTS_DATA to ensure all 20 movements from dataset are present
        const existingIds = new Set(parsed.map(p => p.id));
        const merged = [...parsed];
        let hasNew = false;
        for (const def of WORKOUTS_DATA) {
          if (!existingIds.has(def.id)) {
            merged.push(def);
            hasNew = true;
          }
        }
        if (hasNew) {
          localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(merged));
        }
        return merged;
      }
    }
  } catch (e) {
    console.error('Error reading workouts from localStorage:', e);
  }
  localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(WORKOUTS_DATA));
  return WORKOUTS_DATA;
};

export const getStoredWorkoutCategories = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.WORKOUT_CATEGORIES);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Ensure default categories use updated images
        const updated = parsed.map(cat => {
          const defaultMatch = WORKOUT_CATEGORIES_DATA.find(d => d.id === cat.id || d.slug === cat.slug);
          if (defaultMatch) {
            return { ...cat, image: defaultMatch.image };
          }
          return cat;
        });
        localStorage.setItem(STORAGE_KEYS.WORKOUT_CATEGORIES, JSON.stringify(updated));
        return updated;
      }
    }
  } catch (e) {
    console.error('Error reading categories from localStorage:', e);
  }
  localStorage.setItem(STORAGE_KEYS.WORKOUT_CATEGORIES, JSON.stringify(WORKOUT_CATEGORIES_DATA));
  return WORKOUT_CATEGORIES_DATA;
};

export const getStoredRegisteredUsers = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.REGISTERED_USERS);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading registered users from localStorage:', e);
  }
  localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(INITIAL_USERS));
  return INITIAL_USERS;
};

// ==========================================
// 1. RESEP SEHAT & MENU MAKANAN CRUD
// ==========================================

export const fetchRecipes = async () => {
  try {
    const res = await apiClient.get('/recipes');
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      const mapped = res.data.map(r => ({
        id: r.id,
        name: r.name,
        firstName: r.firstName,
        lastName: r.lastName,
        image: r.imageUrl,
        calories: r.calories,
        ageGroup: r.ageGroup,
        activityGroup: r.activityGroup,
        description: r.description,
        ingredients: r.ingredientsText ? r.ingredientsText.split('\n').filter(Boolean) : [],
        instructions: r.instructionsText ? r.instructionsText.split('\n').filter(Boolean) : [],
      }));
      // Merge with default RECIPES_DATA so all 8 master recipes are always preserved
      const existingIds = new Set(mapped.map(m => m.id));
      const merged = [...mapped];
      for (const def of RECIPES_DATA) {
        if (!existingIds.has(def.id)) {
          merged.push(def);
        }
      }
      localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(merged));
      return merged;
    }
  } catch (err) {}
  return getStoredRecipes();
};

export const createRecipe = async (recipeData) => {
  const newId = 'r_' + Date.now();
  const firstName = recipeData.firstName || (recipeData.name ? recipeData.name.split(' ')[0] : 'Menu');
  const lastName = recipeData.lastName !== undefined ? recipeData.lastName : (recipeData.name ? recipeData.name.split(' ').slice(1).join(' ') : 'Sehat');
  
  const formattedRecipe = {
    id: newId,
    name: recipeData.name,
    firstName,
    lastName,
    calories: Number(recipeData.calories) || 350,
    ageGroup: recipeData.ageGroup || 'dewasa',
    activityGroup: recipeData.activityGroup || 'luar_rumah',
    description: recipeData.description || '',
    image: recipeData.image || recipeData.imageUrl || '/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png',
    ingredients: Array.isArray(recipeData.ingredients) 
      ? recipeData.ingredients 
      : (recipeData.ingredientsText ? recipeData.ingredientsText.split('\n').filter(Boolean) : []),
    instructions: Array.isArray(recipeData.instructions)
      ? recipeData.instructions
      : (recipeData.instructionsText ? recipeData.instructionsText.split('\n').filter(Boolean) : []),
  };

  try {
    await apiClient.post('/admin/recipes', {
      name: formattedRecipe.name,
      firstName: formattedRecipe.firstName,
      lastName: formattedRecipe.lastName,
      calories: formattedRecipe.calories,
      description: formattedRecipe.description,
      ageGroup: formattedRecipe.ageGroup,
      activityGroup: formattedRecipe.activityGroup,
      imageUrl: formattedRecipe.image,
      ingredientsText: formattedRecipe.ingredients.join('\n'),
      instructionsText: formattedRecipe.instructions.join('\n'),
    });
  } catch (e) {}

  const current = getStoredRecipes();
  const updated = [formattedRecipe, ...current];
  localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(updated));
  return formattedRecipe;
};

export const updateRecipe = async (id, recipeData) => {
  const current = getStoredRecipes();
  const index = current.findIndex(r => r.id === id);
  if (index === -1) throw new Error('Resep tidak ditemukan');

  const existing = current[index];
  const firstName = recipeData.firstName !== undefined ? recipeData.firstName : existing.firstName;
  const lastName = recipeData.lastName !== undefined ? recipeData.lastName : existing.lastName;

  const updatedItem = {
    ...existing,
    ...recipeData,
    firstName,
    lastName,
    calories: Number(recipeData.calories !== undefined ? recipeData.calories : existing.calories),
    ingredients: Array.isArray(recipeData.ingredients)
      ? recipeData.ingredients
      : (recipeData.ingredientsText !== undefined ? recipeData.ingredientsText.split('\n').filter(Boolean) : existing.ingredients),
    instructions: Array.isArray(recipeData.instructions)
      ? recipeData.instructions
      : (recipeData.instructionsText !== undefined ? recipeData.instructionsText.split('\n').filter(Boolean) : existing.instructions),
  };

  try {
    await apiClient.put(`/admin/recipes/${id}`, {
      name: updatedItem.name,
      firstName: updatedItem.firstName,
      lastName: updatedItem.lastName,
      calories: updatedItem.calories,
      description: updatedItem.description,
      ageGroup: updatedItem.ageGroup,
      activityGroup: updatedItem.activityGroup,
      imageUrl: updatedItem.image,
      ingredientsText: updatedItem.ingredients.join('\n'),
      instructionsText: updatedItem.instructions.join('\n'),
    });
  } catch (e) {}

  current[index] = updatedItem;
  localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(current));
  return updatedItem;
};

export const deleteRecipe = async (id) => {
  try {
    await apiClient.delete(`/admin/recipes/${id}`);
  } catch (e) {}

  const current = getStoredRecipes();
  const filtered = current.filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(filtered));
  return true;
};

// ==========================================
// 2. GERAKAN WORKOUT CRUD
// ==========================================

export const fetchWorkouts = async (category) => {
  try {
    const res = await apiClient.get('/workouts', { params: { category } });
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      const mapped = res.data.map(w => ({
        id: w.id,
        name: w.name,
        category: w.category,
        categoryLabel: w.categoryLabel,
        duration: w.durationSeconds,
        formattedDuration: `00:${String(w.durationSeconds).padStart(2, '0')}`,
        targetMuscle: w.targetMuscle,
        video: w.videoUrl,
        thumbnail: w.thumbnailUrl,
        ageGroup: w.ageGroup,
      }));
      // Merge with default WORKOUTS_DATA so all 20 movements from user dataset are never omitted
      const existingIds = new Set(mapped.map(m => m.id));
      const merged = [...mapped];
      for (const def of WORKOUTS_DATA) {
        if (!existingIds.has(def.id)) {
          merged.push(def);
        }
      }
      localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(merged));
      return category ? merged.filter(w => w.category === category) : merged;
    }
  } catch (err) {}

  const stored = getStoredWorkouts();
  return category ? stored.filter(w => w.category === category) : stored;
};

export const createWorkout = async (workoutData) => {
  const newId = 'w_' + Date.now();
  const duration = Number(workoutData.duration || workoutData.durationSeconds || 45);
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;
  const formattedDuration = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const newWorkout = {
    id: newId,
    name: workoutData.name,
    category: workoutData.category,
    categoryLabel: workoutData.categoryLabel || workoutData.category,
    duration,
    formattedDuration,
    targetMuscle: workoutData.targetMuscle || 'Kardio & Otot Inti',
    video: workoutData.video || workoutData.videoUrl || '/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4',
    thumbnail: workoutData.thumbnail || workoutData.thumbnailUrl || '/assets/dashboard/work1.png',
    ageGroup: workoutData.ageGroup || 'dewasa',
  };

  try {
    await apiClient.post('/admin/workouts', {
      name: newWorkout.name,
      category: newWorkout.category,
      categoryLabel: newWorkout.categoryLabel,
      durationSeconds: newWorkout.duration,
      targetMuscle: newWorkout.targetMuscle,
      videoUrl: newWorkout.video,
      thumbnailUrl: newWorkout.thumbnail,
      ageGroup: newWorkout.ageGroup,
    });
  } catch (e) {}

  const current = getStoredWorkouts();
  const updated = [newWorkout, ...current];
  localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(updated));
  return newWorkout;
};

export const updateWorkout = async (id, workoutData) => {
  const current = getStoredWorkouts();
  const index = current.findIndex(w => w.id === id);
  if (index === -1) throw new Error('Gerakan workout tidak ditemukan');

  const existing = current[index];
  const duration = Number(workoutData.duration || workoutData.durationSeconds || existing.duration);
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;
  const formattedDuration = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const updatedItem = {
    ...existing,
    ...workoutData,
    duration,
    formattedDuration,
  };

  try {
    await apiClient.put(`/admin/workouts/${id}`, {
      name: updatedItem.name,
      category: updatedItem.category,
      categoryLabel: updatedItem.categoryLabel,
      durationSeconds: updatedItem.duration,
      targetMuscle: updatedItem.targetMuscle,
      videoUrl: updatedItem.video,
      thumbnailUrl: updatedItem.thumbnail,
      ageGroup: updatedItem.ageGroup,
    });
  } catch (e) {}

  current[index] = updatedItem;
  localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(current));
  return updatedItem;
};

export const deleteWorkout = async (id) => {
  try {
    await apiClient.delete(`/admin/workouts/${id}`);
  } catch (e) {}

  const current = getStoredWorkouts();
  const filtered = current.filter(w => w.id !== id);
  localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(filtered));
  return true;
};

// ==========================================
// 3. JENIS / KATEGORI WORKOUT CRUD
// ==========================================

export const fetchWorkoutCategories = async () => {
  try {
    const res = await apiClient.get('/workout-categories');
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      const mapped = res.data.map(c => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        cardTitle: c.cardTitle,
        description: c.description,
        image: c.imageUrl,
        isDefault: c.isDefault,
      }));
      localStorage.setItem(STORAGE_KEYS.WORKOUT_CATEGORIES, JSON.stringify(mapped));
      return mapped;
    }
  } catch (err) {}

  return getStoredWorkoutCategories();
};

export const createWorkoutCategory = async (categoryData) => {
  const slug = categoryData.slug || categoryData.name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const newCategory = {
    id: 'cat_' + Date.now(),
    slug,
    name: categoryData.name,
    cardTitle: categoryData.cardTitle || `WORKOUT ${categoryData.name.toUpperCase()}`,
    description: categoryData.description || 'Latihan Kustom SehatHarian',
    image: categoryData.image || categoryData.imageUrl || '/assets/dashboard/work1.png',
    isDefault: false,
  };

  try {
    await apiClient.post('/admin/workout-categories', {
      slug: newCategory.slug,
      name: newCategory.name,
      cardTitle: newCategory.cardTitle,
      description: newCategory.description,
      imageUrl: newCategory.image,
    });
  } catch (e) {}

  const current = getStoredWorkoutCategories();
  const updated = [...current, newCategory];
  localStorage.setItem(STORAGE_KEYS.WORKOUT_CATEGORIES, JSON.stringify(updated));
  return newCategory;
};

export const updateWorkoutCategory = async (id, categoryData) => {
  const current = getStoredWorkoutCategories();
  const index = current.findIndex(c => c.id === id);
  if (index === -1) throw new Error('Kategori tidak ditemukan');

  const updatedItem = {
    ...current[index],
    ...categoryData,
  };

  try {
    await apiClient.put(`/admin/workout-categories/${id}`, {
      name: updatedItem.name,
      cardTitle: updatedItem.cardTitle,
      description: updatedItem.description,
      imageUrl: updatedItem.image,
    });
  } catch (e) {}

  current[index] = updatedItem;
  localStorage.setItem(STORAGE_KEYS.WORKOUT_CATEGORIES, JSON.stringify(current));
  return updatedItem;
};

export const deleteWorkoutCategory = async (id) => {
  const current = getStoredWorkoutCategories();
  const target = current.find(c => c.id === id);
  if (target && target.isDefault) {
    throw new Error('Kategori bawaan sistem tidak dapat dihapus');
  }

  try {
    await apiClient.delete(`/admin/workout-categories/${id}`);
  } catch (e) {}

  const filtered = current.filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEYS.WORKOUT_CATEGORIES, JSON.stringify(filtered));
  return true;
};

// ==========================================
// 4. DAFTAR AKUN TERDAFTAR (USER ACCOUNTS)
// ==========================================

export const fetchRegisteredUsers = async () => {
  try {
    const res = await apiClient.get('/admin/users');
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      const mapped = res.data.map(u => ({
        id: u.id,
        username: u.username,
        email: u.email,
        birthDate: u.birthDate,
        ageGroup: u.ageGroup,
        activityGroup: u.activityGroup,
        avatar: u.avatarUrl || '/assets/gambar1.jpg',
        role: u.role || 'user',
        joinedDate: u.createdAt ? u.createdAt.split('T')[0] : '2026-09-01',
      }));
      localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(mapped));
      return mapped;
    }
  } catch (err) {}

  return getStoredRegisteredUsers();
};

export const updateUserRole = async (userId, newRole) => {
  try {
    await apiClient.patch(`/admin/users/${userId}/role`, { role: newRole });
  } catch (e) {}

  const current = getStoredRegisteredUsers();
  const updated = current.map(u => u.id === userId ? { ...u, role: newRole } : u);
  localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(updated));
  return updated.find(u => u.id === userId);
};
