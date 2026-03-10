import { PokemonCard } from "@/components/pokemon-card";
import { SearchBox } from "@/components/search-box";
import { StateMessage } from "@/components/state-message";
import { PokemonListDTO } from "@/types/pokemon";

type PokemonListProps = {
  data: PokemonListDTO;
  searchTerm: string;
};

export function PokemonList({ data, searchTerm }: PokemonListProps) {
  return (
    <section>
      <SearchBox initialValue={searchTerm} />

      {data.items.length === 0 ? (
        <StateMessage
          title="No Pokemon found"
          description={
            searchTerm
              ? "Try another term, or clear the search to see all Pokemon."
              : "Try moving to another page."
          }
        />
      ) : (
        <ul className="pokemon-grid" aria-label="Pokemon list">
          {data.items.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} page={data.page} searchTerm={searchTerm} />
          ))}
        </ul>
      )}
    </section>
  );
}
