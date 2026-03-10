export type PokeApiNamedResource = {
  name: string;
  url: string;
};

export type PokeApiPokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokeApiNamedResource[];
};

export type PokeApiPokemonDetailResponse = {
  id: number;
  name: string;
  base_experience: number | null;
  height: number | null;
  weight: number | null;
  sprites: {
    front_default: string | null;
  };
  abilities: {
    is_hidden: boolean;
    ability: PokeApiNamedResource;
  }[];
  types: {
    slot: number;
    type: PokeApiNamedResource;
  }[];
  moves: {
    move: PokeApiNamedResource;
  }[];
  held_items: {
    item: PokeApiNamedResource;
  }[];
};
