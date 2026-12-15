import { useMemo } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { useTema } from '@/hooks/useRelasi';

/**
 * Dialog konfirmasi modal reusable untuk aksi sensitif seperti hapus kontak atau reset data.
 */
export default function ConfirmDialog({
  tampil,
  judul,
  pesan,
  labelKonfirmasi = 'Ya, Lanjutkan',
  labelBatal = 'Batal',
  varian = 'bahaya',
  onKonfirmasi,
  onBatal,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const adalahBahaya = varian === 'bahaya';

  return (
    <Modal
      visible={tampil}
      transparent
      animationType="fade"
      onRequestClose={onBatal}
    >
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <View
            style={[
              styles.lingkaranIkon,
              adalahBahaya ? styles.ikonBahaya : styles.ikonUtama,
            ]}
          >
            <Ionicons
              name={adalahBahaya ? 'trash-outline' : 'help-circle-outline'}
              size={UKURAN_IKON.lg}
              color={adalahBahaya ? warna.bahaya : warna.utama}
            />
          </View>

          <Text style={styles.judul}>{judul}</Text>
          <Text style={styles.pesan}>{pesan}</Text>

          <View style={styles.barisTombol}>
            <Pressable
              onPress={onBatal}
              style={({ pressed }) => [
                styles.tombol,
                styles.tombolBatal,
                pressed && styles.tombolTekan,
              ]}
            >
              <Text style={styles.teksBatal}>{labelBatal}</Text>
            </Pressable>

            <Pressable
              onPress={onKonfirmasi}
              style={({ pressed }) => [
                styles.tombol,
                adalahBahaya ? styles.tombolBahaya : styles.tombolUtama,
                pressed && styles.tombolTekan,
              ]}
            >
              <Text style={styles.teksKonfirmasi}>{labelKonfirmasi}</Text>
            </Pressable>
          </View>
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
      alignItems: 'center',
      justifyContent: 'center',
      padding: JARAK.xl,
    },
    dialog: {
      width: '100%',
      maxWidth: 340,
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.xl,
      alignItems: 'center',
      ...BAYANGAN.kartu,
    },
    lingkaranIkon: {
      width: 52,
      height: 52,
      borderRadius: RADIUS.penuh,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: JARAK.md,
    },
    ikonBahaya: {
      backgroundColor: warna.bahayaMuda,
    },
    ikonUtama: {
      backgroundColor: warna.utamaMuda,
    },
    judul: {
      fontSize: 18,
      fontWeight: '700',
      color: warna.teks,
      textAlign: 'center',
      marginBottom: JARAK.xs,
    },
    pesan: {
      fontSize: 13,
      lineHeight: 20,
      color: warna.teksRedup,
      textAlign: 'center',
      marginBottom: JARAK.xl,
    },
    barisTombol: {
      flexDirection: 'row',
      gap: JARAK.md,
      width: '100%',
    },
    tombol: {
      flex: 1,
      paddingVertical: 11,
      borderRadius: RADIUS.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tombolBatal: {
      backgroundColor: warna.permukaanLembut,
      borderWidth: 1,
      borderColor: warna.garis,
    },
    tombolBahaya: {
      backgroundColor: warna.bahaya,
    },
    tombolUtama: {
      backgroundColor: warna.utama,
    },
    tombolTekan: {
      opacity: 0.85,
    },
    teksBatal: {
      fontSize: 13,
      fontWeight: '600',
      color: warna.teks,
    },
    teksKonfirmasi: {
      fontSize: 13,
      fontWeight: '700',
      color: warna.putih,
    },
  });
}

