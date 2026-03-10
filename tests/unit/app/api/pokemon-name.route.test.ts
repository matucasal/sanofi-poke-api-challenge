import { NextRequest } from "next/server";
import { GET } from "@/app/api/pokemon/[name]/route";
import { ApiClientError } from "@/lib/pokeapi/client";
import { getPokemonDetail } from "@/lib/services/pokemon.service";

jest.mock("@/lib/services/pokemon.service", () => ({
  getPokemonDetail: jest.fn(),
}));

const mockedGetPokemonDetail = getPokemonDetail as jest.MockedFunction<typeof getPokemonDetail>;

describe("GET /api/pokemon/[name]", () => {
  it("returns mapped detail data", async () => {
    mockedGetPokemonDetail.mockResolvedValue({
      id: 25,
      name: "pikachu",
      imageUrl: "https://img/25.png",
      baseExperience: 112,
      height: 4,
      weight: 60,
      abilities: [{ name: "static", isHidden: false }],
      types: ["electric"],
      moves: ["thunder-shock"],
      heldItems: [],
    });

    const response = await GET(new NextRequest("http://localhost/api/pokemon/pikachu"), {
      params: Promise.resolve({ name: "pikachu" }),
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(mockedGetPokemonDetail).toHaveBeenCalledWith("pikachu");
    expect(body.id).toBe(25);
  });

  it("returns upstream error status when service throws ApiClientError", async () => {
    mockedGetPokemonDetail.mockRejectedValue(new ApiClientError("not found", 404));

    const response = await GET(new NextRequest("http://localhost/api/pokemon/missing"), {
      params: Promise.resolve({ name: "missing" }),
    });

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toMatchObject({ status: 404 });
  });
});
