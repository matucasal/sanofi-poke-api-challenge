import { mapPokemonDetailResponse } from "@/lib/mappers/pokemon-detail.mapper";
import { mapPokemonListItems, mapPokemonListResponse } from "@/lib/mappers/pokemon-list.mapper";
import { fetchPokemonDetail, fetchPokemonList } from "@/lib/pokeapi/client";
import { PokemonDetailDTO, PokemonListDTO } from "@/types/pokemon";

const DEFAULT_PAGE_SIZE = 20;
const MAX_POKEMON_LIMIT = 2000;

export async function getPokemonListPage(
  page: number,
  pageSize = DEFAULT_PAGE_SIZE,
  searchTerm?: string,
): Promise<PokemonListDTO> {
  const normalizedPage = Number.isInteger(page) && page > 0 ? page : 1;
  const normalizedSearch = searchTerm?.trim().toLowerCase() ?? "";

  if (!normalizedSearch) {
    const offset = (normalizedPage - 1) * pageSize;
    const response = await fetchPokemonList(offset, pageSize);

    return mapPokemonListResponse(response, normalizedPage, pageSize);
  }

  const fullListResponse = await fetchPokemonList(0, MAX_POKEMON_LIMIT);
  const filteredResults = fullListResponse.results.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(normalizedSearch),
  );
  const total = filteredResults.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pageToRender = Math.min(normalizedPage, totalPages);
  const offset = (pageToRender - 1) * pageSize;
  const pageResults = filteredResults.slice(offset, offset + pageSize);

  return {
    items: mapPokemonListItems(pageResults),
    page: pageToRender,
    pageSize,
    total,
    totalPages,
  };
}

export async function getPokemonDetail(name: string): Promise<PokemonDetailDTO> {
  const response = await fetchPokemonDetail(name);
  return mapPokemonDetailResponse(response);
}
