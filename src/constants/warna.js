export const WARNA_TERANG = {
  mode: 'light',
  utama: '#4F46E5',
  utamaGelap: '#4338CA',
  utamaMuda: '#EEF2FF',
  utamaGaris: '#C7D2FE',
  latar: '#F7F8FC',
  kartu: '#FFFFFF',
  kartuTekan: '#F5F7FF',
  permukaanLembut: '#F1F5F9',
  teks: '#0F172A',
  teksSekunder: '#475569',
  teksRedup: '#64748B',
  latarGambar: '#E0E7FF',
  garis: '#E2E8F0',
  bayangan: '#0F172A',
  bahaya: '#DC2626',
  bahayaMuda: '#FEF2F2',
  sukses: '#059669',
  suksesMuda: '#ECFDF5',
  favorit: '#E11D48',
  favoritMuda: '#FFF1F2',
  peringatan: '#D97706',
  peringatanMuda: '#FFFBEB',
  bintang: '#F59E0B',
  putih: '#FFFFFF',
  overlay: 'rgba(15, 23, 42, 0.45)',
  tabBar: '#FFFFFF',
};

export const WARNA_GELAP = {
  mode: 'dark',
  utama: '#818CF8',
  utamaGelap: '#6366F1',
  utamaMuda: '#1E1B4B',
  utamaGaris: '#3730A3',
  latar: '#0B1120',
  kartu: '#151E32',
  kartuTekan: '#1E2942',
  permukaanLembut: '#1E293B',
  teks: '#F8FAFC',
  teksSekunder: '#CBD5E1',
  teksRedup: '#94A3B8',
  latarGambar: '#312E81',
  garis: '#26334D',
  bayangan: '#000000',
  bahaya: '#F87171',
  bahayaMuda: '#450A0A',
  sukses: '#34D399',
  suksesMuda: '#064E3B',
  favorit: '#FB7185',
  favoritMuda: '#4C0519',
  peringatan: '#FBBF24',
  peringatanMuda: '#451A03',
  bintang: '#FBBF24',
  putih: '#FFFFFF',
  overlay: 'rgba(2, 6, 23, 0.72)',
  tabBar: '#111827',
};

export const WARNA = WARNA_TERANG;

export const KATEGORI_KONTAK = [
  'Personal',
  'Family',
  'Friends',
  'Work',
  'Business',
  'Other',
];

export const OPSI_URUTAN = [
  { nilai: 'az', label: 'Nama A–Z' },
  { nilai: 'za', label: 'Nama Z–A' },
  { nilai: 'newest', label: 'Terbaru' },
  { nilai: 'oldest', label: 'Terlama' },
];

export const JENIS_INTERAKSI = [
  { nilai: 'Phone Call', ikon: 'call-outline' },
  { nilai: 'WhatsApp', ikon: 'logo-whatsapp' },
  { nilai: 'Email', ikon: 'mail-outline' },
  { nilai: 'Meeting', ikon: 'people-outline' },
  { nilai: 'Message', ikon: 'chatbubble-outline' },
  { nilai: 'Other', ikon: 'ellipsis-horizontal-circle-outline' },
];

export const JARAK = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  penuh: 999,
};

export const UKURAN_IKON = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 22,
  xl: 32,
};

export const BAYANGAN = {
  kartu: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  halus: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
};
