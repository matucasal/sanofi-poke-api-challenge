"use client";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function PokemonErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="container">
      <h1>Pokemon detail unavailable</h1>
      <p>{error.message || "Could not load this Pokemon."}</p>
      <button type="button" onClick={reset}>
        Retry
      </button>
    </main>
  );
}
