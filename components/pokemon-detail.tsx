import Image from "next/image";
import { PokemonDetailDTO } from "@/types/pokemon";

type PokemonDetailProps = {
  pokemon: PokemonDetailDTO;
};

function renderList(items: string[]) {
  if (items.length === 0) {
    return <p>None</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function PokemonDetail({ pokemon }: PokemonDetailProps) {
  return (
    <article className="card detail-card">
      <header>
        <h1>{pokemon.name}</h1>
        <p>ID: {pokemon.id}</p>
      </header>

      <Image src={pokemon.imageUrl} alt={pokemon.name} width={180} height={180} priority />

      <dl className="detail-metrics">
        <div>
          <dt>Base Experience</dt>
          <dd>{pokemon.baseExperience ?? "N/A"}</dd>
        </div>
        <div>
          <dt>Height</dt>
          <dd>{pokemon.height ?? "N/A"}</dd>
        </div>
        <div>
          <dt>Weight</dt>
          <dd>{pokemon.weight ?? "N/A"}</dd>
        </div>
      </dl>

      <section>
        <h2>Abilities</h2>
        {pokemon.abilities.length === 0 ? (
          <p>None</p>
        ) : (
          <ul>
            {pokemon.abilities.map((ability) => (
              <li key={ability.name}>
                {ability.name} {ability.isHidden ? "(hidden)" : ""}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Types</h2>
        {renderList(pokemon.types)}
      </section>

      <section>
        <h2>Moves</h2>
        {renderList(pokemon.moves)}
      </section>

      <section>
        <h2>Held Items</h2>
        {renderList(pokemon.heldItems)}
      </section>
    </article>
  );
}
