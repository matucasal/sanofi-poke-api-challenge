import { buildPokemonImageUrl, extractPokemonIdFromUrl } from "@/lib/utils/pokemon";
import { PokemonListDTO, PokemonListItemDTO } from "@/types/pokemon";
import { PokeApiPokemonListResponse } from "@/types/pokeapi";

export function mapPokemonListItems(
  results: PokeApiPokemonListResponse["results"],
): PokemonListItemDTO[] {
  return results
    .map((pokemon) => {
      const id = extractPokemonIdFromUrl(pokemon.url);

      if (!id) {
        return null;
      }

      return {
        id,
        name: pokemon.name,
        imageUrl: buildPokemonImageUrl(id),
      };
    })
    .filter((pokemon): pokemon is PokemonListItemDTO => pokemon !== null);
}

export function mapPokemonListResponse(
  input: PokeApiPokemonListResponse,
  page: number,
  pageSize: number,
): PokemonListDTO {
  const items = mapPokemonListItems(input.results);

  return {
    items,
    page,
    pageSize,
    total: input.count,
    totalPages: Math.ceil(input.count / pageSize),
  };
}
