import { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { useTema } from '@/hooks/useRelasi';

/**
 * Tombol reusable dengan varian utama, sekunder, dan bahaya yang mengikuti tema.
 */
export default function CustomButton({
  judul,
  onPress,
  ikon,
  varian = 'utama',
  sedangMemuat = false,
  nonaktif = false,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const gayaTombol =
    varian === 'bahaya'
      ? styles.tombolBahaya
      : varian === 'sekunder'
      ? styles.tombolSekunder
      : styles.tombolUtama;

  const gayaTeks =
    varian === 'sekunder' ? styles.teksSekunder : styles.teksTerang;

  const warnaIkon = varian === 'sekunder' ? warna.teks : warna.putih;

  return (
    <Pressable
      onPress={onPress}
      disabled={nonaktif || sedangMemuat}
      style={({ pressed }) => [
        styles.tombolDasar,
        gayaTombol,
        (nonaktif || sedangMemuat) && styles.nonaktif,
        pressed && !nonaktif && !sedangMemuat && styles.tekan,
      ]}
    >
      {sedangMemuat ? (
        <ActivityIndicator size="small" color={warnaIkon} />
      ) : (
        <>
          {ikon ? (
            <Ionicons name={ikon} size={UKURAN_IKON.sm} color={warnaIkon} />
          ) : null}
          <Text style={[styles.teksDasar, gayaTeks]}>{judul}</Text>
        </>
      )}
    </Pressable>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    tombolDasar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: JARAK.sm,
      borderRadius: RADIUS.md,
      paddingVertical: 13,
      paddingHorizontal: JARAK.lg,
    },
    tombolUtama: {
      backgroundColor: warna.utama,
    },
    tombolSekunder: {
      backgroundColor: warna.permukaanLembut,
      borderWidth: 1,
      borderColor: warna.garis,
    },
    tombolBahaya: {
      backgroundColor: warna.bahaya,
    },
    nonaktif: {
      opacity: 0.6,
    },
    tekan: {
      opacity: 0.88,
    },
    teksDasar: {
      fontSize: 14,
      fontWeight: '700',
    },
    teksTerang: {
      color: warna.putih,
    },
    teksSekunder: {
      color: warna.teks,
    },
  });
}

