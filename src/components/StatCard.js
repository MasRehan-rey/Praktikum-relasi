import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { useTema } from '@/hooks/useRelasi';

/**
 * Kartu statistik modern untuk menampilkan metrik kontak pada Dashboard.
 */
export default function StatCard({
  label,
  nilai,
  ikon,
  aksen = 'utama',
  onPress,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const warnaAksen =
    aksen === 'favorit'
      ? warna.favorit
      : aksen === 'sukses'
      ? warna.sukses
      : aksen === 'peringatan'
      ? warna.peringatan
      : warna.utama;

  const gayaLatar =
    aksen === 'favorit'
      ? styles.latarFavorit
      : aksen === 'sukses'
      ? styles.latarSukses
      : aksen === 'peringatan'
      ? styles.latarPeringatan
      : styles.latarUtama;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.kartu,
        pressed && onPress && styles.kartuTekan,
      ]}
    >
      <View style={[styles.wadahIkon, gayaLatar]}>
        <Ionicons name={ikon} size={UKURAN_IKON.md} color={warnaAksen} />
      </View>
      <Text style={styles.nilai}>{nilai}</Text>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    kartu: {
      flex: 1,
      minWidth: '46%',
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      ...BAYANGAN.kartu,
    },
    kartuTekan: {
      backgroundColor: warna.kartuTekan,
      borderColor: warna.utamaGaris,
    },
    wadahIkon: {
      width: 36,
      height: 36,
      borderRadius: RADIUS.md,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: JARAK.md,
    },
    latarUtama: {
      backgroundColor: warna.utamaMuda,
    },
    latarFavorit: {
      backgroundColor: warna.favoritMuda,
    },
    latarSukses: {
      backgroundColor: warna.suksesMuda,
    },
    latarPeringatan: {
      backgroundColor: warna.peringatanMuda,
    },
    nilai: {
      fontSize: 24,
      fontWeight: '800',
      color: warna.teks,
      letterSpacing: -0.5,
      marginBottom: 2,
    },
    label: {
      fontSize: 12,
      fontWeight: '600',
      color: warna.teksRedup,
    },
  });
}
