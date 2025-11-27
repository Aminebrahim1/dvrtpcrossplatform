import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false 
        }} 
      />
      <Stack.Screen 
        name="countries" 
        options={{ 
          title: 'Liste des Pays',
          headerBackTitle: 'Retour'
        }} 
      />
      <Stack.Screen 
        name="country-detail" 
        options={({ route }: any) => ({ 
          title: route.params?.country ? JSON.parse(route.params.country).nom : 'Détails',
          headerBackTitle: 'Retour'
        })} 
      />
      <Stack.Screen 
        name="about" 
        options={{ 
          title: 'À propos',
          headerBackTitle: 'Retour'
        }} 
      />
    </Stack>
  );
}