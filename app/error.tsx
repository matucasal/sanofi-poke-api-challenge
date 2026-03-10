"use client";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="container">
      <h1>Something went wrong</h1>
      <p>{error.message || "Unable to load Pokemon right now."}</p>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
