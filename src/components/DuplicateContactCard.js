import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProfileImage from '@/components/ProfileImage';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { useTema } from '@/hooks/useRelasi';

/**
 * Menampilkan pasangan kontak yang berpotensi duplikat beserta alasan dan aksi
 * Lihat Detail, Abaikan, atau Gabungkan Kontak.
 */
export default function DuplicateContactCard({
  pasangan,
  onLihatDetail,
  onAbaikan,
  onGabungkan,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);
  const { kontakA, kontakB, alasan, kunciPasangan } = pasangan;

  const renderRingkasKontak = (kontak, labelUrutan) => (
    <Pressable
      onPress={() => onLihatDetail && onLihatDetail(kontak.id)}
      style={({ pressed }) => [
        styles.barisKontak,
        pressed && styles.barisTekan,
      ]}
    >
      <ProfileImage
        uri={kontak.image}
        firstName={kontak.firstName}
        lastName={kontak.lastName}
        ukuran="kecil"
      />
      <View style={styles.infoKontak}>
        <View style={styles.barisNama}>
          <Text style={styles.nama} numberOfLines={1}>
            {kontak.firstName} {kontak.lastName}
          </Text>
          <Text style={styles.labelUrutan}>{labelUrutan}</Text>
        </View>
        <Text style={styles.detail} numberOfLines={1}>
          {kontak.phone || 'Tanpa telepon'}
        </Text>
        <Text style={styles.detail} numberOfLines={1}>
          {kontak.email || 'Tanpa email'}
        </Text>
      </View>
      <Ionicons
        name="open-outline"
        size={UKURAN_IKON.sm}
        color={warna.teksRedup}
      />
    </Pressable>
  );

  return (
    <View style={styles.kartu}>
      <View style={styles.barisAlasan}>
        {alasan.map((item) => (
          <View key={item} style={styles.lencanaAlasan}>
            <Ionicons
              name="warning-outline"
              size={12}
              color={warna.peringatan}
            />
            <Text style={styles.teksAlasan}>{item}</Text>
          </View>
        ))}
      </View>

      {renderRingkasKontak(kontakA, 'Kontak A')}
      <View style={styles.pemisah} />
      {renderRingkasKontak(kontakB, 'Kontak B')}

      <View style={styles.barisAksi}>
        <Pressable
          onPress={() => onLihatDetail && onLihatDetail(kontakA.id)}
          style={[styles.tombol, styles.tombolSekunder]}
        >
          <Text style={styles.teksSekunder}>Lihat Detail</Text>
        </Pressable>

        <Pressable
          onPress={() => onAbaikan && onAbaikan(kunciPasangan)}
          style={[styles.tombol, styles.tombolSekunder]}
        >
          <Text style={styles.teksSekunder}>Abaikan</Text>
        </Pressable>

        <Pressable
          onPress={() => onGabungkan && onGabungkan(pasangan)}
          style={[styles.tombol, styles.tombolUtama]}
        >
          <Text style={styles.teksUtama}>Gabungkan</Text>
        </Pressable>
      </View>
    </View>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    kartu: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      marginBottom: JARAK.md,
      ...BAYANGAN.kartu,
    },
    barisAlasan: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: JARAK.md,
    },
    lencanaAlasan: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: warna.peringatanMuda,
      borderRadius: RADIUS.penuh,
      paddingHorizontal: 10,
      paddingVertical: 3,
    },
    teksAlasan: {
      fontSize: 11,
      fontWeight: '700',
      color: warna.peringatan,
    },
    barisKontak: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: JARAK.md,
      paddingVertical: JARAK.xs,
    },
    barisTekan: {
      opacity: 0.75,
    },
    infoKontak: {
      flex: 1,
      minWidth: 0,
    },
    barisNama: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: JARAK.sm,
      marginBottom: 2,
    },
    nama: {
      flex: 1,
      fontSize: 15,
      fontWeight: '700',
      color: warna.teks,
    },
    labelUrutan: {
      fontSize: 10,
      fontWeight: '700',
      color: warna.utama,
      backgroundColor: warna.utamaMuda,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: RADIUS.sm,
    },
    detail: {
      fontSize: 12,
      color: warna.teksRedup,
    },
    pemisah: {
      height: 1,
      backgroundColor: warna.permukaanLembut,
      marginVertical: JARAK.sm,
    },
    barisAksi: {
      flexDirection: 'row',
      gap: JARAK.sm,
      marginTop: JARAK.md,
    },
    tombol: {
      flex: 1,
      paddingVertical: 9,
      borderRadius: RADIUS.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tombolSekunder: {
      backgroundColor: warna.permukaanLembut,
      borderWidth: 1,
      borderColor: warna.garis,
    },
    tombolUtama: {
      backgroundColor: warna.utama,
    },
    teksSekunder: {
      fontSize: 12,
      fontWeight: '600',
      color: warna.teks,
    },
    teksUtama: {
      fontSize: 12,
      fontWeight: '700',
      color: warna.putih,
    },
  });
}

