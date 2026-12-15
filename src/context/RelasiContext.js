import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { WARNA_GELAP, WARNA_TERANG } from '@/constants/warna';
import { DAFTAR_KONTAK, normalisasiKontak } from '@/data/kontak';
import {
  hapusKontakTersimpan,
  muatKontakTersimpan,
  muatPreferensiTema,
  simpanKontakKePenyimpanan,
  simpanPreferensiTema,
} from '@/services/penyimpanan';

export const RelasiContext = createContext(null);

/**
 * Penyedia state global untuk data kontak (tersimpan permanen di AsyncStorage)
 * dan preferensi tema Light/Dark di seluruh layar aplikasi Relasi.
 */
export function RelasiProvider({ children }) {
  const [daftarKontak, setDaftarKontak] = useState([]);
  const daftarRef = useRef([]);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [galatMuat, setGalatMuat] = useState(null);
  const [modeTema, setModeTema] = useState('light');

  const terapkanDaftar = useCallback((daftarBaru) => {
    daftarRef.current = daftarBaru;
    setDaftarKontak(daftarBaru);
  }, []);

  const muatAwal = useCallback(async () => {
    setSedangMemuat(true);
    setGalatMuat(null);

    try {
      const [kontakTersimpan, temaTersimpan] = await Promise.all([
        muatKontakTersimpan(),
        muatPreferensiTema(),
      ]);

      setModeTema(temaTersimpan);

      if (kontakTersimpan && kontakTersimpan.length > 0) {
        terapkanDaftar(
          kontakTersimpan.map((item, indeks) => normalisasiKontak(item, indeks))
        );
      } else if (kontakTersimpan && kontakTersimpan.length === 0) {
        terapkanDaftar([]);
      } else {
        const dataAwal = DAFTAR_KONTAK.map((item, indeks) =>
          normalisasiKontak(item, indeks)
        );
        terapkanDaftar(dataAwal);
        await simpanKontakKePenyimpanan(dataAwal);
      }
    } catch (galat) {
      setGalatMuat(galat?.message || 'Gagal membaca penyimpanan lokal.');
      terapkanDaftar(
        DAFTAR_KONTAK.map((item, indeks) => normalisasiKontak(item, indeks))
      );
    } finally {
      setSedangMemuat(false);
    }
  }, [terapkanDaftar]);

  useEffect(() => {
    muatAwal();
  }, [muatAwal]);

  const tambahKontak = useCallback(
    async (dataForm) => {
      const kontakBaru = normalisasiKontak({
        ...dataForm,
        id: `relasi-${Date.now()}`,
        createdAt: new Date().toISOString(),
      });

      const daftarBaru = [kontakBaru, ...daftarRef.current];
      terapkanDaftar(daftarBaru);
      await simpanKontakKePenyimpanan(daftarBaru);
      return kontakBaru;
    },
    [terapkanDaftar]
  );

  const ubahKontak = useCallback(
    async (id, dataForm) => {
      const target = String(id);
      let kontakTerbarui = null;

      const daftarBaru = daftarRef.current.map((item) => {
        if (String(item.id) !== target) {
          return item;
        }
        kontakTerbarui = normalisasiKontak({
          ...item,
          ...dataForm,
          id: item.id,
          createdAt: item.createdAt,
        });
        return kontakTerbarui;
      });

      terapkanDaftar(daftarBaru);
      await simpanKontakKePenyimpanan(daftarBaru);
      return kontakTerbarui;
    },
    [terapkanDaftar]
  );

  const hapusKontak = useCallback(
    async (id) => {
      const target = String(id);
      const daftarBaru = daftarRef.current.filter(
        (item) => String(item.id) !== target
      );
      terapkanDaftar(daftarBaru);
      await simpanKontakKePenyimpanan(daftarBaru);
    },
    [terapkanDaftar]
  );

  const toggleFavorit = useCallback(
    async (id) => {
      const target = String(id);
      const daftarBaru = daftarRef.current.map((item) =>
        String(item.id) === target
          ? { ...item, isFavorite: !item.isFavorite }
          : item
      );
      terapkanDaftar(daftarBaru);
      await simpanKontakKePenyimpanan(daftarBaru).catch(() => {});
    },
    [terapkanDaftar]
  );

  const perbaruiCatatan = useCallback(
    async (id, catatanBaru) => {
      const target = String(id);
      const daftarBaru = daftarRef.current.map((item) =>
        String(item.id) === target ? { ...item, notes: catatanBaru } : item
      );
      terapkanDaftar(daftarBaru);
      await simpanKontakKePenyimpanan(daftarBaru);
    },
    [terapkanDaftar]
  );

  const ambilKontakById = useCallback(
    (id) => {
      const target = String(id ?? '');
      const ditemukan = daftarKontak.find((item) => String(item.id) === target);
      return ditemukan ? normalisasiKontak(ditemukan) : null;
    },
    [daftarKontak]
  );

  const resetKeDataAwal = useCallback(async () => {
    await hapusKontakTersimpan();
    const dataAwal = DAFTAR_KONTAK.map((item, indeks) =>
      normalisasiKontak(item, indeks)
    );
    terapkanDaftar(dataAwal);
    await simpanKontakKePenyimpanan(dataAwal);
  }, [terapkanDaftar]);

  const aturTema = useCallback((mode) => {
    const modeValid = mode === 'dark' ? 'dark' : 'light';
    setModeTema(modeValid);
    simpanPreferensiTema(modeValid);
  }, []);

  const toggleTema = useCallback(() => {
    aturTema(modeTema === 'dark' ? 'light' : 'dark');
  }, [modeTema, aturTema]);

  const warna = useMemo(
    () => (modeTema === 'dark' ? WARNA_GELAP : WARNA_TERANG),
    [modeTema]
  );

  const nilai = useMemo(
    () => ({
      daftarKontak,
      sedangMemuat,
      galatMuat,
      modeTema,
      adalahGelap: modeTema === 'dark',
      warna,
      aturTema,
      toggleTema,
      tambahKontak,
      ubahKontak,
      hapusKontak,
      toggleFavorit,
      perbaruiCatatan,
      ambilKontakById,
      resetKeDataAwal,
      muatUlang: muatAwal,
    }),
    [
      daftarKontak,
      sedangMemuat,
      galatMuat,
      modeTema,
      warna,
      aturTema,
      toggleTema,
      tambahKontak,
      ubahKontak,
      hapusKontak,
      toggleFavorit,
      perbaruiCatatan,
      ambilKontakById,
      resetKeDataAwal,
      muatAwal,
    ]
  );

  return (
    <RelasiContext.Provider value={nilai}>{children}</RelasiContext.Provider>
  );
}
