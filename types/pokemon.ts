export type PokemonListItemDTO = {
  id: number;
  name: string;
  imageUrl: string;
};

export type PokemonListDTO = {
  items: PokemonListItemDTO[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type PokemonAbilityDTO = {
  name: string;
  isHidden: boolean;
};

export type PokemonDetailDTO = {
  id: number;
  name: string;
  imageUrl: string;
  baseExperience: number | null;
  height: number | null;
  weight: number | null;
  abilities: PokemonAbilityDTO[];
  types: string[];
  moves: string[];
  heldItems: string[];
};

export type ApiErrorDTO = {
  message: string;
  status: number;
};
