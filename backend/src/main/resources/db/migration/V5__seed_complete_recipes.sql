-- V5__seed_complete_recipes.sql
-- Lengkapi seluruh 8 dataset resep makanan sehat master sesuai ResepMakanan.docx

INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
SELECT 'r5', 'Avocado Toast', 'Avocado', 'Toast', 340, 'Roti gandum renyah dengan alpukat lembut dan poached egg lumer.', 'dewasa', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Avocado_Toast.png', 
'1 butir telur ayam segar
1/2 buah alpukat matang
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
Taburi daun bawang, lada hitam, dan cabai flakes. Saat dimakan, tusuk kuning telur agar lelehannya membasahi roti dan alpukat.'
WHERE NOT EXISTS (SELECT 1 FROM recipe_master WHERE id = 'r5');

INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
SELECT 'r6', 'Breakfast Hash', 'Breakfast', 'Hash', 390, 'Tumisan daging asap lembut kaya paprika, kale, dan telur mata sapi setengah matang.', 'dewasa', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/Breakfast_Hash.png', 
'2 butir telur ayam
100 g daging asap, corned beef, atau smoked beef, potong kotak kecil
3 buah paprika mini (atau 1 paprika merah dan 1 paprika oranye ukuran kecil), iris
1/2 buah bawang bombay, iris tipis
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
Letakkan telur di atas hash, taburi parsley dan lada hitam.'
WHERE NOT EXISTS (SELECT 1 FROM recipe_master WHERE id = 'r6');

INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
SELECT 'r7', 'Chicken Stir-Fry', 'Chicken', 'Stir-Fry', 440, 'Tumis warna-warni dada ayam fillet dengan kubis brussel, kentang baby, dan aneka sayuran segar.', 'lansia', 'luar_rumah', '/assets/ResepSehat/DatasetMakanan/Chicken_Stir-Fry.png', 
'250 g dada ayam fillet, potong dadu +-2 cm
100 g kubis brussel, belah dua
100 g brokoli, potong kuntum kecil
80 g buncis, potong 4-5 cm
1 buah wortel, iris tebal serong
4 buah kentang baby, rebus lalu iris tebal
2 siung bawang putih, cincang
1 1/2 sdm minyak zaitun
1 sdt kecap asin
1/2 sdt oregano atau mixed herbs
Garam dan lada hitam', 
'Lumuri ayam dengan 1 sdt minyak zaitun, kecap asin, herba, paprika bubuk, garam, dan lada. Diamkan 15 menit.
Rebus kubis brussel, wortel, brokoli, dan buncis selama 2-3 menit, lalu pindahkan ke air es dan tiriskan. Rebus kentang baby sampai empuk (+-12 menit), lalu iris.
Panaskan separuh minyak di wajan dengan api sedang-besar. Masak ayam 5-6 menit sampai kecokelatan dan matang. Angkat dan sisihkan.
Di wajan yang sama, tumis bawang putih sebentar sampai harum. Masukkan kubis brussel (sisi potong menghadap bawah) dan kentang, masak 3 menit sampai sedikit kecokelatan.
Masukkan wortel, buncis, dan brokoli, tumis 2-3 menit. Kembalikan ayam ke wajan.
Aduk rata, cicipi, lalu tambahkan garam, lada, atau perasan lemon bila perlu.'
WHERE NOT EXISTS (SELECT 1 FROM recipe_master WHERE id = 'r7');

INSERT INTO recipe_master (id, name, first_name, last_name, calories, description, age_group, activity_group, image_url, ingredients_text, instructions_text)
SELECT 'r8', 'French Toast', 'French', 'Toast', 380, 'Sarapan manis bernutrisi tinggi dengan aneka buah berry segar dan madu murni.', 'lansia', 'dalam_rumah', '/assets/ResepSehat/DatasetMakanan/French_Toast.png', 
'4 lembar roti tawar tebal (lebih enak yang agak kering atau sehari sebelumnya)
2 butir telur ayam
100 ml susu cair
1 sdt ekstrak vanila
1/2 sdt kayu manis bubuk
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
Siram madu atau sirup maple, lalu taburi gula halus bila suka.'
WHERE NOT EXISTS (SELECT 1 FROM recipe_master WHERE id = 'r8');
