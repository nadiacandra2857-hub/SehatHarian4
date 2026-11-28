-- V1__init_schema.sql
-- Inisialisasi skema tabel SehatHarian

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    birth_date DATE NOT NULL,
    age_group VARCHAR(20) NOT NULL, -- 'dewasa' / 'lansia'
    activity_group VARCHAR(30) NOT NULL, -- 'luar_rumah' / 'dalam_rumah'
    avatar_url VARCHAR(255),
    theme VARCHAR(20) DEFAULT 'light',
    role VARCHAR(20) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS attendance (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    attendance_date DATE NOT NULL,
    period_start DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_user_attendance_date UNIQUE (user_id, attendance_date)
);

CREATE TABLE IF NOT EXISTS sleep_schedule (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    sleep_time VARCHAR(10) NOT NULL DEFAULT '22:00',
    wake_time VARCHAR(10) NOT NULL DEFAULT '06:00',
    sleep_ringtone VARCHAR(50) DEFAULT 'calm_waves',
    wake_ringtone VARCHAR(50) DEFAULT 'gentle_chime',
    total_sleep_hours NUMERIC(4,1) NOT NULL DEFAULT 8.0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_user_sleep UNIQUE (user_id)
);

CREATE TABLE IF NOT EXISTS water_target (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    target_ml INT NOT NULL DEFAULT 2000,
    cup_size_ml INT NOT NULL DEFAULT 200,
    is_locked BOOLEAN NOT NULL DEFAULT FALSE,
    target_date DATE NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_user_water_date UNIQUE (user_id, target_date)
);

CREATE TABLE IF NOT EXISTS water_log (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount_ml INT NOT NULL,
    time_logged VARCHAR(10) NOT NULL,
    label VARCHAR(100),
    log_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS workout_master (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'didalam_rumah', 'diluar_rumah', 'khusus_lansia'
    category_label VARCHAR(100) NOT NULL,
    duration_seconds INT NOT NULL DEFAULT 45,
    target_muscle VARCHAR(100),
    video_url VARCHAR(255) NOT NULL,
    thumbnail_url VARCHAR(255) NOT NULL,
    age_group VARCHAR(20) DEFAULT 'dewasa'
);

CREATE TABLE IF NOT EXISTS workout_history (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    workout_id VARCHAR(50) NOT NULL REFERENCES workout_master(id),
    duration_played_seconds INT NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT TRUE,
    recorded_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS recipe_master (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    calories INT NOT NULL,
    description TEXT,
    age_group VARCHAR(20) NOT NULL,
    activity_group VARCHAR(30) NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    ingredients_text TEXT NOT NULL,
    instructions_text TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS notification_item (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(30) NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    time_label VARCHAR(20),
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS weekly_evaluation (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    week_start DATE NOT NULL,
    avg_water_ml INT NOT NULL,
    avg_sleep_hours NUMERIC(4,1) NOT NULL,
    total_workout_minutes INT NOT NULL,
    sleep_flag_warning BOOLEAN NOT NULL DEFAULT FALSE,
    evaluation_notes TEXT NOT NULL,
    solution_notes TEXT,
    motivation_quote TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
