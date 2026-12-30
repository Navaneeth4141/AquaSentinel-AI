# AquaSentinel AI frontend

React, TypeScript and Vite frontend for AquaSentinel AI. It includes the public landing page, farmer workspace and admin preview through Phase 11, with English and Telugu localization.

## Run locally

1. Install Node.js 20+.
2. In a terminal, run `cd apps/web`.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local` and set the desired Supabase URL and publishable key for live Supabase Auth.
5. To use the temporary local sign-in without Supabase, set the four `VITE_DEV_*` values in `.env.local` using the account values you want for development. These values stay local and are ignored by Git.
6. Run `npm run dev` and open `http://localhost:5174/login`.

The Vite server binds to localhost. Do not expose it to a network when using local development credentials. The local sign-in path works only in Vite development mode; production builds use Supabase Auth. Never place service-role keys, database URLs or passwords in committed files.

Profile, farm, field, crop and irrigation preview entries use browser local storage. Weather, community aggregates, scientific assessments, AI Advisor and operational admin data remain unavailable until their services are connected.

See [frontend phase notes](docs/FRONTEND_PHASES_5_TO_11.md) and [Phase 4 notes](docs/PHASE_4.md).

