import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { capitalize, getPokemonId, getPokemonList, getSpriteUrl } from '../../../lib/pokeapi';
import type { PokemonListItem } from '../../../types/pokemon';

const THEME = {
  primary: '#E3350D',
  background: '#1a1a1a',
  surface: '#2a2a2a',
  separator: '#333333',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0A0',
};

const PAGE_SIZE = 20;

export default function Pokedex() {
  const router = useRouter();
  const [allPokemon, setAllPokemon] = useState<PokemonListItem[]>([]);
  const [displayed, setDisplayed] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPokemon = async () => {
      try {
        const results = await getPokemonList(151);
        setAllPokemon(results);
        setDisplayed(results.slice(0, PAGE_SIZE));
      } catch {
        setError('Failed to load Pokémon. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    loadPokemon();
  }, []);

  const loadMore = () => {
    if (loadingMore || displayed.length >= allPokemon.length) return;
    setLoadingMore(true);
    setTimeout(() => {
      const next = allPokemon.slice(displayed.length, displayed.length + PAGE_SIZE);
      setDisplayed((prev) => [...prev, ...next]);
      setLoadingMore(false);
    }, 300);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={THEME.primary} />
        <Text style={styles.loadingText}>Loading Pokédex…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={THEME.background} barStyle="light-content" />
      <FlatList
          data={displayed}
          keyExtractor={(item) => item.url}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          onEndReached={loadMore}
          onEndReachedThreshold={0.4}
          initialNumToRender={15}
          maxToRenderPerBatch={10}
          windowSize={7}
          removeClippedSubviews={true}
          ListFooterComponent={
            loadingMore ? (
              <ActivityIndicator
                size="small"
                color={THEME.primary}
                style={{ marginVertical: 16 }}
              />
            ) : null
          }
          renderItem={({ item }) => {
            const id = getPokemonId(item.url);
            return (
              <TouchableOpacity
                style={styles.row}
                activeOpacity={0.6}
                onPress={() =>
                  router.push({
                    pathname: '/pokedex/[id]',
                    params: { id: String(id) },
                  })
                }
              >
                <Image
                  source={{ uri: getSpriteUrl(id) }}
                  style={styles.sprite}
                  resizeMode="contain"
                />
                <Text style={styles.name}>
                  #{id} {capitalize(item.name)}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    backgroundColor: THEME.background,
  },
  loadingText: {
    color: THEME.textSecondary,
    fontSize: 15,
  },
  errorText: {
    color: THEME.primary,
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  list: {
    paddingBottom: 110,
    backgroundColor: THEME.background,
  },
  separator: {
    height: 1,
    backgroundColor: THEME.separator,
    marginLeft: 80,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF4EE',
    gap: 16,
  },
  sprite: {
    width: 56,
    height: 56,
  },
  name: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000000',
  },
});