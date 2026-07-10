@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev              # dev server (Turbopack) on :3000
npm run build            # production build; prerenders / as static
npm run start            # serve the production build
npx eslint .             # lint — `next lint` was removed in Next 16
npx tsc --noEmit         # typecheck
```

There is no test runner yet.

## What this is

A single marketing page for a hand-knit throw blanket shop, ported from a Claude Design
prototype (project "Throw blanket e-shop prototype", file `Knitters.dc.html`). The prototype
is written in a DSL — `<x-dc>`, `<sc-for>`, `<image-slot>`, `{{ }}` bindings, a `DCLogic`
class — that has no runtime outside Claude Design. This repository is a re-authoring, not a
transcription. When the design changes, re-read the source file and port the delta by hand.

## Architecture

`app/page.tsx` composes six sections. Only two things are client-side:

- `PointerParallax` renders nothing. It publishes the pointer position to `<html>` as
  `--mx` / `--my` (range -0.5..0.5) and the hero bubble scale as `--bs`. Sections multiply
  those by a per-element pixel budget in an inline `transform`. Because it renders nothing,
  every section around it stays a server component.
- `Reviews` owns the carousel index. It counts up and down without bound and wraps at read
  time, so the arrows never dead-end.

The product hover overlay is pure CSS (`group` / `group-hover:`) even though the design file
drove it from JS state. Same behaviour, and the section stays on the server.

Each floating hero bubble is **two nested elements**: the outer parallaxes, the inner runs the
float keyframe. One element cannot do both — the keyframe's `transform` would overwrite the
parallax translate. The design file makes exactly this mistake on the small cream circle, which
therefore only bobs; that quirk is reproduced deliberately.

## Styling

Tailwind v4, configured CSS-first in `app/globals.css` — there is no `tailwind.config.js`.
Palette and fonts live in `@theme`; fonts use `@theme inline` because they reference the
`next/font` variables. The six `@keyframes` are plain CSS and are applied via inline
`animation` shorthand, since the same keyframe runs at different durations per element.

Base resets sit inside `@layer base`. Keep them there. Unlayered CSS outranks *every* layered
rule regardless of specificity, so a bare `a { color }` at the top level silently beats any
`text-*` utility on a link.

## Images

`ImageSlot` checks `public/<src>` on disk and renders nothing when the file is absent; every
caller paints a swatch colour on the container, so a missing photograph degrades to a flat
jewel tone instead of a broken image. The check runs where the component renders, so under
`next build` that is build time: images added afterwards need a rebuild.

All ten PNGs are present in `public/img/`. They are **not** retrievable through DesignSync
`get_file`, which caps at 256 KiB — every one of them is larger (`p3.png` is 300 KiB). The
design app serves them from a sandboxed origin with a short-lived signed token:

    https://<projectId>.claudeusercontent.com/v1/design/projects/<projectId>/serve/<path>?t=<token>

The token is project-scoped, expires in about an hour, and is visible in the network panel
when the project is open. Re-fetching them means grabbing a fresh token, not reusing the above.

`hero-a.png` and `p1.png` are byte-identical, as are `craft-1.png` and `p2.png` — the design
reuses that art. Deduplicating them is safe but changes nothing visually.

`ImageSlot` uses a plain `<img>`, not `next/image`. npm's `allow-scripts` gate blocks sharp's
install script here, and these are fixed-size local assets that gain nothing from the optimiser.

## Data

`lib/products.ts` and `lib/reviews.ts` hold the six products and six reviews as typed literals,
matching the prototype's hardcoded arrays. Swapping either for Supabase should touch only that
file. The layout is fixed at three columns with no media queries, exactly as designed.
