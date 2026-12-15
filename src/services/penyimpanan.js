import AsyncStorage from '@react-native-async-storage/async-storage';

const KUNCI_KONTAK = '@relasi/daftar_kontak_v2';
const KUNCI_TEMA = '@relasi/preferensi_tema_v1';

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

