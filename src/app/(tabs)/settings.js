import { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ConfirmDialog from '@/components/ConfirmDialog';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Halaman pengaturan untuk mengganti tema Light/Dark, mereset data kontak,
 * serta melihat informasi aplikasi Relasi.
 */
export default function SettingsScreen() {
  const router = useRouter();
  const {
    daftarKontak,
    riwayatInteraksi,
    adalahGelap,
    warna,
    toggleTema,
    resetKeDataAwal,
  } = useRelasi();

  const [tampilDialogReset, setTampilDialogReset] = useState(false);
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const konfirmasiReset = async () => {
    setTampilDialogReset(false);
    await resetKeDataAwal();
    Alert.alert(
      'Data Dipulihkan',
      'Daftar kontak berhasil dikembalikan ke 30 data awal.'
    );
  };

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.gulir}
        contentContainerStyle={styles.kontenGulir}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.kepala}>
          <Text style={styles.judul}>Settings</Text>
          <Text style={styles.subjudul}>
            Preferensi tampilan, penyimpanan lokal, dan informasi aplikasi
          </Text>
        </View>

        <View style={styles.kartu}>
          <Text style={styles.judulBagian}>Tampilan</Text>

          <View style={styles.barisPengaturan}>
            <View style={styles.lingkaranIkon}>
              <Ionicons
                name={adalahGelap ? 'moon' : 'sunny-outline'}
                size={UKURAN_IKON.md}
                color={warna.utama}
              />
            </View>
            <View style={styles.infoBaris}>
              <Text style={styles.judulBaris}>Dark Mode</Text>
              <Text style={styles.subjudulBaris}>
                {adalahGelap
                  ? 'Tema gelap aktif dan tersimpan otomatis'
                  : 'Tema terang aktif dan tersimpan otomatis'}
              </Text>
            </View>
            <Switch
              value={adalahGelap}
              onValueChange={toggleTema}
              trackColor={{ false: warna.garis, true: warna.utama }}
              thumbColor={warna.putih}
            />
          </View>
        </View>

        <View style={styles.kartu}>
          <Text style={styles.judulBagian}>Smart Contacts & Data Management</Text>

          <Pressable
            onPress={() => router.push('/pengelola-data')}
            style={({ pressed }) => [
              styles.barisPengaturan,
              styles.barisBergaris,
              pressed && styles.barisTekan,
            ]}
          >
            <View style={styles.lingkaranIkon}>
              <Ionicons
                name="folder-open-outline"
                size={UKURAN_IKON.md}
                color={warna.utama}
              />
            </View>
            <View style={styles.infoBaris}>
              <Text style={styles.judulBaris}>Data Management</Text>
              <Text style={styles.subjudulBaris}>
                Import & Export CSV/VCF, Backup & Restore JSON
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={UKURAN_IKON.sm}
              color={warna.teksRedup}
            />
          </Pressable>

          <Pressable
            onPress={() => router.push('/duplikat')}
            style={({ pressed }) => [
              styles.barisPengaturan,
              styles.barisBergaris,
              pressed && styles.barisTekan,
            ]}
          >
            <View style={styles.lingkaranIkon}>
              <Ionicons
                name="git-merge-outline"
                size={UKURAN_IKON.md}
                color={warna.utama}
              />
            </View>
            <View style={styles.infoBaris}>
              <Text style={styles.judulBaris}>Deteksi Kontak Duplikat</Text>
              <Text style={styles.subjudulBaris}>
                Cari, abaikan, atau gabungkan kontak ganda dengan aman
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={UKURAN_IKON.sm}
              color={warna.teksRedup}
            />
          </Pressable>

          <Pressable
            onPress={() => router.push('/ulang-tahun')}
            style={({ pressed }) => [
              styles.barisPengaturan,
              pressed && styles.barisTekan,
            ]}
          >
            <View style={styles.lingkaranIkon}>
              <Ionicons
                name="gift-outline"
                size={UKURAN_IKON.md}
                color={warna.utama}
              />
            </View>
            <View style={styles.infoBaris}>
              <Text style={styles.judulBaris}>Birthday Reminder</Text>
              <Text style={styles.subjudulBaris}>
                Lihat jadwal ulang tahun & kelola notifikasi H-1
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={UKURAN_IKON.sm}
              color={warna.teksRedup}
            />
          </Pressable>
        </View>

        <View style={styles.kartu}>
          <Text style={styles.judulBagian}>Penyimpanan & Data</Text>

          <View style={[styles.barisPengaturan, styles.barisBergaris]}>
            <View style={styles.lingkaranIkon}>
              <Ionicons
                name="save-outline"
                size={UKURAN_IKON.md}
                color={warna.utama}
              />
            </View>
            <View style={styles.infoBaris}>
              <Text style={styles.judulBaris}>Penyimpanan Permanen Lokal</Text>
              <Text style={styles.subjudulBaris}>
                {daftarKontak.length} kontak & {riwayatInteraksi.length} riwayat interaksi tersimpan di AsyncStorage
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => setTampilDialogReset(true)}
            style={({ pressed }) => [
              styles.barisPengaturan,
              pressed && styles.barisTekan,
            ]}
          >
            <View style={[styles.lingkaranIkon, styles.lingkaranBahaya]}>
              <Ionicons
                name="refresh-outline"
                size={UKURAN_IKON.md}
                color={warna.bahaya}
              />
            </View>
            <View style={styles.infoBaris}>
              <Text style={[styles.judulBaris, styles.teksBahaya]}>
                Reset Data Kontak Awal
              </Text>
              <Text style={styles.subjudulBaris}>
                Kembalikan daftar ke 30 kontak bawaan aplikasi
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={UKURAN_IKON.sm}
              color={warna.teksRedup}
            />
          </Pressable>
        </View>

        <View style={styles.kartu}>
          <Text style={styles.judulBagian}>Tentang Aplikasi</Text>

          <View style={[styles.barisPengaturan, styles.barisBergaris]}>
            <View style={styles.lingkaranIkon}>
              <Ionicons
                name="information-circle-outline"
                size={UKURAN_IKON.md}
                color={warna.utama}
              />
            </View>
            <View style={styles.infoBaris}>
              <Text style={styles.judulBaris}>
                Relasi – Contact Management App
              </Text>
              <Text style={styles.subjudulBaris}>
                React Native • Expo SDK 58 • Expo Router
              </Text>
            </View>
          </View>

          <View style={styles.barisPengaturan}>
            <View style={styles.lingkaranIkon}>
              <Ionicons
                name="images-outline"
                size={UKURAN_IKON.md}
                color={warna.utama}
              />
            </View>
            <View style={styles.infoBaris}>
              <Text style={styles.judulBaris}>Sumber Foto Portrait</Text>
              <Text style={styles.subjudulBaris}>
                Foto manusia sungguhan dari randomuser.me
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <ConfirmDialog
        tampil={tampilDialogReset}
        judul="Reset Data Kontak?"
        pesan="Seluruh perubahan, tambahan, dan kontak yang dihapus akan dikembalikan ke 30 kontak awal."
        labelKonfirmasi="Reset Data"
        labelBatal="Batal"
        varian="bahaya"
        onKonfirmasi={konfirmasiReset}
        onBatal={() => setTampilDialogReset(false)}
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
    kartu: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      marginBottom: JARAK.lg,
      ...BAYANGAN.kartu,
    },
    judulBagian: {
      fontSize: 12,
      fontWeight: '700',
      color: warna.teksRedup,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
      marginBottom: JARAK.sm,
    },
    barisPengaturan: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: JARAK.md,
      gap: JARAK.md,
    },
    barisBergaris: {
      borderBottomWidth: 1,
      borderBottomColor: warna.permukaanLembut,
    },
    barisTekan: {
      opacity: 0.75,
    },
    lingkaranIkon: {
      width: 40,
      height: 40,
      borderRadius: RADIUS.md,
      backgroundColor: warna.utamaMuda,
      alignItems: 'center',
      justifyContent: 'center',
    },
    lingkaranBahaya: {
      backgroundColor: warna.bahayaMuda,
    },
    infoBaris: {
      flex: 1,
      minWidth: 0,
    },
    judulBaris: {
      fontSize: 14,
      fontWeight: '700',
      color: warna.teks,
      marginBottom: 2,
    },
    teksBahaya: {
      color: warna.bahaya,
    },
    subjudulBaris: {
      fontSize: 12,
      lineHeight: 17,
      color: warna.teksRedup,
    },
  });
}

