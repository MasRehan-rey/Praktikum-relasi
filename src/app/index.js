import { Text, View, StyleSheet } from 'react-native';

export default function Beranda() {
  return (
    <View style={styles.container}>
      <Text style={styles.teks}>Relasi – Aplikasi Daftar Kontak</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  teks: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

