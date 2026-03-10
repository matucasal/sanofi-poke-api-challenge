import { NextRequest, NextResponse } from "next/server";
import { ApiClientError } from "@/lib/pokeapi/client";
import { getPokemonListPage } from "@/lib/services/pokemon.service";

function parsePageNumber(input: string | null): number {
  if (!input) {
    return 1;
  }

  const parsed = Number.parseInt(input, 10);
  return Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
}

export async function GET(request: NextRequest) {
  try {
    const page = parsePageNumber(request.nextUrl.searchParams.get("page"));
    const search = request.nextUrl.searchParams.get("search")?.trim() ?? "";
    const data = await getPokemonListPage(page, undefined, search);

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    if (error instanceof ApiClientError) {
      return NextResponse.json({ message: error.message, status: error.status }, { status: error.status });
    }

    return NextResponse.json(
      { message: "Unexpected error while loading Pokemon list.", status: 500 },
      { status: 500 },
    );
  }
}
