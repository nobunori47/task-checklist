# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

AI Reminder — a task checklist app (AIリマインダー) for managing study tasks. Single-page, no auth, no backend persistence (MVP scope). Stack: Next.js 16 · React 19 · TypeScript · Tailwind CSS v4.

## Commands

```bash
npm run dev      # dev server (localhost:3000)
npm run build    # production build
npm run lint     # ESLint
```

No test suite is configured.

## Architecture

This is a Next.js App Router project. All application code lives under `app/`.

- `app/layout.tsx` — root layout; sets Geist fonts as CSS variables, `min-h-full flex flex-col` on body
- `app/page.tsx` — the only page (single-page app)
- `app/globals.css` — global styles; Tailwind v4 is imported here

State is entirely client-side (`"use client"`). No server actions, no API routes, no database — all task data lives in React state (or `localStorage` if persistence is added).

## Next.js version notes

This project uses **Next.js 16** with **React 19**, which differ from the widely-trained-on Next.js 13–15 patterns. Before writing any Next.js-specific code, read the relevant guide in `node_modules/next/dist/docs/`. Key areas that may have changed: routing conventions, data fetching APIs, image component props.

## Tailwind v4

Tailwind CSS v4 is used via `@tailwindcss/postcss`. Configuration is CSS-first (no `tailwind.config.js`). Theme customization and variants are defined in `app/globals.css` using `@theme` and `@variant` directives, not a JS config file.
