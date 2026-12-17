import { JENIS_INTERAKSI, KATEGORI_KONTAK } from '../constants/warna.js';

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
    age: 29,
    email: 'emily.johnson@x.dummyjson.com',
    phone: '+62 812-3401-1001',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    university: 'University of Wisconsin--Madison',
    company: { title: 'Sales Manager', department: 'Engineering', name: 'Dooley, Kozey and Cronin' },
    address: { city: 'Phoenix', country: 'United States' },
    category: 'Work',
    isFavorite: true,
    birthday: '1995-12-15',
    birthdayReminderEnabled: false,
    notes: 'PIC kolaborasi penjualan kuartal Q3. Biasanya merespons cepat melalui WhatsApp.',
    createdAt: '2026-12-14T09:00:00.000Z',
  },
  {
    id: 2,
    firstName: 'Michael',
    lastName: 'Williams',
    age: 36,
    email: 'michael.williams@x.dummyjson.com',
    phone: '+62 813-4502-1002',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    university: 'Ohio State University',
    company: { title: 'Support Specialist', department: 'Support', name: 'Spinka - Dickinson' },
    address: { city: 'Houston', country: 'United States' },
    category: 'Work',
    isFavorite: false,
    birthday: '1994-12-18',
    birthdayReminderEnabled: false,
    notes: 'Tim dukungan teknis integrasi sistem.',
    createdAt: '2026-12-13T16:30:00.000Z',
  },
  {
    id: 3,
    firstName: 'Sophia',
    lastName: 'Brown',
    age: 43,
    email: 'sophia.brown@x.dummyjson.com',
    phone: '+62 811-2303-1003',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    university: 'Pepperdine University',
    company: { title: 'Accountant', department: 'Research and Development', name: 'Schiller - Zieme' },
    address: { city: 'Washington', country: 'United States' },
    category: 'Business',
    isFavorite: true,
    birthday: '1993-12-21',
    birthdayReminderEnabled: false,
    notes: 'Konsultan laporan pajak dan pembukuan tahunan.',
    createdAt: '2026-12-12T14:20:00.000Z',
  },
  {
    id: 4,
    firstName: 'James',
    lastName: 'Davis',
    age: 46,
    email: 'james.davis@x.dummyjson.com',
    phone: '+62 815-7804-1004',
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
    university: 'University of Southern California',
    company: { title: 'Research Analyst', department: 'Support', name: 'Pagac and Sons' },
    address: { city: 'Seattle', country: 'United States' },
    category: 'Business',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-11T11:10:00.000Z',
  },
  {
    id: 5,
    firstName: 'Emma',
    lastName: 'Miller',
    age: 31,
    email: 'emma.miller@x.dummyjson.com',
    phone: '+62 817-9105-1005',
    image: 'https://randomuser.me/api/portraits/women/10.jpg',
    university: 'Northeastern University',
    company: { title: 'Quality Assurance Engineer', department: 'Human Resources', name: 'Graham - Gulgowski' },
    address: { city: 'Jacksonville', country: 'United States' },
    category: 'Friends',
    isFavorite: true,
    notes: 'Teman komunitas mobile developer.',
    createdAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 6,
    firstName: 'Olivia',
    lastName: 'Wilson',
    age: 23,
    email: 'olivia.wilson@x.dummyjson.com',
    phone: '+62 818-6206-1006',
    image: 'https://randomuser.me/api/portraits/women/14.jpg',
    university: 'University of North Carolina--Chapel Hill',
    company: { title: 'Research Analyst', department: 'Product Management', name: 'Pfannerstill Inc' },
    address: { city: 'Fort Worth', country: 'United States' },
    category: 'Personal',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-09T09:45:00.000Z',
  },
  {
    id: 7,
    firstName: 'Alexander',
    lastName: 'Jones',
    age: 39,
    email: 'alexander.jones@x.dummyjson.com',
    phone: '+62 819-4407-1007',
    image: 'https://randomuser.me/api/portraits/men/11.jpg',
    university: 'University of Illinois--Urbana-Champaign',
    company: { title: 'Web Developer', department: 'Engineering', name: 'Dickens - Beahan' },
    address: { city: 'Indianapolis', country: 'United States' },
    category: 'Friends',
    isFavorite: false,
    notes: 'Partner proyek hackathon frontend.',
    createdAt: '2026-12-08T15:15:00.000Z',
  },
  {
    id: 8,
    firstName: 'Ava',
    lastName: 'Taylor',
    age: 28,
    email: 'ava.taylor@x.dummyjson.com',
    phone: '+62 821-8808-1008',
    image: 'https://randomuser.me/api/portraits/women/18.jpg',
    university: 'University of Wisconsin--Madison',
    company: { title: 'Chief Executive Officer', department: 'Marketing', name: 'Nikolaus Inc' },
    address: { city: 'Fort Worth', country: 'United States' },
    category: 'Business',
    isFavorite: true,
    notes: 'Jadwalkan pertemuan lanjutan minggu depan.',
    createdAt: '2026-12-07T13:00:00.000Z',
  },
  {
    id: 9,
    firstName: 'Ethan',
    lastName: 'Martinez',
    age: 34,
    email: 'ethan.martinez@x.dummyjson.com',
    phone: '+62 822-3309-1009',
    image: 'https://randomuser.me/api/portraits/men/16.jpg',
    university: 'Syracuse University',
    company: { title: 'Legal Counsel', department: 'Support', name: 'Gorczany - Gottlieb' },
    address: { city: 'San Antonio', country: 'United States' },
    category: 'Work',
    isFavorite: false,
    notes: 'Menangani peninjauan kontrak NDA.',
    createdAt: '2026-12-06T12:10:00.000Z',
  },
  {
    id: 10,
    firstName: 'Isabella',
    lastName: 'Anderson',
    age: 32,
    email: 'isabella.anderson@x.dummyjson.com',
    phone: '+62 823-5110-1010',
    image: 'https://randomuser.me/api/portraits/women/22.jpg',
    university: 'California Institute of Technology (Caltech)',
    company: { title: 'Chief Financial Officer', department: 'Marketing', name: 'Pollich - Hilpert' },
    address: { city: 'New York', country: 'United States' },
    category: 'Business',
    isFavorite: true,
    notes: 'Kontak utama untuk persetujuan anggaran.',
    createdAt: '2026-12-05T11:30:00.000Z',
  },
  {
    id: 11,
    firstName: 'Liam',
    lastName: 'Garcia',
    age: 30,
    email: 'liam.garcia@x.dummyjson.com',
    phone: '+62 852-1911-1011',
    image: 'https://randomuser.me/api/portraits/men/21.jpg',
    university: 'Ohio State University',
    company: { title: 'Web Developer', department: 'Services', name: 'Considine - Torp' },
    address: { city: 'Denver', country: 'United States' },
    category: 'Work',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-04T10:20:00.000Z',
  },
  {
    id: 12,
    firstName: 'Mia',
    lastName: 'Rodriguez',
    age: 25,
    email: 'mia.rodriguez@x.dummyjson.com',
    phone: '+62 853-2712-1012',
    image: 'https://randomuser.me/api/portraits/women/26.jpg',
    university: 'William & Mary',
    company: { title: 'Business Analyst', department: 'Accounting', name: 'Miller, Schowalter and Wisozk' },
    address: { city: 'Jacksonville', country: 'United States' },
    category: 'Personal',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-03T09:15:00.000Z',
  },
  {
    id: 13,
    firstName: 'Noah',
    lastName: 'Hernandez',
    age: 41,
    email: 'noah.hernandez@x.dummyjson.com',
    phone: '+62 856-4813-1013',
    image: 'https://randomuser.me/api/portraits/men/26.jpg',
    university: 'New York University (NYU)',
    company: { title: 'Database Administrator', department: 'Engineering', name: 'Botsford, Marquardt and Roberts' },
    address: { city: 'New York', country: 'United States' },
    category: 'Work',
    isFavorite: false,
    notes: 'Mentor optimasi indeks PostgreSQL.',
    createdAt: '2026-12-02T17:00:00.000Z',
  },
  {
    id: 14,
    firstName: 'Charlotte',
    lastName: 'Lopez',
    age: 37,
    email: 'charlotte.lopez@x.dummyjson.com',
    phone: '+62 857-6114-1014',
    image: 'https://randomuser.me/api/portraits/women/30.jpg',
    university: 'Northeastern University',
    company: { title: 'Chief Executive Officer', department: 'Accounting', name: 'Zulauf and Sons' },
    address: { city: 'Columbus', country: 'United States' },
    category: 'Business',
    isFavorite: false,
    notes: '',
    createdAt: '2026-12-01T14:40:00.000Z',
  },
  {
    id: 15,
    firstName: 'William',
    lastName: 'Gonzalez',
    age: 33,
    email: 'william.gonzalez@x.dummyjson.com',
    phone: '+62 858-7315-1015',
    image: 'https://randomuser.me/api/portraits/men/31.jpg',
    university: 'Tufts University',
    company: { title: 'Software Architect', department: 'Marketing', name: 'Spinka - Dickinson' },
    address: { city: 'San Jose', country: 'United States' },
    category: 'Work',
    isFavorite: true,
    notes: 'Lead arsitektur aplikasi lintas platform.',
    createdAt: '2026-11-30T11:05:00.000Z',
  },
  {
    id: 16,
    firstName: 'Avery',
    lastName: 'Perez',
    age: 26,
    email: 'avery.perez@x.dummyjson.com',
    phone: '+62 877-8416-1016',
    image: 'https://randomuser.me/api/portraits/women/34.jpg',
    university: 'Harvard University',
    company: { title: 'Database Administrator', department: 'Accounting', name: 'Herzog Inc' },
    address: { city: 'Columbus', country: 'United States' },
    category: 'Friends',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-29T08:50:00.000Z',
  },
  {
    id: 17,
    firstName: 'Evelyn',
    lastName: 'Sanchez',
    age: 38,
    email: 'evelyn.sanchez@x.dummyjson.com',
    phone: '+62 878-9517-1017',
    image: 'https://randomuser.me/api/portraits/women/38.jpg',
    university: 'Washington University in St. Louis',
    company: { title: 'Chief Financial Officer', department: 'Support', name: 'Predovic - Johns' },
    address: { city: 'San Diego', country: 'United States' },
    category: 'Family',
    isFavorite: false,
    notes: 'Sepupu di San Diego.',
    createdAt: '2026-11-28T19:10:00.000Z',
  },
  {
    id: 18,
    firstName: 'Logan',
    lastName: 'Torres',
    age: 32,
    email: 'logan.torres@x.dummyjson.com',
    phone: '+62 812-1218-1018',
    image: 'https://randomuser.me/api/portraits/men/36.jpg',
    university: 'University of Illinois--Urbana-Champaign',
    company: { title: 'Data Analyst', department: 'Training', name: 'Jast - Nader' },
    address: { city: 'Columbus', country: 'United States' },
    category: 'Work',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-27T16:25:00.000Z',
  },
  {
    id: 19,
    firstName: 'Abigail',
    lastName: 'Rivera',
    age: 29,
    email: 'abigail.rivera@x.dummyjson.com',
    phone: '+62 813-2319-1019',
    image: 'https://randomuser.me/api/portraits/women/42.jpg',
    university: 'California Institute of Technology (Caltech)',
    company: { title: 'Business Analyst', department: 'Human Resources', name: 'Prohaska - Thiel' },
    address: { city: 'Chicago', country: 'United States' },
    category: 'Personal',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-26T15:00:00.000Z',
  },
  {
    id: 20,
    firstName: 'Jackson',
    lastName: 'Evans',
    age: 35,
    email: 'jackson.evans@x.dummyjson.com',
    phone: '+62 815-3420-1020',
    image: 'https://randomuser.me/api/portraits/men/41.jpg',
    university: 'Ohio State University',
    company: { title: 'Web Developer', department: 'Legal', name: 'Kuhlman LLC' },
    address: { city: 'New York', country: 'United States' },
    category: 'Friends',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-25T13:30:00.000Z',
  },
  {
    id: 21,
    firstName: 'Madison',
    lastName: 'Collins',
    age: 27,
    email: 'madison.collins@x.dummyjson.com',
    phone: '+62 817-4521-1021',
    image: 'https://randomuser.me/api/portraits/women/46.jpg',
    university: 'University of Pennsylvania',
    company: { title: 'Chief Technology Officer', department: 'Engineering', name: 'Mayer - Smitham' },
    address: { city: 'Philadelphia', country: 'United States' },
    category: 'Business',
    isFavorite: false,
    notes: 'Narasumber seminar teknologi akhir bulan.',
    createdAt: '2026-11-24T12:00:00.000Z',
  },
  {
    id: 22,
    firstName: 'Elijah',
    lastName: 'Stewart',
    age: 34,
    email: 'elijah.stewart@x.dummyjson.com',
    phone: '+62 818-5622-1022',
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
    university: 'Georgetown University',
    company: { title: 'Business Analyst', department: 'Legal', name: 'Langworth Group' },
    address: { city: 'Columbus', country: 'United States' },
    category: 'Work',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-23T11:20:00.000Z',
  },
  {
    id: 23,
    firstName: 'Chloe',
    lastName: 'Morales',
    age: 40,
    email: 'chloe.morales@x.dummyjson.com',
    phone: '+62 819-6723-1023',
    image: 'https://randomuser.me/api/portraits/women/50.jpg',
    university: 'Syracuse University',
    company: { title: 'Database Administrator', department: 'Sales', name: 'Grady LLC' },
    address: { city: 'Dallas', country: 'United States' },
    category: 'Family',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-22T10:15:00.000Z',
  },
  {
    id: 24,
    firstName: 'Mateo',
    lastName: 'Nguyen',
    age: 31,
    email: 'mateo.nguyen@x.dummyjson.com',
    phone: '+62 821-7824-1024',
    image: 'https://randomuser.me/api/portraits/men/51.jpg',
    university: 'Columbia University',
    company: { title: 'Business Analyst', department: 'Accounting', name: 'Spinka LLC' },
    address: { city: 'Columbus', country: 'United States' },
    category: 'Other',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-21T09:00:00.000Z',
  },
  {
    id: 25,
    firstName: 'Harper',
    lastName: 'Kelly',
    age: 28,
    email: 'harper.kelly@x.dummyjson.com',
    phone: '+62 822-8925-1025',
    image: 'https://randomuser.me/api/portraits/women/54.jpg',
    university: 'Boston College',
    company: { title: 'Business Development Manager', department: 'Legal', name: 'Leffler, Rolfson and Becker' },
    address: { city: 'Philadelphia', country: 'United States' },
    category: 'Business',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-20T08:40:00.000Z',
  },
  {
    id: 26,
    firstName: 'Evelyn',
    lastName: 'Gonzalez',
    age: 36,
    email: 'evelyn.gonzalez@x.dummyjson.com',
    phone: '+62 852-9026-1026',
    image: 'https://randomuser.me/api/portraits/women/58.jpg',
    university: 'Washington University in St. Louis',
    company: { title: 'Project Manager', department: 'Accounting', name: 'Tromp, Gaylord and Weber' },
    address: { city: 'Dallas', country: 'United States' },
    category: 'Work',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-19T17:30:00.000Z',
  },
  {
    id: 27,
    firstName: 'Daniel',
    lastName: 'Cook',
    age: 42,
    email: 'daniel.cook@x.dummyjson.com',
    phone: '+62 856-1127-1027',
    image: 'https://randomuser.me/api/portraits/men/56.jpg',
    university: 'Columbia University',
    company: { title: 'Legal Counsel', department: 'Support', name: 'Morissette, Baumbach and Auer' },
    address: { city: 'Los Angeles', country: 'United States' },
    category: 'Personal',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-18T14:20:00.000Z',
  },
  {
    id: 28,
    firstName: 'Lily',
    lastName: 'Lee',
    age: 30,
    email: 'lily.lee@x.dummyjson.com',
    phone: '+62 857-2228-1028',
    image: 'https://randomuser.me/api/portraits/women/62.jpg',
    university: 'Johns Hopkins University',
    company: { title: 'Quality Assurance Engineer', department: 'Product Management', name: 'Cremin Inc' },
    address: { city: 'Phoenix', country: 'United States' },
    category: 'Friends',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-17T12:10:00.000Z',
  },
  {
    id: 29,
    firstName: 'Henry',
    lastName: 'Hill',
    age: 39,
    email: 'henry.hill@x.dummyjson.com',
    phone: '+62 878-3329-1029',
    image: 'https://randomuser.me/api/portraits/men/61.jpg',
    university: 'University of Illinois--Urbana-Champaign',
    company: { title: 'Sales Manager', department: 'Services', name: 'Gerlach, Funk and Schoen' },
    address: { city: 'Indianapolis', country: 'United States' },
    category: 'Other',
    isFavorite: false,
    notes: '',
    createdAt: '2026-11-16T10:00:00.000Z',
  },
  {
    id: 30,
    firstName: 'Addison',
    lastName: 'Wright',
    age: 33,
    email: 'addison.wright@x.dummyjson.com',
    phone: '+62 811-4430-1030',
    image: 'https://randomuser.me/api/portraits/women/66.jpg',
    university: 'Syracuse University',
    company: { title: 'Human Resources Manager', department: 'Services', name: 'Kreiger Inc' },
    address: { city: 'San Francisco', country: 'United States' },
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

  const tanggalLahir = parseTanggalLahirIso(aman.birthday || aman.birthDate);
  const angkaUmur = Number(aman.age);
  const age =
    aman.age !== null &&
    aman.age !== undefined &&
    aman.age !== '' &&
    Number.isFinite(angkaUmur) &&
    angkaUmur > 0
      ? Math.round(angkaUmur)
      : null;

  return {
    id: aman.id ?? `kontak-${indeks + 1}`,
    firstName,
    lastName,
    age,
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
    university:
      typeof aman.university === 'string' && aman.university.trim()
        ? aman.university.trim()
        : '',
    company: {
      title:
        typeof perusahaan.title === 'string' && perusahaan.title.trim()
          ? perusahaan.title.trim()
          : 'Jabatan belum diisi',
      department:
        typeof perusahaan.department === 'string' && perusahaan.department.trim()
          ? perusahaan.department.trim()
          : '',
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
      country:
        typeof alamat.country === 'string' && alamat.country.trim()
          ? alamat.country.trim()
          : '',
    },
    category: kategoriValid,
    isFavorite: Boolean(aman.isFavorite),
    birthday: tanggalLahir,
    birthdayReminderEnabled: Boolean(tanggalLahir && aman.birthdayReminderEnabled),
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
  const birthday = String(form?.birthday || '').trim();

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

  if (birthday) {
    const pesanLahir = validasiTanggalLahir(birthday);
    if (pesanLahir) {
      galat.birthday = pesanLahir;
    }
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

const NAMA_BULAN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

function adalahTahunKabisat(tahun) {
  return (tahun % 4 === 0 && tahun % 100 !== 0) || tahun % 400 === 0;
}

function jumlahHariDiBulan(tahun, bulan1Sampai12) {
  return new Date(tahun, bulan1Sampai12, 0).getDate();
}

/**
 * Mengubah nilai tanggal lahir (YYYY-MM-DD, YYYYMMDD, atau ISO) menjadi string YYYY-MM-DD valid.
 */
export function parseTanggalLahirIso(nilai) {
  if (!nilai) {
    return '';
  }

  if (nilai instanceof Date && !Number.isNaN(nilai.getTime())) {
    const t = nilai.getFullYear();
    const b = String(nilai.getMonth() + 1).padStart(2, '0');
    const h = String(nilai.getDate()).padStart(2, '0');
    return `${t}-${b}-${h}`;
  }

  const mentah = String(nilai).trim();
  if (!mentah) {
    return '';
  }

  let tahun;
  let bulan;
  let hari;

  const cocokIso = mentah.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  const cocokPadat = mentah.match(/^(\d{4})(\d{2})(\d{2})$/);

  if (cocokIso) {
    tahun = Number(cocokIso[1]);
    bulan = Number(cocokIso[2]);
    hari = Number(cocokIso[3]);
  } else if (cocokPadat) {
    tahun = Number(cocokPadat[1]);
    bulan = Number(cocokPadat[2]);
    hari = Number(cocokPadat[3]);
  } else {
    return '';
  }

  if (
    !Number.isInteger(tahun) ||
    !Number.isInteger(bulan) ||
    !Number.isInteger(hari) ||
    tahun < 1900 ||
    bulan < 1 ||
    bulan > 12 ||
    hari < 1 ||
    hari > jumlahHariDiBulan(tahun, bulan)
  ) {
    return '';
  }

  return `${String(tahun).padStart(4, '0')}-${String(bulan).padStart(2, '0')}-${String(hari).padStart(2, '0')}`;
}

/**
 * Memvalidasi string tanggal lahir agar berformat YYYY-MM-DD dan tidak di masa depan.
 */
export function validasiTanggalLahir(teks) {
  const mentah = String(teks || '').trim();
  if (!mentah) {
    return null;
  }

  const iso = parseTanggalLahirIso(mentah);
  if (!iso) {
    return 'Format tanggal lahir tidak valid (gunakan YYYY-MM-DD).';
  }

  const [tahun, bulan, hari] = iso.split('-').map(Number);
  const tanggal = new Date(tahun, bulan - 1, hari);
  const hariIni = new Date();
  const batasHariIni = new Date(
    hariIni.getFullYear(),
    hariIni.getMonth(),
    hariIni.getDate()
  );

  if (tanggal > batasHariIni) {
    return 'Tanggal lahir tidak boleh melebihi hari ini.';
  }

  return null;
}

/**
 * Memformat tanggal lahir YYYY-MM-DD menjadi tampilan ringkas seperti "15 Des 1995".
 */
export function formatTanggalLahir(iso) {
  const valid = parseTanggalLahirIso(iso);
  if (!valid) {
    return 'Belum diisi';
  }
  const [tahun, bulan, hari] = valid.split('-').map(Number);
  return `${hari} ${NAMA_BULAN[bulan - 1]} ${tahun}`;
}

/**
 * Menghitung sisa hari menuju ulang tahun berikutnya secara akurat termasuk pergantian tahun.
 */
export function hitungHariMenujuUlangTahun(birthdayIso, referensi = new Date()) {
  const valid = parseTanggalLahirIso(birthdayIso);
  if (!valid) {
    return null;
  }

  const [tahunLahir, bulanLahir, hariLahir] = valid.split('-').map(Number);
  const refAwal = new Date(
    referensi.getFullYear(),
    referensi.getMonth(),
    referensi.getDate()
  );

  const buatTanggalDiTahun = (tahunTarget) => {
    const hariAman =
      bulanLahir === 2 && hariLahir === 29 && !adalahTahunKabisat(tahunTarget)
        ? 28
        : hariLahir;
    return new Date(tahunTarget, bulanLahir - 1, hariAman);
  };

  let tahunTarget = refAwal.getFullYear();
  let tanggalBerikutnya = buatTanggalDiTahun(tahunTarget);

  if (tanggalBerikutnya < refAwal) {
    tahunTarget += 1;
    tanggalBerikutnya = buatTanggalDiTahun(tahunTarget);
  }

  const selisihMs = tanggalBerikutnya.getTime() - refAwal.getTime();
  const hariTersisa = Math.round(selisihMs / (1000 * 60 * 60 * 24));
  const usiaBerikutnya = tahunTarget - tahunLahir;

  return {
    hariTersisa,
    tanggalBerikutnya,
    usiaBerikutnya,
    adalahHariIni: hariTersisa === 0,
    adalahMingguIni: hariTersisa >= 1 && hariTersisa <= 7,
  };
}

/**
 * Mengelompokkan kontak yang memiliki tanggal lahir menjadi Hari Ini, 7 Hari Ke Depan,
 * dan Mendatang, terurut berdasarkan jarak hari terdekat.
 */
export function kelompokkanUlangTahun(daftar, referensi = new Date()) {
  const aman = Array.isArray(daftar) ? daftar.map(normalisasiKontak) : [];

  const denganInfo = aman
    .map((kontak) => {
      if (!kontak.birthday) {
        return null;
      }
      const info = hitungHariMenujuUlangTahun(kontak.birthday, referensi);
      if (!info) {
        return null;
      }
      return { kontak, info };
    })
    .filter(Boolean)
    .sort((a, b) => {
      if (a.info.hariTersisa !== b.info.hariTersisa) {
        return a.info.hariTersisa - b.info.hariTersisa;
      }
      return a.kontak.firstName.localeCompare(b.kontak.firstName);
    });

  return {
    hariIni: denganInfo.filter((x) => x.info.hariTersisa === 0),
    tujuhHari: denganInfo.filter(
      (x) => x.info.hariTersisa >= 1 && x.info.hariTersisa <= 7
    ),
    mendatang: denganInfo.filter((x) => x.info.hariTersisa > 7),
    semua: denganInfo,
  };
}

/**
 * Menormalkan satu entri riwayat interaksi agar selalu aman dirender dan disimpan.
 */
export function normalisasiInteraksi(item, indeks = 0) {
  const aman = item && typeof item === 'object' ? item : {};
  const daftarJenisValid = JENIS_INTERAKSI.map((j) => j.nilai);
  const type = daftarJenisValid.includes(aman.type) ? aman.type : 'Other';

  return {
    id: aman.id ?? `interaksi-${Date.now()}-${indeks}`,
    contactId: String(aman.contactId ?? ''),
    type,
    dateTime:
      typeof aman.dateTime === 'string' && !Number.isNaN(Date.parse(aman.dateTime))
        ? aman.dateTime
        : new Date().toISOString(),
    title:
      typeof aman.title === 'string' && aman.title.trim()
        ? aman.title.trim()
        : type,
    notes: typeof aman.notes === 'string' ? aman.notes.trim() : '',
  };
}

/**
 * Mengurutkan riwayat interaksi dari aktivitas terbaru ke terlama.
 */
export function urutkanInteraksiTerbaru(daftar) {
  if (!Array.isArray(daftar)) {
    return [];
  }
  return [...daftar]
    .map(normalisasiInteraksi)
    .sort((a, b) => (Date.parse(b.dateTime) || 0) - (Date.parse(a.dateTime) || 0));
}

/**
 * Memformat ISO timestamp interaksi menjadi "15 Des 2026 • 09:45".
 */
export function formatWaktuInteraksi(iso) {
  const waktu = new Date(iso);
  if (Number.isNaN(waktu.getTime())) {
    return 'Waktu tidak diketahui';
  }
  const hari = waktu.getDate();
  const bulan = NAMA_BULAN[waktu.getMonth()];
  const tahun = waktu.getFullYear();
  const jam = String(waktu.getHours()).padStart(2, '0');
  const menit = String(waktu.getMinutes()).padStart(2, '0');
  return `${hari} ${bulan} ${tahun} • ${jam}:${menit}`;
}

/**
 * Membuat kunci kanonis untuk pasangan dua ID kontak (tidak bergantung urutan).
 */
export function buatKunciPasangan(idA, idB) {
  return [String(idA), String(idB)].sort((a, b) => a.localeCompare(b)).join('::');
}

/**
 * Menormalkan nama lengkap untuk perbandingan duplikat (hapus tanda baca & spasi berlebih).
 */
export function normalisasiNamaLengkap(firstName = '', lastName = '') {
  return `${firstName} ${lastName}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Menormalkan nomor telepon menjadi deretan angka kanonis untuk deteksi duplikat.
 */
export function normalisasiTelepon(phone = '') {
  let digit = String(phone).replace(/\D/g, '');
  if (!digit) {
    return '';
  }
  if (digit.startsWith('0') && digit.length >= 8) {
    digit = `62${digit.slice(1)}`;
  }
  return digit;
}

/**
 * Menormalkan alamat email untuk deteksi duplikat.
 */
export function normalisasiEmail(email = '') {
  return String(email).trim().toLowerCase();
}

/**
 * Mendeteksi pasangan kontak yang berpotensi duplikat berdasarkan telepon, email,
 * atau kombinasi nama lengkap yang sama setelah normalisasi.
 */
export function deteksiKontakDuplikat(daftar, daftarDiabaikan = []) {
  const aman = Array.isArray(daftar) ? daftar.map(normalisasiKontak) : [];
  const himpunanAbaikan = new Set(
    Array.isArray(daftarDiabaikan) ? daftarDiabaikan.map(String) : []
  );

  const hasil = [];

  for (let i = 0; i < aman.length; i += 1) {
    for (let j = i + 1; j < aman.length; j += 1) {
      const a = aman[i];
      const b = aman[j];
      const kunciPasangan = buatKunciPasangan(a.id, b.id);

      if (himpunanAbaikan.has(kunciPasangan)) {
        continue;
      }

      const alasan = [];
      const telA = normalisasiTelepon(a.phone);
      const telB = normalisasiTelepon(b.phone);
      if (telA.length >= 7 && telA === telB) {
        alasan.push('Nomor telepon sama');
      }

      const emailA = normalisasiEmail(a.email);
      const emailB = normalisasiEmail(b.email);
      if (emailA && emailA === emailB) {
        alasan.push('Email sama');
      }

      const namaA = normalisasiNamaLengkap(a.firstName, a.lastName);
      const namaB = normalisasiNamaLengkap(b.firstName, b.lastName);
      if (namaA && namaA === namaB) {
        alasan.push('Nama lengkap sama');
      }

      if (alasan.length > 0) {
        hasil.push({
          kunciPasangan,
          kontakA: a,
          kontakB: b,
          alasan,
        });
      }
    }
  }

  return hasil;
}

/**
 * Menggabungkan dua objek kontak berdasarkan pilihan pengguna sambil mempertahankan
 * status favorit dan menggabungkan catatan tanpa duplikasi.
 */
export function gabungkanDuaKontakObjek(kontakA, kontakB, pilihan = {}) {
  const ambil = (kunci, nilaiA, nilaiB) =>
    pilihan[kunci] === 'B' ? nilaiB : nilaiA;

  const catatanA = (kontakA.notes || '').trim();
  const catatanB = (kontakB.notes || '').trim();
  let catatanGabung = '';

  if (catatanA && catatanB) {
    catatanGabung =
      catatanA === catatanB ? catatanA : `${catatanA}\n---\n${catatanB}`;
  } else {
    catatanGabung = catatanA || catatanB;
  }

  const tanggalLahir =
    ambil('birthday', kontakA.birthday, kontakB.birthday) ||
    kontakA.birthday ||
    kontakB.birthday;

  return normalisasiKontak({
    ...kontakA,
    firstName: ambil('firstName', kontakA.firstName, kontakB.firstName),
    lastName: ambil('lastName', kontakA.lastName, kontakB.lastName),
    age: ambil('age', kontakA.age, kontakB.age) ?? kontakA.age ?? kontakB.age,
    email: ambil('email', kontakA.email, kontakB.email),
    phone: ambil('phone', kontakA.phone, kontakB.phone),
    image: ambil('image', kontakA.image, kontakB.image),
    university:
      ambil('university', kontakA.university, kontakB.university) ||
      kontakA.university ||
      kontakB.university,
    company: {
      title: ambil('companyTitle', kontakA.company.title, kontakB.company.title),
      department:
        ambil(
          'companyDepartment',
          kontakA.company.department,
          kontakB.company.department
        ) ||
        kontakA.company.department ||
        kontakB.company.department,
      name: ambil('companyName', kontakA.company.name, kontakB.company.name),
    },
    address: {
      city: ambil('city', kontakA.address.city, kontakB.address.city),
      country:
        ambil('country', kontakA.address.country, kontakB.address.country) ||
        kontakA.address.country ||
        kontakB.address.country,
    },
    category: ambil('category', kontakA.category, kontakB.category),
    birthday: tanggalLahir,
    birthdayReminderEnabled: Boolean(
      tanggalLahir &&
        (kontakA.birthdayReminderEnabled || kontakB.birthdayReminderEnabled)
    ),
    isFavorite: Boolean(kontakA.isFavorite || kontakB.isFavorite),
    notes: catatanGabung,
  });
}
