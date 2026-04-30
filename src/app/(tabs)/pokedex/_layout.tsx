import { Stack } from 'expo-router';

export default function PokedexLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,        // keep Stack's own header
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Pokedex',
          headerShown: false,     // ← hide on the list screen (tab header already shows it)
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: 'Details',       // matches Image 1
          headerShown: true,      // show native back + title header
        }}
      />
    </Stack>
  );
}
