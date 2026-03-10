const POKEMON_URL_REGEX = /\/pokemon\/(\d+)\/?$/;

export function extractPokemonIdFromUrl(url: string): number | null {
  const match = url.match(POKEMON_URL_REGEX);

  if (!match) {
    return null;
  }

  const id = Number.parseInt(match[1], 10);
  return Number.isNaN(id) ? null : id;
}

export function buildPokemonImageUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}
