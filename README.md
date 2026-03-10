# Pokemon Explorer Challenge

Next.js App Router solution for the Pokemon technical challenge.

## Setup

Prerequisites:

- Node.js 20+
- npm 10+

Install and run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run start` - start production server
- `npm run lint` - run ESLint
- `npm test` - run unit tests
- `npm run test:watch` - run tests in watch mode

## Architecture Summary

```txt
app/
  page.tsx                      # Pokemon list page (server component)
  pokemon/[name]/page.tsx       # Pokemon detail page (server component)
  api/pokemon/route.ts          # thin BFF list/search endpoint
  api/pokemon/[name]/route.ts   # thin BFF detail endpoint
components/
  pokemon-list.tsx              # list rendering + empty state
  search-box.tsx                # debounced URL search input (client)
  pokemon-card.tsx              # reusable card
  pokemon-detail.tsx            # detail rendering
lib/
  pokeapi/client.ts             # external HTTP integration
  mappers/                      # external -> internal DTO mapping
  services/pokemon.service.ts   # orchestration for pages/routes
  utils/pokemon.ts              # id extraction + image URL builder
types/
  pokeapi.ts                    # external API shapes
  pokemon.ts                    # internal app DTOs
tests/unit/
  lib/utils, lib/mappers        # pure logic tests
  app/api                       # route handler tests
  components                    # critical UI state tests
```

## Data Flow

1. Search input updates URL query params with a 300ms debounce.
2. List page reads `page` and `search` from URL and calls `getPokemonListPage`.
3. Services call a dedicated PokéAPI client.
4. Mappers transform PokéAPI payloads to internal DTOs.
5. Components render only internal DTOs.
6. API route handlers reuse the same services and stay thin.

## API Search Endpoint

- `GET /api/pokemon?page=1` returns normal paginated list (20 items/page).
- `GET /api/pokemon?page=1&search=pika` returns backend-filtered paginated results.
- Empty search is treated as normal list mode.
- Search shorter than 2 chars is ignored on the client to avoid noisy requests.

## Why API Routes Exist

The app includes thin Next.js API routes as a small BFF layer, even though the current server-rendered pages call the shared service layer directly instead of fetching `/api/...` at runtime.

This is intentional:

- The page rendering path uses the service layer directly because server components already run on the server, so a self-request to `/api/...` would add an unnecessary HTTP hop.
- The API routes still provide value as explicit architectural boundaries that normalize responses and hide raw PokeAPI shapes behind internal DTOs.
- They also give the project ready-made JSON endpoints if the app later adds client-side consumers or other integrations.
- In the current implementation, they are most useful as testable integration boundaries and as a clear BFF contract.

In other words, the API routes are useful for tests and architecture, but they are not required for the current user-facing rendering flow. If the goal were absolute minimal scope, they could be removed. For this challenge, they were kept to make the external API boundary explicit and easier to evolve.

## Implemented Requirements

- Paginated Pokemon list (20 per page)
- List shows name + image
- Click-through to detail page
- Detail page shows:
  - image
  - name
  - id
  - base experience
  - height
  - weight
  - abilities (+ hidden flag)
  - types
  - moves
  - held items
- Loading states (`loading.tsx` in list/detail routes)
- Error states (`error.tsx` in list/detail routes and API routes)
- Unit tests for happy paths + edge cases
- Bonus:
  - Name filter on list page (backend-driven, debounced)
  - Back to list button from detail page

## Key Technical Decisions

- Server Components by default; Client Components only where interactivity is needed (search input).
- Thin BFF route handlers in `app/api` to normalize errors and keep API boundaries explicit, even though pages use the shared service layer directly for efficiency.
- Mapper layer isolates UI from third-party response shape changes.
- Avoided N+1 on list by deriving Pokemon ID from list URL and building image URL directly.
- Search is URL-driven (`search` query param), so it is shareable and preserves navigation history.

## Trade-offs

- Backend search currently fetches the Pokemon list once and filters names server-side for simplicity.
- No CSS framework; styling is intentionally minimal and functional.
- Chosen focused unit tests over broad integration/e2e coverage due challenge timebox.

## What I Would Improve With More Time

1. Add integration tests that render route-level pages with mocked service responses.
2. Optimize search backend with dedicated indexing/cache strategy for very large datasets.
3. Add accessibility pass (keyboard flow, landmarks, aria-live for loading/errors).
4. Add observability hooks/logging around BFF routes.
5. Add CI pipeline steps (lint, test, build, coverage gate).
