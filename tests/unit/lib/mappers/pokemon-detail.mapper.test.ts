import { mapPokemonDetailResponse } from "@/lib/mappers/pokemon-detail.mapper";
import { PokeApiPokemonDetailResponse } from "@/types/pokeapi";

describe("mapPokemonDetailResponse", () => {
  it("maps detail response fields required by the challenge", () => {
    const input: PokeApiPokemonDetailResponse = {
      id: 25,
      name: "pikachu",
      base_experience: 112,
      height: 4,
      weight: 60,
      sprites: { front_default: "https://img/pikachu.png" },
      abilities: [
        { is_hidden: false, ability: { name: "static", url: "https://pokeapi.co/api/v2/ability/9/" } },
        { is_hidden: true, ability: { name: "lightning-rod", url: "https://pokeapi.co/api/v2/ability/31/" } },
      ],
      types: [{ slot: 1, type: { name: "electric", url: "https://pokeapi.co/api/v2/type/13/" } }],
      moves: [{ move: { name: "thunder-shock", url: "https://pokeapi.co/api/v2/move/84/" } }],
      held_items: [{ item: { name: "oran-berry", url: "https://pokeapi.co/api/v2/item/132/" } }],
    };

    const output = mapPokemonDetailResponse(input);

    expect(output.id).toBe(25);
    expect(output.name).toBe("pikachu");
    expect(output.abilities).toEqual([
      { name: "static", isHidden: false },
      { name: "lightning-rod", isHidden: true },
    ]);
    expect(output.types).toEqual(["electric"]);
    expect(output.moves).toEqual(["thunder-shock"]);
    expect(output.heldItems).toEqual(["oran-berry"]);
  });

  it("falls back to constructed image when sprite is missing", () => {
    const input: PokeApiPokemonDetailResponse = {
      id: 4,
      name: "charmander",
      base_experience: 62,
      height: 6,
      weight: 85,
      sprites: { front_default: null },
      abilities: [],
      types: [],
      moves: [],
      held_items: [],
    };

    const output = mapPokemonDetailResponse(input);
    expect(output.imageUrl).toBe(
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png",
    );
  });
});
