import { useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import CategoryChip from '@/components/CategoryChip';
import ConfirmDialog from '@/components/ConfirmDialog';
import CustomButton from '@/components/CustomButton';
import ImportPreview from '@/components/ImportPreview';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { formatWaktuInteraksi } from '@/data/kontak';
import {
  buatDanBagikanBackup,
  validasiDanParseBackup,
} from '@/services/backupRestore';
import { eksporKontakCsv, eksporKontakVcf } from '@/services/exportKontak';
import {
  buatPratinjauImport,
  pilihDanBacaFileTeks,
  uraiCsvKontak,
  uraiVcfKontak,
} from '@/services/importKontak';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Halaman Data Management untuk Import CSV/VCF, Export CSV/VCF,
 * Backup JSON, dan Restore JSON dengan validasi keamanan penuh.
 */
export default function DataManagementScreen() {
  const router = useRouter();
  const {
    daftarKontak,
    riwayatInteraksi,
    infoBackupTerakhir,
    warna,
    imporKontakBatch,
    catatBackupTerakhir,
    pulihkanBackup,
  } = useRelasi();

  const styles = useMemo(() => buatGaya(warna), [warna]);

  const [cakupanEkspor, setCakupanEkspor] = useState('semua');
  const [sedangEkspor, setSedangEkspor] = useState(false);
  const [sedangBackup, setSedangBackup] = useState(false);

  const [namaFileImpor, setNamaFileImpor] = useState('');
  const [pratinjauImpor, setPratinjauImpor] = useState(null);

  const [backupTerpilih, setBackupTerpilih] = useState(null);
  const [tampilKonfirmasiReplace, setTampilKonfirmasiReplace] = useState(false);

  const kembali = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/settings');
    }
  };

  const tanganiImpor = async (format) => {
    try {
      const mimeTypes =
        format === 'csv'
          ? ['text/csv', 'text/comma-separated-values', 'application/csv', '*/*']
          : ['text/vcard', 'text/x-vcard', '*/*'];

      const berkas = await pilihDanBacaFileTeks(mimeTypes);
      if (!berkas) {
        return;
      }

      const hasilParse =
        format === 'csv'
          ? uraiCsvKontak(berkas.konten)
          : uraiVcfKontak(berkas.konten);

      if (hasilParse.pesanGalat) {
        Alert.alert('File Tidak Valid', hasilParse.pesanGalat);
        return;
      }

      const pratinjau = buatPratinjauImport(hasilParse, daftarKontak);
      setNamaFileImpor(berkas.nama);
      setPratinjauImpor(pratinjau);
    } catch (galat) {
      Alert.alert(
        'Gagal Membaca File',
        galat?.message || 'Tidak dapat membaca file yang dipilih.'
      );
    }
  };

  const selesaikanImpor = async (daftarMasuk) => {
    const jumlah = await imporKontakBatch(daftarMasuk);
    setPratinjauImpor(null);
    setNamaFileImpor('');
    Alert.alert('Import Selesai', `${jumlah} kontak berhasil ditambahkan.`);
  };

  const tanganiEkspor = async (format) => {
    const sumber =
      cakupanEkspor === 'favorit'
        ? daftarKontak.filter((k) => k.isFavorite)
        : daftarKontak;

    if (sumber.length === 0) {
      Alert.alert(
        'Tidak Ada Data',
        cakupanEkspor === 'favorit'
          ? 'Belum ada kontak favorit untuk diekspor.'
          : 'Daftar kontak kosong.'
      );
      return;
    }

    setSedangEkspor(true);
    try {
      if (format === 'csv') {
        await eksporKontakCsv(sumber, cakupanEkspor);
      } else {
        await eksporKontakVcf(sumber, cakupanEkspor);
      }
    } catch (galat) {
      Alert.alert(
        'Ekspor Gagal',
        galat?.message || 'Gagal membuat atau membagikan file ekspor.'
      );
    } finally {
      setSedangEkspor(false);
    }
  };

  const tanganiBuatBackup = async () => {
    setSedangBackup(true);
    try {
      const info = await buatDanBagikanBackup(daftarKontak, riwayatInteraksi);
      await catatBackupTerakhir(info);
    } catch (galat) {
      Alert.alert(
        'Backup Gagal',
        galat?.message || 'Gagal membuat file backup JSON.'
      );
    } finally {
      setSedangBackup(false);
    }
  };

  const tanganiPilihRestore = async () => {
    try {
      const berkas = await pilihDanBacaFileTeks(['application/json', '*/*']);
      if (!berkas) {
        return;
      }

      const backupValid = validasiDanParseBackup(berkas.konten);
      setBackupTerpilih({
        namaFile: berkas.nama,
        data: backupValid,
      });
    } catch (galat) {
      Alert.alert(
        'Backup Tidak Valid',
        galat?.message ||
          'File backup rusak atau format tidak sesuai. Data Anda tetap aman.'
      );
    }
  };

  const eksekusiRestore = async (mode) => {
    if (!backupTerpilih) {
      return;
    }
    try {
      const hasil = await pulihkanBackup(backupTerpilih.data, mode);
      setTampilKonfirmasiReplace(false);
      setBackupTerpilih(null);
      Alert.alert(
        'Restore Berhasil',
        mode === 'replace'
          ? `Seluruh data diganti dengan ${hasil.jumlahKontak} kontak dan ${hasil.jumlahInteraksi} riwayat interaksi.`
          : `Berhasil menggabungkan ${hasil.jumlahKontak} kontak baru dan ${hasil.jumlahInteraksi} riwayat interaksi baru.`
      );
    } catch (galat) {
      Alert.alert(
        'Restore Gagal',
        galat?.message || 'Gagal memulihkan backup. Data lama tetap aman.'
      );
    }
  };

  const jumlahFavorit = useMemo(
    () => daftarKontak.filter((k) => k.isFavorite).length,
    [daftarKontak]
  );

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

        <Text style={styles.judulBilah}>Data Management</Text>
        <View style={styles.penyeimbang} />
      </View>

      <ScrollView
        style={styles.gulir}
        contentContainerStyle={styles.kontenGulir}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.kartu}>
          <Text style={styles.judulKartu}>Import Kontak (CSV & VCF)</Text>
          <Text style={styles.subKartu}>
            Impor kontak dari file eksternal dengan pratinjau validasi dan deteksi duplikat sebelum disimpan.
          </Text>

          <View style={styles.barisTombol}>
            <View style={styles.kolomTombol}>
              <CustomButton
                judul="Import CSV"
                ikon="document-text-outline"
                onPress={() => tanganiImpor('csv')}
              />
            </View>
            <View style={styles.kolomTombol}>
              <CustomButton
                judul="Import VCF"
                ikon="card-outline"
                varian="sekunder"
                onPress={() => tanganiImpor('vcf')}
              />
            </View>
          </View>
        </View>

        <View style={styles.kartu}>
          <Text style={styles.judulKartu}>Export Kontak (CSV & VCF)</Text>
          <Text style={styles.subKartu}>
            Buat file CSV atau vCard standar dan bagikan langsung melalui menu Share perangkat.
          </Text>

          <View style={styles.barisChip}>
            <CategoryChip
              label={`Semua Kontak (${daftarKontak.length})`}
              aktif={cakupanEkspor === 'semua'}
              varian="solid"
              onPress={() => setCakupanEkspor('semua')}
            />
            <CategoryChip
              label={`Hanya Favorit (${jumlahFavorit})`}
              aktif={cakupanEkspor === 'favorit'}
              varian="solid"
              onPress={() => setCakupanEkspor('favorit')}
            />
          </View>

          <View style={styles.barisTombol}>
            <View style={styles.kolomTombol}>
              <CustomButton
                judul="Export CSV"
                ikon="share-outline"
                sedangMemuat={sedangEkspor}
                onPress={() => tanganiEkspor('csv')}
              />
            </View>
            <View style={styles.kolomTombol}>
              <CustomButton
                judul="Export VCF"
                ikon="share-social-outline"
                varian="sekunder"
                sedangMemuat={sedangEkspor}
                onPress={() => tanganiEkspor('vcf')}
              />
            </View>
          </View>
        </View>

        <View style={styles.kartu}>
          <Text style={styles.judulKartu}>Backup & Restore (JSON)</Text>
          <Text style={styles.subKartu}>
            Cadangkan seluruh kontak, foto URL, kategori, favorit, catatan, ulang tahun, dan riwayat interaksi dalam satu file JSON.
          </Text>

          <View style={styles.kotakStatusBackup}>
            <Text style={styles.teksStatusBackup}>
              Kontak saat ini: {daftarKontak.length} • Riwayat interaksi:{' '}
              {riwayatInteraksi.length}
            </Text>
            <Text style={styles.teksTanggalBackup}>
              {infoBackupTerakhir
                ? `Backup terakhir: ${formatWaktuInteraksi(infoBackupTerakhir.createdAt)} (${infoBackupTerakhir.jumlahKontak} kontak)`
                : 'Belum ada backup yang dibuat pada perangkat ini'}
            </Text>
          </View>

          <View style={styles.grupTombolVertikal}>
            <CustomButton
              judul="Create & Share Backup"
              ikon="cloud-upload-outline"
              sedangMemuat={sedangBackup}
              onPress={tanganiBuatBackup}
            />
            <CustomButton
              judul="Restore Backup JSON"
              ikon="cloud-download-outline"
              varian="sekunder"
              onPress={tanganiPilihRestore}
            />
          </View>
        </View>
      </ScrollView>

      <ImportPreview
        tampil={Boolean(pratinjauImpor)}
        namaFile={namaFileImpor}
        pratinjau={pratinjauImpor}
        onImportSemua={() => selesaikanImpor(pratinjauImpor.kontakValid)}
        onLewatiDuplikat={() => selesaikanImpor(pratinjauImpor.kontakUnik)}
        onBatal={() => {
          setPratinjauImpor(null);
          setNamaFileImpor('');
        }}
      />

      <Modal
        visible={Boolean(backupTerpilih)}
        transparent
        animationType="slide"
        onRequestClose={() => setBackupTerpilih(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.judulSheet}>Pratinjau Restore Backup</Text>
            {backupTerpilih ? (
              <>
                <Text style={styles.subSheet} numberOfLines={1}>
                  File: {backupTerpilih.namaFile}
                </Text>

                <View style={styles.kotakStatusBackup}>
                  <Text style={styles.teksStatusBackup}>
                    Versi Skema: v{backupTerpilih.data.backupVersion}
                  </Text>
                  <Text style={styles.teksStatusBackup}>
                    Tanggal Backup:{' '}
                    {formatWaktuInteraksi(backupTerpilih.data.createdAt)}
                  </Text>
                  <Text style={styles.teksStatusBackup}>
                    Jumlah Kontak: {backupTerpilih.data.contacts.length}
                  </Text>
                  <Text style={styles.teksStatusBackup}>
                    Riwayat Interaksi:{' '}
                    {backupTerpilih.data.interactionHistory.length}
                  </Text>
                </View>

                <View style={styles.grupTombolVertikal}>
                  <CustomButton
                    judul="Merge With Existing Data"
                    ikon="git-merge-outline"
                    onPress={() => eksekusiRestore('merge')}
                  />
                  <CustomButton
                    judul="Replace Existing Data"
                    ikon="refresh-circle-outline"
                    varian="bahaya"
                    onPress={() => setTampilKonfirmasiReplace(true)}
                  />
                  <CustomButton
                    judul="Cancel"
                    varian="sekunder"
                    onPress={() => setBackupTerpilih(null)}
                  />
                </View>
              </>
            ) : null}
          </View>
        </View>
      </Modal>

      <ConfirmDialog
        tampil={tampilKonfirmasiReplace}
        judul="Ganti Seluruh Data?"
        pesan="Seluruh kontak dan riwayat interaksi saat ini akan diganti dengan isi file backup. Pastikan Anda yakin sebelum melanjutkan."
        labelKonfirmasi="Ya, Ganti Semua"
        labelBatal="Batal"
        varian="bahaya"
        onKonfirmasi={() => eksekusiRestore('replace')}
        onBatal={() => setTampilKonfirmasiReplace(false)}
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
    kartu: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      marginBottom: JARAK.lg,
      ...BAYANGAN.kartu,
    },
    judulKartu: {
      fontSize: 16,
      fontWeight: '700',
      color: warna.teks,
      marginBottom: JARAK.xs,
    },
    subKartu: {
      fontSize: 13,
      lineHeight: 19,
      color: warna.teksRedup,
      marginBottom: JARAK.md,
    },
    barisChip: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: JARAK.sm,
      marginBottom: JARAK.md,
    },
    barisTombol: {
      flexDirection: 'row',
      gap: JARAK.sm,
    },
    kolomTombol: {
      flex: 1,
    },
    kotakStatusBackup: {
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.md,
      marginBottom: JARAK.md,
      gap: 4,
    },
    teksStatusBackup: {
      fontSize: 13,
      fontWeight: '600',
      color: warna.teks,
    },
    teksTanggalBackup: {
      fontSize: 12,
      color: warna.teksRedup,
    },
    grupTombolVertikal: {
      gap: JARAK.sm,
    },
    overlay: {
      flex: 1,
      backgroundColor: warna.overlay,
      justifyContent: 'flex-end',
    },
    sheet: {
      backgroundColor: warna.kartu,
      borderTopLeftRadius: RADIUS.xl,
      borderTopRightRadius: RADIUS.xl,
      borderTopWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.xl,
      ...BAYANGAN.kartu,
    },
    judulSheet: {
      fontSize: 18,
      fontWeight: '800',
      color: warna.teks,
      marginBottom: 4,
    },
    subSheet: {
      fontSize: 12,
      color: warna.teksRedup,
      marginBottom: JARAK.md,
    },
  });
}

