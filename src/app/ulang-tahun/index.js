import { useMemo } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import BirthdayCard from '@/components/BirthdayCard';
import EmptyState from '@/components/EmptyState';
import { JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { kelompokkanUlangTahun } from '@/data/kontak';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Halaman Birthday Reminder menampilkan ulang tahun hari ini, 7 hari ke depan,
 * dan mendatang, terurut dari yang paling dekat.
 */
export default function BirthdayReminderScreen() {
  const router = useRouter();
  const {
    daftarKontak,
    warna,
    togglePengingatUlangTahun,
  } = useRelasi();

  const styles = useMemo(() => buatGaya(warna), [warna]);
  const kelompok = useMemo(
    () => kelompokkanUlangTahun(daftarKontak),
    [daftarKontak]
  );

  const kembali = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const tanganiTogglePengingat = async (id) => {
    const hasil = await togglePengingatUlangTahun(id);
    if (hasil?.alasan === 'izin_ditolak') {
      Alert.alert(
        'Izin Notifikasi Diperlukan',
        'Aktifkan izin notifikasi pada pengaturan perangkat agar pengingat ulang tahun H-1 dapat dikirim.'
      );
    } else if (hasil?.terjadwal) {
      Alert.alert(
        'Pengingat Dijadwalkan',
        'Notifikasi lokal pengingat ulang tahun dijadwalkan untuk H-1 pukul 09:00.'
      );
    }
  };

  const renderBagian = (judul, daftar) => {
    if (!daftar || daftar.length === 0) {
      return null;
    }

    return (
      <View style={styles.bagian}>
        <View style={styles.kepalaBagian}>
          <Text style={styles.judulBagian}>{judul}</Text>
          <View style={styles.lencanaJumlah}>
            <Text style={styles.teksJumlah}>{daftar.length}</Text>
          </View>
        </View>

        {daftar.map(({ kontak, info }) => (
          <BirthdayCard
            key={kontak.id}
            kontak={kontak}
            info={info}
            onTekan={(k) => router.push(`/kontak/${k.id}`)}
            onTogglePengingat={tanganiTogglePengingat}
          />
        ))}
      </View>
    );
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

        <Text style={styles.judulBilah}>Birthday Reminder</Text>
        <View style={styles.penyeimbang} />
      </View>

      <ScrollView
        style={styles.gulir}
        contentContainerStyle={styles.kontenGulir}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pitaInfo}>
          <Ionicons
            name="notifications-outline"
            size={UKURAN_IKON.md}
            color={warna.utama}
          />
          <Text style={styles.teksPita}>
            Ketuk ikon lonceng pada kartu untuk mengaktifkan pengingat lokal H-1 sebelum ulang tahun.
          </Text>
        </View>

        {kelompok.semua.length === 0 ? (
          <EmptyState
            tipe="empty"
            ikon="gift-outline"
            judul="Belum ada tanggal lahir"
            pesan="Tambahkan tanggal lahir pada kontak agar pengingat ulang tahun muncul di sini."
            labelAksi="Lihat Kontak"
            onAksi={() => router.navigate('/(tabs)/contacts')}
          />
        ) : (
          <>
            {renderBagian('Ulang Tahun Hari Ini', kelompok.hariIni)}
            {renderBagian('Dalam 7 Hari Ke Depan', kelompok.tujuhHari)}
            {renderBagian('Ulang Tahun Mendatang', kelompok.mendatang)}
          </>
        )}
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
    pitaInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: JARAK.sm,
      backgroundColor: warna.utamaMuda,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: warna.utamaGaris,
      padding: JARAK.md,
      marginBottom: JARAK.lg,
    },
    teksPita: {
      flex: 1,
      fontSize: 12,
      lineHeight: 18,
      color: warna.teksSekunder,
    },
    bagian: {
      marginBottom: JARAK.lg,
    },
    kepalaBagian: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: JARAK.md,
    },
    judulBagian: {
      fontSize: 16,
      fontWeight: '700',
      color: warna.teks,
    },
    lencanaJumlah: {
      backgroundColor: warna.utamaMuda,
      borderRadius: RADIUS.penuh,
      paddingHorizontal: 10,
      paddingVertical: 2,
    },
    teksJumlah: {
      fontSize: 12,
      fontWeight: '700',
      color: warna.utama,
    },
  });
}

