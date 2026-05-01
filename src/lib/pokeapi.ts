import type { PokemonListItem, PokemonListResponse } from '../types/pokemon';

export function getPokemonId(url: string): number {
  const parts = url.replace(/\/$/, '').split('/');
  return parseInt(parts[parts.length - 1], 10);
}

export function getSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export async function getPokemonList(limit = 151): Promise<PokemonListItem[]> {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);

  if (!response.ok) {
    throw new Error('Failed to fetch Pokémon list');
  }

  const data = (await response.json()) as PokemonListResponse;
  return data.results;
}
