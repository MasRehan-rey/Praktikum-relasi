import { useMemo } from 'react';
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '@/components/CustomButton';
import { BAYANGAN, JARAK, RADIUS } from '@/constants/warna';
import { useTema } from '@/hooks/useRelasi';

/**
 * Menampilkan ringkasan pratinjau file CSV / VCF sebelum kontak benar-benar disimpan.
 */
export default function ImportPreview({
  tampil,
  namaFile,
  pratinjau,
  onImportSemua,
  onLewatiDuplikat,
  onBatal,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  if (!pratinjau) {
    return null;
  }

  return (
    <Modal
      visible={tampil}
      transparent
      animationType="slide"
      onRequestClose={onBatal}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.judul}>Pratinjau Import Kontak</Text>
          <Text style={styles.subjudul} numberOfLines={1}>
            Sumber file: {namaFile}
          </Text>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.kartuRingkas}>
              <View style={styles.barisAngka}>
                <Text style={styles.labelAngka}>Total Kontak Ditemukan</Text>
                <Text style={styles.nilaiAngka}>{pratinjau.totalDitemukan}</Text>
              </View>
              <View style={styles.barisAngka}>
                <Text style={styles.labelAngka}>Kontak Valid</Text>
                <Text style={[styles.nilaiAngka, styles.nilaiSukses]}>
                  {pratinjau.kontakValid.length}
                </Text>
              </View>
              <View style={styles.barisAngka}>
                <Text style={styles.labelAngka}>Kontak Tidak Valid</Text>
                <Text style={[styles.nilaiAngka, styles.nilaiBahaya]}>
                  {pratinjau.kontakTidakValid.length}
                </Text>
              </View>
              <View style={styles.barisAngka}>
                <Text style={styles.labelAngka}>Kemungkinan Duplikat</Text>
                <Text style={[styles.nilaiAngka, styles.nilaiPeringatan]}>
                  {pratinjau.kemungkinanDuplikat.length}
                </Text>
              </View>
              <View style={[styles.barisAngka, styles.barisTanpaGaris]}>
                <Text style={styles.labelAngka}>Kontak Baru Siap Ditambah</Text>
                <Text style={[styles.nilaiAngka, styles.nilaiUtama]}>
                  {pratinjau.kontakUnik.length}
                </Text>
              </View>
            </View>

            {pratinjau.kontakTidakValid.length > 0 ? (
              <View style={styles.kartuInfo}>
                <Text style={styles.judulKartuInfo}>
                  Laporan Data Tidak Valid
                </Text>
                {pratinjau.kontakTidakValid.slice(0, 5).map((item) => (
                  <Text key={`${item.baris}-${item.nama}`} style={styles.teksGalat}>
                    • Baris {item.baris} ({item.nama}): {item.alasan}
                  </Text>
                ))}
                {pratinjau.kontakTidakValid.length > 5 ? (
                  <Text style={styles.teksTambahan}>
                    +{pratinjau.kontakTidakValid.length - 5} baris tidak valid lainnya
                  </Text>
                ) : null}
              </View>
            ) : null}

            {pratinjau.kontakUnik.length > 0 ? (
              <View style={styles.kartuInfo}>
                <Text style={styles.judulKartuInfo}>
                  Contoh Kontak yang Akan Ditambahkan
                </Text>
                {pratinjau.kontakUnik.slice(0, 4).map((k) => (
                  <Text key={k.id} style={styles.teksPratinjau}>
                    • {k.firstName} {k.lastName} ({k.email})
                  </Text>
                ))}
              </View>
            ) : null}

            <View style={styles.grupTombol}>
              {pratinjau.kontakUnik.length > 0 ? (
                <CustomButton
                  judul={`Lewati Duplikat (${pratinjau.kontakUnik.length} Kontak)`}
                  ikon="checkmark-done-outline"
                  onPress={onLewatiDuplikat}
                />
              ) : null}
              {pratinjau.kontakValid.length > 0 ? (
                <CustomButton
                  judul={`Import Semua Valid (${pratinjau.kontakValid.length} Kontak)`}
                  ikon="download-outline"
                  varian={pratinjau.kontakUnik.length > 0 ? 'sekunder' : 'utama'}
                  onPress={onImportSemua}
                />
              ) : null}
              <CustomButton
                judul="Batalkan Import"
                varian="bahaya"
                onPress={onBatal}
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: warna.overlay,
      justifyContent: 'flex-end',
    },
    sheet: {
      maxHeight: '88%',
      backgroundColor: warna.kartu,
      borderTopLeftRadius: RADIUS.xl,
      borderTopRightRadius: RADIUS.xl,
      borderTopWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.xl,
      ...BAYANGAN.kartu,
    },
    judul: {
      fontSize: 19,
      fontWeight: '800',
      color: warna.teks,
    },
    subjudul: {
      fontSize: 12,
      color: warna.teksRedup,
      marginTop: 2,
      marginBottom: JARAK.lg,
    },
    kartuRingkas: {
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: warna.garis,
      paddingHorizontal: JARAK.md,
      marginBottom: JARAK.md,
    },
    barisAngka: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: warna.garis,
    },
    barisTanpaGaris: {
      borderBottomWidth: 0,
    },
    labelAngka: {
      fontSize: 13,
      color: warna.teksSekunder,
      fontWeight: '500',
    },
    nilaiAngka: {
      fontSize: 15,
      fontWeight: '800',
      color: warna.teks,
    },
    nilaiSukses: {
      color: warna.sukses,
    },
    nilaiBahaya: {
      color: warna.bahaya,
    },
    nilaiPeringatan: {
      color: warna.peringatan,
    },
    nilaiUtama: {
      color: warna.utama,
    },
    kartuInfo: {
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.md,
      marginBottom: JARAK.md,
    },
    judulKartuInfo: {
      fontSize: 13,
      fontWeight: '700',
      color: warna.teks,
      marginBottom: 6,
    },
    teksGalat: {
      fontSize: 12,
      color: warna.bahaya,
      marginBottom: 4,
      lineHeight: 18,
    },
    teksTambahan: {
      fontSize: 11,
      color: warna.teksRedup,
      marginTop: 2,
    },
    teksPratinjau: {
      fontSize: 12,
      color: warna.teksSekunder,
      marginBottom: 3,
    },
    grupTombol: {
      gap: JARAK.sm,
      marginTop: JARAK.sm,
      paddingBottom: JARAK.sm,
    },
  });
}

