import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ConfirmDialog from '@/components/ConfirmDialog';
import CustomButton from '@/components/CustomButton';
import EmptyState from '@/components/EmptyState';
import InteractionForm from '@/components/InteractionForm';
import InteractionTimeline from '@/components/InteractionTimeline';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Halaman khusus untuk melihat, menambah, mengedit, dan menghapus seluruh
 * riwayat interaksi milik satu kontak.
 */
export default function RiwayatKontakScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const {
    ambilKontakById,
    ambilRiwayatKontak,
    tambahInteraksi,
    ubahInteraksi,
    hapusInteraksi,
    warna,
  } = useRelasi();

  const kontak = ambilKontakById(id);
  const riwayat = useMemo(
    () => (kontak ? ambilRiwayatKontak(kontak.id) : []),
    [kontak, ambilRiwayatKontak]
  );

  const styles = useMemo(() => buatGaya(warna), [warna]);
  const [tampilForm, setTampilForm] = useState(false);
  const [interaksiDiedit, setInteraksiDiedit] = useState(null);
  const [interaksiDihapus, setInteraksiDihapus] = useState(null);

  const kembali = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const simpanInteraksi = async (data) => {
    if (!kontak) {
      return;
    }
    if (interaksiDiedit?.id) {
      await ubahInteraksi(interaksiDiedit.id, data);
    } else {
      await tambahInteraksi({
        ...data,
        contactId: String(kontak.id),
      });
    }
    setTampilForm(false);
    setInteraksiDiedit(null);
  };

  const konfirmasiHapus = async () => {
    if (!interaksiDihapus) {
      return;
    }
    await hapusInteraksi(interaksiDihapus.id);
    setInteraksiDihapus(null);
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

        <Text style={styles.judulBilah}>Interaction History</Text>
        <View style={styles.penyeimbang} />
      </View>

      <ScrollView
        style={styles.gulir}
        contentContainerStyle={styles.kontenGulir}
        showsVerticalScrollIndicator={false}
      >
        {!kontak ? (
          <EmptyState
            tipe="empty"
            judul="Kontak tidak ditemukan"
            pesan="Kontak tidak tersedia."
            labelAksi="Kembali"
            onAksi={kembali}
          />
        ) : (
          <>
            <View style={styles.kartuKepala}>
              <Text style={styles.namaKontak}>
                {kontak.firstName} {kontak.lastName}
              </Text>
              <Text style={styles.jumlahRiwayat}>
                {riwayat.length} aktivitas tercatat
              </Text>
              <CustomButton
                judul="Log Interaction"
                ikon="add-circle-outline"
                onPress={() => {
                  setInteraksiDiedit(null);
                  setTampilForm(true);
                }}
              />
            </View>

            <View style={styles.kartuTimeline}>
              <InteractionTimeline
                riwayat={riwayat}
                onEdit={(item) => {
                  setInteraksiDiedit(item);
                  setTampilForm(true);
                }}
                onHapus={(item) => setInteraksiDihapus(item)}
              />
            </View>
          </>
        )}
      </ScrollView>

      <InteractionForm
        tampil={tampilForm}
        dataAwal={interaksiDiedit}
        onSimpan={simpanInteraksi}
        onBatal={() => {
          setTampilForm(false);
          setInteraksiDiedit(null);
        }}
      />

      <ConfirmDialog
        tampil={Boolean(interaksiDihapus)}
        judul="Hapus Riwayat Interaksi?"
        pesan={`Riwayat "${interaksiDihapus?.title || ''}" akan dihapus permanen.`}
        labelKonfirmasi="Hapus"
        labelBatal="Batal"
        varian="bahaya"
        onKonfirmasi={konfirmasiHapus}
        onBatal={() => setInteraksiDihapus(null)}
      />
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
    gulir: {
      flex: 1,
    },
    kontenGulir: {
      padding: JARAK.lg,
      paddingBottom: JARAK.xxl,
    },
    kartuKepala: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      marginBottom: JARAK.lg,
      ...BAYANGAN.kartu,
    },
    namaKontak: {
      fontSize: 18,
      fontWeight: '800',
      color: warna.teks,
      marginBottom: 2,
    },
    jumlahRiwayat: {
      fontSize: 13,
      color: warna.teksRedup,
      marginBottom: JARAK.md,
    },
    kartuTimeline: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      ...BAYANGAN.kartu,
    },
  });
}

