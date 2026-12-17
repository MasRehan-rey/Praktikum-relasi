import AsyncStorage from '@react-native-async-storage/async-storage';

const KUNCI_KONTAK = '@relasi/daftar_kontak_v2';
const KUNCI_TEMA = '@relasi/preferensi_tema_v1';
const KUNCI_RIWAYAT = '@relasi/riwayat_interaksi_v1';
const KUNCI_DUPLIKAT_ABAI = '@relasi/duplikat_diabaikan_v1';
const KUNCI_BACKUP_TERAKHIR = '@relasi/info_backup_terakhir_v1';

/**
 * Memuat daftar kontak tersimpan dari AsyncStorage.
 * Mengembalikan null apabila belum pernah disimpan.
 */
export async function muatKontakTersimpan() {
  const mentah = await AsyncStorage.getItem(KUNCI_KONTAK);
  if (!mentah) {
    return null;
  }
  const terurai = JSON.parse(mentah);
  return Array.isArray(terurai) ? terurai : null;
}

/**
 * Menyimpan seluruh daftar kontak secara permanen ke AsyncStorage.
 */
export async function simpanKontakKePenyimpanan(daftarKontak) {
  await AsyncStorage.setItem(KUNCI_KONTAK, JSON.stringify(daftarKontak));
}

/**
 * Menghapus cache kontak tersimpan (digunakan saat reset ke data awal).
 */
export async function hapusKontakTersimpan() {
  await AsyncStorage.removeItem(KUNCI_KONTAK);
}

/**
 * Memuat preferensi tema ('light' atau 'dark') dari AsyncStorage.
 */
export async function muatPreferensiTema() {
  try {
    const nilai = await AsyncStorage.getItem(KUNCI_TEMA);
    return nilai === 'dark' || nilai === 'light' ? nilai : 'light';
  } catch {
    return 'light';
  }
}

/**
 * Menyimpan preferensi tema pengguna ke AsyncStorage.
 */
export async function simpanPreferensiTema(mode) {
  try {
    await AsyncStorage.setItem(KUNCI_TEMA, mode);
  } catch {
    // Abaikan kegagalan penulisan preferensi agar aplikasi tetap responsif
  }
}

/**
 * Memuat seluruh riwayat interaksi kontak dari AsyncStorage.
 */
export async function muatRiwayatInteraksi() {
  try {
    const mentah = await AsyncStorage.getItem(KUNCI_RIWAYAT);
    if (!mentah) {
      return [];
    }
    const terurai = JSON.parse(mentah);
    return Array.isArray(terurai) ? terurai : [];
  } catch {
    return [];
  }
}

/**
 * Menyimpan seluruh riwayat interaksi kontak ke AsyncStorage.
 */
export async function simpanRiwayatInteraksi(daftarRiwayat) {
  await AsyncStorage.setItem(KUNCI_RIWAYAT, JSON.stringify(daftarRiwayat));
}

/**
 * Memuat daftar pasangan kontak duplikat yang diabaikan pengguna.
 */
export async function muatDuplikatDiabaikan() {
  try {
    const mentah = await AsyncStorage.getItem(KUNCI_DUPLIKAT_ABAI);
    if (!mentah) {
      return [];
    }
    const terurai = JSON.parse(mentah);
    return Array.isArray(terurai) ? terurai : [];
  } catch {
    return [];
  }
}

/**
 * Menyimpan daftar pasangan kontak duplikat yang diabaikan pengguna.
 */
export async function simpanDuplikatDiabaikan(daftarKunci) {
  await AsyncStorage.setItem(KUNCI_DUPLIKAT_ABAI, JSON.stringify(daftarKunci));
}

/**
 * Memuat metadata waktu dan jumlah kontak backup terakhir.
 */
export async function muatInfoBackupTerakhir() {
  try {
    const mentah = await AsyncStorage.getItem(KUNCI_BACKUP_TERAKHIR);
    if (!mentah) {
      return null;
    }
    return JSON.parse(mentah);
  } catch {
    return null;
  }
}

/**
 * Menyimpan metadata backup terakhir ke AsyncStorage.
 */
export async function simpanInfoBackupTerakhir(info) {
  try {
    await AsyncStorage.setItem(KUNCI_BACKUP_TERAKHIR, JSON.stringify(info));
  } catch {
    // Abaikan kegagalan penulisan metadata non-kritis
  }
}
