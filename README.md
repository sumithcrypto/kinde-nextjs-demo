# Kinde + Next.js Auth Demo

A minimal Next.js (App Router) starter showing how to add authentication with [Kinde](https://kinde.com) in a few minutes.

## What it shows
- Sign up / sign in / sign out with Kinde (email + Google)
- A protected `/dashboard` route that redirects signed-out users to login
- Reading the signed-in user's profile on the server with `getKindeServerSession()`
- Tailwind CSS styling

## Tech
Next.js 16 · TypeScript · Tailwind CSS · `@kinde-oss/kinde-auth-nextjs`

## Run it locally

1. Create a **Back-end web** application in your Kinde dashboard and add:
   - Allowed callback URL: `http://localhost:3000/api/auth/kinde_callback`
   - Allowed logout redirect URL: `http://localhost:3000`
2. Clone and install:
   ```bash
   git clone https://github.com/sumithbagalkot/kinde-nextjs-demo.git
   cd kinde-nextjs-demo
   npm install
   ```
3. Create `.env.local`:
4. `npm run dev` and open http://localhost:3000

## Key files
- `app/api/auth/[kindeAuth]/route.ts` – one line that wires up all Kinde auth endpoints
- `app/page.tsx` – home page with login / register / logout links
- `app/dashboard/page.tsx` – protected page reading the user session

## Next ideas
- Feature-flagged beta banner with `getBooleanFlag`
- Roles & permissions to gate admin pages
- Organizations for B2B multi-tenancy
