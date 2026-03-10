import { mapPokemonListResponse } from "@/lib/mappers/pokemon-list.mapper";
import { PokeApiPokemonListResponse } from "@/types/pokeapi";

describe("mapPokemonListResponse", () => {
  it("maps list response to internal DTO", () => {
    const input: PokeApiPokemonListResponse = {
      count: 1302,
      next: null,
      previous: null,
      results: [{ name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" }],
    };

    const output = mapPokemonListResponse(input, 1, 20);

    expect(output).toEqual({
      items: [
        {
          id: 1,
          name: "bulbasaur",
          imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
        },
      ],
      page: 1,
      pageSize: 20,
      total: 1302,
      totalPages: 66,
    });
  });

  it("drops entries that do not have pokemon id in their url", () => {
    const input: PokeApiPokemonListResponse = {
      count: 1,
      next: null,
      previous: null,
      results: [{ name: "invalid", url: "https://pokeapi.co/api/v2/ability/1/" }],
    };

    const output = mapPokemonListResponse(input, 1, 20);
    expect(output.items).toEqual([]);
  });
});
