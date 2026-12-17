import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { RelasiProvider } from '@/context/RelasiContext';
import { useTema } from '@/hooks/useRelasi';

function NavigasiUtama() {
  const { warna, adalahGelap } = useTema();

  return (
    <>
      <StatusBar style={adalahGelap ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: warna.latar },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ title: 'Relasi' }} />
        <Stack.Screen name="kontak/[id]/index" options={{ title: 'Detail Kontak' }} />
        <Stack.Screen name="kontak/[id]/riwayat" options={{ title: 'Interaction History' }} />
        <Stack.Screen name="kontak/baru" options={{ title: 'Tambah Kontak' }} />
        <Stack.Screen name="kontak/edit/[id]" options={{ title: 'Edit Kontak' }} />
        <Stack.Screen name="ulang-tahun/index" options={{ title: 'Birthday Reminder' }} />
        <Stack.Screen name="duplikat/index" options={{ title: 'Deteksi Duplikat' }} />
        <Stack.Screen name="pengelola-data/index" options={{ title: 'Data Management' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <RelasiProvider>
      <NavigasiUtama />
    </RelasiProvider>
  );
}
