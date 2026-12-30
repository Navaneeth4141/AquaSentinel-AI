# Phase 4 delivery notes: UI system and public experience

## Included

- Reusable design tokens and responsive visual system, with Tailwind CSS configured for the web workspace.
- Shared, keyboard-focusable Button and Input controls with consistent focus states.
- Public landing page, authentication layouts and authenticated farmer workspace shell.
- English and Telugu language toggle on public, login, registration, recovery and dashboard screens.
- Language choice is stored locally for signed-out users and persisted to `user_profiles.preferred_lang` for signed-in users.
- Registration records the chosen language in Supabase user metadata; the Auth trigger copies it to the profile.
- Login and registration fields are ordered email first, password second. Password recovery has separate request and new-password states.
- Responsive layout rules are in place for mobile and desktop. Authentication validation and server errors are announced to assistive technology.

## Verification and remaining external check

- TypeScript checks and Vite production build pass.
- The UI runs at `http://localhost:5174` while `npm.cmd run dev` is active.
- Supabase Auth redirect allowlist must include the local `/app` and `/reset-password` routes for live confirmation and recovery links.
- Full browser checks of email verification/recovery require a development account and a mail inbox that can receive Supabase Auth messages.
