import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  JARAK,
  JENIS_INTERAKSI,
  RADIUS,
  UKURAN_IKON,
} from '@/constants/warna';
import { formatWaktuInteraksi } from '@/data/kontak';
import { useTema } from '@/hooks/useRelasi';

function ambilIkonInteraksi(type) {
  const ditemukan = JENIS_INTERAKSI.find((j) => j.nilai === type);
  return ditemukan ? ditemukan.ikon : 'ellipsis-horizontal-circle-outline';
}

/**
 * Menampilkan daftar riwayat interaksi kontak dalam bentuk timeline berurutan dari terbaru.
 */
export default function InteractionTimeline({
  riwayat = [],
  onEdit,
  onHapus,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  if (!riwayat || riwayat.length === 0) {
    return (
      <View style={styles.wadahKosong}>
        <Ionicons
          name="time-outline"
          size={UKURAN_IKON.lg}
          color={warna.teksRedup}
        />
        <Text style={styles.teksKosong}>
          Belum ada riwayat interaksi tercatat untuk kontak ini.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.wadah}>
      {riwayat.map((item, indeks) => {
        const terakhir = indeks === riwayat.length - 1;
        const namaIkon = ambilIkonInteraksi(item.type);

        return (
          <View key={item.id} style={styles.barisTimeline}>
            <View style={styles.kolomJalur}>
              <View style={styles.simpulIkon}>
                <Ionicons
                  name={namaIkon}
                  size={UKURAN_IKON.sm}
                  color={warna.utama}
                />
              </View>
              {!terakhir ? <View style={styles.garisPenghubung} /> : null}
            </View>

            <View
              style={[
                styles.kartuItem,
                !terakhir && styles.kartuItemBerjarak,
              ]}
            >
              <View style={styles.barisAtasItem}>
                <View style={styles.lencanaJenis}>
                  <Text style={styles.teksJenis}>{item.type}</Text>
                </View>

                <View style={styles.aksiItem}>
                  {onEdit ? (
                    <Pressable
                      onPress={() => onEdit(item)}
                      hitSlop={8}
                      style={styles.tombolIkonKecil}
                    >
                      <Ionicons
                        name="create-outline"
                        size={UKURAN_IKON.sm}
                        color={warna.teksSekunder}
                      />
                    </Pressable>
                  ) : null}
                  {onHapus ? (
                    <Pressable
                      onPress={() => onHapus(item)}
                      hitSlop={8}
                      style={styles.tombolIkonKecil}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={UKURAN_IKON.sm}
                        color={warna.bahaya}
                      />
                    </Pressable>
                  ) : null}
                </View>
              </View>

              <Text style={styles.judulItem}>{item.title}</Text>
              <Text style={styles.waktuItem}>
                {formatWaktuInteraksi(item.dateTime)}
              </Text>
              {item.notes ? (
                <Text style={styles.catatanItem}>{item.notes}</Text>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    wadah: {
      paddingTop: JARAK.xs,
    },
    wadahKosong: {
      alignItems: 'center',
      paddingVertical: JARAK.lg,
      gap: JARAK.sm,
    },
    teksKosong: {
      fontSize: 13,
      color: warna.teksRedup,
      textAlign: 'center',
    },
    barisTimeline: {
      flexDirection: 'row',
      alignItems: 'stretch',
    },
    kolomJalur: {
      width: 36,
      alignItems: 'center',
      marginRight: JARAK.sm,
    },
    simpulIkon: {
      width: 32,
      height: 32,
      borderRadius: RADIUS.penuh,
      backgroundColor: warna.utamaMuda,
      borderWidth: 1,
      borderColor: warna.utamaGaris,
      alignItems: 'center',
      justifyContent: 'center',
    },
    garisPenghubung: {
      flex: 1,
      width: 2,
      backgroundColor: warna.garis,
      marginVertical: 4,
    },
    kartuItem: {
      flex: 1,
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.md,
    },
    kartuItemBerjarak: {
      marginBottom: JARAK.md,
    },
    barisAtasItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 6,
    },
    lencanaJenis: {
      backgroundColor: warna.utamaMuda,
      borderRadius: RADIUS.sm,
      paddingHorizontal: 8,
      paddingVertical: 2,
    },
    teksJenis: {
      fontSize: 11,
      fontWeight: '700',
      color: warna.utama,
    },
    aksiItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: JARAK.sm,
    },
    tombolIkonKecil: {
      padding: 2,
    },
    judulItem: {
      fontSize: 14,
      fontWeight: '700',
      color: warna.teks,
      marginBottom: 2,
    },
    waktuItem: {
      fontSize: 11,
      fontWeight: '500',
      color: warna.teksRedup,
      marginBottom: 4,
    },
    catatanItem: {
      fontSize: 13,
      lineHeight: 19,
      color: warna.teksSekunder,
      marginTop: 2,
    },
  });
}

