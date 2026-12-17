import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { normalisasiKontak } from '../data/kontak.js';

function escapeCsvKolom(nilai) {
  const teks = String(nilai ?? '');
  if (/[",\n\r]/.test(teks)) {
    return `"${teks.replace(/"/g, '""')}"`;
  }
  return teks;
}

function escapeVcfNilai(nilai) {
  return String(nilai ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\r\n/g, '\n')
    .replace(/\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/**
 * Menghasilkan konten CSV lengkap sesuai standar RFC 4180 (dengan escaping koma, kutip, dan baris baru).
 */
export function buatKontenCsv(daftarKontak) {
  const header = [
    'First Name',
    'Last Name',
    'Email',
    'Phone',
    'Company',
    'Job Title',
    'City',
    'Birthday',
    'Category',
    'Favorite',
    'Notes',
  ];

  const baris = [header.join(',')];

  daftarKontak.forEach((item) => {
    const k = normalisasiKontak(item);
    const kolom = [
      k.firstName,
      k.lastName,
      k.email,
      k.phone,
      k.company.name,
      k.company.title,
      k.address.city,
      k.birthday,
      k.category,
      k.isFavorite ? 'Yes' : 'No',
      k.notes,
    ].map(escapeCsvKolom);

    baris.push(kolom.join(','));
  });

  return baris.join('\r\n');
}

/**
 * Menghasilkan konten VCF (vCard 3.0 UTF-8) yang kompatibel dengan aplikasi kontak umum.
 */
export function buatKontenVcf(daftarKontak) {
  return daftarKontak
    .map((item) => {
      const k = normalisasiKontak(item);
      const baris = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N;CHARSET=UTF-8:${escapeVcfNilai(k.lastName)};${escapeVcfNilai(k.firstName)};;;`,
        `FN;CHARSET=UTF-8:${escapeVcfNilai(`${k.firstName} ${k.lastName}`.trim())}`,
      ];

      if (k.email) {
        baris.push(`EMAIL;TYPE=INTERNET:${escapeVcfNilai(k.email)}`);
      }
      if (k.phone) {
        baris.push(`TEL;TYPE=CELL:${escapeVcfNilai(k.phone)}`);
      }
      if (k.company.name) {
        baris.push(`ORG;CHARSET=UTF-8:${escapeVcfNilai(k.company.name)}`);
      }
      if (k.company.title) {
        baris.push(`TITLE;CHARSET=UTF-8:${escapeVcfNilai(k.company.title)}`);
      }
      if (k.address.city) {
        baris.push(
          `ADR;TYPE=HOME;CHARSET=UTF-8:;;;${escapeVcfNilai(k.address.city)};;;`
        );
      }
      if (k.birthday) {
        baris.push(`BDAY:${k.birthday}`);
      }
      if (k.category) {
        baris.push(`CATEGORIES:${escapeVcfNilai(k.category)}`);
      }
      if (k.notes) {
        baris.push(`NOTE;CHARSET=UTF-8:${escapeVcfNilai(k.notes)}`);
      }

      baris.push('END:VCARD');
      return baris.join('\r\n');
    })
    .join('\r\n');
}

/**
 * Menulis konten ke file sementara dan membukakan sheet Share sistem perangkat.
 */
export async function tulisDanBagikanFile({
  namaFile,
  konten,
  mimeType,
  judulDialog,
}) {
  const file = new File(Paths.cache, namaFile);
  file.create({ overwrite: true });
  await file.write(konten);

  if (!file.exists) {
    throw new Error('File ekspor gagal dibuat di perangkat.');
  }

  const bisaBagikan = await Sharing.isAvailableAsync();
  if (!bisaBagikan) {
    throw new Error('Fitur berbagi file tidak tersedia pada perangkat ini.');
  }

  await Sharing.shareAsync(file.uri, {
    mimeType,
    dialogTitle: judulDialog || `Bagikan ${namaFile}`,
  });

  return file.uri;
}

/**
 * Mengekspor daftar kontak ke file CSV dan membuka dialog Share.
 */
export async function eksporKontakCsv(daftarKontak, namaLabel = 'semua') {
  if (!Array.isArray(daftarKontak) || daftarKontak.length === 0) {
    throw new Error('Tidak ada kontak yang dapat diekspor.');
  }
  const tanggal = new Date().toISOString().slice(0, 10);
  const konten = buatKontenCsv(daftarKontak);
  return tulisDanBagikanFile({
    namaFile: `relasi-kontak-${namaLabel}-${tanggal}.csv`,
    konten,
    mimeType: 'text/csv',
    judulDialog: 'Ekspor Kontak CSV',
  });
}

/**
 * Mengekspor daftar kontak ke file VCF dan membuka dialog Share.
 */
export async function eksporKontakVcf(daftarKontak, namaLabel = 'semua') {
  if (!Array.isArray(daftarKontak) || daftarKontak.length === 0) {
    throw new Error('Tidak ada kontak yang dapat diekspor.');
  }
  const tanggal = new Date().toISOString().slice(0, 10);
  const konten = buatKontenVcf(daftarKontak);
  return tulisDanBagikanFile({
    namaFile: `relasi-kontak-${namaLabel}-${tanggal}.vcf`,
    konten,
    mimeType: 'text/vcard',
    judulDialog: 'Ekspor Kontak VCF',
  });
}

