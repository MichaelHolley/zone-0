# zone-0

A personal dashboard for your Garmin data. It pulls workouts, daily vitals and weight from the [Garmin Connect Personal API](https://developer.garmin.com/gc-developer-program/personal/personal-api/) and shows them in three pages, plus a public food guide:

- **Pulse**: resting heart rate, stress (daily average and max), body battery (with overnight recharge from the previous day's low to the morning peak), intensity minutes, calories and respiration, each with a 4-week trend, plus workouts from the past 7 days.
- **Training**: reusable custom workout types for strength sessions (select an existing type or add your own; saved locally, never written to Garmin), the last 12 months of weekly volume per sport (running, cycling, strength, other), heart rate zones, training load per sport (calculated from time in heart rate zones, with the last 7 days next to a usual week), intensity minutes vs. goal, training effect, plus dedicated Strength, Cycling and Running sections with session and ride stats, running totals with treadmill breakdowns for count, distance and time, heart rate zone shares (Cycling, Running), average pace per run with its top pace (Running), charts and best efforts.
- **Body**: weight over the last 12 months against your weight goal, with weekly averages of logged daily weights (green for decreases, red for increases, grey when unchanged; gaps for weeks without entries), fitness age with a note explaining vigorous activity, and a calendar to mark sick days (only the dates are saved, locally), with consecutive days counted as one sickness.
- **Food** (public, no sign-in, for sharing): opens on the foods that help with the most goals, then lists foods for one goal at a time (muscle, endurance fuel, recovery, heart, gut, brain, bones and joints, skin), plus side dishes and spices, with protein per 100 g for the muscle group. Searchable by food or nutrient, with a vegan filter. View, filter and language are part of the URL. The list lives in `src/lib/food.ts`.

Cycling's speed-per-ride and distance-vs.-climb charts distinguish gravel rides (filled circles) from road rides (rings).

Units, time zone and the first day of the week come from your Garmin profile settings.

## How it works

- Built with SvelteKit (Svelte 5 runes, async components, remote functions), TypeScript and Tailwind CSS. Charts use TanStack Charts with `d3-scale`.
- Activities and daily summaries are synced from Garmin into a local SQLite file (`node:sqlite`, `src/lib/server/garmin/store.ts`) under `DATA_DIR` (default `./data`). The first sync backfills 12 months; after that, pages render from the store straight away and the browser starts a sync in the background when the store is over 5 minutes old, updating the page when it finishes. These syncs only re-fetch the last few days. A full 12-month re-sync runs once a day to pick up older edits and deletions. Profile settings are stored too, so if Garmin can't be reached the stored data is still shown, with a notice.
- Remote functions (`src/lib/remote`) read from the store and aggregate into chart-ready arrays on the server. Other endpoints (weight, fitness age, today's summary) and profile settings are kept in an in-memory cache for 5 minutes to 1 hour.
- Every page except Food requires signing in with a single shared password (`AUTH_PASSWORD`). Signing in issues a token valid for 30 days, stored in an HTTP-only cookie; it is also accepted as an `Authorization: Bearer` header. Changing the password signs everyone out (`src/lib/server/auth.ts`, `src/hooks.server.ts`).
- The API key is exchanged for a short-lived access token, which is refreshed when it expires or on a 401 (`src/lib/server/garmin/client.ts`).
- API types are generated from Garmin's OpenAPI spec (`src/lib/server/garmin/openapi.json`) with `openapi-typescript` and called through `openapi-fetch`. See `AGENTS.md` for how to refresh the spec.

## Setup

Requires Node 24 and pnpm.

1. Create a key on the [Garmin Connect Personal API](https://developer.garmin.com/gc-developer-program/personal/personal-api/) page.
2. Copy `.env.example` to `.env` and set `GARMIN_API_KEY` and `AUTH_PASSWORD`. `DATA_DIR` must point to a directory that persists across restarts; the Docker image uses `/data`, so mount a volume there.
3. Install and run:

```sh
pnpm install
pnpm run dev
```

To run the app without a Garmin key, use `pnpm run dev:fake`. It serves a year of generated data and prints the password to sign in with.

Use `pnpm run check` and `pnpm run lint` to validate changes.
