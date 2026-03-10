import { buildPokemonImageUrl } from "@/lib/utils/pokemon";
import { PokemonDetailDTO } from "@/types/pokemon";
import { PokeApiPokemonDetailResponse } from "@/types/pokeapi";

export function mapPokemonDetailResponse(input: PokeApiPokemonDetailResponse): PokemonDetailDTO {
  return {
    id: input.id,
    name: input.name,
    imageUrl: input.sprites.front_default ?? buildPokemonImageUrl(input.id),
    baseExperience: input.base_experience,
    height: input.height,
    weight: input.weight,
    abilities: input.abilities.map((ability) => ({
      name: ability.ability.name,
      isHidden: ability.is_hidden,
    })),
    types: input.types.map((typeEntry) => typeEntry.type.name),
    moves: input.moves.map((moveEntry) => moveEntry.move.name),
    heldItems: input.held_items.map((itemEntry) => itemEntry.item.name),
  };
}
