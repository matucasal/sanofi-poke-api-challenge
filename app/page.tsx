import Link from "next/link";
import { PokemonList } from "@/components/pokemon-list";
import { getPokemonListPage } from "@/lib/services/pokemon.service";

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function parsePageNumber(input: string | string[] | undefined): number {
  if (!input || Array.isArray(input)) {
    return 1;
  }

  const parsed = Number.parseInt(input, 10);
  return Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
}

export default async function Home({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const page = parsePageNumber(params.page);
  const search = typeof params.search === "string" ? params.search.trim().toLowerCase() : "";
  const data = await getPokemonListPage(page, undefined, search);

  const hasPrevious = data.page > 1;
  const hasNext = data.page < data.totalPages;
  const baseParams = new URLSearchParams();

  if (search) {
    baseParams.set("search", search);
  }

  const buildPageHref = (nextPage: number) => {
    const pageParams = new URLSearchParams(baseParams);
    pageParams.set("page", String(nextPage));
    return `/?${pageParams.toString()}`;
  };

  return (
    <main className="container">
      <h1>Pokemon Explorer</h1>
      <PokemonList data={data} searchTerm={search} />

      <nav className="pagination" aria-label="Pagination">
        {hasPrevious ? <Link href={buildPageHref(data.page - 1)}>Previous</Link> : <span>Previous</span>}
        <span>
          Page {data.page} of {data.totalPages}
        </span>
        {hasNext ? <Link href={buildPageHref(data.page + 1)}>Next</Link> : <span>Next</span>}
      </nav>
    </main>
  );
}
