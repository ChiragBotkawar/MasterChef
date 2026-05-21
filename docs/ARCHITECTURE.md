# ChefMind AI Architecture

## Strategy

ChefMind AI is a Next.js 15 App Router product with server-first routes, client islands for interactive cooking flows, and a modular AI provider boundary. The OpenAI provider is used in production when `OPENAI_API_KEY` is present; the local provider keeps previews and development stable without secrets.

## Folder Structure

- `app/` contains routes, metadata, API routes, loading, error, and recipe pages.
- `components/` contains shadcn-style UI primitives, providers, layout, and kitchen product components.
- `lib/` contains AI provider adapters, validation schemas, Prisma singleton, rate limiting, sample data, and utilities.
- `stores/` contains Zustand client state for pantry ingredients, filters, favorites, and recent recipes.
- `prisma/` contains the PostgreSQL schema for Auth.js, recipes, ingredients, favorites, searches, AI suggestions, uploads, reviews, and ratings.

## Phased Execution Plan

1. Foundation: Next.js, Tailwind, theme tokens, metadata, reusable UI, Prisma schema.
2. Product UI: landing page, kitchen workspace, recipe cards, smart filters, dark/light mode.
3. AI and API: recommendation route, image ingredient detection route, assistant chat route, rate limiting, Zod validation.
4. Cooking experience: recipe detail pages, nutrition, steps, timers-ready layout, chef tips, loading/error states.
5. Production hardening: Auth.js adapter, secure headers, environment contract, SEO/OpenGraph, Vercel-ready scripts.

## Database Schema

The Prisma schema models users, Auth.js accounts/sessions/tokens, recipes, ingredients, recipe ingredients, favorites, search history, AI suggestions, uploaded images, reviews, and ratings. Recipes are indexed by cuisine, diet type, difficulty, and slug for SEO-friendly discovery and filtering.
