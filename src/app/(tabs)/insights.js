import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ProfileImage from '@/components/ProfileImage';
import StatCard from '@/components/StatCard';
import {
  BAYANGAN,
  JARAK,
  KATEGORI_KONTAK,
  RADIUS,
  UKURAN_IKON,
} from '@/constants/warna';
import { hitungStatistikKontak } from '@/data/kontak';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Halaman Insights menampilkan ringkasan distribusi kategori, catatan, dan kontak terbaru.
 */
export default function InsightsScreen() {
  const router = useRouter();
  const { daftarKontak, warna } = useRelasi();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const statistik = useMemo(
    () => hitungStatistikKontak(daftarKontak),
    [daftarKontak]
  );

  const totalAman = statistik.total > 0 ? statistik.total : 1;

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.gulir}
        contentContainerStyle={styles.kontenGulir}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.kepala}>
          <Text style={styles.judul}>Insights</Text>
          <Text style={styles.subjudul}>
            Ringkasan distribusi dan kelengkapan jaringan kontak Anda
          </Text>
        </View>

        <View style={styles.gridMetrik}>
          <StatCard
            label="Total Contacts"
            nilai={statistik.total}
            ikon="people-outline"
            aksen="utama"
          />
          <StatCard
            label="Favorite Contacts"
            nilai={statistik.favorit}
            ikon="heart-outline"
            aksen="favorit"
          />
          <StatCard
            label="With Notes"
            nilai={statistik.denganCatatan}
            ikon="document-text-outline"
            aksen="sukses"
          />
          <StatCard
            label="Categories"
            nilai={KATEGORI_KONTAK.length}
            ikon="pricetags-outline"
            aksen="peringatan"
          />
        </View>

        <View style={styles.kartuBagian}>
          <Text style={styles.judulKartu}>Distribusi Kategori</Text>

          {KATEGORI_KONTAK.map((kategori) => {
            const jumlah = statistik.perKategori[kategori] || 0;
            const persen = Math.round((jumlah / totalAman) * 100);

            return (
              <View key={kategori} style={styles.barisKategori}>
                <View style={styles.labelKategoriBaris}>
                  <Text style={styles.namaKategori}>{kategori}</Text>
                  <Text style={styles.nilaiKategori}>
                    {jumlah} kontak ({persen}%)
                  </Text>
                </View>

                <View style={styles.jalurProgres}>
                  <View
                    style={[
                      styles.isiProgres,
                      { width: `${persen}%` },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.kartuBagian}>
          <Text style={styles.judulKartu}>Terbaru Ditambahkan</Text>

          {statistik.terbaruDitambahkan.map((kontak, indeks) => {
            const terakhir =
              indeks === statistik.terbaruDitambahkan.length - 1;
            return (
              <Pressable
                key={kontak.id}
                onPress={() => router.push(`/kontak/${kontak.id}`)}
                style={({ pressed }) => [
                  styles.barisTerbaru,
                  !terakhir && styles.barisBergaris,
                  pressed && styles.barisTekan,
                ]}
              >
                <ProfileImage
                  uri={kontak.image}
                  firstName={kontak.firstName}
                  lastName={kontak.lastName}
                  ukuran="kecil"
                />
                <View style={styles.infoTerbaru}>
                  <Text style={styles.namaTerbaru} numberOfLines={1}>
                    {kontak.firstName} {kontak.lastName}
                  </Text>
                  <Text style={styles.subTerbaru} numberOfLines={1}>
                    {kontak.company.title} • {kontak.category}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={UKURAN_IKON.sm}
                  color={warna.teksRedup}
                />
              </Pressable>
            );
          })}
        </View>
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
      padding: JARAK.lg,
      paddingBottom: JARAK.xxl,
    },
    kepala: {
      marginBottom: JARAK.lg,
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
    gridMetrik: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: JARAK.md,
      marginBottom: JARAK.lg,
    },
    kartuBagian: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      marginBottom: JARAK.lg,
      ...BAYANGAN.kartu,
    },
    judulKartu: {
      fontSize: 16,
      fontWeight: '700',
      color: warna.teks,
      marginBottom: JARAK.md,
    },
    barisKategori: {
      marginBottom: JARAK.md,
    },
    labelKategoriBaris: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 6,
    },
    namaKategori: {
      fontSize: 13,
      fontWeight: '600',
      color: warna.teks,
    },
    nilaiKategori: {
      fontSize: 12,
      color: warna.teksRedup,
    },
    jalurProgres: {
      height: 8,
      borderRadius: RADIUS.penuh,
      backgroundColor: warna.permukaanLembut,
      overflow: 'hidden',
    },
    isiProgres: {
      height: '100%',
      borderRadius: RADIUS.penuh,
      backgroundColor: warna.utama,
    },
    barisTerbaru: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      gap: JARAK.md,
    },
    barisBergaris: {
      borderBottomWidth: 1,
      borderBottomColor: warna.permukaanLembut,
    },
    barisTekan: {
      opacity: 0.75,
    },
    infoTerbaru: {
      flex: 1,
      minWidth: 0,
    },
    namaTerbaru: {
      fontSize: 14,
      fontWeight: '700',
      color: warna.teks,
    },
    subTerbaru: {
      fontSize: 12,
      color: warna.teksRedup,
      marginTop: 2,
    },
  });
}

