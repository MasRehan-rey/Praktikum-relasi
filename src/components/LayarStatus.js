import EmptyState from '@/components/EmptyState';

/**
 * Ditampilkan saat data sedang diambil dari internet.
 */
export function LayarMemuat() {
  return <EmptyState tipe="loading" judul="Memuat data..." />;
}

/**
 * Ditampilkan saat pengambilan data gagal beserta tombol Coba Lagi.
 */
export function LayarError({ pesan, onCobaLagi }) {
  return (
    <EmptyState
      tipe="error"
      judul="Gagal memuat data"
      pesan={pesan || 'Periksa koneksi internet, lalu coba lagi.'}
      labelAksi="Coba Lagi"
      onAksi={onCobaLagi}
    />
  );
}

