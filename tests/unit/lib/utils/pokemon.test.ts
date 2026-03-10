import { buildPokemonImageUrl, extractPokemonIdFromUrl } from "@/lib/utils/pokemon";

describe("pokemon utils", () => {
  it("extracts pokemon id from a valid resource url", () => {
    expect(extractPokemonIdFromUrl("https://pokeapi.co/api/v2/pokemon/25/")).toBe(25);
  });

  it("returns null when url does not match pokemon format", () => {
    expect(extractPokemonIdFromUrl("https://pokeapi.co/api/v2/ability/1/")).toBeNull();
  });

  it("builds pokemon sprite image url", () => {
    expect(buildPokemonImageUrl(7)).toBe(
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png",
    );
  });
});
