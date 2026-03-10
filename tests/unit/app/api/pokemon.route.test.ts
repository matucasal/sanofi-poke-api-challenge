import { NextRequest } from "next/server";
import { GET } from "@/app/api/pokemon/route";
import { ApiClientError } from "@/lib/pokeapi/client";
import { getPokemonListPage } from "@/lib/services/pokemon.service";

jest.mock("@/lib/services/pokemon.service", () => ({
  getPokemonListPage: jest.fn(),
}));

const mockedGetPokemonListPage = getPokemonListPage as jest.MockedFunction<typeof getPokemonListPage>;

describe("GET /api/pokemon", () => {
  beforeEach(() => {
    mockedGetPokemonListPage.mockReset();
  });

  it("returns mapped list data", async () => {
    mockedGetPokemonListPage.mockResolvedValue({
      items: [{ id: 1, name: "bulbasaur", imageUrl: "https://img/1.png" }],
      page: 2,
      pageSize: 20,
      total: 1302,
      totalPages: 66,
    });

    const request = new NextRequest("http://localhost/api/pokemon?page=2");
    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(mockedGetPokemonListPage).toHaveBeenCalledWith(2, undefined, "");
    expect(body.page).toBe(2);
  });

  it("passes search query to backend service", async () => {
    mockedGetPokemonListPage.mockResolvedValue({
      items: [{ id: 25, name: "pikachu", imageUrl: "https://img/25.png" }],
      page: 1,
      pageSize: 20,
      total: 1,
      totalPages: 1,
    });

    const request = new NextRequest("http://localhost/api/pokemon?page=1&search=pika");
    const response = await GET(request);

    expect(response.status).toBe(200);
    expect(mockedGetPokemonListPage).toHaveBeenCalledWith(1, undefined, "pika");
  });

  it("returns upstream error status when service throws ApiClientError", async () => {
    mockedGetPokemonListPage.mockRejectedValue(new ApiClientError("not found", 404));

    const request = new NextRequest("http://localhost/api/pokemon?page=1");
    const response = await GET(request);

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toMatchObject({ status: 404 });
  });
});
