import { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ContactCard from '@/components/ContactCard';
import EmptyState from '@/components/EmptyState';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import SearchBar from '@/components/SearchBar';
import StatCard from '@/components/StatCard';
import { JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import {
  hitungStatistikKontak,
  kelompokkanUlangTahun,
  saringDanUrutkanKontak,
} from '@/data/kontak';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Halaman Home Dashboard menampilkan sapaan, statistik kontak,
 * pencarian cepat, kontak terbaru, dan daftar favorit.
 */
export default function HomeDashboard() {
  const router = useRouter();
  const {
    daftarKontak,
    sedangMemuat,
    galatMuat,
    warna,
    toggleFavorit,
    segarkanDariApi,
    muatUlang,
  } = useRelasi();

  const [kataKunci, setKataKunci] = useState('');
  const [menyegarkan, setMenyegarkan] = useState(false);
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const segarkan = async () => {
    setMenyegarkan(true);
    try {
      await segarkanDariApi();
    } catch (galat) {
      Alert.alert(
        'Gagal Menyegarkan',
        galat?.message || 'Periksa koneksi internet untuk mengambil data API.'
      );
    } finally {
      setMenyegarkan(false);
    }
  };

  const statistik = useMemo(
    () => hitungStatistikKontak(daftarKontak),
    [daftarKontak]
  );

  const infoUlangTahun = useMemo(
    () => kelompokkanUlangTahun(daftarKontak),
    [daftarKontak]
  );

  const jumlahUlangTahunDekat =
    infoUlangTahun.hariIni.length + infoUlangTahun.tujuhHari.length;

  const hasilPencarian = useMemo(() => {
    if (!kataKunci.trim()) {
      return [];
    }
    return saringDanUrutkanKontak(daftarKontak, {
      kataKunci,
      urutan: 'az',
    });
  }, [daftarKontak, kataKunci]);

  const bukaDetail = (kontak) => {
    router.push(`/kontak/${kontak.id}`);
  };

  const sedangMencari = kataKunci.trim().length > 0;

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.gulir}
        contentContainerStyle={styles.kontenGulir}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={menyegarkan}
            onRefresh={segarkan}
            colors={[warna.utama]}
            tintColor={warna.utama}
          />
        }
      >
        <View style={styles.header}>
          <View style={styles.barisAtasHeader}>
            <View style={styles.identitasMerek}>
              <View style={styles.ikonLogo}>
                <Ionicons
                  name="people"
                  size={UKURAN_IKON.sm}
                  color={warna.putih}
                />
              </View>
              <Text style={styles.namaMerek}>RELASI</Text>
              <View style={styles.lencanaTotal}>
                <Text style={styles.teksLencanaTotal}>
                  {statistik.total} Kontak
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => router.navigate('/(tabs)/settings')}
              hitSlop={8}
              style={({ pressed }) => [
                styles.tombolPengaturan,
                pressed && styles.tombolTekan,
              ]}
            >
              <Ionicons
                name="settings-outline"
                size={UKURAN_IKON.md}
                color={warna.teks}
              />
            </Pressable>
          </View>

          <Text style={styles.sapaan}>Hello, Welcome Back!</Text>
          <Text style={styles.judul}>My Contacts</Text>
          <Text style={styles.subjudul}>
            Manage and connect with your people
          </Text>
        </View>

        <View style={styles.blokCari}>
          <SearchBar
            value={kataKunci}
            onChangeText={setKataKunci}
            placeholder="Cari nama, email, telepon, perusahaan..."
          />
        </View>

        {sedangMemuat ? (
          <LayarMemuat />
        ) : galatMuat && daftarKontak.length === 0 ? (
          <LayarError pesan={galatMuat} onCobaLagi={muatUlang} />
        ) : sedangMencari ? (
          <View style={styles.bagian}>
            <View style={styles.kepalaBagian}>
              <Text style={styles.judulBagian}>
                Hasil Pencarian ({hasilPencarian.length})
              </Text>
            </View>

            {hasilPencarian.length === 0 ? (
              <EmptyState
                tipe="empty"
                labelAksi="Hapus Pencarian"
                onAksi={() => setKataKunci('')}
              />
            ) : (
              hasilPencarian.map((kontak) => (
                <ContactCard
                  key={kontak.id}
                  kontak={kontak}
                  onTekan={bukaDetail}
                  onToggleFavorit={toggleFavorit}
                />
              ))
            )}
          </View>
        ) : (
          <>
            <View style={styles.gridStatistik}>
              <StatCard
                label="Total Contacts"
                nilai={statistik.total}
                ikon="people-outline"
                aksen="utama"
                onPress={() => router.navigate('/(tabs)/contacts')}
              />
              <StatCard
                label="Favorite Contacts"
                nilai={statistik.favorit}
                ikon="heart-outline"
                aksen="favorit"
                onPress={() => router.navigate('/(tabs)/favorites')}
              />
              <StatCard
                label="Personal Contacts"
                nilai={statistik.personal}
                ikon="person-outline"
                aksen="sukses"
                onPress={() => router.navigate('/(tabs)/contacts')}
              />
              <StatCard
                label="Work Contacts"
                nilai={statistik.work}
                ikon="briefcase-outline"
                aksen="peringatan"
                onPress={() => router.navigate('/(tabs)/contacts')}
              />
            </View>

            <Pressable
              onPress={() => router.push('/ulang-tahun')}
              style={({ pressed }) => [
                styles.kartuPintasan,
                pressed && styles.tombolTekan,
              ]}
            >
              <View style={styles.lingkaranPintasan}>
                <Ionicons
                  name="gift-outline"
                  size={UKURAN_IKON.lg}
                  color={warna.utama}
                />
              </View>
              <View style={styles.infoPintasan}>
                <Text style={styles.judulPintasan}>Birthday Reminder</Text>
                <Text style={styles.subPintasan}>
                  {jumlahUlangTahunDekat > 0
                    ? `${jumlahUlangTahunDekat} ulang tahun dalam 7 hari ke depan`
                    : `${infoUlangTahun.semua.length} kontak memiliki tanggal lahir`}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={UKURAN_IKON.md}
                color={warna.teksRedup}
              />
            </Pressable>

            <View style={styles.bagian}>
              <View style={styles.kepalaBagian}>
                <Text style={styles.judulBagian}>Recently Added</Text>
                <Pressable onPress={() => router.push('/kontak/baru')}>
                  <Text style={styles.tautanAksi}>+ Tambah</Text>
                </Pressable>
              </View>

              {statistik.terbaruDitambahkan.length === 0 ? (
                <EmptyState
                  tipe="empty"
                  ikon="person-add-outline"
                  judul="Belum ada kontak"
                  pesan="Tambahkan kontak pertama Anda untuk mulai mengelola relasi."
                  labelAksi="Tambah Kontak"
                  onAksi={() => router.push('/kontak/baru')}
                />
              ) : (
                statistik.terbaruDitambahkan.map((kontak) => (
                  <ContactCard
                    key={kontak.id}
                    kontak={kontak}
                    onTekan={bukaDetail}
                    onToggleFavorit={toggleFavorit}
                  />
                ))
              )}
            </View>

            <View style={styles.bagian}>
              <View style={styles.kepalaBagian}>
                <Text style={styles.judulBagian}>Favorite Contacts</Text>
                <Pressable onPress={() => router.navigate('/(tabs)/favorites')}>
                  <Text style={styles.tautanAksi}>Lihat Semua</Text>
                </Pressable>
              </View>

              {statistik.favoritDaftar.length === 0 ? (
                <EmptyState
                  tipe="empty"
                  ikon="heart-outline"
                  judul="Belum ada favorit"
                  pesan="Ketuk ikon hati pada kartu kontak untuk menambahkannya ke favorit."
                />
              ) : (
                statistik.favoritDaftar.slice(0, 3).map((kontak) => (
                  <ContactCard
                    key={kontak.id}
                    kontak={kontak}
                    onTekan={bukaDetail}
                    onToggleFavorit={toggleFavorit}
                  />
                ))
              )}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    layar: {
      flex: 1,
      backgroundColor: warna.latar,
    },
    gulir: {
      flex: 1,
    },
    kontenGulir: {
      paddingHorizontal: JARAK.lg,
      paddingTop: JARAK.md,
      paddingBottom: JARAK.xxl,
    },
    header: {
      marginBottom: JARAK.lg,
    },
    barisAtasHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: JARAK.md,
    },
    identitasMerek: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: JARAK.sm,
    },
    ikonLogo: {
      width: 30,
      height: 30,
      borderRadius: 10,
      backgroundColor: warna.utama,
      alignItems: 'center',
      justifyContent: 'center',
    },
    namaMerek: {
      fontSize: 13,
      fontWeight: '800',
      letterSpacing: 1.2,
      color: warna.teks,
    },
    lencanaTotal: {
      backgroundColor: warna.utamaMuda,
      borderRadius: RADIUS.penuh,
      paddingHorizontal: 10,
      paddingVertical: 3,
      borderWidth: 1,
      borderColor: warna.utamaGaris,
    },
    teksLencanaTotal: {
      fontSize: 11,
      fontWeight: '700',
      color: warna.utama,
    },
    tombolPengaturan: {
      width: 38,
      height: 38,
      borderRadius: RADIUS.md,
      backgroundColor: warna.kartu,
      borderWidth: 1,
      borderColor: warna.garis,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tombolTekan: {
      opacity: 0.75,
    },
    sapaan: {
      fontSize: 13,
      fontWeight: '600',
      color: warna.utama,
      marginBottom: 2,
    },
    judul: {
      fontSize: 28,
      fontWeight: '800',
      color: warna.teks,
      letterSpacing: -0.6,
      marginBottom: 2,
    },
    subjudul: {
      fontSize: 14,
      color: warna.teksRedup,
    },
    blokCari: {
      marginBottom: JARAK.lg,
    },
    gridStatistik: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: JARAK.md,
      marginBottom: JARAK.md,
    },
    kartuPintasan: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.md,
      marginBottom: JARAK.xl,
      gap: JARAK.md,
    },
    lingkaranPintasan: {
      width: 44,
      height: 44,
      borderRadius: RADIUS.md,
      backgroundColor: warna.utamaMuda,
      alignItems: 'center',
      justifyContent: 'center',
    },
    infoPintasan: {
      flex: 1,
      minWidth: 0,
    },
    judulPintasan: {
      fontSize: 15,
      fontWeight: '700',
      color: warna.teks,
    },
    subPintasan: {
      fontSize: 12,
      color: warna.teksRedup,
      marginTop: 2,
    },
    bagian: {
      marginBottom: JARAK.xl,
    },
    kepalaBagian: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: JARAK.md,
    },
    judulBagian: {
      fontSize: 17,
      fontWeight: '700',
      color: warna.teks,
    },
    tautanAksi: {
      fontSize: 13,
      fontWeight: '600',
      color: warna.utama,
    },
  });
}

