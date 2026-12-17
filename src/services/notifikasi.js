import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { hitungHariMenujuUlangTahun } from '../data/kontak.js';

const KANAL_ULANG_TAHUN = 'ulang-tahun';

try {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
} catch {
  // Aman diabaikan pada lingkungan yang tidak mendukung notifikasi (misal web)
}

/**
 * Mengonfigurasi kanal notifikasi Android agar pengingat lokal dapat tampil.
 */
export async function konfigurasiKanalAndroid() {
  if (Platform.OS !== 'android') {
    return;
  }

  try {
    await Notifications.setNotificationChannelAsync(KANAL_ULANG_TAHUN, {
      name: 'Pengingat Ulang Tahun',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#4F46E5',
    });
  } catch {
    // Abaikan jika platform tidak mendukung kanal
  }
}

/**
 * Meminta izin notifikasi lokal kepada pengguna.
 */
export async function mintaIzinNotifikasi() {
  if (Platform.OS === 'web') {
    return { diizinkan: false, status: 'unavailable' };
  }

  try {
    await konfigurasiKanalAndroid();
    const izinSekarang = await Notifications.getPermissionsAsync();
    let statusAkhir = izinSekarang.status;

    if (statusAkhir !== 'granted') {
      const hasilMinta = await Notifications.requestPermissionsAsync();
      statusAkhir = hasilMinta.status;
    }

    return {
      diizinkan: statusAkhir === 'granted',
      status: statusAkhir,
    };
  } catch (galat) {
    return {
      diizinkan: false,
      status: 'error',
      pesan: galat?.message || 'Izin notifikasi tidak tersedia.',
    };
  }
}

/**
 * Menghitung Date tepat 1 hari sebelum ulang tahun berikutnya pada pukul 09:00 lokal.
 * Jika waktu H-1 tahun ini sudah lewat, otomatis bergeser ke tahun berikutnya.
 */
export function hitungWaktuPengingatUlangTahun(birthdayIso, referensi = new Date()) {
  const info = hitungHariMenujuUlangTahun(birthdayIso, referensi);
  if (!info) {
    return null;
  }

  const buatJadwalDariTanggal = (tanggalUlangTahun) => {
    const waktu = new Date(
      tanggalUlangTahun.getFullYear(),
      tanggalUlangTahun.getMonth(),
      tanggalUlangTahun.getDate() - 1,
      9,
      0,
      0,
      0
    );
    return waktu;
  };

  let waktuPemicu = buatJadwalDariTanggal(info.tanggalBerikutnya);

  if (waktuPemicu <= referensi) {
    const tahunBerikutnya = new Date(
      info.tanggalBerikutnya.getFullYear() + 1,
      info.tanggalBerikutnya.getMonth(),
      info.tanggalBerikutnya.getDate()
    );
    waktuPemicu = buatJadwalDariTanggal(tahunBerikutnya);
  }

  return waktuPemicu;
}

/**
 * Membatalkan seluruh jadwal notifikasi ulang tahun milik satu kontak agar tidak ganda.
 */
export async function batalkanPengingatUlangTahun(contactId) {
  if (Platform.OS === 'web') {
    return;
  }

  try {
    const target = String(contactId ?? '');
    const semuaJadwal = await Notifications.getAllScheduledNotificationsAsync();
    const milikKontak = semuaJadwal.filter(
      (item) =>
        item?.content?.data?.jenis === 'birthday' &&
        String(item?.content?.data?.contactId ?? '') === target
    );

    await Promise.all(
      milikKontak.map((item) =>
        Notifications.cancelScheduledNotificationAsync(item.identifier)
      )
    );
  } catch {
    // Abaikan jika platform tidak mendukung pembacaan jadwal notifikasi
  }
}

/**
 * Menjadwalkan atau memperbarui pengingat lokal H-1 ulang tahun untuk satu kontak.
 * Selalu membatalkan jadwal lama terlebih dahulu guna mencegah notifikasi ganda.
 */
export async function jadwalkanPengingatUlangTahun(kontak) {
  if (!kontak || !kontak.id) {
    return { terjadwal: false, alasan: 'kontak_tidak_valid' };
  }

  await batalkanPengingatUlangTahun(kontak.id);

  if (!kontak.birthdayReminderEnabled || !kontak.birthday) {
    return { terjadwal: false, alasan: 'nonaktif' };
  }

  if (Platform.OS === 'web') {
    return { terjadwal: false, alasan: 'tidak_didukung_web' };
  }

  const { diizinkan } = await mintaIzinNotifikasi();
  if (!diizinkan) {
    return { terjadwal: false, alasan: 'izin_ditolak' };
  }

  const waktuPemicu = hitungWaktuPengingatUlangTahun(kontak.birthday);
  if (!waktuPemicu) {
    return { terjadwal: false, alasan: 'tanggal_tidak_valid' };
  }

  try {
    const identifier = await Notifications.scheduleNotificationAsync({
      content: {
        title: `Besok Ulang Tahun ${kontak.firstName}! 🎂`,
        body: `Jangan lupa ucapkan selamat ulang tahun kepada ${kontak.firstName} ${kontak.lastName}.`,
        data: {
          jenis: 'birthday',
          contactId: String(kontak.id),
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: waktuPemicu,
        channelId: Platform.OS === 'android' ? KANAL_ULANG_TAHUN : undefined,
      },
    });

    return {
      terjadwal: true,
      identifier,
      waktuPemicu: waktuPemicu.toISOString(),
    };
  } catch (galat) {
    return {
      terjadwal: false,
      alasan: 'gagal_menjadwalkan',
      pesan: galat?.message,
    };
  }
}

/**
 * Menyelaraskan seluruh pengingat ulang tahun agar tidak ada jadwal yatim maupun ganda.
 */
export async function sinkronkanSemuaPengingat(daftarKontak) {
  if (Platform.OS === 'web' || !Array.isArray(daftarKontak)) {
    return;
  }

  try {
    const semuaJadwal = await Notifications.getAllScheduledNotificationsAsync();
    const idValid = new Set(daftarKontak.map((k) => String(k.id)));

    const yatim = semuaJadwal.filter(
      (item) =>
        item?.content?.data?.jenis === 'birthday' &&
        !idValid.has(String(item?.content?.data?.contactId ?? ''))
    );

    await Promise.all(
      yatim.map((item) =>
        Notifications.cancelScheduledNotificationAsync(item.identifier)
      )
    );

    for (const kontak of daftarKontak) {
      if (kontak.birthdayReminderEnabled && kontak.birthday) {
        await jadwalkanPengingatUlangTahun(kontak);
      } else {
        await batalkanPengingatUlangTahun(kontak.id);
      }
    }
  } catch {
    // Abaikan kegagalan sinkronisasi di lingkungan tanpa dukungan notifikasi
  }
}

