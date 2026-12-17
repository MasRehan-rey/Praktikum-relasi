import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { WARNA_GELAP, WARNA_TERANG } from '@/constants/warna';
import {
  DAFTAR_KONTAK,
  normalisasiEmail,
  normalisasiInteraksi,
  normalisasiKontak,
  normalisasiTelepon,
  urutkanInteraksiTerbaru,
} from '@/data/kontak';
import {
  ambilDaftarKontak as ambilDaftarKontakApi,
  ambilDetailKontak as ambilDetailKontakApi,
} from '@/lib/api';
import {
  batalkanPengingatUlangTahun,
  jadwalkanPengingatUlangTahun,
  sinkronkanSemuaPengingat,
} from '@/services/notifikasi';
import {
  hapusKontakTersimpan,
  muatDuplikatDiabaikan,
  muatInfoBackupTerakhir,
  muatKontakTersimpan,
  muatPreferensiTema,
  muatRiwayatInteraksi,
  simpanDuplikatDiabaikan,
  simpanInfoBackupTerakhir,
  simpanKontakKePenyimpanan,
  simpanPreferensiTema,
  simpanRiwayatInteraksi,
} from '@/services/penyimpanan';

export const RelasiContext = createContext(null);

/**
 * Penyedia state global aplikasi Relasi untuk Kontak, Pengingat Ulang Tahun,
 * Riwayat Interaksi, Deteksi Duplikat, Backup/Restore, serta Tema Light/Dark.
 */
export function RelasiProvider({ children }) {
  const [daftarKontak, setDaftarKontak] = useState([]);
  const daftarRef = useRef([]);

  const [riwayatInteraksi, setRiwayatInteraksi] = useState([]);
  const riwayatRef = useRef([]);

  const [duplikatDiabaikan, setDuplikatDiabaikan] = useState([]);
  const diabaikanRef = useRef([]);

  const [infoBackupTerakhir, setInfoBackupTerakhir] = useState(null);

  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [galatMuat, setGalatMuat] = useState(null);
  const [modeTema, setModeTema] = useState('light');

  const terapkanDaftar = useCallback((daftarBaru) => {
    daftarRef.current = daftarBaru;
    setDaftarKontak(daftarBaru);
  }, []);

  const terapkanRiwayat = useCallback((riwayatBaru) => {
    riwayatRef.current = riwayatBaru;
    setRiwayatInteraksi(riwayatBaru);
  }, []);

  const terapkanDiabaikan = useCallback((kunciBaru) => {
    diabaikanRef.current = kunciBaru;
    setDuplikatDiabaikan(kunciBaru);
  }, []);

  const muatAwal = useCallback(async () => {
    setSedangMemuat(true);
    setGalatMuat(null);

    try {
      const [
        kontakTersimpan,
        temaTersimpan,
        riwayatTersimpan,
        diabaikanTersimpan,
        backupTersimpan,
      ] = await Promise.all([
        muatKontakTersimpan(),
        muatPreferensiTema(),
        muatRiwayatInteraksi(),
        muatDuplikatDiabaikan(),
        muatInfoBackupTerakhir(),
      ]);

      setModeTema(temaTersimpan);
      setInfoBackupTerakhir(backupTersimpan);
      terapkanDiabaikan(diabaikanTersimpan);
      terapkanRiwayat(
        riwayatTersimpan.map((item, idx) => normalisasiInteraksi(item, idx))
      );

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
  }, [terapkanDaftar, terapkanDiabaikan, terapkanRiwayat]);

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

      if (kontakBaru.birthdayReminderEnabled && kontakBaru.birthday) {
        await jadwalkanPengingatUlangTahun(kontakBaru);
      }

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

      if (kontakTerbarui) {
        await jadwalkanPengingatUlangTahun(kontakTerbarui);
      }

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
      const riwayatBaru = riwayatRef.current.filter(
        (item) => String(item.contactId) !== target
      );

      terapkanDaftar(daftarBaru);
      terapkanRiwayat(riwayatBaru);

      await Promise.all([
        simpanKontakKePenyimpanan(daftarBaru),
        simpanRiwayatInteraksi(riwayatBaru),
        batalkanPengingatUlangTahun(target),
      ]);
    },
    [terapkanDaftar, terapkanRiwayat]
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

  const togglePengingatUlangTahun = useCallback(
    async (id) => {
      const target = String(id);
      let kontakTarget = null;

      const daftarBaru = daftarRef.current.map((item) => {
        if (String(item.id) !== target) {
          return item;
        }
        if (!item.birthday) {
          kontakTarget = item;
          return item;
        }
        kontakTarget = normalisasiKontak({
          ...item,
          birthdayReminderEnabled: !item.birthdayReminderEnabled,
        });
        return kontakTarget;
      });

      if (!kontakTarget) {
        return { terjadwal: false, alasan: 'kontak_tidak_ditemukan' };
      }

      terapkanDaftar(daftarBaru);
      await simpanKontakKePenyimpanan(daftarBaru);

      return jadwalkanPengingatUlangTahun(kontakTarget);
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

  const ambilRiwayatKontak = useCallback(
    (contactId) => {
      const target = String(contactId ?? '');
      const milikKontak = riwayatInteraksi.filter(
        (item) => String(item.contactId) === target
      );
      return urutkanInteraksiTerbaru(milikKontak);
    },
    [riwayatInteraksi]
  );

  const tambahInteraksi = useCallback(
    async (data) => {
      const entriBaru = normalisasiInteraksi({
        ...data,
        id: `interaksi-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      });
      const riwayatBaru = [entriBaru, ...riwayatRef.current];
      terapkanRiwayat(riwayatBaru);
      await simpanRiwayatInteraksi(riwayatBaru);
      return entriBaru;
    },
    [terapkanRiwayat]
  );

  const ubahInteraksi = useCallback(
    async (id, dataBaru) => {
      const target = String(id);
      const riwayatBaru = riwayatRef.current.map((item) =>
        String(item.id) === target
          ? normalisasiInteraksi({
              ...item,
              ...dataBaru,
              id: item.id,
              contactId: item.contactId,
            })
          : item
      );
      terapkanRiwayat(riwayatBaru);
      await simpanRiwayatInteraksi(riwayatBaru);
    },
    [terapkanRiwayat]
  );

  const hapusInteraksi = useCallback(
    async (id) => {
      const target = String(id);
      const riwayatBaru = riwayatRef.current.filter(
        (item) => String(item.id) !== target
      );
      terapkanRiwayat(riwayatBaru);
      await simpanRiwayatInteraksi(riwayatBaru);
    },
    [terapkanRiwayat]
  );

  const abaikanDuplikat = useCallback(
    async (kunciPasangan) => {
      if (diabaikanRef.current.includes(kunciPasangan)) {
        return;
      }
      const kunciBaru = [...diabaikanRef.current, kunciPasangan];
      terapkanDiabaikan(kunciBaru);
      await simpanDuplikatDiabaikan(kunciBaru);
    },
    [terapkanDiabaikan]
  );

  const gabungkanKontak = useCallback(
    async (idPertahankan, idSumber, dataHasilGabung) => {
      const targetPertahankan = String(idPertahankan);
      const targetSumber = String(idSumber);

      let kontakGabung = null;
      const daftarBaru = daftarRef.current
        .filter((item) => String(item.id) !== targetSumber)
        .map((item) => {
          if (String(item.id) !== targetPertahankan) {
            return item;
          }
          kontakGabung = normalisasiKontak({
            ...item,
            ...dataHasilGabung,
            id: item.id,
            createdAt: item.createdAt,
          });
          return kontakGabung;
        });

      const riwayatBaru = riwayatRef.current.map((item) =>
        String(item.contactId) === targetSumber
          ? { ...item, contactId: targetPertahankan }
          : item
      );

      const diabaikanBaru = diabaikanRef.current.filter(
        (kunci) => !kunci.split('::').includes(targetSumber)
      );

      terapkanDaftar(daftarBaru);
      terapkanRiwayat(riwayatBaru);
      terapkanDiabaikan(diabaikanBaru);

      await Promise.all([
        simpanKontakKePenyimpanan(daftarBaru),
        simpanRiwayatInteraksi(riwayatBaru),
        simpanDuplikatDiabaikan(diabaikanBaru),
        batalkanPengingatUlangTahun(targetSumber),
      ]);

      if (kontakGabung) {
        await jadwalkanPengingatUlangTahun(kontakGabung);
      }

      return kontakGabung;
    },
    [terapkanDaftar, terapkanDiabaikan, terapkanRiwayat]
  );

  const imporKontakBatch = useCallback(
    async (daftarBaruMasuk) => {
      if (!Array.isArray(daftarBaruMasuk) || daftarBaruMasuk.length === 0) {
        return 0;
      }

      const normal = daftarBaruMasuk.map((item, idx) =>
        normalisasiKontak(
          {
            ...item,
            id: `impor-${Date.now()}-${idx}`,
            createdAt: new Date().toISOString(),
          },
          idx
        )
      );

      const daftarGabung = [...normal, ...daftarRef.current];
      terapkanDaftar(daftarGabung);
      await simpanKontakKePenyimpanan(daftarGabung);
      return normal.length;
    },
    [terapkanDaftar]
  );

  const catatBackupTerakhir = useCallback(async (info) => {
    setInfoBackupTerakhir(info);
    await simpanInfoBackupTerakhir(info);
  }, []);

  const pulihkanBackup = useCallback(
    async (backupValid, mode = 'replace') => {
      if (mode === 'replace') {
        const kontakBaru = backupValid.contacts.map((c, idx) =>
          normalisasiKontak(c, idx)
        );
        const riwayatBaru = backupValid.interactionHistory.map((r, idx) =>
          normalisasiInteraksi(r, idx)
        );

        terapkanDaftar(kontakBaru);
        terapkanRiwayat(riwayatBaru);
        terapkanDiabaikan([]);

        await Promise.all([
          simpanKontakKePenyimpanan(kontakBaru),
          simpanRiwayatInteraksi(riwayatBaru),
          simpanDuplikatDiabaikan([]),
        ]);

        await sinkronkanSemuaPengingat(kontakBaru);
        return {
          jumlahKontak: kontakBaru.length,
          jumlahInteraksi: riwayatBaru.length,
        };
      }

      const daftarSekarang = [...daftarRef.current];
      const petaId = new Map(
        daftarSekarang.map((k, idx) => [String(k.id), idx])
      );
      const emailAda = new Set(
        daftarSekarang.map((k) => normalisasiEmail(k.email)).filter(Boolean)
      );
      const telAda = new Set(
        daftarSekarang
          .map((k) => normalisasiTelepon(k.phone))
          .filter((t) => t.length >= 7)
      );

      let kontakDitambah = 0;

      backupValid.contacts.forEach((calon, idx) => {
        const normal = normalisasiKontak(calon, idx);
        const idStr = String(normal.id);
        const emailNorm = normalisasiEmail(normal.email);
        const telNorm = normalisasiTelepon(normal.phone);

        if (petaId.has(idStr)) {
          return;
        }
        if (emailNorm && emailAda.has(emailNorm)) {
          return;
        }
        if (telNorm.length >= 7 && telAda.has(telNorm)) {
          return;
        }

        daftarSekarang.push(normal);
        petaId.set(idStr, daftarSekarang.length - 1);
        if (emailNorm) {
          emailAda.add(emailNorm);
        }
        if (telNorm.length >= 7) {
          telAda.add(telNorm);
        }
        kontakDitambah += 1;
      });

      const riwayatSekarang = [...riwayatRef.current];
      const idRiwayatAda = new Set(riwayatSekarang.map((r) => String(r.id)));
      let interaksiDitambah = 0;

      backupValid.interactionHistory.forEach((item, idx) => {
        const normal = normalisasiInteraksi(item, idx);
        if (!idRiwayatAda.has(String(normal.id))) {
          riwayatSekarang.push(normal);
          idRiwayatAda.add(String(normal.id));
          interaksiDitambah += 1;
        }
      });

      terapkanDaftar(daftarSekarang);
      terapkanRiwayat(riwayatSekarang);

      await Promise.all([
        simpanKontakKePenyimpanan(daftarSekarang),
        simpanRiwayatInteraksi(riwayatSekarang),
      ]);

      await sinkronkanSemuaPengingat(daftarSekarang);
      return {
        jumlahKontak: kontakDitambah,
        jumlahInteraksi: interaksiDitambah,
      };
    },
    [terapkanDaftar, terapkanDiabaikan, terapkanRiwayat]
  );

  const resetKeDataAwal = useCallback(async () => {
    await hapusKontakTersimpan();
    const dataAwal = DAFTAR_KONTAK.map((item, indeks) =>
      normalisasiKontak(item, indeks)
    );
    terapkanDaftar(dataAwal);
    terapkanRiwayat([]);
    terapkanDiabaikan([]);

    await Promise.all([
      simpanKontakKePenyimpanan(dataAwal),
      simpanRiwayatInteraksi([]),
      simpanDuplikatDiabaikan([]),
    ]);
    await sinkronkanSemuaPengingat(dataAwal);
  }, [terapkanDaftar, terapkanDiabaikan, terapkanRiwayat]);

  const segarkanDariApi = useCallback(async () => {
    const penggunaApi = await ambilDaftarKontakApi();
    const petaSekarang = new Map(
      daftarRef.current.map((item) => [String(item.id), item])
    );

    const hasilGabung = [...daftarRef.current];

    penggunaApi.forEach((apiUser, idx) => {
      const idStr = String(apiUser.id);
      const normalApi = normalisasiKontak(apiUser, idx);
      const lokal = petaSekarang.get(idStr);

      if (lokal) {
        const indeksLokal = hasilGabung.findIndex(
          (item) => String(item.id) === idStr
        );
        if (indeksLokal !== -1) {
          hasilGabung[indeksLokal] = normalisasiKontak({
            ...normalApi,
            ...lokal,
            age: lokal.age ?? normalApi.age,
            university: lokal.university || normalApi.university,
            company: {
              ...normalApi.company,
              ...lokal.company,
              department:
                lokal.company?.department || normalApi.company.department,
            },
            address: {
              ...normalApi.address,
              ...lokal.address,
              country: lokal.address?.country || normalApi.address.country,
            },
          });
        }
      } else {
        hasilGabung.push(normalApi);
      }
    });

    terapkanDaftar(hasilGabung);
    await simpanKontakKePenyimpanan(hasilGabung);
    return hasilGabung.length;
  }, [terapkanDaftar]);

  const sinkronkanDetailDariApi = useCallback(
    async (id) => {
      const target = String(id ?? '');
      if (!/^\d+$/.test(target)) {
        return null;
      }

      const detailApi = await ambilDetailKontakApi(target);
      const normalApi = normalisasiKontak(detailApi);
      const adaLokal = daftarRef.current.some(
        (item) => String(item.id) === target
      );

      let hasilDetail = normalApi;
      if (adaLokal) {
        const daftarBaru = daftarRef.current.map((item) => {
          if (String(item.id) !== target) {
            return item;
          }
          hasilDetail = normalisasiKontak({
            ...normalApi,
            ...item,
            age: item.age ?? normalApi.age,
            university: item.university || normalApi.university,
            company: {
              ...normalApi.company,
              ...item.company,
              department:
                item.company?.department || normalApi.company.department,
            },
            address: {
              ...normalApi.address,
              ...item.address,
              country: item.address?.country || normalApi.address.country,
            },
          });
          return hasilDetail;
        });

        terapkanDaftar(daftarBaru);
        await simpanKontakKePenyimpanan(daftarBaru);
      }

      return hasilDetail;
    },
    [terapkanDaftar]
  );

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
      riwayatInteraksi,
      duplikatDiabaikan,
      infoBackupTerakhir,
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
      togglePengingatUlangTahun,
      perbaruiCatatan,
      ambilKontakById,
      ambilRiwayatKontak,
      tambahInteraksi,
      ubahInteraksi,
      hapusInteraksi,
      abaikanDuplikat,
      gabungkanKontak,
      imporKontakBatch,
      catatBackupTerakhir,
      pulihkanBackup,
      resetKeDataAwal,
      segarkanDariApi,
      sinkronkanDetailDariApi,
      muatUlang: muatAwal,
    }),
    [
      daftarKontak,
      riwayatInteraksi,
      duplikatDiabaikan,
      infoBackupTerakhir,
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
      togglePengingatUlangTahun,
      perbaruiCatatan,
      ambilKontakById,
      ambilRiwayatKontak,
      tambahInteraksi,
      ubahInteraksi,
      hapusInteraksi,
      abaikanDuplikat,
      gabungkanKontak,
      imporKontakBatch,
      catatBackupTerakhir,
      pulihkanBackup,
      resetKeDataAwal,
      segarkanDariApi,
      sinkronkanDetailDariApi,
      muatAwal,
    ]
  );

  return (
    <RelasiContext.Provider value={nilai}>{children}</RelasiContext.Provider>
  );
}
