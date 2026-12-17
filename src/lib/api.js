// Semua kode yang berhubungan dengan DummyJSON API untuk kasus Relasi dikumpulkan di file ini.
const ALAMAT_API = 'https://dummyjson.com';

/**
 * Mengambil daftar pengguna (kontak) dari DummyJSON API.
 */
export async function ambilDaftarKontak() {
  const controller = new AbortController();
  const batasWaktu = setTimeout(() => controller.abort(), 8000);

  try {
    const respons = await fetch(`${ALAMAT_API}/users?limit=30`, {
      signal: controller.signal,
    });
    if (!respons.ok) {
      throw new Error(`Server membalas dengan kode ${respons.status}`);
    }
    const data = await respons.json();
    return Array.isArray(data?.users) ? data.users : [];
  } finally {
    clearTimeout(batasWaktu);
  }
}

/**
 * Mengambil detail satu pengguna (kontak) berdasarkan id dari DummyJSON API.
 */
export async function ambilDetailKontak(id) {
  const controller = new AbortController();
  const batasWaktu = setTimeout(() => controller.abort(), 8000);

  try {
    const respons = await fetch(`${ALAMAT_API}/users/${id}`, {
      signal: controller.signal,
    });
    if (!respons.ok) {
      throw new Error(`Server membalas dengan kode ${respons.status}`);
    }
    return await respons.json();
  } finally {
    clearTimeout(batasWaktu);
  }
}

