/** @jest-environment jsdom */

import { render, screen } from "@testing-library/react";
import React from "react";
import { PokemonDetail } from "@/components/pokemon-detail";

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

describe("PokemonDetail", () => {
  it("renders required detail fields and hidden ability marker", () => {
    render(
      <PokemonDetail
        pokemon={{
          id: 25,
          name: "pikachu",
          imageUrl: "https://img/25.png",
          baseExperience: 112,
          height: 4,
          weight: 60,
          abilities: [
            { name: "static", isHidden: false },
            { name: "lightning-rod", isHidden: true },
          ],
          types: ["electric"],
          moves: ["thunder-shock"],
          heldItems: [],
        }}
      />,
    );

    expect(screen.getByText("pikachu")).toBeInTheDocument();
    expect(screen.getByText("ID: 25")).toBeInTheDocument();
    expect(screen.getByText(/lightning-rod \(hidden\)/i)).toBeInTheDocument();
    expect(screen.getByText("Held Items")).toBeInTheDocument();
    expect(screen.getByText("None")).toBeInTheDocument();
  });
});
