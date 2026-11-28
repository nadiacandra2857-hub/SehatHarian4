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
('r1', 'Buddha Bowl', 'Buddha', 'Bowl', 420, 'Kombinasi kaya serat, vitamin, dan protein nabati.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png', '1 porsi nasi, 1 butir telur, 1/2 alpukat, 4 tomat ceri, 30g keju, arugula, 1 sdm minyak zaitun', 'Rebus telur 8-9 menit, cuci sayuran, potong tomat ceri dan alpukat, tata nasi dan bahan lainnya, siram dressing'),
('r2', 'Salad Prosciutto', 'Salad', 'Prosciutto', 360, 'Perpaduan segar sayuran renyah dan buncis dengan aroma gurih.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Salad_Prosciutto.png', '100g buncis, selada romaine, arugula, 60g prosciutto, perasan lemon, minyak zaitun extra virgin', 'Rebus buncis 2-3 menit lalu tiriskan ke air es, campur dressing minyak zaitun, tata selada dan lembaran prosciutto'),
('r3', 'Greek Salad', 'Greek', 'Salad', 310, 'Salad mediterania segar ramah pencernaan dan tinggi antioksidan.', 'lansia', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Greek_Salad.png', '1 mentimun, 2 tomat, 1/2 bawang bombay, 60g keju feta, zaitun hitam, oregano, minyak zaitun', 'Potong sayuran seragam, campur dengan zaitun dan keju feta, taburi oregano dan minyak zaitun'),
('r4', 'Chicken Bowl', 'Chicken', 'Bowl', 480, 'Dada ayam bakar juicy dengan brokoli tumis dan nasi hangat.', 'dewasa', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Chicken_Bowl.png', '200g dada ayam fillet, 150g brokoli, 1 porsi nasi, bawang putih, minyak zaitun, kecap asin', 'Marinasi dada ayam, panggang 5-6 menit tiap sisi, tumis brokoli dengan bawang putih, sajikan di samping nasi hangat'),
('r5', 'Avocado Toast', 'Avocado', 'Toast', 340, 'Roti gandum renyah dengan alpukat lembut dan poached egg lumer.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Avocado_Toast.png', '1 butir telur ayam segar, 1/2 buah alpukat matang, 2 lembar roti gandum, 80g snow peas, daun bawang, minyak zaitun', 'Didihkan air dan buat pusaran untuk poached egg selama 3-4 menit, panggang roti gandum, lumatkan alpukat dengan lemon dan garam, susun di atas roti'),
('r6', 'Breakfast Hash', 'Breakfast', 'Hash', 390, 'Tumisan daging asap lembut kaya paprika, kale, dan telur mata sapi setengah matang.', 'dewasa', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Breakfast_Hash.png', '2 butir telur ayam, 100g daging asap/corned beef, 3 buah paprika mini, 1/2 bawang bombay, 1 genggam kale/bayam, minyak zaitun', 'Tumis daging asap sampai harum, masukkan bombay, paprika, dan kale, masak telur mata sapi di wajan terpisah lalu sajikan di atas hash hangat'),
('r7', 'Chicken Stir-Fry', 'Chicken', 'Stir-Fry', 450, 'Tumis ayam jamur dan brokoli dengan bumbu oriental ringan kaya protein.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Chicken_Stir-Fry.png', '200g dada ayam potong dadu, 100g jamur kancing, 100g brokoli, 1 sdm saus tiram rendah garam, 1 sdm kecap asin, minyak wijen', 'Tumis bawang putih sampai harum, masukkan dada ayam hingga berubah warna, tambahkan jamur dan brokoli, bumbui saus tiram dan minyak wijen'),
('r8', 'French Toast', 'French', 'Toast', 380, 'Roti panggang kayu manis lembut beraroma vanilla dengan topping buah segar dan madu murni.', 'lansia', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/French_Toast.png', '4 lembar roti gandum tebal, 2 butir telur ayam, 100ml susu cair, 1/2 sdt kayu manis bubuk, 1 sdm madu murni, stroberi segar', 'Kocok telur bersama susu dan kayu manis bubuk, celupkan roti hingga meresap, panggang di wajan beroleskan sedikit butter sampai keemasan, sajikan dengan madu');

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
