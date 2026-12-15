import { KATEGORI_KONTAK } from '../constants/warna.js';

/**
 * Koleksi foto portrait manusia sungguhan dari layanan publik randomuser.me
 * yang dapat dipilih pengguna saat membuat atau mengubah kontak.
 */
export const PRESET_FOTO = [
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
  'https://randomuser.me/api/portraits/men/75.jpg',
  'https://randomuser.me/api/portraits/women/12.jpg',
  'https://randomuser.me/api/portraits/men/46.jpg',
  'https://randomuser.me/api/portraits/women/26.jpg',
  'https://randomuser.me/api/portraits/men/22.jpg',
];

/**
 * Daftar 30 kontak awal aplikasi Relasi dengan foto portrait manusia sungguhan
 * dari randomuser.me, nomor telepon, kategori, status favorit, catatan, dan tanggal.
 */
export const DAFTAR_KONTAK = [
  {
    id: 1,
    firstName: 'Emily',
    lastName: 'Johnson',
    email: 'emily.johnson@x.dummyjson.com',
    phone: '+62 812-3401-1001',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    company: { title: 'Sales Manager', name: 'Dooley, Kozey and Cronin' },
    address: { city: 'Phoenix' },
    category: 'Work',
    isFavorite: true,
    notes: 'PIC kolaborasi penjualan kuartal Q3. Biasanya merespons cepat melalui WhatsApp.',
    createdAt: '2026-12-14T09:00:00.000Z',
  },
  {
    id: 2,
    firstName: 'Michael',
    lastName: 'Williams',
    email: 'michael.williams@x.dummyjson.com',
    phone: '+62 813-4502-1002',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    company: { title: 'Support Specialist', name: 'Spinka - Dickinson' },
    address: { city: 'Houston' },
    category: 'Work',
    isFavorite: false,
    notes: 'Tim dukungan teknis integrasi sistem.',
    createdAt: '2026-12-13T16:30:00.000Z',
  },
  {
    id: 3,
    firstName: 'Sophia',
    lastName: 'Brown',
    email: 'sophia.brown@x.dummyjson.com',
    phone: '+62 811-2303-1003',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    company: { title: 'Accountant', name: 'Schiller - Zieme' },
    address: { city: 'Washington' },
    category: 'Business',
    isFavorite: true,
    notes: 'Konsultan laporan pajak dan pembukuan tahunan.',
    createdAt: '2026-12-12T14:20:00.000Z',
  },
  {
    id: 4,
    firstName: 'James',
    lastName: 'Davis',
    email: 'james.davis@x.dummyjson.com',
    phone: '+62 815-7804-1004',
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
    company: { title: 'Research Analyst', name: 'Pagac and Sons' },
    address: { city: 'Seattle' },
    category: 'Business',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-11T11:10:00.000Z',
  },
  {
    id: 5,
    firstName: 'Emma',
    lastName: 'Miller',
    email: 'emma.miller@x.dummyjson.com',
    phone: '+62 817-9105-1005',
    image: 'https://randomuser.me/api/portraits/women/10.jpg',
    company: { title: 'Quality Assurance Engineer', name: 'Graham - Gulgowski' },
    address: { city: 'Jacksonville' },
    category: 'Friends',
    isFavorite: true,
    notes: 'Teman komunitas mobile developer.',
    createdAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 6,
    firstName: 'Olivia',
    lastName: 'Wilson',
    email: 'olivia.wilson@x.dummyjson.com',
    phone: '+62 818-6206-1006',
    image: 'https://randomuser.me/api/portraits/women/14.jpg',
    company: { title: 'Research Analyst', name: 'Pfannerstill Inc' },
    address: { city: 'Fort Worth' },
    category: 'Personal',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-09T09:45:00.000Z',
  },
  {
    id: 7,
    firstName: 'Alexander',
    lastName: 'Jones',
    email: 'alexander.jones@x.dummyjson.com',
    phone: '+62 819-4407-1007',
    image: 'https://randomuser.me/api/portraits/men/11.jpg',
    company: { title: 'Web Developer', name: 'Dickens - Beahan' },
    address: { city: 'Indianapolis' },
    category: 'Friends',
    isFavorite: false,
    notes: 'Partner proyek hackathon frontend.',
    createdAt: '2026-12-08T15:15:00.000Z',
  },
  {
    id: 8,
    firstName: 'Ava',
    lastName: 'Taylor',
    email: 'ava.taylor@x.dummyjson.com',
    phone: '+62 821-8808-1008',
    image: 'https://randomuser.me/api/portraits/women/18.jpg',
    company: { title: 'Chief Executive Officer', name: 'Nikolaus Inc' },
    address: { city: 'Fort Worth' },
    category: 'Business',
    isFavorite: true,
    notes: 'Jadwalkan pertemuan lanjutan minggu depan.',
    createdAt: '2026-12-07T13:00:00.000Z',
  },
  {
    id: 9,
    firstName: 'Ethan',
    lastName: 'Martinez',
    email: 'ethan.martinez@x.dummyjson.com',
    phone: '+62 822-3309-1009',
    image: 'https://randomuser.me/api/portraits/men/16.jpg',
    company: { title: 'Legal Counsel', name: 'Gorczany - Gottlieb' },
    address: { city: 'San Antonio' },
    category: 'Work',
    isFavorite: false,
    notes: 'Menangani peninjauan kontrak NDA.',
    createdAt: '2026-12-06T12:10:00.000Z',
  },
  {
    id: 10,
    firstName: 'Isabella',
    lastName: 'Anderson',
    email: 'isabella.anderson@x.dummyjson.com',
    phone: '+62 823-5110-1010',
    image: 'https://randomuser.me/api/portraits/women/22.jpg',
    company: { title: 'Chief Financial Officer', name: 'Pollich - Hilpert' },
    address: { city: 'New York' },
    category: 'Business',
    isFavorite: true,
    notes: 'Kontak utama untuk persetujuan anggaran.',
    createdAt: '2026-12-05T11:30:00.000Z',
  },
  {
    id: 11,
    firstName: 'Liam',
    lastName: 'Garcia',
    email: 'liam.garcia@x.dummyjson.com',
    phone: '+62 852-1911-1011',
    image: 'https://randomuser.me/api/portraits/men/21.jpg',
    company: { title: 'Web Developer', name: 'Considine - Torp' },
    address: { city: 'Denver' },
    category: 'Work',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-04T10:20:00.000Z',
  },
  {
    id: 12,
    firstName: 'Mia',
    lastName: 'Rodriguez',
    email: 'mia.rodriguez@x.dummyjson.com',
    phone: '+62 853-2712-1012',
    image: 'https://randomuser.me/api/portraits/women/26.jpg',
    company: { title: 'Business Analyst', name: 'Miller, Schowalter and Wisozk' },
    address: { city: 'Jacksonville' },
    category: 'Personal',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-03T09:15:00.000Z',
  },
  {
    id: 13,
    firstName: 'Noah',
    lastName: 'Hernandez',
    email: 'noah.hernandez@x.dummyjson.com',
    phone: '+62 856-4813-1013',
    image: 'https://randomuser.me/api/portraits/men/26.jpg',
    company: { title: 'Database Administrator', name: 'Botsford, Marquardt and Roberts' },
    address: { city: 'New York' },
    category: 'Work',
    isFavorite: false,
    notes: 'Mentor optimasi indeks PostgreSQL.',
    createdAt: '2026-12-02T17:00:00.000Z',
  },
  {
    id: 14,
    firstName: 'Charlotte',
    lastName: 'Lopez',
    email: 'charlotte.lopez@x.dummyjson.com',
    phone: '+62 857-6114-1014',
    image: 'https://randomuser.me/api/portraits/women/30.jpg',
    company: { title: 'Chief Executive Officer', name: 'Zulauf and Sons' },
    address: { city: 'Columbus' },
    category: 'Business',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-01T14:40:00.000Z',
  },
  {
    id: 15,
    firstName: 'William',
    lastName: 'Gonzalez',
    email: 'william.gonzalez@x.dummyjson.com',
    phone: '+62 858-7315-1015',
    image: 'https://randomuser.me/api/portraits/men/31.jpg',
    company: { title: 'Software Architect', name: 'Spinka - Dickinson' },
    address: { city: 'San Jose' },
    category: 'Work',
    isFavorite: true,
    notes: 'Lead arsitektur aplikasi lintas platform.',
    createdAt: '2026-11-30T11:05:00.000Z',
  },
  {
    id: 16,
    firstName: 'Avery',
    lastName: 'Perez',
    email: 'avery.perez@x.dummyjson.com',
    phone: '+62 877-8416-1016',
    image: 'https://randomuser.me/api/portraits/women/34.jpg',
    company: { title: 'Database Administrator', name: 'Herzog Inc' },
    address: { city: 'Columbus' },
    category: 'Friends',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-29T08:50:00.000Z',
  },
  {
    id: 17,
    firstName: 'Evelyn',
    lastName: 'Sanchez',
    email: 'evelyn.sanchez@x.dummyjson.com',
    phone: '+62 878-9517-1017',
    image: 'https://randomuser.me/api/portraits/women/38.jpg',
    company: { title: 'Chief Financial Officer', name: 'Predovic - Johns' },
    address: { city: 'San Diego' },
    category: 'Family',
    isFavorite: false,
    notes: 'Sepupu di San Diego.',
    createdAt: '2026-11-28T19:10:00.000Z',
  },
  {
    id: 18,
    firstName: 'Logan',
    lastName: 'Torres',
    email: 'logan.torres@x.dummyjson.com',
    phone: '+62 812-1218-1018',
    image: 'https://randomuser.me/api/portraits/men/36.jpg',
    company: { title: 'Data Analyst', name: 'Jast - Nader' },
    address: { city: 'Columbus' },
    category: 'Work',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-27T16:25:00.000Z',
  },
  {
    id: 19,
    firstName: 'Abigail',
    lastName: 'Rivera',
    email: 'abigail.rivera@x.dummyjson.com',
    phone: '+62 813-2319-1019',
    image: 'https://randomuser.me/api/portraits/women/42.jpg',
    company: { title: 'Business Analyst', name: 'Prohaska - Thiel' },
    address: { city: 'Chicago' },
    category: 'Personal',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-26T15:00:00.000Z',
  },
  {
    id: 20,
    firstName: 'Jackson',
    lastName: 'Evans',
    email: 'jackson.evans@x.dummyjson.com',
    phone: '+62 815-3420-1020',
    image: 'https://randomuser.me/api/portraits/men/41.jpg',
    company: { title: 'Web Developer', name: 'Kuhlman LLC' },
    address: { city: 'New York' },
    category: 'Friends',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-25T13:30:00.000Z',
  },
  {
    id: 21,
    firstName: 'Madison',
    lastName: 'Collins',
    email: 'madison.collins@x.dummyjson.com',
    phone: '+62 817-4521-1021',
    image: 'https://randomuser.me/api/portraits/women/46.jpg',
    company: { title: 'Chief Technology Officer', name: 'Mayer - Smitham' },
    address: { city: 'Philadelphia' },
    category: 'Business',
    isFavorite: false,
    notes: 'Narasumber seminar teknologi akhir bulan.',
    createdAt: '2026-11-24T12:00:00.000Z',
  },
  {
    id: 22,
    firstName: 'Elijah',
    lastName: 'Stewart',
    email: 'elijah.stewart@x.dummyjson.com',
    phone: '+62 818-5622-1022',
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
    company: { title: 'Business Analyst', name: 'Langworth Group' },
    address: { city: 'Columbus' },
    category: 'Work',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-23T11:20:00.000Z',
  },
  {
    id: 23,
    firstName: 'Chloe',
    lastName: 'Morales',
    email: 'chloe.morales@x.dummyjson.com',
    phone: '+62 819-6723-1023',
    image: 'https://randomuser.me/api/portraits/women/50.jpg',
    company: { title: 'Database Administrator', name: 'Grady LLC' },
    address: { city: 'Dallas' },
    category: 'Family',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-22T10:15:00.000Z',
  },
  {
    id: 24,
    firstName: 'Mateo',
    lastName: 'Nguyen',
    email: 'mateo.nguyen@x.dummyjson.com',
    phone: '+62 821-7824-1024',
    image: 'https://randomuser.me/api/portraits/men/51.jpg',
    company: { title: 'Business Analyst', name: 'Spinka LLC' },
    address: { city: 'Columbus' },
    category: 'Other',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-21T09:00:00.000Z',
  },
  {
    id: 25,
    firstName: 'Harper',
    lastName: 'Kelly',
    email: 'harper.kelly@x.dummyjson.com',
    phone: '+62 822-8925-1025',
    image: 'https://randomuser.me/api/portraits/women/54.jpg',
    company: { title: 'Business Development Manager', name: 'Leffler, Rolfson and Becker' },
    address: { city: 'Philadelphia' },
    category: 'Business',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-20T08:40:00.000Z',
  },
  {
    id: 26,
    firstName: 'Evelyn',
    lastName: 'Gonzalez',
    email: 'evelyn.gonzalez@x.dummyjson.com',
    phone: '+62 852-9026-1026',
    image: 'https://randomuser.me/api/portraits/women/58.jpg',
    company: { title: 'Project Manager', name: 'Tromp, Gaylord and Weber' },
    address: { city: 'Dallas' },
    category: 'Work',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-19T17:30:00.000Z',
  },
  {
    id: 27,
    firstName: 'Daniel',
    lastName: 'Cook',
    email: 'daniel.cook@x.dummyjson.com',
    phone: '+62 856-1127-1027',
    image: 'https://randomuser.me/api/portraits/men/56.jpg',
    company: { title: 'Legal Counsel', name: 'Morissette, Baumbach and Auer' },
    address: { city: 'Los Angeles' },
    category: 'Personal',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-18T14:20:00.000Z',
  },
  {
    id: 28,
    firstName: 'Lily',
    lastName: 'Lee',
    email: 'lily.lee@x.dummyjson.com',
    phone: '+62 857-2228-1028',
    image: 'https://randomuser.me/api/portraits/women/62.jpg',
    company: { title: 'Quality Assurance Engineer', name: 'Cremin Inc' },
    address: { city: 'Phoenix' },
    category: 'Friends',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-17T12:10:00.000Z',
  },
  {
    id: 29,
    firstName: 'Henry',
    lastName: 'Hill',
    email: 'henry.hill@x.dummyjson.com',
    phone: '+62 878-3329-1029',
    image: 'https://randomuser.me/api/portraits/men/61.jpg',
    company: { title: 'Sales Manager', name: 'Gerlach, Funk and Schoen' },
    address: { city: 'Indianapolis' },
    category: 'Other',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-16T10:00:00.000Z',
  },
  {
    id: 30,
    firstName: 'Addison',
    lastName: 'Wright',
    email: 'addison.wright@x.dummyjson.com',
    phone: '+62 811-4430-1030',
    image: 'https://randomuser.me/api/portraits/women/66.jpg',
    company: { title: 'Human Resources Manager', name: 'Kreiger Inc' },
    address: { city: 'San Francisco' },
    category: 'Work',
    isFavorite: false,
    notes: 'Koordinator rekrutmen magang.',
    createdAt: '2026-11-15T09:00:00.000Z',
  },
];

/**
 * Menormalkan satu objek kontak agar semua properti yang digunakan UI
 * selalu aman dibaca meskipun sebagian nilai bernilai kosong atau hilang.
 */
export function normalisasiKontak(kontak, indeks = 0) {
  const aman = kontak && typeof kontak === 'object' ? kontak : {};
  const perusahaan =
    aman.company && typeof aman.company === 'object' ? aman.company : {};
  const alamat =
    aman.address && typeof aman.address === 'object' ? aman.address : {};

  const firstName =
    typeof aman.firstName === 'string' && aman.firstName.trim()
      ? aman.firstName.trim()
      : 'Kontak';
  const lastName =
    typeof aman.lastName === 'string' ? aman.lastName.trim() : '';

  const kategoriValid = KATEGORI_KONTAK.includes(aman.category)
    ? aman.category
    : 'Other';

  return {
    id: aman.id ?? `kontak-${indeks + 1}`,
    firstName,
    lastName,
    email:
      typeof aman.email === 'string' && aman.email.trim()
        ? aman.email.trim()
        : '',
    phone:
      typeof aman.phone === 'string' && aman.phone.trim()
        ? aman.phone.trim()
        : '',
    image:
      typeof aman.image === 'string' && aman.image.trim()
        ? aman.image.trim()
        : '',
    company: {
      title:
        typeof perusahaan.title === 'string' && perusahaan.title.trim()
          ? perusahaan.title.trim()
          : 'Jabatan belum diisi',
      name:
        typeof perusahaan.name === 'string' && perusahaan.name.trim()
          ? perusahaan.name.trim()
          : 'Perusahaan belum diisi',
    },
    address: {
      city:
        typeof alamat.city === 'string' && alamat.city.trim()
          ? alamat.city.trim()
          : 'Kota tidak diketahui',
    },
    category: kategoriValid,
    isFavorite: Boolean(aman.isFavorite),
    notes: typeof aman.notes === 'string' ? aman.notes : '',
    createdAt:
      typeof aman.createdAt === 'string' && !Number.isNaN(Date.parse(aman.createdAt))
        ? aman.createdAt
        : new Date().toISOString(),
  };
}

/**
 * Memvalidasi input formulir kontak sebelum disimpan.
 * Mengembalikan objek galat per kolom (kosong jika semua valid).
 */
export function validasiInputKontak(form) {
  const galat = {};
  const firstName = String(form?.firstName || '').trim();
  const lastName = String(form?.lastName || '').trim();
  const email = String(form?.email || '').trim();
  const phone = String(form?.phone || '').trim();

  if (!firstName) {
    galat.firstName = 'Nama depan wajib diisi.';
  }
  if (!lastName) {
    galat.lastName = 'Nama belakang wajib diisi.';
  }
  if (!email) {
    galat.email = 'Alamat email wajib diisi.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    galat.email = 'Format alamat email tidak valid.';
  }

  const digitTelepon = phone.replace(/\D/g, '');
  if (!phone) {
    galat.phone = 'Nomor telepon wajib diisi.';
  } else if (digitTelepon.length < 7) {
    galat.phone = 'Nomor telepon minimal terdiri dari 7 angka.';
  }

  return galat;
}

/**
 * Menyaring dan mengurutkan kontak berdasarkan kata kunci, kategori, status favorit,
 * dan opsi pengurutan tanpa memutasi array sumber.
 */
export function saringDanUrutkanKontak(
  daftar,
  {
    kataKunci = '',
    kategori = 'Semua',
    hanyaFavorit = false,
    urutan = 'az',
  } = {}
) {
  if (!Array.isArray(daftar)) {
    return [];
  }

  const kueri = kataKunci.trim().toLowerCase();
  const kueriDigit = kueri.replace(/\D/g, '');

  const tersaring = daftar.filter((item) => {
    const kontak = normalisasiKontak(item);

    if (hanyaFavorit && !kontak.isFavorite) {
      return false;
    }

    if (kategori !== 'Semua' && kontak.category !== kategori) {
      return false;
    }

    if (!kueri) {
      return true;
    }

    const namaLengkap = `${kontak.firstName} ${kontak.lastName}`.toLowerCase();
    const digitTelepon = kontak.phone.replace(/\D/g, '');
    const cocokTelepon =
      kontak.phone.toLowerCase().includes(kueri) ||
      (kueriDigit.length > 0 && digitTelepon.includes(kueriDigit));

    return (
      kontak.firstName.toLowerCase().includes(kueri) ||
      kontak.lastName.toLowerCase().includes(kueri) ||
      namaLengkap.includes(kueri) ||
      kontak.email.toLowerCase().includes(kueri) ||
      kontak.company.name.toLowerCase().includes(kueri) ||
      cocokTelepon
    );
  });

  return [...tersaring].sort((a, b) => {
    if (urutan === 'newest' || urutan === 'oldest') {
      const waktuA = Date.parse(a.createdAt) || 0;
      const waktuB = Date.parse(b.createdAt) || 0;
      if (waktuA !== waktuB) {
        return urutan === 'newest' ? waktuB - waktuA : waktuA - waktuB;
      }
    }

    const cmpDepan = a.firstName.localeCompare(b.firstName);
    if (cmpDepan !== 0) {
      return urutan === 'za' ? -cmpDepan : cmpDepan;
    }

    const cmpBelakang = a.lastName.localeCompare(b.lastName);
    return urutan === 'za' ? -cmpBelakang : cmpBelakang;
  });
}

/**
 * Menghitung ringkasan statistik kontak untuk Dashboard dan halaman Insights.
 */
export function hitungStatistikKontak(daftar) {
  const aman = Array.isArray(daftar) ? daftar.map(normalisasiKontak) : [];

  const perKategori = {};
  KATEGORI_KONTAK.forEach((kat) => {
    perKategori[kat] = 0;
  });

  let jumlahFavorit = 0;
  let jumlahDenganCatatan = 0;

  aman.forEach((kontak) => {
    if (kontak.isFavorite) {
      jumlahFavorit += 1;
    }
    if (kontak.notes.trim().length > 0) {
      jumlahDenganCatatan += 1;
    }
    perKategori[kontak.category] = (perKategori[kontak.category] || 0) + 1;
  });

  const terbaruDitambahkan = [...aman]
    .sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0))
    .slice(0, 4);

  const favoritDaftar = aman.filter((k) => k.isFavorite);

  return {
    total: aman.length,
    favorit: jumlahFavorit,
    personal: perKategori.Personal || 0,
    work: perKategori.Work || 0,
    denganCatatan: jumlahDenganCatatan,
    perKategori,
    terbaruDitambahkan,
    favoritDaftar,
  };
}
