-- V4__seed_complete_workouts.sql
-- Lengkapi seluruh 20 gerakan workout untuk ketiga kategori dari dataset master

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_dr_4', 'Bicycle Kick', 'didalam_rumah', 'Didalam Rumah', 45, 'Perut Samping (Obliques)', '/assets/Workout/DatasetAktivitas/DalamRumah/Bycycle_Kick.mp4', '/assets/dashboard/work1.png', 'dewasa'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_dr_4');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_dr_5', 'Flutter Kicks', 'didalam_rumah', 'Didalam Rumah', 45, 'Perut Bawah', '/assets/Workout/DatasetAktivitas/DalamRumah/Flutter_kicks.mp4', '/assets/dashboard/work1.png', 'dewasa'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_dr_5');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_dr_6', 'Mountain Climbers', 'didalam_rumah', 'Didalam Rumah', 45, 'Kardio & Perut', '/assets/Workout/DatasetAktivitas/DalamRumah/Mountain_Climbers.mp4', '/assets/dashboard/work1.png', 'dewasa'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_dr_6');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_dr_7', 'Jumping Jacks', 'didalam_rumah', 'Didalam Rumah', 45, 'Kardio Tubuh Total', '/assets/Workout/DatasetAktivitas/DalamRumah/Jumping_Jacks.mp4', '/assets/dashboard/work1.png', 'dewasa'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_dr_7');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_dr_8', 'Tricep Dip', 'didalam_rumah', 'Didalam Rumah', 45, 'Tricep & Lengan', '/assets/Workout/DatasetAktivitas/DalamRumah/Tricep_Dip.mp4', '/assets/dashboard/work1.png', 'dewasa'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_dr_8');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_lr_3', 'Lompat Jongkok', 'diluar_rumah', 'Diluar Rumah', 45, 'Paha & Daya Ledak', '/assets/Workout/DatasetAktivitas/LuarRumah/Lompat_Jongkok.mp4', '/assets/dashboard/work2.png', 'dewasa'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_lr_3');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_lr_4', 'Outdoor Jumping Jacks', 'diluar_rumah', 'Diluar Rumah', 45, 'Full Body Aerobik', '/assets/Workout/DatasetAktivitas/LuarRumah/Jumping_Jacks.mp4', '/assets/dashboard/work2.png', 'dewasa'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_lr_4');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_lr_5', 'Outdoor Push Up', 'diluar_rumah', 'Diluar Rumah', 45, 'Dada & Bahu', '/assets/Workout/DatasetAktivitas/LuarRumah/Push_Up.mp4', '/assets/dashboard/work2.png', 'dewasa'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_lr_5');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_lr_6', 'Sit Up V-Hold', 'diluar_rumah', 'Diluar Rumah', 45, 'Inti Perut', '/assets/Workout/DatasetAktivitas/LuarRumah/Sit_UpV.mp4', '/assets/dashboard/work2.png', 'dewasa'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_lr_6');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_ls_2', 'Peregangan Leher & Bahu', 'khusus_lansia', 'Khusus Lansia', 45, 'Fleksibilitas Sendi Atas', '/assets/Workout/DatasetAktivitas/DalamRumah/Tricep_Dip.mp4', '/assets/dashboard/work3.png', 'lansia'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_ls_2');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_ls_3', 'Angkat Lutut Duduk', 'khusus_lansia', 'Khusus Lansia', 45, 'Penguatan Pinggul Aman', '/assets/Workout/DatasetAktivitas/DalamRumah/Flutter_kicks.mp4', '/assets/dashboard/work3.png', 'lansia'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_ls_3');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_ls_4', 'Berdiri-Duduk Kursi', 'khusus_lansia', 'Khusus Lansia', 45, 'Kekuatan Kaki Harian', '/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4', '/assets/dashboard/work3.png', 'lansia'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_ls_4');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_ls_5', 'Memutar Pergelangan & Lengan', 'khusus_lansia', 'Khusus Lansia', 45, 'Fleksibilitas & Sirkulasi Darah', '/assets/Workout/DatasetAktivitas/DalamRumah/Jumping_Jacks.mp4', '/assets/dashboard/work3.png', 'lansia'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_ls_5');

INSERT INTO workout_master (id, name, category, category_label, duration_seconds, target_muscle, video_url, thumbnail_url, age_group)
SELECT 'w_ls_6', 'Latihan Keseimbangan & Postur', 'khusus_lansia', 'Khusus Lansia', 45, 'Keseimbangan Tubuh Lansia', '/assets/Workout/DatasetAktivitas/LuarRumah/Jogging.mp4', '/assets/dashboard/work3.png', 'lansia'
WHERE NOT EXISTS (SELECT 1 FROM workout_master WHERE id = 'w_ls_6');
