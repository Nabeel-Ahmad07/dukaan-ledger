# Dukaan Ledger

Small Next.js owner's dashboard for the shopkeeper scenario in Assignment 3, built for CSC 337 Assignment 4 (Next.js security).

- Tag `before`: deliberately insecure version. **Never deploy it.** It uses a vulnerable Next.js release.
- Branch `main`: secured version, one commit per group of fixes. `git diff before main` shows every change.
- `evidence/`: raw command output and screenshots for both versions, taken on localhost.

## Run locally

    cp .env.example .env.local   # then change the values
    npm install
    npm run build
    npm start

Open http://localhost:3000 and sign in as `owner` or `helper` with the passwords in `.env.local`.

## Deploy to Vercel

1. Push this repository to GitHub, then import it at vercel.com/new.
2. Add the environment variables `SESSION_SECRET`, `OWNER_PASSWORD`, `HELPER_PASSWORD` and `WHATSAPP_TOKEN` (keep the demo token). Use a long random `SESSION_SECRET`.
3. Deploy the `main` branch.

## Known limits

- Data is in memory. It resets on restart and is not shared between Vercel instances.
- The rate limit is also per instance. Use a shared store such as Redis in production.
- Reminders are simulated unless `WHATSAPP_API_URL` is set.
- All customers, phone numbers, CNICs and tokens are made up.
