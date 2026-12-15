import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useTema } from '@/hooks/useRelasi';

/**
 * Menampilkan foto portrait manusia sungguhan berbentuk lingkaran dengan cache disk
 * melalui expo-image dan fallback inisial nama apabila gambar gagal dimuat.
 */
export default function ProfileImage({
  uri,
  firstName = '',
  lastName = '',
  ukuran = 'sedang',
}) {
  const { warna } = useTema();
  const [gagalMuat, setGagalMuat] = useState(false);

  useEffect(() => {
    setGagalMuat(false);
  }, [uri]);

  const styles = useMemo(() => buatGaya(warna), [warna]);

  const inisial =
    `${String(firstName).charAt(0)}${String(lastName).charAt(0)}`.toUpperCase() ||
    '?';

  const gayaUkuran =
    ukuran === 'besar'
      ? styles.ukuranBesar
      : ukuran === 'kecil'
      ? styles.ukuranKecil
      : styles.ukuranSedang;

  const gayaInisial =
    ukuran === 'besar'
      ? styles.inisialBesar
      : ukuran === 'kecil'
      ? styles.inisialKecil
      : styles.inisialSedang;

  if (!uri || gagalMuat) {
    return (
      <View style={[styles.wadahDasar, gayaUkuran, styles.wadahFallback]}>
        <Text style={[styles.inisialDasar, gayaInisial]}>{inisial}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.wadahDasar, gayaUkuran]}>
      <Image
        source={{ uri }}
        style={styles.gambar}
        contentFit="cover"
        cachePolicy="memory-disk"
        transition={180}
        onError={() => setGagalMuat(true)}
      />
    </View>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    wadahDasar: {
      overflow: 'hidden',
      backgroundColor: warna.latarGambar,
      borderWidth: 2,
      borderColor: warna.utamaMuda,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ukuranKecil: {
      width: 44,
      height: 44,
      borderRadius: 22,
    },
    ukuranSedang: {
      width: 56,
      height: 56,
      borderRadius: 28,
    },
    ukuranBesar: {
      width: 104,
      height: 104,
      borderRadius: 52,
      borderWidth: 3,
      borderColor: warna.utamaGaris,
    },
    wadahFallback: {
      backgroundColor: warna.utamaMuda,
    },
    gambar: {
      width: '100%',
      height: '100%',
    },
    inisialDasar: {
      fontWeight: '700',
      color: warna.utama,
      letterSpacing: 0.5,
    },
    inisialKecil: {
      fontSize: 15,
    },
    inisialSedang: {
      fontSize: 18,
    },
    inisialBesar: {
      fontSize: 34,
    },
  });
}

