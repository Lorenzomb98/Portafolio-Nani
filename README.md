# Nani - Photography Portfolio

A modern portfolio website for a photographer with five sections (Home, Still, Motion, Commercial, Contact). Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Tech Stack

- Next.js 14 (App Router) - routing, image optimization, SEO
- React 18 + TypeScript - predictable UI authoring
- Tailwind CSS - rapid, consistent styling

## Getting Started

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`
3. Visit http://localhost:3000 in your browser

## Project Structure

- `app/` - App Router pages and API routes
  - `page.tsx` - Home
  - `still/page.tsx` - Still gallery
  - `motion/page.tsx` - Motion video grid
  - `commercial/page.tsx` - Commercial projects grid
  - `contact/page.tsx` - Contact form and info
  - `api/contact/route.ts` - Basic POST handler for the contact form
- `components/` - Reusable UI (header, footer, gallery, etc.)
- `app/globals.css` - Tailwind setup and global styles

## Images and Video

Remote placeholders come from Unsplash/Picsum and YouTube iframe embeds. Update `next.config.mjs` if you add other domains.

## Deploy

- Build: `npm run build`
- Start: `npm start`

## Customize

- Update metadata in `app/layout.tsx`
- Replace images/videos with your own assets
- Adjust palettes and typography inside `tailwind.config.ts`

