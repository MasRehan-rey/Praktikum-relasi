import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import { KATEGORI_KONTAK } from '../constants/warna.js';
import {
  normalisasiEmail,
  normalisasiKontak,
  normalisasiNamaLengkap,
  normalisasiTelepon,
  parseTanggalLahirIso,
  validasiInputKontak,
} from '../data/kontak.js';

/**
 * Membuka Document Picker dan membaca isi teks file yang dipilih pengguna.
 */
export async function pilihDanBacaFileTeks(mimeTypes = ['*/*']) {
  const hasil = await DocumentPicker.getDocumentAsync({
    type: mimeTypes,
    copyToCacheDirectory: true,
    multiple: false,
  });

  if (hasil.canceled || !hasil.assets || hasil.assets.length === 0) {
    return null;
  }

  const aset = hasil.assets[0];
  const file = new File(aset.uri);
  const konten = await file.text();

  return {
    nama: aset.name || 'file',
    mimeType: aset.mimeType || '',
    konten,
  };
}

/**
 * Memecah teks CSV menjadi matriks baris & kolom dengan dukungan tanda kutip,
 * koma di dalam kutip, tanda kutip ganda (""), dan baris baru di dalam kutip.
 */
export function parseBarisCsv(teks) {
  const bersih = String(teks || '').replace(/^\uFEFF/, '');
  const baris = [];
  let barisSaatIni = [];
  let kolomSaatIni = '';
  let dalamKutip = false;

  for (let i = 0; i < bersih.length; i += 1) {
    const karakter = bersih[i];
    const berikutnya = bersih[i + 1];

    if (dalamKutip) {
      if (karakter === '"' && berikutnya === '"') {
        kolomSaatIni += '"';
        i += 1;
      } else if (karakter === '"') {
        dalamKutip = false;
      } else {
        kolomSaatIni += karakter;
      }
    } else if (karakter === '"') {
      dalamKutip = true;
    } else if (karakter === ',') {
      barisSaatIni.push(kolomSaatIni);
      kolomSaatIni = '';
    } else if (karakter === '\r' && berikutnya === '\n') {
      barisSaatIni.push(kolomSaatIni);
      baris.push(barisSaatIni);
      barisSaatIni = [];
      kolomSaatIni = '';
      i += 1;
    } else if (karakter === '\n' || karakter === '\r') {
      barisSaatIni.push(kolomSaatIni);
      baris.push(barisSaatIni);
      barisSaatIni = [];
      kolomSaatIni = '';
    } else {
      kolomSaatIni += karakter;
    }
  }

  if (kolomSaatIni.length > 0 || barisSaatIni.length > 0) {
    barisSaatIni.push(kolomSaatIni);
    baris.push(barisSaatIni);
  }

  return baris.filter((b) => b.some((sel) => sel.trim().length > 0));
}

function petakanHeaderCsv(namaKolom) {
  const kunci = String(namaKolom || '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, '');

  const peta = {
    firstname: 'firstName',
    namadepan: 'firstName',
    lastname: 'lastName',
    namabelakang: 'lastName',
    email: 'email',
    alamatemail: 'email',
    phone: 'phone',
    phonenumber: 'phone',
    tel: 'phone',
    nomortelepon: 'phone',
    telepon: 'phone',
    company: 'company',
    companyname: 'company',
    namaperusahaan: 'company',
    perusahaan: 'company',
    org: 'company',
    jobtitle: 'jobTitle',
    title: 'jobTitle',
    jabatan: 'jobTitle',
    city: 'city',
    kota: 'city',
    birthday: 'birthday',
    bday: 'birthday',
    tanggallahir: 'birthday',
    category: 'category',
    kategori: 'category',
    favorite: 'isFavorite',
    isfavorite: 'isFavorite',
    favorit: 'isFavorite',
    notes: 'notes',
    note: 'notes',
    catatan: 'notes',
    image: 'image',
    photo: 'image',
  };

  return peta[kunci] || null;
}

/**
 * Mengurai teks CSV menjadi daftar kontak valid beserta laporan baris tidak valid.
 */
export function uraiCsvKontak(teksCsv) {
  const matriks = parseBarisCsv(teksCsv);
  if (matriks.length < 2) {
    return {
      totalDitemukan: 0,
      valid: [],
      tidakValid: [],
      pesanGalat: 'File CSV kosong atau tidak memiliki baris data.',
    };
  }

  const headerAsli = matriks[0];
  const pemetaan = headerAsli.map(petakanHeaderCsv);

  if (!pemetaan.some(Boolean)) {
    return {
      totalDitemukan: 0,
      valid: [],
      tidakValid: [],
      pesanGalat: 'Header CSV tidak dikenali. Gunakan kolom seperti First Name, Last Name, Email, Phone.',
    };
  }

  const valid = [];
  const tidakValid = [];

  for (let i = 1; i < matriks.length; i += 1) {
    const sel = matriks[i];
    const objekMentah = {};

    pemetaan.forEach((field, idx) => {
      if (field) {
        objekMentah[field] = (sel[idx] ?? '').trim();
      }
    });

    const birthdayMentah = objekMentah.birthday || '';
    const birthdayIso = parseTanggalLahirIso(birthdayMentah);

    const kandidat = {
      firstName: objekMentah.firstName || '',
      lastName: objekMentah.lastName || '',
      email: objekMentah.email || '',
      phone: objekMentah.phone || '',
      image: objekMentah.image || '',
      company: {
        name: objekMentah.company || '',
        title: objekMentah.jobTitle || '',
      },
      address: {
        city: objekMentah.city || '',
      },
      birthday: birthdayIso,
      category: KATEGORI_KONTAK.includes(objekMentah.category)
        ? objekMentah.category
        : 'Other',
      isFavorite: ['true', '1', 'ya', 'yes'].includes(
        String(objekMentah.isFavorite || '').toLowerCase()
      ),
      notes: objekMentah.notes || '',
    };

    const galat = validasiInputKontak(kandidat);
    if (birthdayMentah && !birthdayIso) {
      galat.birthday = 'Format tanggal lahir tidak valid.';
    }

    if (Object.keys(galat).length > 0) {
      tidakValid.push({
        baris: i + 1,
        nama: `${kandidat.firstName} ${kandidat.lastName}`.trim() || `Baris ${i + 1}`,
        alasan: Object.values(galat).join(' '),
      });
    } else {
      valid.push(
        normalisasiKontak({
          ...kandidat,
          id: `impor-csv-${Date.now()}-${i}`,
          createdAt: new Date().toISOString(),
        })
      );
    }
  }

  return {
    totalDitemukan: matriks.length - 1,
    valid,
    tidakValid,
    pesanGalat: null,
  };
}

function unescapeNilaiVcf(teks = '') {
  return String(teks)
    .replace(/\\n/gi, '\n')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\')
    .trim();
}

/**
 * Mengurai teks file VCF / vCard (mendukung FN, N, EMAIL, TEL, ORG, TITLE, BDAY, NOTE, ADR).
 */
export function uraiVcfKontak(teksVcf) {
  const terlipat = String(teksVcf || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\n[ \t]/g, '');

  const blokMatches = terlipat.match(/BEGIN:VCARD[\s\S]*?END:VCARD/gi);
  if (!blokMatches || blokMatches.length === 0) {
    return {
      totalDitemukan: 0,
      valid: [],
      tidakValid: [],
      pesanGalat: 'Tidak ditemukan entri VCARD yang valid di dalam file.',
    };
  }

  const valid = [];
  const tidakValid = [];

  blokMatches.forEach((blok, indeks) => {
    const barisList = blok.split('\n');
    let firstName = '';
    let lastName = '';
    let fullName = '';
    let email = '';
    let phone = '';
    let company = '';
    let title = '';
    let city = '';
    let birthdayMentah = '';
    let notes = '';
    let category = 'Other';

    barisList.forEach((baris) => {
      const indeksTitikDua = baris.indexOf(':');
      if (indeksTitikDua === -1) {
        return;
      }

      const kunciPenuh = baris.slice(0, indeksTitikDua).trim().toUpperCase();
      const nilaiMentah = baris.slice(indeksTitikDua + 1).trim();
      const kunciUtama = kunciPenuh.split(';')[0];

      if (kunciUtama === 'FN' && !fullName) {
        fullName = unescapeNilaiVcf(nilaiMentah);
      } else if (kunciUtama === 'N') {
        const bagianN = nilaiMentah.split(';');
        if (bagianN[0]) {
          lastName = unescapeNilaiVcf(bagianN[0]);
        }
        if (bagianN[1]) {
          firstName = unescapeNilaiVcf(bagianN[1]);
        }
      } else if (kunciUtama === 'EMAIL' && !email) {
        email = unescapeNilaiVcf(nilaiMentah);
      } else if (kunciUtama === 'TEL' && !phone) {
        phone = unescapeNilaiVcf(nilaiMentah);
      } else if (kunciUtama === 'ORG' && !company) {
        company = unescapeNilaiVcf(nilaiMentah.split(';')[0]);
      } else if (kunciUtama === 'TITLE' && !title) {
        title = unescapeNilaiVcf(nilaiMentah);
      } else if (kunciUtama === 'ADR' && !city) {
        const bagianAdr = nilaiMentah.split(';');
        city = unescapeNilaiVcf(bagianAdr[3] || '');
      } else if (kunciUtama === 'BDAY' && !birthdayMentah) {
        birthdayMentah = nilaiMentah.trim();
      } else if (kunciUtama === 'NOTE' && !notes) {
        notes = unescapeNilaiVcf(nilaiMentah);
      } else if (kunciUtama === 'CATEGORIES') {
        const kat = unescapeNilaiVcf(nilaiMentah.split(',')[0]);
        if (KATEGORI_KONTAK.includes(kat)) {
          category = kat;
        }
      }
    });

    if ((!firstName || !lastName) && fullName) {
      const potong = fullName.split(/\s+/);
      if (!firstName) {
        firstName = potong[0] || '';
      }
      if (!lastName) {
        lastName = potong.slice(1).join(' ') || '-';
      }
    }

    const birthdayIso = parseTanggalLahirIso(birthdayMentah);
    const kandidat = {
      firstName,
      lastName,
      email,
      phone,
      company: { name: company, title },
      address: { city },
      birthday: birthdayIso,
      category,
      notes,
    };

    const galat = validasiInputKontak(kandidat);
    if (Object.keys(galat).length > 0) {
      tidakValid.push({
        baris: indeks + 1,
        nama: `${firstName} ${lastName}`.trim() || `vCard #${indeks + 1}`,
        alasan: Object.values(galat).join(' '),
      });
    } else {
      valid.push(
        normalisasiKontak({
          ...kandidat,
          id: `impor-vcf-${Date.now()}-${indeks}`,
          createdAt: new Date().toISOString(),
        })
      );
    }
  });

  return {
    totalDitemukan: blokMatches.length,
    valid,
    tidakValid,
    pesanGalat: null,
  };
}

/**
 * Membandingkan daftar kontak impor valid terhadap kontak existing untuk membuat
 * pratinjau duplikat sebelum disimpan oleh pengguna.
 */
export function buatPratinjauImport(hasilParse, kontakExisting = []) {
  const emailAda = new Set(
    kontakExisting.map((k) => normalisasiEmail(k.email)).filter(Boolean)
  );
  const telAda = new Set(
    kontakExisting
      .map((k) => normalisasiTelepon(k.phone))
      .filter((t) => t.length >= 7)
  );
  const namaAda = new Set(
    kontakExisting
      .map((k) => normalisasiNamaLengkap(k.firstName, k.lastName))
      .filter(Boolean)
  );

  const duplikat = [];
  const unik = [];

  hasilParse.valid.forEach((calon) => {
    const email = normalisasiEmail(calon.email);
    const tel = normalisasiTelepon(calon.phone);
    const nama = normalisasiNamaLengkap(calon.firstName, calon.lastName);

    const cocok =
      (email && emailAda.has(email)) ||
      (tel.length >= 7 && telAda.has(tel)) ||
      (nama && namaAda.has(nama));

    if (cocok) {
      duplikat.push(calon);
    } else {
      unik.push(calon);
    }
  });

  return {
    totalDitemukan: hasilParse.totalDitemukan,
    kontakValid: hasilParse.valid,
    kontakTidakValid: hasilParse.tidakValid,
    kemungkinanDuplikat: duplikat,
    kontakUnik: unik,
  };
}

