import Link from "next/link";
import { PokemonDetail } from "@/components/pokemon-detail";
import { getPokemonDetail } from "@/lib/services/pokemon.service";

type PokemonDetailPageProps = {
  params: Promise<{ name: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function parsePageNumber(input: string | string[] | undefined): number {
  if (!input || Array.isArray(input)) {
    return 1;
  }

  const parsed = Number.parseInt(input, 10);
  return Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
}

export default async function PokemonDetailPage({ params, searchParams }: PokemonDetailPageProps) {
  const { name } = await params;
  const query = await searchParams;
  const page = parsePageNumber(query.page);
  const search = typeof query.search === "string" ? query.search.trim().toLowerCase() : "";

  const pokemon = await getPokemonDetail(name);
  const backParams = new URLSearchParams();
  backParams.set("page", String(page));

  if (search) {
    backParams.set("search", search);
  }

  return (
    <main className="container">
      <Link href={`/?${backParams.toString()}`}>Back to list</Link>
      <PokemonDetail pokemon={pokemon} />
    </main>
  );
}
