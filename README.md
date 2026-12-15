# Relasi – Contact Management App

Aplikasi mobile manajemen kontak modern berbasis React Native, Expo SDK 58, dan Expo Router yang dikembangkan dari Tugas Praktikum 1 (Kasus B: Relasi) menjadi aplikasi **Contact Management App** lengkap.

## Deskripsi Aplikasi

**Relasi** membantu pengguna menyimpan, mencari, mengelompokkan, memfavoritkan, dan menghubungi relasi profesional maupun pribadi dalam antarmuka modern minimalis yang mendukung **Light Mode** dan **Dark Mode**.

## Teknologi yang Digunakan

- **React Native** (`0.88.1`)
- **Expo** (`~58.1.1`, SDK 58)
- **Expo Router** (`~58.0.34`) — Navigasi Stack dan 5-Tab Bottom Navigation
- **JavaScript** (ES6+)
- **@react-native-async-storage/async-storage** (`2.2.0`) — Penyimpanan data permanen lokal
- **expo-image** (`~58.0.19`) — Pemuatan gambar portrait dengan disk & memory cache
- **@expo/vector-icons** (`Ionicons`)
- **react-native-safe-area-context** & **expo-status-bar**
- **Expo Go** (pengujian pada perangkat Android)

## Daftar Fitur

- **Contact Management (CRUD):** Tambah kontak baru, edit informasi kontak, hapus kontak dengan dialog konfirmasi (`ConfirmDialog`), lihat detail kontak, serta validasi input.
- **5-Tab Bottom Navigation:** `Home`, `Contacts`, `Favorites`, `Insights`, dan `Settings`.
- **Home Dashboard:** Sapaan pengguna, statistik kontak (`Total Contacts`, `Favorite Contacts`, `Personal Contacts`, `Work Contacts`), pencarian cepat, `Recently Added`, dan `Favorite Contacts`.
- **Pencarian Real-Time (`SearchBar`):** Cari berdasarkan nama depan, nama belakang, email, nomor telepon, atau nama perusahaan beserta tombol hapus cepat dan empty state.
- **Pengurutan (4 Opsi):** `Nama A–Z`, `Nama Z–A`, `Terbaru`, dan `Terlama` tanpa memutasi data asli.
- **Kategori & Filter:** `Personal`, `Family`, `Friends`, `Work`, `Business`, dan `Other`.
- **Favorite Contacts:** Tombol ikon hati pada kartu dan halaman detail, serta tab khusus `Favorites`.
- **Quick Actions (`Linking`):** Tombol langsung **Call**, **WhatsApp**, dan **Email** dengan validasi nomor telepon dan email sebelum menjalankan aksi.
- **Catatan Pribadi:** Menulis dan mengedit catatan pada setiap kontak, baik saat form tambah/edit maupun langsung di halaman detail.
- **Light Mode & Dark Mode:** Pengaturan tema menyeluruh (background, card, text, input, icon, navigation, modal) yang preferensinya tersimpan permanen.
- **Foto Portrait Manusia Sungguhan & Fallback Inisial:** Menggunakan foto wajah asli unik per kontak dengan fallback inisial nama otomatis apabila foto gagal dimuat.

## Sumber Foto Profil

Seluruh foto profil bawaan aplikasi menggunakan foto portrait manusia sungguhan (kombinasi laki-laki dan perempuan yang unik untuk setiap kontak) dari layanan publik:
- **RandomUser Portrait Service:** `https://randomuser.me/` (`https://randomuser.me/api/portraits/men/...` dan `https://randomuser.me/api/portraits/women/...`)

Foto dimuat menggunakan `expo-image` dengan kebijakan cache `memory-disk` sehingga tetap tersimpan di cache perangkat setelah dibuka pertama kali.

## Penjelasan Penyimpanan Data

- **Daftar Kontak (`@relasi/daftar_kontak_v2`):** Disimpan secara permanen di perangkat menggunakan `@react-native-async-storage/async-storage`. Perubahan tambah, edit, hapus, favorit, dan catatan tetap bertahan meskipun aplikasi ditutup dan dibuka kembali. Pada peluncuran pertama, aplikasi mengisi penyimpanan lokal dengan 30 kontak awal dari `DAFTAR_KONTAK` (`src/data/kontak.js`), dan menyediakan opsi reset ke data awal pada tab `Settings`.
- **Preferensi Tema (`@relasi/preferensi_tema_v1`):** Pilihan tema `light` atau `dark` disimpan di AsyncStorage dan otomatis dimuat kembali saat aplikasi dibuka.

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
│   │   ├── kontak/
│   │   │   ├── edit/
│   │   │   │   └── [id].js
│   │   │   ├── [id].js
│   │   │   └── baru.js
│   │   └── _layout.js
│   ├── components/
│   │   ├── AvatarKontak.js
│   │   ├── CategoryChip.js
│   │   ├── ConfirmDialog.js
│   │   ├── ContactCard.js
│   │   ├── ContactForm.js
│   │   ├── CustomButton.js
│   │   ├── EmptyState.js
│   │   ├── KartuKontak.js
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
│   └── services/
│       └── penyimpanan.js
├── dokumentasi/
│   └── tugas-1.png
├── app.json
├── babel.config.js
├── jsconfig.json
├── package.json
└── README.md
```

## Cara Instalasi

1. Pastikan **Node.js** dan **npm** terpasang di komputer, serta aplikasi **Expo Go** terpasang di HP Android.
2. Instal seluruh dependensi:
   ```bash
   npm install
   ```

## Cara Menjalankan Aplikasi

1. Jalankan server Metro / Expo:
   ```bash
   npx expo start
   ```
   *(Gunakan `npx expo start --tunnel` apabila jaringan lokal tidak dapat terhubung langsung ke HP.)*
2. Pindai **QR Code** yang tampil di terminal menggunakan aplikasi **Expo Go** di HP Android.

## Dokumentasi Tampilan Aplikasi

Screenshot hasil aplikasi praktikum disimpan pada lokasi:
- `dokumentasi/tugas-1.png`
