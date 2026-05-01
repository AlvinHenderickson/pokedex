import { Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

const THEME = {
  primary: '#E3350D',
  background: '#1a1a1a',
  surface: '#2a2a2a',
  separator: '#333333',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0A0',
};

export default function PokemonDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View 
      style={{ 
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: THEME.background,
      }}
    >
      <Text style={{ color: THEME.textPrimary, fontSize: 24, fontWeight: 'bold' }}>
        Pokemon Details
      </Text>
      <Text style={{ color: THEME.textSecondary, marginTop: 8 }}>
        ID: {id}
      </Text>
    </View>
  );
}
