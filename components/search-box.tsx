"use client";

import { ChangeEvent, useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type SearchBoxProps = {
  initialValue: string;
};

const SEARCH_DEBOUNCE_MS = 300;
const MIN_SEARCH_LENGTH = 2;

export function SearchBox({ initialValue }: SearchBoxProps) {
  const [value, setValue] = useState(initialValue);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const normalized = value.trim().toLowerCase();
      const current = searchParams.toString();
      const params = new URLSearchParams(current);
      const previousSearch = params.get("search") ?? "";
      const searchChanged = previousSearch !== normalized;

      if (normalized.length > 0 && normalized.length < MIN_SEARCH_LENGTH) {
        return;
      }

      if (normalized.length === 0) {
        params.delete("search");
      } else {
        params.set("search", normalized);
      }

      if (searchChanged) {
        params.set("page", "1");
      }

      const nextQuery = params.toString();
      const currentUrl = current ? `${pathname}?${current}` : pathname;
      const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;

      if (nextUrl !== currentUrl) {
        startTransition(() => {
          router.push(nextUrl);
        });
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timeoutId);
  }, [pathname, router, searchParams, value]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <div className="search-controls">
      <label className="search-box">
        Search by name
        <input
          type="search"
          value={value}
          onChange={handleChange}
          placeholder="Try pikachu"
          aria-label="Search Pokemon by name"
        />
      </label>
      {isPending ? <small>Searching...</small> : null}
    </div>
  );
}
