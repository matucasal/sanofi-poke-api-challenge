import {
  PokeApiPokemonDetailResponse,
  PokeApiPokemonListResponse,
} from "@/types/pokeapi";

const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2";

export class ApiClientError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function fetchFromPokeApi<T>(path: string): Promise<T> {
  const response = await fetch(`${POKEAPI_BASE_URL}${path}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new ApiClientError(`PokéAPI request failed: ${response.status}`, response.status);
  }

  return (await response.json()) as T;
}

export async function fetchPokemonList(
  offset: number,
  limit: number,
): Promise<PokeApiPokemonListResponse> {
  return fetchFromPokeApi<PokeApiPokemonListResponse>(`/pokemon?offset=${offset}&limit=${limit}`);
}

export async function fetchPokemonDetail(nameOrId: string): Promise<PokeApiPokemonDetailResponse> {
  return fetchFromPokeApi<PokeApiPokemonDetailResponse>(`/pokemon/${nameOrId.toLowerCase()}`);
}
