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

-- 3. Resep Sehat Master
INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
VALUES
('r1', 'Buddha Bowl', 'Buddha', 'Bowl', 420, 'Kombinasi kaya serat, vitamin, dan protein nabati.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png', '1 porsi nasi, 1 butir telur, 1/2 alpukat, 4 tomat ceri, 30g keju, arugula, 1 sdm minyak zaitun', 'Rebus telur 8-9 menit, cuci sayuran, potong tomat ceri dan alpukat, tata nasi dan bahan lainnya, siram dressing'),
('r2', 'Salad Prosciutto', 'Salad', 'Prosciutto', 360, 'Perpaduan segar sayuran renyah dan buncis dengan aroma gurih.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Salad_Prosciutto.png', '100g buncis, selada romaine, arugula, 60g prosciutto, perasan lemon, minyak zaitun extra virgin', 'Rebus buncis 2-3 menit lalu tiriskan ke air es, campur dressing minyak zaitun, tata selada dan lembaran prosciutto'),
('r3', 'Greek Salad', 'Greek', 'Salad', 310, 'Salad mediterania segar ramah pencernaan dan tinggi antioksidan.', 'lansia', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Greek_Salad.png', '1 mentimun, 2 tomat, 1/2 bawang bombay, 60g keju feta, zaitun hitam, oregano, minyak zaitun', 'Potong sayuran seragam, campur dengan zaitun dan keju feta, taburi oregano dan minyak zaitun'),
('r4', 'Chicken Bowl', 'Chicken', 'Bowl', 480, 'Dada ayam bakar juicy dengan brokoli tumis dan nasi hangat.', 'dewasa', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Chicken_Bowl.png', '200g dada ayam fillet, 150g brokoli, 1 porsi nasi, bawang putih, minyak zaitun, kecap asin', 'Marinasi dada ayam, panggang 5-6 menit tiap sisi, tumis brokoli dengan bawang putih, sajikan di samping nasi hangat');

-- 4. Workout Master
INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
VALUES
('w_dr_1', 'Sumo Squat', 'didalam_rumah', 'Didalam Rumah', 45, 'Paha & Gluteus', '/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_dr_2', 'Push Up', 'didalam_rumah', 'Didalam Rumah', 45, 'Dada & Tricep', '/assets/Workout/DatasetAktivitas/DalamRumah/Push_Up.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_dr_3', 'Sit Up', 'didalam_rumah', 'Didalam Rumah', 45, 'Perut (Core)', '/assets/Workout/DatasetAktivitas/DalamRumah/Sit_Up.mp4', '/assets/dashboard/work1.png', 'dewasa'),
('w_lr_1', 'Jalan Kaki Cepat', 'diluar_rumah', 'Diluar Rumah', 45, 'Kardio & Stamina', '/assets/Workout/DatasetAktivitas/LuarRumah/Jalan_Kaki.mp4', '/assets/dashboard/work2.png', 'dewasa'),
('w_lr_2', 'Jogging Ringan', 'diluar_rumah', 'Diluar Rumah', 45, 'Kardio & Paru-paru', '/assets/Workout/DatasetAktivitas/LuarRumah/Jogging.mp4', '/assets/dashboard/work2.png', 'dewasa'),
('w_ls_1', 'Jalan Santai Teratur', 'khusus_lansia', 'Khusus Lansia', 45, 'Kebugaran Jantung', '/assets/Workout/DatasetAktivitas/LuarRumah/Jalan_Kaki.mp4', '/assets/dashboard/work3.png', 'lansia');
