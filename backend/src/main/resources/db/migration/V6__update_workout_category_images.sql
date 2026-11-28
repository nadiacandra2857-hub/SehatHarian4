-- V6__update_workout_category_images.sql
-- Update default workout category images to DalamRumah.jpg, LuarRumah.jpg, and lansia.jpg

UPDATE workout_category 
SET image_url = '/assets/Workout/DalamRumah.jpg' 
WHERE slug = 'didalam_rumah' OR id = 'cat_dr';

UPDATE workout_category 
SET image_url = '/assets/Workout/LuarRumah.jpg' 
WHERE slug = 'diluar_rumah' OR id = 'cat_lr';

UPDATE workout_category 
SET image_url = '/assets/Workout/lansia.jpg' 
WHERE slug = 'khusus_lansia' OR id = 'cat_ls';
