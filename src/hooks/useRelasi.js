import { useContext } from 'react';
import { RelasiContext } from '@/context/RelasiContext';

/**
 * Hook utama untuk mengakses data kontak, aksi CRUD, dan tema aktif aplikasi Relasi.
 */
export function useRelasi() {
  const konteks = useContext(RelasiContext);
  if (!konteks) {
    throw new Error('useRelasi harus digunakan di dalam RelasiProvider.');
  }
  return konteks;
}

/**
 * Hook ringkas untuk mengakses palet warna dan status Dark Mode aktif.
 */
export function useTema() {
  const { warna, modeTema, adalahGelap, aturTema, toggleTema } = useRelasi();
  return { warna, modeTema, adalahGelap, aturTema, toggleTema };
}

