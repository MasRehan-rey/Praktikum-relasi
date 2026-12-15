import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProfileImage from '@/components/ProfileImage';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { normalisasiKontak } from '@/data/kontak';
import { useTema } from '@/hooks/useRelasi';

/**
 * Kartu kontak modern yang menampilkan foto profil lingkaran, nama lengkap,
 * jabatan, nama perusahaan, kota, dan tombol favorit.
 */
export default function ContactCard({ kontak, onTekan, onToggleFavorit }) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);
  const data = normalisasiKontak(kontak);

  return (
    <Pressable
      onPress={() => onTekan && onTekan(data)}
      style={({ pressed }) => [styles.kartu, pressed && styles.kartuTekan]}
    >
      <View style={styles.wadahAvatar}>
        <ProfileImage
          uri={data.image}
          firstName={data.firstName}
          lastName={data.lastName}
          ukuran="sedang"
        />
      </View>

      <View style={styles.wadahInfo}>
        <Text style={styles.nama} numberOfLines={1} ellipsizeMode="tail">
          {data.firstName} {data.lastName}
        </Text>

        <View style={styles.lencanaJabatan}>
          <Text style={styles.jabatan} numberOfLines={1} ellipsizeMode="tail">
            {data.company.title}
          </Text>
        </View>

        <Text style={styles.perusahaan} numberOfLines={1} ellipsizeMode="tail">
          {data.company.name}
        </Text>

        <View style={styles.barisBawah}>
          <View style={styles.barisLokasi}>
            <Ionicons
              name="location-outline"
              size={UKURAN_IKON.xs}
              color={warna.utama}
            />
            <Text style={styles.kota} numberOfLines={1} ellipsizeMode="tail">
              {data.address.city}
            </Text>
          </View>

          <View style={styles.lencanaKategori}>
            <Text style={styles.teksKategori}>{data.category}</Text>
          </View>
        </View>
      </View>

      {onToggleFavorit ? (
        <Pressable
          onPress={(e) => {
            e?.stopPropagation?.();
            onToggleFavorit(data.id);
          }}
          hitSlop={10}
          style={({ pressed }) => [
            styles.tombolFavorit,
            data.isFavorite && styles.tombolFavoritAktif,
            pressed && styles.tombolFavoritTekan,
          ]}
        >
          <Ionicons
            name={data.isFavorite ? 'heart' : 'heart-outline'}
            size={UKURAN_IKON.md}
            color={data.isFavorite ? warna.favorit : warna.teksRedup}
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
      padding: 14,
      marginBottom: JARAK.md,
      borderWidth: 1,
      borderColor: warna.garis,
      ...BAYANGAN.kartu,
    },
    kartuTekan: {
      backgroundColor: warna.kartuTekan,
      borderColor: warna.utamaGaris,
    },
    wadahAvatar: {
      marginRight: 14,
    },
    wadahInfo: {
      flex: 1,
      minWidth: 0,
    },
    nama: {
      fontSize: 16,
      fontWeight: '700',
      color: warna.teks,
      letterSpacing: -0.2,
      marginBottom: 4,
    },
    lencanaJabatan: {
      alignSelf: 'flex-start',
      backgroundColor: warna.utamaMuda,
      borderRadius: RADIUS.sm,
      paddingHorizontal: 8,
      paddingVertical: 2,
      marginBottom: 4,
      maxWidth: '100%',
    },
    jabatan: {
      fontSize: 11,
      fontWeight: '600',
      color: warna.utama,
    },
    perusahaan: {
      fontSize: 13,
      fontWeight: '500',
      color: warna.teksSekunder,
      marginBottom: 6,
    },
    barisBawah: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: JARAK.sm,
    },
    barisLokasi: {
      flex: 1,
      minWidth: 0,
      flexDirection: 'row',
      alignItems: 'center',
      gap: JARAK.xs,
    },
    kota: {
      flex: 1,
      fontSize: 12,
      fontWeight: '500',
      color: warna.teksRedup,
    },
    lencanaKategori: {
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.sm,
      paddingHorizontal: 7,
      paddingVertical: 2,
    },
    teksKategori: {
      fontSize: 10,
      fontWeight: '600',
      color: warna.teksRedup,
    },
    tombolFavorit: {
      width: 36,
      height: 36,
      borderRadius: RADIUS.penuh,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: JARAK.sm,
      backgroundColor: warna.permukaanLembut,
    },
    tombolFavoritAktif: {
      backgroundColor: warna.favoritMuda,
    },
    tombolFavoritTekan: {
      opacity: 0.75,
    },
  });
}

