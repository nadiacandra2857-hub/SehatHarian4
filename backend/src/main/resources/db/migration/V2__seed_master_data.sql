-- V2__seed_master_data.sql
-- Data awal untuk resep sehat, gerakan workout, dan pengguna default

-- 1. Pengguna Default: Nadia Candra (password: password123 di-hash dengan BCrypt)
-- Hash BCrypt untuk 'password123': $2a$10$wK8fD8mB4vN1pL1XvF6Ere71uVv8Rz5hGvF3N4M1s1A0Q5wX7g5E2
INSERT INTO users (id, username, email, password_hash, birth_date, age_group, activity_group, avatar_url, theme)
VALUES (
    'u_nadia_default',
    'Nadia Candra',
    'nadia.candra@example.com',
    '$2a$10$wK8fD8mB4vN1pL1XvF6Ere71uVv8Rz5hGvF3N4M1s1A0Q5wX7g5E2',
    '1998-05-15',
    'dewasa',
    'luar_rumah',
    '/assets/gambar1.jpg',
    'light'
);

-- 2. Sleep Schedule Nadia
INSERT INTO sleep_schedule (id, user_id, sleep_time, wake_time, sleep_ringtone, wake_ringtone, total_sleep_hours)
VALUES (
    'slp_nadia_1',
    'u_nadia_default',
    '22:00',
    '06:00',
    'calm_waves',
    'gentle_chime',
    8.0
);

-- 3. Resep Sehat Master (Dataset Lengkap 8 Menu)
INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
VALUES
('r1', 'Buddha Bowl', 'Buddha', 'Bowl', 420, 'Kombinasi kaya serat, vitamin, dan protein nabati yang memberi rasa kenyang stabil.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png', 
'1 porsi nasi putih hangat (±150 g)
1 butir telur ayam
½ buah alpukat matang
4 buah tomat ceri
30 g keju, potong dadu
1 genggam arugula dan selada keriting
1 sdm tauge kecil
1 sdm minyak zaitun
1 sdt perasan lemon atau jeruk nipis
Sedikit garam dan lada hitam', 
'Rebus telur selama 8-9 menit sampai matang dengan kuning yang masih sedikit lembut. Dinginkan di air es, kupas, lalu belah dua.
Masak nasi seperti biasa, lalu sisihkan agar tidak terlalu panas saat disajikan.
Cuci arugula dan selada, tiriskan sampai benar-benar kering.
Belah tomat ceri jadi dua, iris alpukat tipis memanjang, dan potong keju dadu.
Campur minyak zaitun, perasan lemon, garam, dan lada. Aduk rata.
Letakkan nasi di satu sisi, lalu atur sayuran hijau, telur, alpukat (kipas di tengah), tomat, dan keju secara terpisah agar tampil seperti di foto.
Siram dressing tipis-tipis, taburi wijen dan microgreens, lalu tambahkan sedikit saus sambal di atas alpukat.'),

('r2', 'Salad Prosciutto', 'Salad', 'Prosciutto', 360, 'Perpaduan segar sayuran renyah, asparagus, stroberi segar, dan gurihnya prosciutto berkualitas.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Salad_Prosciutto.png', 
'100 g campuran daun salad (arugula, bayam muda, selada merah)
6 batang asparagus
6 buah stroberi segar
4 lembar prosciutto (bisa diganti smoked beef atau beef bacon)
50 g keju feta atau ricotta, remukkan
3 sdm kacang polong hijau (green peas)
1 buah jeruk nipis, iris tipis
2 sdm minyak zaitun
1 sdm cuka balsamic atau perasan jeruk nipis
1 sdt madu
Sedikit garam dan lada hitam', 
'Buang bagian bawah yang keras, lalu rebus 2-3 menit sampai hijau cerah tapi masih renyah. Pindahkan ke air es agar warnanya tetap segar, tiriskan.
Rebus kacang polong 1-2 menit, lalu tiriskan dan dinginkan.
Belah stroberi jadi dua atau empat, potong asparagus sepanjang 5-6 cm (atau biarkan utuh agar tampil seperti di foto), dan iris jeruk nipis tipis-tipis.
Kocok minyak zaitun, cuka balsamic, madu, garam, dan lada sampai tercampur rata.
Alasi piring dengan daun salad, lalu tata asparagus, stroberi, dan kacang polong secara acak.
Sobek-sobek prosciutto dan letakkan di beberapa titik, remukkan keju di atasnya, lalu taruh irisan jeruk nipis di tengah.
Siram dressing sesaat sebelum disajikan supaya daun tidak layu.'),

('r3', 'Greek Salad', 'Greek', 'Salad', 310, 'Salad mediterania segar ramah pencernaan dan tinggi antioksidan alami.', 'lansia', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Greek_Salad.png', 
'100 g keju feta, potong dadu
1 buah mentimun sedang, potong dadu
6 buah tomat ceri merah/kuning, belah dua
8 buah zaitun hijau dan hitam (kalamata)
1 genggam selada keriting
1 genggam radicchio atau selada merah
1 batang endive atau romaine, sobek kasar
¼ bawang merah, iris tipis (opsional)
3 sdm minyak zaitun extra virgin
1 sdm cuka anggur merah atau perasan lemon
1 sdt oregano kering
Sedikit garam dan lada hitam', 
'Cuci semua daun salad, lalu tiriskan sampai benar-benar kering agar dressing menempel.
Potong mentimun dan feta berbentuk dadu, belah tomat, dan sobek daun salad dengan tangan.
Kocok minyak zaitun, cuka, oregano, garam, dan lada sampai tercampur rata.
Letakkan selada keriting di dasar dan sisi mangkuk.
Susun isi. Tata radicchio, endive, mentimun, tomat, dan zaitun di atasnya.
Letakkan feta di bagian atas, jangan diaduk terlalu keras supaya tidak hancur.
Siram dressing sesaat sebelum disajikan, lalu taburi sedikit oregano.'),

('r4', 'Chicken Bowl', 'Chicken', 'Bowl', 480, 'Dada ayam bakar juicy dengan brokoli tumis gurih dan nasi hangat.', 'dewasa', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Chicken_Bowl.png', 
'2 potong dada ayam fillet (±300 g)
1 sdm minyak zaitun
1 sdt madu
1 sdt kecap asin
2 siung bawang putih, parut
½ sdt paprika bubuk
½ sdt cabai flakes
1 buah brokoli sedang (±250 g), potong kuntum
1 sdm minyak zaitun
2 porsi nasi putih hangat (±300 g)', 
'Belah tipis dada ayam agar matangnya merata. Campur minyak zaitun, madu, kecap asin, bawang putih, paprika, garam, dan lada, lalu lumuri ayam. Diamkan 15-30 menit.
Panaskan wajan grill atau teflon dengan api sedang. Masak ayam 5-6 menit per sisi sampai matang dan kecokelatan. Pastikan bagian dalam tidak berwarna merah muda.
Diamkan ayam 5 menit, lalu iris serong setebal ±1 cm agar tetap juicy.
Rebus brokoli sebentar 1-2 menit lalu tiriskan. Tumis dengan minyak zaitun dan bawang putih selama 3-4 menit sampai ada sedikit bagian yang gosong. Beri garam dan lada.
Letakkan nasi di satu sisi, brokoli di sisi lain, dan ayam iris di bagian bawah.'),

('r5', 'Avocado Toast', 'Avocado', 'Toast', 340, 'Roti gandum renyah dengan alpukat lembut dan poached egg lumer.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Avocado_Toast.png', 
'1 butir telur ayam segar
½ buah alpukat matang
2 lembar roti gandum (whole grain)
80 g snow peas (kacang polong gula)
1 batang daun bawang, iris tipis
1 sdt minyak zaitun
1 sdt perasan lemon
Cuka putih', 
'Didihkan air dalam panci kecil, lalu kecilkan api sampai hanya muncul gelembung halus. Tambahkan cuka putih.
Pecahkan telur ke mangkuk kecil. Buat pusaran lembut di air, lalu masukkan telur perlahan. Masak 3-4 menit sampai putihnya set tapi kuning masih lembut. Angkat dengan sendok berlubang dan tiriskan di tisu.
Panaskan minyak zaitun, tumis snow peas 2-3 menit dengan api besar sampai hijau cerah tapi masih renyah. Beri garam dan lada.
Panggang roti gandum sampai kecokelatan dan renyah.
Iris alpukat tipis, lalu beri perasan lemon, garam, dan lada agar tidak cepat menghitam.
Letakkan roti di sisi atas, alpukat di kiri, snow peas di kanan, dan telur poached di tengah.
Taburi daun bawang, lada hitam, dan cabai flakes. Saat dimakan, tusuk kuning telur agar lelehannya membasahi roti dan alpukat.'),

('r6', 'Breakfast Hash', 'Breakfast', 'Hash', 390, 'Tumisan daging asap lembut kaya paprika, kale, dan telur mata sapi setengah matang.', 'dewasa', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Breakfast_Hash.png', 
'2 butir telur ayam
100 g daging asap, corned beef, atau smoked beef, potong kotak kecil
3 buah paprika mini (atau 1 paprika merah dan 1 paprika oranye ukuran kecil), iris
½ buah bawang bombay, iris tipis
1 genggam kale atau bayam, cincang halus
1 siung bawang putih, cincang
1 sdm minyak zaitun atau mentega
Parsley cincang, lada dan garam', 
'Potong daging asap kotak kecil, iris paprika dan bawang bombay, lalu cincang kale dan bawang putih.
Panaskan separuh minyak di wajan dengan api sedang. Tumis daging asap 3-4 menit sampai pinggirannya sedikit garing, lalu angkat sebagian jika terlalu berminyak.
Dalam wajan yang sama, masukkan bawang bombay dan bawang putih. Masak 2 menit sampai harum, lalu tambahkan paprika dan masak 3-4 menit sampai layu tapi masih sedikit renyah.
Kembalikan daging ke wajan, tambahkan paprika bubuk, garam, dan lada. Masukkan kale dan aduk 1 menit sampai layu.
Tata hash di piring dengan sedikit celah di bagian tengah untuk telur.
Di wajan terpisah, panaskan sisa minyak dengan api kecil. Pecahkan telur, masak 2-3 menit sampai putihnya set tapi kuningnya masih lembut. Tutup wajan sebentar agar bagian atas putih telur ikut matang.
Letakkan telur di atas hash, taburi parsley dan lada hitam.'),

('r7', 'Chicken Stir-Fry', 'Chicken', 'Stir-Fry', 440, 'Tumis warna-warni dada ayam fillet dengan kubis brussel, kentang baby, dan aneka sayuran segar.', 'lansia', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Chicken_Stir-Fry.png', 
'250 g dada ayam fillet, potong dadu ±2 cm
100 g kubis brussel, belah dua
100 g brokoli, potong kuntum kecil
80 g buncis, potong 4-5 cm
1 buah wortel, iris tebal serong
4 buah kentang baby, rebus lalu iris tebal
2 siung bawang putih, cincang
1½ sdm minyak zaitun
1 sdt kecap asin
½ sdt oregano atau mixed herbs
Garam dan lada hitam', 
'Lumuri ayam dengan 1 sdt minyak zaitun, kecap asin, herba, paprika bubuk, garam, dan lada. Diamkan 15 menit.
Rebus kubis brussel, wortel, brokoli, dan buncis selama 2-3 menit, lalu pindahkan ke air es dan tiriskan. Rebus kentang baby sampai empuk (±12 menit), lalu iris.
Panaskan separuh minyak di wajan dengan api sedang-besar. Masak ayam 5-6 menit sampai kecokelatan dan matang. Angkat dan sisihkan.
Di wajan yang sama, tumis bawang putih sebentar sampai harum. Masukkan kubis brussel (sisi potong menghadap bawah) dan kentang, masak 3 menit sampai sedikit kecokelatan.
Masukkan wortel, buncis, dan brokoli, tumis 2-3 menit. Kembalikan ayam ke wajan.
Aduk rata, cicipi, lalu tambahkan garam, lada, atau perasan lemon bila perlu.'),

('r8', 'French Toast', 'French', 'Toast', 380, 'Sarapan manis bernutrisi tinggi dengan aneka buah berry segar dan madu murni.', 'lansia', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/French_Toast.png', 
'4 lembar roti tawar tebal (lebih enak yang agak kering atau sehari sebelumnya)
2 butir telur ayam
100 ml susu cair
1 sdt ekstrak vanila
½ sdt kayu manis bubuk
1 sdm gula pasir atau madu
1 sdm mentega untuk memanggang
4 buah stroberi, potong
2 sdm blueberry
2 sdm blackberry
1 buah kiwi, iris
Beberapa potong nanas atau mangga
Madu atau sirup maple
Gula halus untuk taburan', 
'Kocok telur, susu, vanila, kayu manis, dan gula sampai tercampur rata. Tuang ke piring lebar agar mudah merendam roti.
Celupkan tiap lembar roti selama 15-20 detik per sisi sampai meresap, tapi jangan sampai terlalu basah dan hancur.
Lelehkan mentega di wajan anti lengket dengan api sedang-kecil.
Masak roti 2-3 menit per sisi sampai kecokelatan keemasan. Jangan gunakan api besar agar bagian dalam matang dan luar tidak gosong.
Cuci dan potong semua buah.
Tumpuk atau tata French toast, lalu letakkan blueberry di atasnya. Sandingkan blackberry, stroberi, kiwi, dan nanas di sekelilingnya.
Siram madu atau sirup maple, lalu taburi gula halus bila suka.');

-- 4. Workout Master (Dataset Lengkap 20 Gerakan: Didalam Rumah, Diluar Rumah, Khusus Lansia)
INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
VALUES
-- Didalam Rumah (8 Gerakan)
('w_dr_1', 'Sumo Squat', 'didalam_rumah', 'Didalam Rumah', 45, 'Paha & Gluteus', '/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_dr_2', 'Push Up', 'didalam_rumah', 'Didalam Rumah', 45, 'Dada & Tricep', '/assets/Workout/DatasetAktivitas/DalamRumah/Push_Up.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_dr_3', 'Sit Up', 'didalam_rumah', 'Didalam Rumah', 45, 'Perut (Core)', '/assets/Workout/DatasetAktivitas/DalamRumah/Sit_Up.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_dr_4', 'Bicycle Kick', 'didalam_rumah', 'Didalam Rumah', 45, 'Perut Samping (Obliques)', '/assets/Workout/DatasetAktivitas/DalamRumah/Bycycle_Kick.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_dr_5', 'Flutter Kicks', 'didalam_rumah', 'Didalam Rumah', 45, 'Perut Bawah', '/assets/Workout/DatasetAktivitas/DalamRumah/Flutter_kicks.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_dr_6', 'Mountain Climbers', 'didalam_rumah', 'Didalam Rumah', 45, 'Kardio & Perut', '/assets/Workout/DatasetAktivitas/DalamRumah/Mountain_Climbers.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_dr_7', 'Jumping Jacks', 'didalam_rumah', 'Didalam Rumah', 45, 'Kardio Tubuh Total', '/assets/Workout/DatasetAktivitas/DalamRumah/Jumping_Jacks.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_dr_8', 'Tricep Dip', 'didalam_rumah', 'Didalam Rumah', 45, 'Tricep & Lengan', '/assets/Workout/DatasetAktivitas/DalamRumah/Tricep_Dip.mp4', '/assets/dashboard/work1.png', 'dewasa'),

-- Diluar Rumah (6 Gerakan)
('w_lr_1', 'Jalan Kaki Cepat', 'diluar_rumah', 'Diluar Rumah', 45, 'Kardio & Stamina', '/assets/Workout/DatasetAktivitas/LuarRumah/Jalan_Kaki.mp4', '/assets/dashboard/work2.png', 'dewasa'),
('w_lr_2', 'Jogging Ringan', 'diluar_rumah', 'Diluar Rumah', 45, 'Kardio & Paru-paru', '/assets/Workout/DatasetAktivitas/LuarRumah/Jogging.mp4', '/assets/dashboard/work2.png', 'dewasa'),
('w_lr_3', 'Lompat Jongkok', 'diluar_rumah', 'Diluar Rumah', 45, 'Paha & Daya Ledak', '/assets/Workout/DatasetAktivitas/LuarRumah/Lompat_Jongkok.mp4', '/assets/dashboard/work2.png', 'dewasa'),
('w_lr_4', 'Outdoor Jumping Jacks', 'diluar_rumah', 'Diluar Rumah', 45, 'Full Body Aerobik', '/assets/Workout/DatasetAktivitas/LuarRumah/Jumping_Jacks.mp4', '/assets/dashboard/work2.png', 'dewasa'),
('w_lr_5', 'Outdoor Push Up', 'diluar_rumah', 'Diluar Rumah', 45, 'Dada & Bahu', '/assets/Workout/DatasetAktivitas/LuarRumah/Push_Up.mp4', '/assets/dashboard/work2.png', 'dewasa'),
('w_lr_6', 'Sit Up V-Hold', 'diluar_rumah', 'Diluar Rumah', 45, 'Inti Perut', '/assets/Workout/DatasetAktivitas/LuarRumah/Sit_UpV.mp4', '/assets/dashboard/work2.png', 'dewasa'),

-- Khusus Lansia (6 Gerakan)
('w_ls_1', 'Jalan Santai Teratur', 'khusus_lansia', 'Khusus Lansia', 45, 'Kebugaran Jantung', '/assets/Workout/DatasetAktivitas/LuarRumah/Jalan_Kaki.mp4', '/assets/dashboard/work3.png', 'lansia'),
('w_ls_2', 'Peregangan Leher & Bahu', 'khusus_lansia', 'Khusus Lansia', 45, 'Fleksibilitas Sendi Atas', '/assets/Workout/DatasetAktivitas/DalamRumah/Tricep_Dip.mp4', '/assets/dashboard/work3.png', 'lansia'),
('w_ls_3', 'Angkat Lutut Duduk', 'khusus_lansia', 'Khusus Lansia', 45, 'Penguatan Pinggul Aman', '/assets/Workout/DatasetAktivitas/DalamRumah/Flutter_kicks.mp4', '/assets/dashboard/work3.png', 'lansia'),
('w_ls_4', 'Berdiri-Duduk Kursi', 'khusus_lansia', 'Khusus Lansia', 45, 'Kekuatan Kaki Harian', '/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4', '/assets/dashboard/work3.png', 'lansia'),
('w_ls_5', 'Memutar Pergelangan & Lengan', 'khusus_lansia', 'Khusus Lansia', 45, 'Fleksibilitas & Sirkulasi Darah', '/assets/Workout/DatasetAktivitas/DalamRumah/Jumping_Jacks.mp4', '/assets/dashboard/work3.png', 'lansia'),
('w_ls_6', 'Latihan Keseimbangan & Postur', 'khusus_lansia', 'Khusus Lansia', 45, 'Keseimbangan Tubuh Lansia', '/assets/Workout/DatasetAktivitas/LuarRumah/Jogging.mp4', '/assets/dashboard/work3.png', 'lansia');
