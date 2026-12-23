## Project Configuration

- SvelteKit using runes, remote-functions
- TypeScript
- Tailwindcss

## Sport Priorities

The user's sports, in order of priority: Strength Training (Gym), Cycling, Running. Weigh features, charts and data coverage accordingly.

Strength training is the main focus, but the user does not use Garmin's strength tracking features (exercise sets, reps, weights). They treat the watch as a running timer that logs heart rate only, so expect duration and heart rate data for strength activities, nothing exercise-level.

## Charts

Charts use `@tanstack/charts`. When proposing or building a chart, don't limit yourself to the bar, line and dot charts already in the app: the library also has heatmaps, beeswarms, regressions, ridgelines, violins, box plots, waffles, difference areas, and more. Pick the type that fits the question the chart answers. Read the library's docs in `node_modules/@tanstack/charts/docs` (start with `reference/index.md`).

## Garmin API

The project integrates with the free Garmin Connect Personal API (personal use).

Sources:

- Overview and auth: https://developer.garmin.com/gc-developer-program/personal/personal-api/
- Swagger docs: https://developer.garmin.com/gc-developer-program/personal/swagger-docs/

There is no stable URL for the OpenAPI JSON. The Swagger page embeds the spec (OpenAPI 3.0.1, server `https://personal.connectapi.garmin.com`) in a hashed Gatsby JS chunk. To read it dynamically:

1. Fetch the swagger-docs page HTML and find the `/component---src-pages-gc-developer-program-personal-swagger-docs-js-<hash>.js` script URL (the hash changes on deploys).
2. Fetch that chunk and extract the string literal inside `JSON.parse('{"openapi":...}')`, then evaluate the literal and `JSON.parse` the result.

The spec lives at `src/lib/server/garmin/openapi.json`. After updating it, regenerate `schema.d.ts` with `pnpm run garmin:types`.

## Deployment

The app protects every page except the public `/food` page with a single shared password (`AUTH_PASSWORD`, no usernames). `src/hooks.server.ts` lists the public paths, checks a 30-day signed token (cookie or `Authorization: Bearer`) and redirects to `/login` otherwise. Keep it that simple: no accounts, refresh tokens or sessions store.

## Git

Work on `main`, unless explicitly told to work on a feature branch.
Use conventional commit messages like 'feat:', 'fix:', 'chore:', ...

## Feedback Loop

Use `package.json` scripts over `pnpx` and `npx` commands.
Validate your changes with `pnpm run check`.

## Running with Fake Data

Use `pnpm run dev:fake` to run and check the app; it needs no `.env` or Garmin key and never touches the real data. It prints the URL and the password for the login page. Pass `--port <port>` to choose a port.

- `--scenario default`: a year of generated activities, vitals and weight.
- `--scenario empty`: a new account without data, for empty states.

The fake Garmin API lives in `scripts/fake-garmin`; restart after editing it. When you add or remove a Garmin endpoint or start using another response field, update it in the same change. Requests without fake data fail with a 501 and are logged. Never copy real Garmin data into it, as the repository is public.

## Removing Features

Free resources that are no longer used. When removing a chart or feature, also remove the data fetching, queries and API calls behind it, even if the data is simply left unused.

## Testing

This is a template for vibe projects - you must not write any tests.

## README

Update `README.md` only when a change alters what data the app displays, how it works, or how to set it up. Purely visual or UI changes (navigation, layout, styling, icons) don't belong in it. Update only the affected lines, keep it short, and don't turn it into a changelog or feature catalogue. Do not explicitly mention individual food items or document food-list additions in the README.

## Documentation

- Only add a comment when complexity is genuinely high **and** the naming does not already convey enough information.
- A comment that restates the function name, parameters, or return type is worthless — delete it. Well-named identifiers are the documentation.
- Never add a comment just because a function is public or exported.
- When a comment truly is warranted, prefer explaining _why_ over _what_, use JSDoc syntax, and keep it short and concise.

## Svelte MCP

The Svelte MCP server has current Svelte 5 and SvelteKit documentation. When you're unsure of an API, find the section with `list-sections` and fetch the relevant ones with `get-documentation`. Run `svelte-autofixer` on Svelte code you write or change and fix the issues it reports. Offer a playground link only for code that isn't saved in the project.
