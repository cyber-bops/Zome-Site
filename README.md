# Zome site

The website at **myzome.app**: Personal and Merchant, Care Fund, Help, and the Terms
of Service and Privacy Policy. Next.js exports plain static pages; nginx serves them
on Fly.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static pages in out/
```

## Legal texts

`content/` holds the Terms of Service and Privacy Policy, copied from the `zome`
repo so the site says exactly what the apps say. After changing them there:

```bash
node tools/sync-legal.mjs ../zome   # then commit content/
```

`npm run build` runs the same copy when the `zome` repo sits beside this one, and
otherwise keeps the committed copies (as on Fly's builder).

## Deploy

```bash
flyctl apps create myzome-site --org zome   # once
flyctl deploy
flyctl certs add myzome.app -a myzome-site
flyctl certs add www.myzome.app -a myzome-site
```

Then point `myzome.app` and `www.myzome.app` at it in Cloudflare (DNS only, grey
cloud), using the records `flyctl certs setup myzome.app -a myzome-site` prints.

## What runs where

- **Rings** (`components/Rings.tsx`): the mark's three chrome rings on a canvas. Every
  value eases toward where the scroll says it should be; drawing stops when they are
  off screen or the tab is hidden; phones draw fewer bands and no shadow.
- **Printer** (`components/Printer.tsx`): a CSS 3D thermal printer; `--p` (0 to 1) is
  how much has printed, eased toward the scroll.
- **Reveals** (`components/Reveals.tsx`): Cypher-style rises and fades, armed only
  when script runs and motion is welcome.
- Everything respects `prefers-reduced-motion`.
