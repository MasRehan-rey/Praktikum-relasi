import { normalisasiInteraksi, normalisasiKontak } from '../data/kontak.js';
import { tulisDanBagikanFile } from './exportKontak.js';

export const VERSI_BACKUP_DIDUKUNG = 1;

/**
 * Membangun objek backup JSON terstruktur yang aman (tanpa data rahasia/password).
 */
export function buatObjekBackup(daftarKontak = [], riwayatInteraksi = []) {
  const contacts = Array.isArray(daftarKontak)
    ? daftarKontak.map((item, idx) => {
        const k = normalisasiKontak(item, idx);
        return {
          id: k.id,
          firstName: k.firstName,
          lastName: k.lastName,
          age: k.age,
          email: k.email,
          phone: k.phone,
          image: k.image,
          university: k.university,
          company: k.company,
          address: k.address,
          category: k.category,
          isFavorite: k.isFavorite,
          birthday: k.birthday,
          birthdayReminderEnabled: k.birthdayReminderEnabled,
          notes: k.notes,
          createdAt: k.createdAt,
        };
      })
    : [];

  const interactionHistory = Array.isArray(riwayatInteraksi)
    ? riwayatInteraksi.map((item, idx) => normalisasiInteraksi(item, idx))
    : [];

  return {
    app: 'Relasi',
    backupVersion: VERSI_BACKUP_DIDUKUNG,
    createdAt: new Date().toISOString(),
    contacts,
    interactionHistory,
  };
}

/**
 * Membuat file backup JSON dan membagikannya melalui Share sheet perangkat.
 */
export async function buatDanBagikanBackup(daftarKontak, riwayatInteraksi) {
  const payload = buatObjekBackup(daftarKontak, riwayatInteraksi);
  const tanggal = payload.createdAt.slice(0, 10);
  const konten = JSON.stringify(payload, null, 2);

  await tulisDanBagikanFile({
    namaFile: `relasi-backup-${tanggal}.json`,
    konten,
    mimeType: 'application/json',
    judulDialog: 'Simpan / Bagikan Backup Relasi',
  });

  return {
    createdAt: payload.createdAt,
    jumlahKontak: payload.contacts.length,
    jumlahInteraksi: payload.interactionHistory.length,
  };
}

/**
 * Memvalidasi isi file backup JSON sebelum proses Restore dijalankan.
 * Melempar pesan error yang ramah apabila file rusak, format salah, atau versi tidak cocok.
 */
export function validasiDanParseBackup(teksJson) {
  if (typeof teksJson !== 'string' || !teksJson.trim()) {
    throw new Error('File backup kosong atau tidak dapat dibaca.');
  }

  let data;
  try {
    data = JSON.parse(teksJson);
  } catch {
    throw new Error('File backup rusak (format JSON tidak valid).');
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Struktur file backup tidak valid.');
  }

  if (data.app !== 'Relasi') {
    throw new Error('File ini bukan backup resmi aplikasi Relasi.');
  }

  if (
    typeof data.backupVersion !== 'number' ||
    data.backupVersion < 1 ||
    data.backupVersion > VERSI_BACKUP_DIDUKUNG
  ) {
    throw new Error(
      `Versi backup (${data.backupVersion}) tidak didukung oleh versi aplikasi ini.`
    );
  }

  if (!data.createdAt || Number.isNaN(Date.parse(data.createdAt))) {
    throw new Error('Tanggal pembuatan backup tidak valid.');
  }

  if (!Array.isArray(data.contacts)) {
    throw new Error('Data kontak di dalam file backup hilang atau rusak.');
  }

  if (
    data.interactionHistory !== undefined &&
    !Array.isArray(data.interactionHistory)
  ) {
    throw new Error('Data riwayat interaksi di dalam file backup tidak valid.');
  }

  const kontakNormal = data.contacts.map((item, idx) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`Entri kontak ke-${idx + 1} rusak.`);
    }
    return normalisasiKontak(item, idx);
  });

  const riwayatNormal = (data.interactionHistory || []).map((item, idx) =>
    normalisasiInteraksi(item, idx)
  );

  return {
    app: data.app,
    backupVersion: data.backupVersion,
    createdAt: data.createdAt,
    contacts: kontakNormal,
    interactionHistory: riwayatNormal,
  };
}

