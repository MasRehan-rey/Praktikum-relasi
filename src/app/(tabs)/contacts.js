import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import CategoryChip from '@/components/CategoryChip';
import ContactCard from '@/components/ContactCard';
import EmptyState from '@/components/EmptyState';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import SearchBar from '@/components/SearchBar';
import {
  BAYANGAN,
  JARAK,
  KATEGORI_KONTAK,
  OPSI_URUTAN,
  RADIUS,
  UKURAN_IKON,
} from '@/constants/warna';
import {
  deteksiKontakDuplikat,
  saringDanUrutkanKontak,
} from '@/data/kontak';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Halaman daftar seluruh kontak dengan pencarian real-time,
 * 4 opsi pengurutan, filter kategori, dan tombol tambah kontak (FAB).
 */
export default function ContactsScreen() {
  const router = useRouter();
  const {
    daftarKontak,
    duplikatDiabaikan,
    sedangMemuat,
    galatMuat,
    warna,
    toggleFavorit,
    segarkanDariApi,
    muatUlang,
  } = useRelasi();

  const [kataKunci, setKataKunci] = useState('');
  const [urutan, setUrutan] = useState('az');
  const [kategoriDipilih, setKategoriDipilih] = useState('Semua');
  const [menyegarkan, setMenyegarkan] = useState(false);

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

  const styles = useMemo(() => buatGaya(warna), [warna]);

  const daftarKategori = useMemo(
    () => ['Semua', ...KATEGORI_KONTAK],
    []
  );

  const jumlahDuplikat = useMemo(
    () => deteksiKontakDuplikat(daftarKontak, duplikatDiabaikan).length,
    [daftarKontak, duplikatDiabaikan]
  );

  const kontakTampil = useMemo(
    () =>
      saringDanUrutkanKontak(daftarKontak, {
        kataKunci,
        kategori: kategoriDipilih,
        urutan,
      }),
    [daftarKontak, kataKunci, kategoriDipilih, urutan]
  );

  const adaFilter =
    kataKunci.trim().length > 0 || kategoriDipilih !== 'Semua';

  const resetFilter = () => {
    setKataKunci('');
    setKategoriDipilih('Semua');
  };

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'left', 'right']}>
      <View style={styles.bagianAtas}>
        <View style={styles.kepala}>
          <View>
            <Text style={styles.judul}>Contacts</Text>
            <Text style={styles.subjudul}>
              {adaFilter
                ? `${kontakTampil.length} dari ${daftarKontak.length} kontak`
                : `${daftarKontak.length} kontak tersimpan`}
            </Text>
          </View>

          <View style={styles.aksiKepalaKanan}>
            <Pressable
              onPress={() => router.push('/duplikat')}
              style={({ pressed }) => [
                styles.tombolDuplikat,
                pressed && styles.fabTekan,
              ]}
            >
              <Ionicons
                name="git-merge-outline"
                size={UKURAN_IKON.sm}
                color={warna.utama}
              />
              <Text style={styles.teksDuplikat}>
                {jumlahDuplikat > 0 ? `${jumlahDuplikat} Duplikat` : 'Duplikat'}
              </Text>
            </Pressable>

            <View style={styles.lencanaJumlah}>
              <Text style={styles.teksLencana}>{kontakTampil.length}</Text>
            </View>
          </View>
        </View>

        <View style={styles.blokCari}>
          <SearchBar value={kataKunci} onChangeText={setKataKunci} />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.barisChip}
          style={styles.gulirChip}
        >
          {OPSI_URUTAN.map((opsi) => (
            <CategoryChip
              key={opsi.nilai}
              label={opsi.label}
              aktif={urutan === opsi.nilai}
              varian="solid"
              onPress={() => setUrutan(opsi.nilai)}
            />
          ))}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.barisChip}
        >
          {daftarKategori.map((kategori) => (
            <CategoryChip
              key={kategori}
              label={kategori}
              aktif={kategoriDipilih === kategori}
              varian="lembut"
              onPress={() => setKategoriDipilih(kategori)}
            />
          ))}
        </ScrollView>
      </View>

      {sedangMemuat ? (
        <View style={styles.wadahStatus}>
          <LayarMemuat />
        </View>
      ) : galatMuat && daftarKontak.length === 0 ? (
        <View style={styles.wadahStatus}>
          <LayarError pesan={galatMuat} onCobaLagi={muatUlang} />
        </View>
      ) : (
        <FlatList
          data={kontakTampil}
          keyExtractor={(item) => String(item.id)}
          refreshing={menyegarkan}
          onRefresh={segarkan}
          contentContainerStyle={styles.kontenDaftar}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <ContactCard
              kontak={item}
              onTekan={(k) => router.push(`/kontak/${k.id}`)}
              onToggleFavorit={toggleFavorit}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              tipe="empty"
              labelAksi={adaFilter ? 'Reset Pencarian & Filter' : 'Tambah Kontak'}
              onAksi={
                adaFilter ? resetFilter : () => router.push('/kontak/baru')
              }
            />
          }
        />
      )}

      <Pressable
        onPress={() => router.push('/kontak/baru')}
        style={({ pressed }) => [styles.fab, pressed && styles.fabTekan]}
      >
        <Ionicons name="add" size={28} color={warna.putih} />
      </Pressable>
    </SafeAreaView>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    layar: {
      flex: 1,
      backgroundColor: warna.latar,
    },
    bagianAtas: {
      paddingHorizontal: JARAK.lg,
      paddingTop: JARAK.md,
      paddingBottom: JARAK.sm,
      borderBottomWidth: 1,
      borderBottomColor: warna.garis,
      backgroundColor: warna.latar,
    },
    kepala: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: JARAK.md,
    },
    aksiKepalaKanan: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: JARAK.sm,
    },
    tombolDuplikat: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: warna.utamaMuda,
      borderRadius: RADIUS.penuh,
      borderWidth: 1,
      borderColor: warna.utamaGaris,
      paddingHorizontal: 10,
      paddingVertical: 6,
    },
    teksDuplikat: {
      fontSize: 11,
      fontWeight: '700',
      color: warna.utama,
    },
    judul: {
      fontSize: 26,
      fontWeight: '800',
      color: warna.teks,
      letterSpacing: -0.5,
    },
    subjudul: {
      fontSize: 13,
      color: warna.teksRedup,
      marginTop: 2,
    },
    lencanaJumlah: {
      minWidth: 36,
      height: 36,
      borderRadius: RADIUS.penuh,
      backgroundColor: warna.utamaMuda,
      borderWidth: 1,
      borderColor: warna.utamaGaris,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 10,
    },
    teksLencana: {
      fontSize: 13,
      fontWeight: '700',
      color: warna.utama,
    },
    blokCari: {
      marginBottom: JARAK.md,
    },
    gulirChip: {
      marginBottom: JARAK.sm,
    },
    barisChip: {
      gap: JARAK.sm,
      paddingRight: JARAK.lg,
    },
    wadahStatus: {
      padding: JARAK.lg,
    },
    kontenDaftar: {
      padding: JARAK.lg,
      paddingBottom: 96,
    },
    fab: {
      position: 'absolute',
      right: JARAK.lg,
      bottom: JARAK.lg,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: warna.utama,
      alignItems: 'center',
      justifyContent: 'center',
      ...BAYANGAN.kartu,
      elevation: 5,
    },
    fabTekan: {
      backgroundColor: warna.utamaGelap,
      transform: [{ scale: 0.96 }],
    },
  });
}

