import { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ConfirmDialog from '@/components/ConfirmDialog';
import CustomButton from '@/components/CustomButton';
import DuplicateContactCard from '@/components/DuplicateContactCard';
import EmptyState from '@/components/EmptyState';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import {
  deteksiKontakDuplikat,
  gabungkanDuaKontakObjek,
} from '@/data/kontak';
import { useRelasi } from '@/hooks/useRelasi';

const KOLOM_PERBANDINGAN = [
  { kunci: 'firstName', label: 'Nama Depan', ambil: (k) => k.firstName },
  { kunci: 'lastName', label: 'Nama Belakang', ambil: (k) => k.lastName },
  {
    kunci: 'age',
    label: 'Umur',
    ambil: (k) => (k.age ? `${k.age} tahun` : '-'),
  },
  { kunci: 'phone', label: 'Nomor Telepon', ambil: (k) => k.phone || '-' },
  { kunci: 'email', label: 'Email', ambil: (k) => k.email || '-' },
  { kunci: 'companyName', label: 'Perusahaan', ambil: (k) => k.company.name },
  { kunci: 'companyTitle', label: 'Jabatan', ambil: (k) => k.company.title },
  {
    kunci: 'companyDepartment',
    label: 'Departemen',
    ambil: (k) => k.company.department || '-',
  },
  {
    kunci: 'university',
    label: 'Universitas',
    ambil: (k) => k.university || '-',
  },
  { kunci: 'city', label: 'Kota', ambil: (k) => k.address.city },
  {
    kunci: 'country',
    label: 'Negara',
    ambil: (k) => k.address.country || '-',
  },
  { kunci: 'birthday', label: 'Tanggal Lahir', ambil: (k) => k.birthday || '-' },
  { kunci: 'category', label: 'Kategori', ambil: (k) => k.category },
];

/**
 * Halaman Deteksi & Penggabungan Kontak Duplikat berdasarkan telepon, email, atau nama lengkap.
 */
export default function DuplicateContactsScreen() {
  const router = useRouter();
  const {
    daftarKontak,
    duplikatDiabaikan,
    warna,
    abaikanDuplikat,
    gabungkanKontak,
  } = useRelasi();

  const styles = useMemo(() => buatGaya(warna), [warna]);

  const daftarDuplikat = useMemo(
    () => deteksiKontakDuplikat(daftarKontak, duplikatDiabaikan),
    [daftarKontak, duplikatDiabaikan]
  );

  const [pasanganMerge, setPasanganMerge] = useState(null);
  const [pilihanField, setPilihanField] = useState({});
  const [tampilKonfirmasiMerge, setTampilKonfirmasiMerge] = useState(false);

  const kembali = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/contacts');
    }
  };

  const bukaModalMerge = (pasangan) => {
    const defaultPilihan = {};
    KOLOM_PERBANDINGAN.forEach((kolom) => {
      const valA = kolom.ambil(pasangan.kontakA);
      const valB = kolom.ambil(pasangan.kontakB);
      defaultPilihan[kolom.kunci] =
        (!valA || valA === '-') && valB && valB !== '-' ? 'B' : 'A';
    });
    defaultPilihan.image =
      !pasangan.kontakA.image && pasangan.kontakB.image ? 'B' : 'A';

    setPilihanField(defaultPilihan);
    setPasanganMerge(pasangan);
  };

  const tutupModalMerge = () => {
    setTampilKonfirmasiMerge(false);
    setPasanganMerge(null);
    setPilihanField({});
  };

  const eksekusiMerge = async () => {
    if (!pasanganMerge) {
      return;
    }

    const hasilGabung = gabungkanDuaKontakObjek(
      pasanganMerge.kontakA,
      pasanganMerge.kontakB,
      pilihanField
    );

    await gabungkanKontak(
      pasanganMerge.kontakA.id,
      pasanganMerge.kontakB.id,
      hasilGabung
    );

    tutupModalMerge();
  };

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'left', 'right']}>
      <View style={styles.bilahAtas}>
        <Pressable
          onPress={kembali}
          style={({ pressed }) => [
            styles.tombolKembali,
            pressed && styles.tombolTekan,
          ]}
        >
          <Ionicons
            name="arrow-back"
            size={UKURAN_IKON.md}
            color={warna.teks}
          />
          <Text style={styles.teksKembali}>Kembali</Text>
        </Pressable>

        <Text style={styles.judulBilah}>Deteksi Duplikat</Text>

        <View style={styles.lencanaJumlah}>
          <Text style={styles.teksJumlah}>{daftarDuplikat.length}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.gulir}
        contentContainerStyle={styles.kontenGulir}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pitaInfo}>
          <Ionicons
            name="git-merge-outline"
            size={UKURAN_IKON.md}
            color={warna.utama}
          />
          <Text style={styles.teksPita}>
            Sistem membandingkan nomor telepon, email, dan nama lengkap yang dinormalisasi tanpa menghapus kontak secara otomatis.
          </Text>
        </View>

        {daftarDuplikat.length === 0 ? (
          <EmptyState
            tipe="empty"
            ikon="checkmark-done-circle-outline"
            judul="Tidak ada kontak duplikat"
            pesan="Seluruh daftar kontak Anda terlihat unik dan bersih."
            labelAksi="Kembali ke Kontak"
            onAksi={kembali}
          />
        ) : (
          daftarDuplikat.map((pasangan) => (
            <DuplicateContactCard
              key={pasangan.kunciPasangan}
              pasangan={pasangan}
              onLihatDetail={(id) => router.push(`/kontak/${id}`)}
              onAbaikan={abaikanDuplikat}
              onGabungkan={bukaModalMerge}
            />
          ))
        )}
      </ScrollView>

      <Modal
        visible={Boolean(pasanganMerge)}
        transparent
        animationType="slide"
        onRequestClose={tutupModalMerge}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <View style={styles.kepalaSheet}>
              <Text style={styles.judulSheet}>Gabungkan Kontak</Text>
              <Pressable onPress={tutupModalMerge} hitSlop={8}>
                <Ionicons
                  name="close"
                  size={UKURAN_IKON.lg}
                  color={warna.teksRedup}
                />
              </Pressable>
            </View>

            <Text style={styles.subSheet}>
              Pilih nilai yang ingin dipertahankan untuk setiap kolom. Catatan, riwayat interaksi, dan status favorit akan digabungkan otomatis.
            </Text>

            {pasanganMerge ? (
              <ScrollView showsVerticalScrollIndicator={false}>
                {KOLOM_PERBANDINGAN.map((kolom) => {
                  const valA = kolom.ambil(pasanganMerge.kontakA);
                  const valB = kolom.ambil(pasanganMerge.kontakB);
                  const pilihA = pilihanField[kolom.kunci] !== 'B';

                  return (
                    <View key={kolom.kunci} style={styles.blokBanding}>
                      <Text style={styles.labelBanding}>{kolom.label}</Text>
                      <View style={styles.barisPilihan}>
                        <Pressable
                          onPress={() =>
                            setPilihanField((prev) => ({
                              ...prev,
                              [kolom.kunci]: 'A',
                            }))
                          }
                          style={[
                            styles.opsiBanding,
                            pilihA && styles.opsiAktif,
                          ]}
                        >
                          <Text style={styles.tagOpsi}>Kontak A</Text>
                          <Text
                            style={[
                              styles.nilaiOpsi,
                              pilihA && styles.nilaiOpsiAktif,
                            ]}
                            numberOfLines={2}
                          >
                            {valA}
                          </Text>
                        </Pressable>

                        <Pressable
                          onPress={() =>
                            setPilihanField((prev) => ({
                              ...prev,
                              [kolom.kunci]: 'B',
                            }))
                          }
                          style={[
                            styles.opsiBanding,
                            !pilihA && styles.opsiAktif,
                          ]}
                        >
                          <Text style={styles.tagOpsi}>Kontak B</Text>
                          <Text
                            style={[
                              styles.nilaiOpsi,
                              !pilihA && styles.nilaiOpsiAktif,
                            ]}
                            numberOfLines={2}
                          >
                            {valB}
                          </Text>
                        </Pressable>
                      </View>
                    </View>
                  );
                })}

                <View style={styles.grupTombolSheet}>
                  <CustomButton
                    judul="Konfirmasi & Gabungkan"
                    ikon="git-merge-outline"
                    onPress={() => setTampilKonfirmasiMerge(true)}
                  />
                  <CustomButton
                    judul="Batal"
                    varian="sekunder"
                    onPress={tutupModalMerge}
                  />
                </View>
              </ScrollView>
            ) : null}
          </View>
        </View>
      </Modal>

      <ConfirmDialog
        tampil={tampilKonfirmasiMerge}
        judul="Gabungkan Kedua Kontak?"
        pesan={
          pasanganMerge
            ? `Kontak "${pasanganMerge.kontakB.firstName} ${pasanganMerge.kontakB.lastName}" akan digabungkan ke "${pasanganMerge.kontakA.firstName} ${pasanganMerge.kontakA.lastName}" lalu dihapus setelah merge disimpan.`
            : ''
        }
        labelKonfirmasi="Gabungkan"
        labelBatal="Periksa Lagi"
        varian="utama"
        onKonfirmasi={eksekusiMerge}
        onBatal={() => setTampilKonfirmasiMerge(false)}
      />
    </SafeAreaView>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    layar: {
      flex: 1,
      backgroundColor: warna.latar,
    },
    bilahAtas: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: JARAK.lg,
      paddingVertical: JARAK.md,
      borderBottomWidth: 1,
      borderBottomColor: warna.garis,
      backgroundColor: warna.kartu,
    },
    tombolKembali: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingVertical: JARAK.xs,
    },
    tombolTekan: {
      opacity: 0.72,
    },
    teksKembali: {
      fontSize: 14,
      fontWeight: '600',
      color: warna.teks,
    },
    judulBilah: {
      fontSize: 16,
      fontWeight: '700',
      color: warna.teks,
    },
    lencanaJumlah: {
      minWidth: 32,
      height: 28,
      borderRadius: RADIUS.penuh,
      backgroundColor: warna.utamaMuda,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 8,
    },
    teksJumlah: {
      fontSize: 12,
      fontWeight: '700',
      color: warna.utama,
    },
    gulir: {
      flex: 1,
    },
    kontenGulir: {
      padding: JARAK.lg,
      paddingBottom: JARAK.xxl,
    },
    pitaInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: JARAK.sm,
      backgroundColor: warna.utamaMuda,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: warna.utamaGaris,
      padding: JARAK.md,
      marginBottom: JARAK.lg,
    },
    teksPita: {
      flex: 1,
      fontSize: 12,
      lineHeight: 18,
      color: warna.teksSekunder,
    },
    overlay: {
      flex: 1,
      backgroundColor: warna.overlay,
      justifyContent: 'flex-end',
    },
    sheet: {
      maxHeight: '90%',
      backgroundColor: warna.kartu,
      borderTopLeftRadius: RADIUS.xl,
      borderTopRightRadius: RADIUS.xl,
      borderTopWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.xl,
      ...BAYANGAN.kartu,
    },
    kepalaSheet: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: JARAK.xs,
    },
    judulSheet: {
      fontSize: 18,
      fontWeight: '800',
      color: warna.teks,
    },
    subSheet: {
      fontSize: 12,
      lineHeight: 18,
      color: warna.teksRedup,
      marginBottom: JARAK.md,
    },
    blokBanding: {
      marginBottom: JARAK.md,
    },
    labelBanding: {
      fontSize: 12,
      fontWeight: '700',
      color: warna.teksSekunder,
      marginBottom: 6,
    },
    barisPilihan: {
      flexDirection: 'row',
      gap: JARAK.sm,
    },
    opsiBanding: {
      flex: 1,
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.md,
      borderWidth: 1.5,
      borderColor: warna.garis,
      padding: JARAK.sm,
    },
    opsiAktif: {
      backgroundColor: warna.utamaMuda,
      borderColor: warna.utama,
    },
    tagOpsi: {
      fontSize: 10,
      fontWeight: '700',
      color: warna.teksRedup,
      marginBottom: 2,
    },
    nilaiOpsi: {
      fontSize: 12,
      fontWeight: '600',
      color: warna.teks,
    },
    nilaiOpsiAktif: {
      color: warna.utama,
    },
    grupTombolSheet: {
      gap: JARAK.sm,
      marginTop: JARAK.sm,
      paddingBottom: JARAK.sm,
    },
  });
}

