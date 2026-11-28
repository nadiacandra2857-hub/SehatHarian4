-- V3__admin_and_categories.sql
-- Penambahan role admin dan tabel kategori workout dinamis

ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'user';

-- Set admin role for default user
UPDATE users SET role = 'admin' WHERE id = 'u_nadia_default';

-- Create dedicated admin user if not exists
INSERT INTO users (id, username, email, password_hash, birth_date, age_group, activity_group, avatar_url, theme, role)
VALUES (
    'u_admin_default',
    'Admin SehatHarian',
    'admin@sehatharian.com',
    '$2a$10$wK8fD8mB4vN1pL1XvF6Ere71uVv8Rz5hGvF3N4M1s1A0Q5wX7g5E2',
    '1995-01-01',
    'dewasa',
    'luar_rumah',
    '/assets/gambar1.jpg',
    'light',
    'admin'
) ON CONFLICT (email) DO NOTHING;

-- Workout Categories Table
CREATE TABLE IF NOT EXISTS workout_category (
    id VARCHAR(50) PRIMARY KEY,
    slug VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    card_title VARCHAR(120) NOT NULL,
    description TEXT,
    image_url VARCHAR(255) NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial 3 categories
INSERT INTO workout_category (id, slug, name, card_title, description, image_url, is_default)
VALUES
('cat_dr', 'didalam_rumah', 'Didalam Rumah', 'WORKOUT Didalam RUMAH', 'Latihan Kardio & Beban', '/assets/dashboard/work1.png', TRUE),
('cat_lr', 'diluar_rumah', 'Diluar Rumah', 'WORKOUT Diluar RUMAH', 'Latihan Kardio & Paru-paru', '/assets/dashboard/work2.png', TRUE),
('cat_ls', 'khusus_lansia', 'Khusus Lansia', 'WORKOUT Khusus LANSIA', 'Gerakan Sendi Lembut', '/assets/dashboard/work3.png', TRUE)
ON CONFLICT (slug) DO NOTHING;
