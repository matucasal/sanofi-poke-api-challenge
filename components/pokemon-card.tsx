import Image from "next/image";
import Link from "next/link";
import { PokemonListItemDTO } from "@/types/pokemon";

type PokemonCardProps = {
  pokemon: PokemonListItemDTO;
  page: number;
  searchTerm: string;
};

export function PokemonCard({ pokemon, page, searchTerm }: PokemonCardProps) {
  const params = new URLSearchParams();
  params.set("page", String(page));

  if (searchTerm) {
    params.set("search", searchTerm);
  }

  return (
    <li className="card pokemon-card">
      <Link href={`/pokemon/${pokemon.name}?${params.toString()}`}>
        <Image src={pokemon.imageUrl} alt={pokemon.name} width={96} height={96} />
        <p className="pokemon-name">{pokemon.name}</p>
      </Link>
    </li>
  );
}
