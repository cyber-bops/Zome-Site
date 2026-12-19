# Zome site

The website at **myzome.app**: Personal and Enterprise (Zome for Teams), Care Fund,
Help, and the legal pages. Next.js exports plain static pages; nginx serves them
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

- **Films** (`components/Film.tsx`, `public/media/`): four muted loops (the Milky Way,
  a moonrise, a Lagos street, a clinician), each crossfaded end to start so the
  loop doesn't show, and played only while on screen.
- **Card showcase** (`components/Showcase.tsx`): the Care Card in its three metals,
  drawn as the app draws it (`components/Card.tsx`), on a pinned stage. Scroll is
  the timeline: every frame comes from the scroll position, forwards or backwards.
  Each card is its own 3D object, so cards never cut through one another.
  `Spotlight` is the one-card version Enterprise uses for Onyx.
- **Live bits** (`components/Live.tsx`): numbers that count up, the purse's latest
  moments, and the Care Fund bars.
- **Reveals** (`components/Reveals.tsx`): headlines rise and copy fades in, armed
  only when script runs and motion is welcome.
- Everything respects `prefers-reduced-motion`: the showcase shows its last frame.
