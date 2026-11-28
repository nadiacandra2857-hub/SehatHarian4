-- V5__seed_complete_recipes.sql
-- Lengkapi seluruh 8 dataset resep makanan sehat master

INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
SELECT 'r5', 'Avocado Toast', 'Avocado', 'Toast', 340, 'Roti gandum renyah dengan alpukat lembut dan poached egg lumer.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Avocado_Toast.png', '1 butir telur ayam segar, 1/2 buah alpukat matang, 2 lembar roti gandum, 80g snow peas, daun bawang, minyak zaitun', 'Didihkan air dan buat pusaran untuk poached egg selama 3-4 menit, panggang roti gandum, lumatkan alpukat dengan lemon dan garam, susun di atas roti'
WHERE NOT EXISTS (SELECT 1 FROM recipe_master WHERE id = 'r5');

INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
SELECT 'r6', 'Breakfast Hash', 'Breakfast', 'Hash', 390, 'Tumisan daging asap lembut kaya paprika, kale, dan telur mata sapi setengah matang.', 'dewasa', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Breakfast_Hash.png', '2 butir telur ayam, 100g daging asap/corned beef, 3 buah paprika mini, 1/2 bawang bombay, 1 genggam kale/bayam, minyak zaitun', 'Tumis daging asap sampai harum, masukkan bombay, paprika, dan kale, masak telur mata sapi di wajan terpisah lalu sajikan di atas hash hangat'
WHERE NOT EXISTS (SELECT 1 FROM recipe_master WHERE id = 'r6');

INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
SELECT 'r7', 'Chicken Stir-Fry', 'Chicken', 'Stir-Fry', 450, 'Tumis ayam jamur dan brokoli dengan bumbu oriental ringan kaya protein.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Chicken_Stir-Fry.png', '200g dada ayam potong dadu, 100g jamur kancing, 100g brokoli, 1 sdm saus tiram rendah garam, 1 sdm kecap asin, minyak wijen', 'Tumis bawang putih sampai harum, masukkan dada ayam hingga berubah warna, tambahkan jamur dan brokoli, bumbui saus tiram dan minyak wijen'
WHERE NOT EXISTS (SELECT 1 FROM recipe_master WHERE id = 'r7');

INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
SELECT 'r8', 'French Toast', 'French', 'Toast', 380, 'Roti panggang kayu manis lembut beraroma vanilla dengan topping buah segar dan madu murni.', 'lansia', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/French_Toast.png', '4 lembar roti gandum tebal, 2 butir telur ayam, 100ml susu cair, 1/2 sdt kayu manis bubuk, 1 sdm madu murni, stroberi segar', 'Kocok telur bersama susu dan kayu manis bubuk, celupkan roti hingga meresap, panggang di wajan beroleskan sedikit butter sampai keemasan, sajikan dengan madu'
WHERE NOT EXISTS (SELECT 1 FROM recipe_master WHERE id = 'r8');
