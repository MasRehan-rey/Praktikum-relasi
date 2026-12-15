import { useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { RADIUS } from '@/constants/warna';
import { useTema } from '@/hooks/useRelasi';

/**
 * Chip reusable untuk memilih kategori kontak maupun opsi pengurutan.
 */
export default function CategoryChip({
  label,
  aktif = false,
  onPress,
  varian = 'lembut',
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const gayaAktif =
    varian === 'solid' ? styles.chipSolidAktif : styles.chipLembutAktif;
  const gayaTeksAktif =
    varian === 'solid' ? styles.teksSolidAktif : styles.teksLembutAktif;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        aktif && gayaAktif,
        pressed && styles.chipTekan,
      ]}
    >
      <Text style={[styles.teks, aktif && gayaTeksAktif]}>{label}</Text>
    </Pressable>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    chip: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.penuh,
      borderWidth: 1,
      borderColor: warna.garis,
      paddingHorizontal: 13,
      paddingVertical: 7,
    },
    chipLembutAktif: {
      backgroundColor: warna.utamaMuda,
      borderColor: warna.utama,
    },
    chipSolidAktif: {
      backgroundColor: warna.utama,
      borderColor: warna.utama,
    },
    chipTekan: {
      opacity: 0.85,
    },
    teks: {
      fontSize: 12,
      fontWeight: '600',
      color: warna.teksSekunder,
    },
    teksLembutAktif: {
      color: warna.utama,
    },
    teksSolidAktif: {
      color: warna.putih,
    },
  });
}

