# SehatHarian - Platform Tantangan Kebiasaan Hidup Sehat

SehatHarian adalah platform tantangan kebiasaan hidup sehat individu yang adaptif dan modern, dibangun dengan arsitektur **Clean Full-Stack** (React + Vite + Tailwind CSS untuk Frontend Desktop UI, dan Java 21 / 26 + Spring Boot 3 + Spring Data JPA + Spring Security + Flyway untuk Backend).

---

## 🌟 Fitur Utama & Alur Sistem

Sesuai dokumen spesifikasi `ALUR_WEBSITE_SEHATHARIAN.docx` dan desain visual `Referensi/`:

1. **Landing Page (`/`)**:
   - Navbar atas dengan Logo, tombol Masuk & Daftar.
   - **Hero Banner Interaktif**: Dilengkapi animasi air bercampur gradasi (*Liquid mixing canvas*) antara biru tua dan hijau limau.
   - **Mengapa SehatHarian**: Data statistik riil dari **SKI 2023 Kemenkes RI (37,4%)** dan **WHO 2022 (31% / 1,8 Miliar orang)** mengenai minimnya aktivitas fisik.
   - **Fitur Unggulan**: 6 kartu interaktif (Tantangan Harian, Jadwal Tidur & Pengingat, Target & Pengingat Minum Air, Resep Sehat, Workout Adaptif, Evaluasi Mingguan).
   - **Segmentasi Pengguna**: Pekerja di luar rumah, pekerja di dalam rumah (WFH), dewasa, dan lansia.
   - Auto-redirect ke Dashboard jika pengguna sudah masuk.

2. **Sign Up & Onboarding Survey Page (`/signup` & `/onboarding`)**:
   - Layout split kartu modern dengan visual pelari di taman (`gambar1.jpg`).
   - Validasi akun: Username unik (3–20 karakter), email valid, password (min 8 karakter) dengan tombol show/hide, dan konfirmasi password.
   - **Slide Pertanyaan Penyesuaian Aplikasi (Khusus Pengguna Baru)**:
     - **Slide 1 (Profil Fisik & Biometrik)**: Usia (penentu otomatis Lansia ≥ 60 th / Dewasa < 60 th), Jenis Kelamin (Laki-laki / Perempuan), Tinggi Badan (cm), Berat Badan (kg), kalkulasi real-time indeks BMI dan target air minum ideal harian (BB × 35 ml).
     - **Slide 2 (Tingkat Aktivitas Harian)**: 4 pilihan (*Sedentari, Ringan, Sedang, Sangat Aktif*).
     - **Slide 3 (Waktu Luang Harian)**: 4 pilihan (*< 15 Menit, 15–30 Menit, 30–60 Menit, > 60 Menit*).
     - **Slide 4 (Preferensi Tempat Aktivitas)**: Pilihan komparatif *Indoor (Di Dalam Rumah)* vs *Outdoor (Di Luar Rumah)* yang otomatis menyelaraskan tab rekomendasi workout Dashboard.
     - **Slide 5 (Rangkuman Personalisasi)**: Pratinjau rencana sehat, target air harian, rekomendasi menu kalori, efek konfeti selebrasi, dan auto-login langsung ke Dashboard.

3. **Login Page (`/login`)**:
   - Layout split modern sesuai referensi `Login.png`.
   - Autentikasi username/email dan password.
   - Permintaan izin notifikasi browser langsung saat pertama kali login.

4. **Dashboard (Beranda) (`/dashboard`)**:
   - **Top Shape Putih**: Navbar mengambang (*pill shape*) berisi logo, notifikasi lonceng dengan *badge* merah dan dropdown interaktif, serta akses profil.
   - **Banner Selamat Datang**: Animasi percampuran cairan air dinamis, foto atlet, dan kalimat ajakan.
   - **Kartu Status Pengguna**:
     - Nama pengguna & kalimat motivasi harian yang berganti otomatis.
     - **Rata-Rata Presensi**: Persentase kehadiran dalam periode siklus 3 bulan (reset tiap 90 hari).
     - **Hari Tantangan**: Hari ke-X dalam periode 90 hari.
     - **Masyarakat Kurang Aktif**: Statistik real-time pengganti data generik, berbasis data resmi SKI 2023 & WHO.
     - **Absen Hari Ini**: Tombol sekali klik per hari, berubah menjadi *"Sudah Absen"* setelah ditekan.
   - **Rata-rata Setiap Hari (4 Kartu Navigasi)**:
     - *Jadwal Tidur*: 80% Bangun Tepat Waktu (Acuan tidur ≥ 5 jam, ideal 7–9 jam).
     - *Menu Sehat*: 1.226 KKAL dalam sehari (Acuan kebutuhan kalori harian).
     - *Kadar Air*: 1.200 ML dalam sehari (Target dinamis hidrasi harian).
     - *Workout*: 5X dalam seminggu (Acuan WHO: 150 menit / minggu).
   - **Berbagai Workout**: 3 kategori kartu (*Didalam Rumah*, *Diluar Rumah*, *Khusus Lansia*) dengan tanda panah `>>`.
   - **Pilihan Sehat**: 4 menu rekomendasi sesuai golongan pengguna dengan tombol cokelat *"Resep"* untuk membuka pop-up resep.
   - **Evaluasi per-Minggu**:
     - Grafik batang dinamis **Recharts** (Minggu s/d Sabtu) dengan 3 metrik (Air ml, Tidur jam, Workout menit).
     - Kotak catatan diagnosis cerdas, rekomendasi perbaikan pola tidur (jika tidur < 5 jam), dan kata-kata motivasi.

5. **Workout (`/workout`)**:
   - Banner *"Senggang Jadi Sehat, Bukan Sekadar Santai."*
   - Tab kategori (*Didalam Rumah*, *Diluar Rumah*, *Khusus Lansia*) dengan penanda *"Rekomendasi untukmu"*.
   - Grid gerakan interaktif dengan video preview MP4 asli dari asset.
   - **Pop-up Player Terkunci**: Jendela video terkunci dengan hitung mundur (*countdown timer* mm:ss) dan tidak dapat ditutup sebelum waktu habis. Durasi yang benar-benar ditonton dicatat ke statistik mingguan.

6. **Resep Sehat (`/resep-sehat`)**:
   - Banner *"Makanan Sehat Tidak Boros, tapi tabungan kesehatan untuk masa depan. MULAILAH DARI SEKARANG!!"*
   - 8 kartu menu lezat (*Buddha Bowl, Salad Prosciutto, Greek Salad, Chicken Bowl, Avocado Toast, Breakfast Hash, Chicken Stir-Fry, French Toast*).
   - Penamaan estetik (kata pertama hitam, kata terakhir cokelat).
   - Pop-up detail resep lengkap: Kalori per porsi, kotak hijau *Bahan-bahan*, dan kotak hijau *Cara Pembuatan* berurutan dari dataset resep.

7. **Jadwal Tidur & Hidrasi (`/jadwal-tidur`)**:
   - **Kartu Real-Time Adaptif**: Desain berubah otomatis mengikuti waktu (Pagi/Siang: Hijau Mint dengan Matahari; Malam: Biru Gelap dengan Bulan & Bintang).
   - Label otomatis berubah menjadi *"Waktu Bangun"* atau *"Waktu Tidur"* dan memicu alarm ketika tersisa ≤ 5 menit dari jadwal.
   - **Kotak Atur Jam**: Tombol *"ATUR"* membuka *Analog Clock Face Picker* interaktif untuk memutar jarum jam & menit (format 24 jam).
   - **Pratinjau Nada Dering**: Audio synthesizer Web Audio API (*Gentle Chime, Calm Waves, Morning Melody, Forest Bell*).
   - **Aturan PRD Total Tidur**: Standar tidur minimal 5 jam dengan evaluasi dampak (*Kurang < 5 jam*, *Cukup 5–<7 jam*, *Sangat Baik 7–9 jam*, *Berlebih > 9 jam*).
   - **Target Air Minum**: Input ml (500–5.000 ml) dengan tombol `+`/`-`, terkunci setelah disimpan.
   - Pilihan ukuran wadah (*150, 200, 250, 330, 500, 600 ml*), perhitungan frekuensi minum, jadwal minum terdistribusi, tombol *"Sudah Minum"*, dan evaluasi persentase hidrasi.

8. **Profil (`/profil`)**:
   - Ganti username (validasi keunikan).
   - Upload & pratinjau foto profil baru (JPG/PNG maks 2 MB).
   - Perubahan Golongan Kesibukan & Tanggal Lahir (otomatis memperbarui rekomendasi workout & resep).
   - Pengaturan tema aplikasi (*Mode Terang* / *Mode Gelap*).
   - Tombol *Logout* untuk mengakhiri sesi.

9. **Panel Administrator (`/admin`)**:
   - **Hak 1: Manajemen Menu Makanan & Resep Lengkap**: Menambah menu makanan baru, mengubah kalori, bahan-bahan, dan langkah pembuatan, serta menghapus menu yang tidak lagi tersedia.
   - **Hak 2: Manajemen Gerakan Workout**: Menambahkan variasi gerakan latihan dengan video MP4 asli, mengatur target otot (core, dada, paha, dll.), dan durasi terukur.
   - **Hak 3: Manajemen Jenis / Kategori Workout Kustom**: Menambahkan jenis workout baru di luar 3 kategori bawaan (*Didalam Rumah*, *Diluar Rumah*, *Khusus Lansia*), seperti Yoga, HIIT, atau Senam Kantor. Kategori baru langsung terintegrasi otomatis ke halaman Workout dan Dashboard.
   - **Hak 4: Monitoring Akun Terdaftar**: Menampilkan seluruh pengguna yang mendaftar beserta tanggal lahir, umur, golongan usia/kesibukan, tanggal mendaftar, dan fitur pengubahan hak role (User &harr; Admin).
   - **Keamanan & Proteksi Rute**: Dilindungi oleh `<AdminRoute>` di Frontend dan otorisasi Controller di Backend (hanya user dengan `role: 'admin'` yang dapat mengakses).
   - **Akun Pengujian Admin**: `admin` / `password123` atau pengguna default `Nadia Candra` (otomatis memiliki role Admin).

---

## 🛠️ Tech Stack & Arsitektur

| Lapisan | Pilihan Teknologi | Peran & Implementasi |
|---|---|---|
| **Frontend UI** | React 18 + Vite | Single Page Application desktop responsif |
| **Styling** | Tailwind CSS + Google Fonts | Font Montserrat & Gliker, palet warna navy, lime, mint, amber, dan brown |
| **Routing** | React Router v6 | 8 rute lengkap dengan ProtectedRoute |
| **Data Fetching** | Axios + TanStack Query | Manajemen request API dan offline fallback state |
| **Charts** | Recharts | Grafik batang konsistensi mingguan (Air, Tidur, Workout) |
| **Form & Validasi** | React Hook Form & Controlled State | Validasi sign up, login, dan target hidrasi |
| **Backend** | Java 21 / 26 + Spring Boot 3.3 | Arsitektur OOP berlapis (Controller, Service, Repository, Entity) |
| **Keamanan** | Spring Security 6 + JWT + BCrypt | Otentikasi stateless berbasis token Bearer |
| **Akses Data** | Spring Data JPA / Hibernate | Abstraksi repository CRUD & filter query |
| **Database** | PostgreSQL & H2 (Dual Profile) | Profile `dev` (H2 zero-config) & Profile `prod` (PostgreSQL) |
| **Migrasi Skema** | Flyway | Skrip `V1__init_schema.sql` dan `V2__seed_master_data.sql` |
| **Penjadwalan** | Spring `@Scheduled` | Evaluasi mingguan otomatis dan pengingat pola tidur |
| **Build Tools** | npm & Apache Maven | Standar kompilasi & packaging industri |
| **Tools** | Git + GitHub, Postman | Version control, kolaborasi repositori, dan pengujian/debugging REST API |

### 🧰 Tools yang Digunakan
* **Git + GitHub**: Sistem kontrol versi (*Version Control System*) untuk manajemen kode sumber, pelacakan riwayat commit, pengelolaan *branching*, serta kolaborasi repositori secara terpusat.
* **Postman**: Alat pengujian dan validasi (*API Testing & Debugging*) untuk menguji seluruh *endpoint* REST API backend SehatHarian (pengujian autentikasi JWT Bearer, presensi, jadwal tidur, hidrasi air, resep makanan, dan workout).

---

## 🚀 Panduan Menjalankan Aplikasi

### 1. Menjalankan Frontend UI
Pastikan Node.js (v18+) terinstal di perangkatmu:

```bash
cd frontend
npm install
npm run dev
```

Aplikasi frontend akan aktif di: **`http://localhost:5173`**

### 2. Menjalankan Backend Spring Boot
Pastikan Java 21 / 26 JDK terinstal:

```bash
cd backend
# Opsi 1: Menjalankan via script otomatis (otomatis mendeteksi Java 26 / JDK lokal):
.\run-backend.ps1

# Opsi 2: Menggunakan Maven portabel lokal:
.\mvn.cmd spring-boot:run

# Opsi 3: Menggunakan Maven yang terinstal di sistem:
mvn spring-boot:run

# Atau buka folder backend langsung di IntelliJ IDEA / VS Code dan run `SehatHarianApplication.java`.
```

Backend akan aktif di: **`http://localhost:8080`**  
Konsol H2 Database (Mode Dev): **`http://localhost:8080/h2-console`**

---

## 📂 Struktur Direktori Proyek

```
SehatHarian4/
├── frontend/
│   ├── public/
│   │   └── assets/                  # Seluruh asset gambar, logo, ikon, dan video MP4
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/              # Navbar, Sidebar, LiquidBanner, Modals, ClockPicker
│   │   │   └── layout/              # AppLayout, ProtectedRoute
│   │   ├── context/                 # AuthContext, ThemeContext, HealthDataContext, NotificationContext
│   │   ├── pages/                   # 8 Halaman Lengkap (Landing, SignUp, Login, Dashboard, Workout, Resep, JadwalTidur, Profil)
│   │   ├── services/                # Axios API client, dataset master resep & workout
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css                # Animasi liquid water, font Gliker & Montserrat
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/
│   ├── pom.xml                      # Konfigurasi Maven, Java 21, Spring Boot 3, Flyway, JWT
│   └── src/main/
│       ├── java/com/sehatharian/
│       │   ├── controller/          # AuthController, AttendanceController, SleepController, ContentController
│       │   ├── dto/                 # AuthDtos, AttendanceDto, SleepDto, WaterDto
│       │   ├── entity/              # User, Attendance, SleepSchedule, WaterTarget, WaterLog, WorkoutMaster, RecipeMaster
│       │   ├── repository/          # Spring Data JPA Repositories
│       │   ├── scheduler/           # ScheduledEvaluationJob (@Scheduled)
│       │   ├── security/            # SecurityConfig, JwtTokenProvider, JwtAuthenticationFilter
│       │   ├── service/             # AuthService, AttendanceService, SleepService, WaterService
│       │   └── SehatHarianApplication.java
│       └── resources/
│           ├── application.yml      # Konfigurasi datasource dev (H2) & prod (PostgreSQL), JWT, Flyway
│           └── db/migration/        # V1__init_schema.sql, V2__seed_master_data.sql
│
├── .gitignore                       # File ignore build artifacts, node_modules, tools, & database binary
└── README.md
```
