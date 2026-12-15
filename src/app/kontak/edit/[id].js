import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ContactForm from '@/components/ContactForm';
import EmptyState from '@/components/EmptyState';
import { JARAK, UKURAN_IKON } from '@/constants/warna';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Halaman untuk mengedit informasi kontak yang sudah tersimpan.
 */
export default function EditKontakScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { ambilKontakById, ubahKontak, warna } = useRelasi();

  const kontak = ambilKontakById(id);
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const kembali = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/contacts');
    }
  };

  const tanganiSimpan = async (dataForm) => {
    await ubahKontak(id, dataForm);
    kembali();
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

        <Text style={styles.judulBilah}>Edit Kontak</Text>
        <View style={styles.penyeimbang} />
      </View>

      {!kontak ? (
        <View style={styles.wadahKosong}>
          <EmptyState
            tipe="empty"
            ikon="person-remove-outline"
            judul="Kontak tidak ditemukan"
            pesan="Data kontak yang ingin diedit tidak tersedia."
            labelAksi="Kembali"
            onAksi={kembali}
          />
        </View>
      ) : (
        <ContactForm
          dataAwal={kontak}
          labelSimpan="Simpan Perubahan"
          onSimpan={tanganiSimpan}
          onBatal={kembali}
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
    penyeimbang: {
      width: 74,
    },
    wadahKosong: {
      padding: JARAK.lg,
    },
  });
}

