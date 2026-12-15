import { useMemo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { useTema } from '@/hooks/useRelasi';

/**
 * Kolom pencarian reusable dengan ikon search dan tombol hapus cepat.
 */
export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Cari nama, email, telepon, atau perusahaan...',
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  return (
    <View style={styles.wadah}>
      <Ionicons
        name="search-outline"
        size={UKURAN_IKON.md}
        color={warna.teksRedup}
        style={styles.ikon}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={warna.teksRedup}
        style={styles.input}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value && value.length > 0 ? (
        <Pressable
          onPress={() => onChangeText('')}
          hitSlop={8}
          style={styles.tombolHapus}
        >
          <Ionicons
            name="close-circle"
            size={UKURAN_IKON.md}
            color={warna.teksRedup}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    wadah: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: warna.garis,
      paddingHorizontal: JARAK.md,
      height: 46,
      ...BAYANGAN.halus,
    },
    ikon: {
      marginRight: JARAK.sm,
    },
    input: {
      flex: 1,
      fontSize: 14,
      color: warna.teks,
      paddingVertical: 0,
    },
    tombolHapus: {
      marginLeft: JARAK.sm,
    },
  });
}

