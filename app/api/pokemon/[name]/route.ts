import { NextRequest, NextResponse } from "next/server";
import { ApiClientError } from "@/lib/pokeapi/client";
import { getPokemonDetail } from "@/lib/services/pokemon.service";

type RouteContext = {
  params: Promise<{ name: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { name } = await context.params;
    const data = await getPokemonDetail(name);

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    if (error instanceof ApiClientError) {
      return NextResponse.json({ message: error.message, status: error.status }, { status: error.status });
    }

    return NextResponse.json(
      { message: "Unexpected error while loading Pokemon detail.", status: 500 },
      { status: 500 },
    );
  }
}
