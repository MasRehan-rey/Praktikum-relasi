import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProfileImage from '@/components/ProfileImage';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { formatTanggalLahir } from '@/data/kontak';
import { useTema } from '@/hooks/useRelasi';

/**
 * Kartu kontak khusus halaman Birthday Reminder yang menampilkan foto,
 * tanggal lahir, sisa hari menuju ulang tahun, dan tombol pengingat.
 */
export default function BirthdayCard({
  kontak,
  info,
  onTekan,
  onTogglePengingat,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const labelHari = info.adalahHariIni
    ? 'Hari Ini 🎉'
    : info.hariTersisa === 1
    ? 'Besok'
    : `${info.hariTersisa} hari lagi`;

  return (
    <Pressable
      onPress={() => onTekan && onTekan(kontak)}
      style={({ pressed }) => [styles.kartu, pressed && styles.kartuTekan]}
    >
      <ProfileImage
        uri={kontak.image}
        firstName={kontak.firstName}
        lastName={kontak.lastName}
        ukuran="sedang"
      />

      <View style={styles.info}>
        <Text style={styles.nama} numberOfLines={1}>
          {kontak.firstName} {kontak.lastName}
        </Text>
        <Text style={styles.tanggal}>
          {formatTanggalLahir(kontak.birthday)} • Usia ke-{info.usiaBerikutnya}
        </Text>

        <View
          style={[
            styles.lencanaHari,
            info.adalahHariIni
              ? styles.lencanaHariIni
              : info.adalahMingguIni
              ? styles.lencanaMingguIni
              : styles.lencanaMendatang,
          ]}
        >
          <Ionicons
            name="gift-outline"
            size={UKURAN_IKON.xs}
            color={
              info.adalahHariIni
                ? warna.favorit
                : info.adalahMingguIni
                ? warna.peringatan
                : warna.utama
            }
          />
          <Text
            style={[
              styles.teksHari,
              info.adalahHariIni
                ? styles.teksHariIni
                : info.adalahMingguIni
                ? styles.teksMingguIni
                : styles.teksMendatang,
            ]}
          >
            {labelHari}
          </Text>
        </View>
      </View>

      {onTogglePengingat ? (
        <Pressable
          onPress={(e) => {
            e?.stopPropagation?.();
            onTogglePengingat(kontak.id);
          }}
          hitSlop={10}
          style={[
            styles.tombolPengingat,
            kontak.birthdayReminderEnabled && styles.tombolPengingatAktif,
          ]}
        >
          <Ionicons
            name={
              kontak.birthdayReminderEnabled
                ? 'notifications'
                : 'notifications-off-outline'
            }
            size={UKURAN_IKON.md}
            color={
              kontak.birthdayReminderEnabled ? warna.utama : warna.teksRedup
            }
          />
        </Pressable>
      ) : null}
    </Pressable>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    kartu: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: 14,
      marginBottom: JARAK.md,
      gap: 14,
      ...BAYANGAN.kartu,
    },
    kartuTekan: {
      backgroundColor: warna.kartuTekan,
      borderColor: warna.utamaGaris,
    },
    info: {
      flex: 1,
      minWidth: 0,
    },
    nama: {
      fontSize: 16,
      fontWeight: '700',
      color: warna.teks,
      marginBottom: 2,
    },
    tanggal: {
      fontSize: 12,
      color: warna.teksRedup,
      marginBottom: 6,
    },
    lencanaHari: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      borderRadius: RADIUS.penuh,
      paddingHorizontal: 10,
      paddingVertical: 3,
    },
    lencanaHariIni: {
      backgroundColor: warna.favoritMuda,
    },
    lencanaMingguIni: {
      backgroundColor: warna.peringatanMuda,
    },
    lencanaMendatang: {
      backgroundColor: warna.utamaMuda,
    },
    teksHari: {
      fontSize: 11,
      fontWeight: '700',
    },
    teksHariIni: {
      color: warna.favorit,
    },
    teksMingguIni: {
      color: warna.peringatan,
    },
    teksMendatang: {
      color: warna.utama,
    },
    tombolPengingat: {
      width: 38,
      height: 38,
      borderRadius: RADIUS.penuh,
      backgroundColor: warna.permukaanLembut,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tombolPengingatAktif: {
      backgroundColor: warna.utamaMuda,
    },
  });
}

