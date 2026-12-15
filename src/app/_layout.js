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
      />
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
