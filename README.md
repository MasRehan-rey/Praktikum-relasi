# Relasi – Smart Contacts & Data Management App

Aplikasi manajemen kontak modern berbasis React Native, Expo SDK 58, dan Expo Router yang dikembangkan dari Tugas Praktikum 1 (Kasus B: Relasi) dengan modul **Smart Contacts** dan **Data Management**.

## Deskripsi Aplikasi

**Relasi** memungkinkan pengguna mengelola kontak secara menyeluruh: menyimpan data secara permanen di perangkat, mencatat riwayat interaksi, mengelola pengingat ulang tahun dengan notifikasi lokal, mendeteksi serta menggabungkan kontak duplikat, mengimpor/mengekspor file CSV dan VCF, serta melakukan pencadangan dan pemulihan penuh berbasis JSON dalam tampilan **Light Mode** dan **Dark Mode**.

## Teknologi & Dependency Tambahan

- **Inti:** React Native (`0.88.1`), Expo (`~58.1.1`, SDK 58), Expo Router (`~58.0.34`), JavaScript
- **Penyimpanan & Gambar:** `@react-native-async-storage/async-storage`, `expo-image`
- **Smart Contacts & Data Management (Dependency Tambahan):**
  - `expo-notifications` (`~58.1.11`) — Penjadwalan notifikasi lokal pengingat ulang tahun
  - `@react-native-community/datetimepicker` (`9.2.1`) — Pemilih tanggal lahir dan waktu interaksi
  - `expo-document-picker` (`~58.0.5`) — Pemilih file eksternal CSV, VCF, dan JSON
  - `expo-file-system` (`~58.0.18`) — Pembacaan dan penulisan file ekspor/backup di perangkat
  - `expo-sharing` (`~58.0.24`) — Dialog Share sistem untuk menyimpan atau membagikan file CSV, VCF, dan JSON
- **Ikon & UI:** `@expo/vector-icons` (`Ionicons`), `react-native-safe-area-context`, `expo-status-bar`

## Daftar Fitur

### Fitur Dasar & Navigasi
- **5-Tab Bottom Navigation:** `Home`, `Contacts`, `Favorites`, `Insights`, dan `Settings`.
- **CRUD Kontak Lengkap:** Tambah, edit, lihat detail, dan hapus kontak dengan dialog konfirmasi serta validasi input.
- **Pencarian, 4 Opsi Sorting, Kategori & Favorit:** Pencarian real-time (`firstName`, `lastName`, `email`, `phone`, `company.name`), pengurutan (`Nama A–Z`, `Nama Z–A`, `Terbaru`, `Terlama`), filter 6 kategori, serta tombol favorit.
- **Quick Actions (`Linking`):** Tombol langsung `Telepon` (`tel:`), `WhatsApp`, dan `Email` (`mailto:`) dengan validasi nomor dan email.
- **Integrasi DummyJSON API (`src/lib/api.js`) & Pull to Refresh:** Mengambil daftar dan detail kontak (`age`, `company.department`, `university`, `address.country`) dari `https://dummyjson.com/users` beserta komponen `LayarStatus.js` (`LayarMemuat`, `LayarError`).
- **Light Mode & Dark Mode:** Tema menyeluruh yang tersimpan permanen di `AsyncStorage`.
- **Foto Portrait Manusia Sungguhan:** Menggunakan foto wajah asli unik per kontak dari `https://randomuser.me/` dengan `cachePolicy="memory-disk"` (`expo-image`) dan fallback inisial nama.

### Modul Smart Contacts
1. **Birthday Reminder & Local Notification:**
   - Field `birthday` (ISO `YYYY-MM-DD`) dan `birthdayReminderEnabled` pada form tambah/edit dengan Date Picker serta validasi.
   - Halaman khusus **Birthday Reminder** (dapat diakses dari Home Dashboard atau Settings) mengelompokkan ulang tahun **Hari Ini**, **7 Hari Ke Depan**, dan **Mendatang**, termasuk perhitungan akurat lintas pergantian tahun.
   - Menjadwalkan notifikasi lokal H-1 pukul 09:00, memperbarui jadwal saat tanggal berubah, mencegah jadwal ganda, dan membatalkan notifikasi saat pengingat dimatikan atau kontak dihapus.
2. **Interaction History:**
   - Mencatat interaksi bertipe `Phone Call`, `WhatsApp`, `Email`, `Meeting`, `Message`, dan `Other`.
   - Timeline aktivitas pada halaman Detail Kontak dan halaman riwayat lengkap (`/kontak/[id]/riwayat`), terurut dari aktivitas terbaru.
   - Mendukung tambah, edit, hapus riwayat, serta konfirmasi opsional pencatatan setelah menjalankan Quick Actions (`Call`, `WhatsApp`, `Email`) tanpa mengklaim deteksi panggilan otomatis.
3. **Duplicate Contact Detection & Merge:**
   - Mendeteksi kemungkinan duplikat berdasarkan nomor telepon, email, atau kombinasi nama lengkap setelah normalisasi spasi, huruf, dan tanda baca.
   - Halaman **Deteksi Duplikat** (diakses dari Contacts atau Settings) menyediakan aksi **Lihat Detail**, **Abaikan**, dan **Gabungkan Kontak**.
   - Fitur **Merge Contact** membandingkan dua kontak berdampingan per field, menggabungkan catatan, mempertahankan status favorit, memindahkan riwayat interaksi ke kontak utama, serta meminta konfirmasi sebelum menghapus kontak sumber.

### Modul Data Management
4. **Import Contacts (CSV & VCF):**
   - Mendukung file `.csv` (termasuk tanda kutip, koma di dalam kutip, dan baris baru) serta `.vcf` / vCard (`FN`, `N`, `EMAIL`, `TEL`, `ORG`, `TITLE`, `BDAY`, `NOTE`, `ADR`, `CATEGORIES`).
   - Menampilkan **Pratinjau Import** (total ditemukan, valid, tidak valid, kemungkinan duplikat, kontak baru) dengan pilihan **Lewati Duplikat**, **Import Semua**, atau **Batalkan Import**.
5. **Export Contacts (CSV & VCF):**
   - Mengekspor seluruh kontak atau hanya kontak favorit ke format CSV (RFC 4180) atau VCF (vCard 3.0 UTF-8), lalu membagikannya melalui `expo-sharing`.
6. **Backup & Restore (JSON):**
   - Membuat backup terstruktur (`app: "Relasi"`, `backupVersion: 1`, `createdAt`, `contacts`, `interactionHistory`) tanpa menyimpan rahasia/password.
   - Restore memvalidasi JSON, skema, dan versi sebelum mengubah data, menampilkan pratinjau isi backup, serta menawarkan **Merge With Existing Data**, **Replace Existing Data** (dengan konfirmasi), atau **Cancel**.

## Panduan Penggunaan Fitur Baru

- **Birthday Reminder:** Buka **Home > Birthday Reminder** (atau **Settings > Birthday Reminder**), atau isi tanggal lahir dan aktifkan sakelar pengingat saat menambah/mengedit kontak.
- **Interaction History:** Buka detail salah satu kontak, tekan **Log Interaction** untuk menambah catatan interaksi, atau tekan ikon edit/hapus pada item timeline.
- **Deteksi & Merge Duplikat:** Buka tab **Contacts** lalu tekan tombol **Duplikat** di pojok kanan atas (atau melalui **Settings > Deteksi Kontak Duplikat**).
- **Import, Export, Backup & Restore:** Buka tab **Settings > Data Management**.

## Keterbatasan Notifikasi di Expo Go

- Mulai **Expo SDK 53+ (termasuk SDK 58)**, **remote push notification** pada Android tidak lagi didukung di aplikasi **Expo Go** dan memerlukan **Development Build**.
- **Local notification** (terjadwal di perangkat) untuk pengingat ulang tahun tetap dapat dijadwalkan di Expo Go Android melalui kanal `ulang-tahun` setelah pengguna memberikan izin notifikasi; namun untuk keandalan notifikasi terjadwal jangka panjang, ikon kustom, dan perilaku produksi penuh, disarankan menggunakan **Development Build** (`npx expo run:android` / EAS Build).

## Struktur Folder

```text
Praktikum-relasi/
├── assets/
├── src/
│   ├── app/
│   │   ├── (tabs)/
│   │   │   ├── _layout.js
│   │   │   ├── index.js
│   │   │   ├── contacts.js
│   │   │   ├── favorites.js
│   │   │   ├── insights.js
│   │   │   └── settings.js
│   │   ├── duplikat/
│   │   │   └── index.js
│   │   ├── kontak/
│   │   │   ├── [id]/
│   │   │   │   ├── index.js
│   │   │   │   └── riwayat.js
│   │   │   ├── edit/
│   │   │   │   └── [id].js
│   │   │   └── baru.js
│   │   ├── pengelola-data/
│   │   │   └── index.js
│   │   ├── ulang-tahun/
│   │   │   └── index.js
│   │   └── _layout.js
│   ├── components/
│   │   ├── AvatarKontak.js
│   │   ├── BirthdayCard.js
│   │   ├── CategoryChip.js
│   │   ├── ConfirmDialog.js
│   │   ├── ContactCard.js
│   │   ├── ContactForm.js
│   │   ├── CustomButton.js
│   │   ├── DuplicateContactCard.js
│   │   ├── EmptyState.js
│   │   ├── ImportPreview.js
│   │   ├── InteractionForm.js
│   │   ├── InteractionTimeline.js
│   │   ├── KartuKontak.js
│   │   ├── LayarStatus.js
│   │   ├── ProfileImage.js
│   │   ├── SearchBar.js
│   │   ├── StatCard.js
│   │   └── StatusDaftar.js
│   ├── constants/
│   │   └── warna.js
│   ├── context/
│   │   └── RelasiContext.js
│   ├── data/
│   │   └── kontak.js
│   ├── hooks/
│   │   └── useRelasi.js
│   ├── lib/
│   │   └── api.js
│   └── services/
│       ├── backupRestore.js
│       ├── exportKontak.js
│       ├── importKontak.js
│       ├── notifikasi.js
│       └── penyimpanan.js
├── dokumentasi/
│   └── tugas-1.png
├── app.json
├── babel.config.js
├── jsconfig.json
├── package.json
└── README.md
```

## Cara Instalasi & Menjalankan

1. Instal dependensi:
   ```bash
   npm install
   ```
2. Jalankan Expo:
   ```bash
   npx expo start
   ```
   *(Gunakan `npx expo start --tunnel` bila perlu melewati kendala jaringan lokal.)*
3. Pindai QR Code dengan aplikasi **Expo Go** di HP Android.
