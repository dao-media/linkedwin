# Demo sandbox

A public, read-only LinkedWin running as Peter Parker, on Cloudflare Workers + D1.

It's the same code as the main app. Every push to `main` redeploys it, and each deploy
rebuilds the demo database from the app's own schema. The only differences are two build-time variables:

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_SANDBOX=1` | No login, reads only, data from D1 |
| `NEXT_PUBLIC_BASE_PATH=/linkedwin` | Serves the app from a sub-path |

## Commands

- `npm run sandbox:preview`: run it locally
- `npm run sandbox:deploy`: deploy by hand. Needs a checkout without `.env` files, because
  the Cloudflare adapter copies them into the Worker.

## Setup (once)

Pick one. For your own domain, the hostname needs a proxied DNS record.

**Cloudflare builds it (no secret to store).** Run `npm run sandbox:deploy` once to create the
Worker. Then, in its Settings → Builds, connect your repo, leave the build command empty and set the
deploy command to `SANDBOX_ROUTE='sandbox.example.com/linkedwin*' npm run sandbox:deploy`.
Demo dates only move forward when something is pushed.

**GitHub Actions builds it** (`.github/workflows/sandbox.yml`, also runs weekly to keep dates recent):

1. Create a Cloudflare API token with **Workers Scripts: Edit**, **D1: Edit** and, for your
   own domain, **Workers Routes: Edit** on that zone.
2. Add it as the Actions secret `CLOUDFLARE_API_TOKEN`.
3. Add the Actions variables `CLOUDFLARE_ACCOUNT_ID` and, for your own domain, `SANDBOX_ROUTE`
   (for example `sandbox.example.com/linkedwin*`).

## Content

Posts live in `posts.ts`, oldest first. Publish dates are assigned at build time, two to three a
week, ending now.

Background used (main comics continuity, Earth-616):

- Peter's schools, jobs and lost doctorate: <https://en.wikipedia.org/wiki/Spider-Man>
- Horizon Labs: <https://en.wikipedia.org/wiki/Max_Modell>
- Bruce Banner's water purification work: <https://marvel.fandom.com/wiki/Indestructible_Hulk_Vol_1_1>
- F.E.A.S.T.: <https://marvel.fandom.com/wiki/Food,_Emergency_Aid,_Shelter_and_Training_(Earth-616)>
