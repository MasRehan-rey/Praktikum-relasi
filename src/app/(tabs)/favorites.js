import { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import CategoryChip from '@/components/CategoryChip';
import ContactCard from '@/components/ContactCard';
import EmptyState from '@/components/EmptyState';
import SearchBar from '@/components/SearchBar';
import { JARAK, OPSI_URUTAN, RADIUS } from '@/constants/warna';
import { saringDanUrutkanKontak } from '@/data/kontak';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Halaman khusus Favorite Contacts dengan pencarian dan pengurutan.
 */
export default function FavoritesScreen() {
  const router = useRouter();
  const { daftarKontak, sedangMemuat, warna, toggleFavorit } = useRelasi();

  const [kataKunci, setKataKunci] = useState('');
  const [urutan, setUrutan] = useState('az');

  const styles = useMemo(() => buatGaya(warna), [warna]);

  const kontakFavorit = useMemo(
    () =>
      saringDanUrutkanKontak(daftarKontak, {
        kataKunci,
        hanyaFavorit: true,
        urutan,
      }),
    [daftarKontak, kataKunci, urutan]
  );

  const totalFavorit = useMemo(
    () => daftarKontak.filter((k) => k.isFavorite).length,
    [daftarKontak]
  );

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'left', 'right']}>
      <View style={styles.bagianAtas}>
        <View style={styles.kepala}>
          <View>
            <Text style={styles.judul}>Favorites</Text>
            <Text style={styles.subjudul}>
              Kontak prioritas yang paling sering dihubungi
            </Text>
          </View>

          <View style={styles.lencanaFavorit}>
            <Text style={styles.teksLencana}>{totalFavorit}</Text>
          </View>
        </View>

        <View style={styles.blokCari}>
          <SearchBar
            value={kataKunci}
            onChangeText={setKataKunci}
            placeholder="Cari kontak favorit..."
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.barisChip}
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
      </View>

      {sedangMemuat ? (
        <View style={styles.wadahStatus}>
          <EmptyState tipe="loading" />
        </View>
      ) : (
        <FlatList
          data={kontakFavorit}
          keyExtractor={(item) => String(item.id)}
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
              ikon="heart-outline"
              judul={
                kataKunci.trim()
                  ? 'Favorit tidak ditemukan'
                  : 'Belum ada kontak favorit'
              }
              pesan={
                kataKunci.trim()
                  ? 'Coba kata kunci lain atau hapus pencarian.'
                  : 'Ketuk ikon hati pada kartu kontak untuk menandai kontak penting.'
              }
              labelAksi={
                kataKunci.trim() ? 'Hapus Pencarian' : 'Jelajahi Kontak'
              }
              onAksi={
                kataKunci.trim()
                  ? () => setKataKunci('')
                  : () => router.navigate('/(tabs)/contacts')
              }
            />
          }
        />
      )}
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
      paddingBottom: JARAK.md,
      borderBottomWidth: 1,
      borderBottomColor: warna.garis,
    },
    kepala: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: JARAK.md,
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
    lencanaFavorit: {
      minWidth: 36,
      height: 36,
      borderRadius: RADIUS.penuh,
      backgroundColor: warna.favoritMuda,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 10,
    },
    teksLencana: {
      fontSize: 13,
      fontWeight: '700',
      color: warna.favorit,
    },
    blokCari: {
      marginBottom: JARAK.md,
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
      paddingBottom: JARAK.xxl,
    },
  });
}

