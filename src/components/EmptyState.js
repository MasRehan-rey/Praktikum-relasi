import { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { useTema } from '@/hooks/useRelasi';

/**
 * Komponen status reusable untuk kondisi loading, daftar kosong, maupun galat.
 */
export default function EmptyState({
  tipe = 'empty',
  ikon,
  judul,
  pesan,
  labelAksi,
  onAksi,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  if (tipe === 'loading') {
    return (
      <View style={styles.wadah}>
        <View style={styles.lingkaranIkon}>
          <ActivityIndicator size="large" color={warna.utama} />
        </View>
        <Text style={styles.judul}>{judul || 'Memuat kontak...'}</Text>
        <Text style={styles.pesan}>
          {pesan || 'Menyiapkan daftar relasi Anda.'}
        </Text>
      </View>
    );
  }

  const adalahGalat = tipe === 'error';
  const namaIkon =
    ikon || (adalahGalat ? 'cloud-offline-outline' : 'search-outline');

  return (
    <View style={styles.wadah}>
      <View
        style={[
          styles.lingkaranIkon,
          adalahGalat ? styles.lingkaranGalat : styles.lingkaranKosong,
        ]}
      >
        <Ionicons
          name={namaIkon}
          size={UKURAN_IKON.xl}
          color={adalahGalat ? warna.bahaya : warna.utama}
        />
      </View>

      <Text style={styles.judul}>
        {judul || (adalahGalat ? 'Gagal memuat kontak' : 'Kontak tidak ditemukan')}
      </Text>
      <Text style={styles.pesan}>
        {pesan ||
          (adalahGalat
            ? 'Terjadi kendala saat membaca penyimpanan lokal.'
            : 'Coba ubah kata kunci pencarian atau pilih kategori lain.')}
      </Text>

      {labelAksi && onAksi ? (
        <Pressable
          onPress={onAksi}
          style={({ pressed }) => [
            styles.tombolAksi,
            pressed && styles.tombolAksiTekan,
          ]}
        >
          <Text style={styles.teksTombol}>{labelAksi}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    wadah: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: warna.garis,
      paddingVertical: JARAK.xxl,
      paddingHorizontal: JARAK.xl,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: JARAK.sm,
    },
    lingkaranIkon: {
      width: 68,
      height: 68,
      borderRadius: RADIUS.penuh,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: JARAK.lg,
      backgroundColor: warna.utamaMuda,
    },
    lingkaranKosong: {
      backgroundColor: warna.utamaMuda,
    },
    lingkaranGalat: {
      backgroundColor: warna.bahayaMuda,
    },
    judul: {
      fontSize: 17,
      fontWeight: '700',
      color: warna.teks,
      textAlign: 'center',
      marginBottom: JARAK.xs,
    },
    pesan: {
      fontSize: 13,
      lineHeight: 20,
      color: warna.teksRedup,
      textAlign: 'center',
      maxWidth: 280,
    },
    tombolAksi: {
      marginTop: JARAK.lg,
      backgroundColor: warna.utama,
      borderRadius: RADIUS.md,
      paddingHorizontal: JARAK.lg,
      paddingVertical: 10,
    },
    tombolAksiTekan: {
      backgroundColor: warna.utamaGelap,
      opacity: 0.92,
    },
    teksTombol: {
      fontSize: 13,
      fontWeight: '600',
      color: warna.putih,
    },
  });
}

