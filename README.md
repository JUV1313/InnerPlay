# INNERPLAY Dala-style React App

A Hebrew-first RTL React app for introspective mini-games, styled as a black-velvet constellation interface.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Repo structure

```txt
src/
  components/      layout, cards, buttons, particles, reflection UI
  games/           five mini-game components
  lib/             game metadata
  pages/           homepage and experience route
```

## Design tokens

The Dala-inspired tokens live in `src/index.css` and `tailwind.config.ts`.

## GitHub Pages note

For GitHub Pages, set your build command to `npm run build` and publish the `dist` folder.
