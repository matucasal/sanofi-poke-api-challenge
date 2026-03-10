/** @jest-environment jsdom */

import { render, screen } from "@testing-library/react";
import React from "react";
import { PokemonList } from "@/components/pokemon-list";
import { PokemonListDTO } from "@/types/pokemon";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const { priority, ...rest } = props as React.ImgHTMLAttributes<HTMLImageElement> & {
      priority?: boolean;
    };
    void priority;

    return React.createElement("img", { ...rest, alt: props.alt });
  },
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock("@/components/search-box", () => ({
  SearchBox: ({ initialValue }: { initialValue: string }) =>
    React.createElement("div", null, `SearchBox:${initialValue}`),
}));

describe("PokemonList", () => {
  const data: PokemonListDTO = {
    items: [
      { id: 1, name: "bulbasaur", imageUrl: "https://img/1.png" },
      { id: 4, name: "charmander", imageUrl: "https://img/4.png" },
    ],
    page: 1,
    pageSize: 20,
    total: 1302,
    totalPages: 66,
  };

  it("renders pokemon items", () => {
    render(<PokemonList data={data} searchTerm="" />);

    expect(screen.getByText("bulbasaur")).toBeInTheDocument();
    expect(screen.getByText("charmander")).toBeInTheDocument();
  });

  it("shows empty message when server data is empty", () => {
    render(<PokemonList data={{ ...data, items: [] }} searchTerm="zz" />);

    expect(screen.getByText("No Pokemon found")).toBeInTheDocument();
  });
});
