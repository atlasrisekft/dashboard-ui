# Project Guidelines

## Stack
- **React 19** with **Vite 7** — no Create React App, no Next.js
- **Tailwind CSS v4** via `@tailwindcss/vite` plugin (no `tailwind.config.js` needed)

## Components
- Functional components only — no class components
- All components live in `src/components/`
- One component per file

## Naming Conventions
- Components: `PascalCase` (e.g. `StatCard`, `BarChart`)
- Files: `kebab-case` (e.g. `stat-card.jsx`, `bar-chart.jsx`)

## Colors
- Primary: `indigo-600` (buttons, active states, accents)
- Backgrounds: neutral grays — `gray-50` for page bg, `gray-900` for sidebar
- Cards: `white` with `border-gray-100` and `shadow-sm`
- Status colors: `emerald` for positive/success, `red`/`rose` for negative, `amber` for warning

## Project Structure
```
src/
├── components/   # All UI components
├── App.jsx       # Root layout and page composition
├── main.jsx      # Entry point
└── index.css     # Tailwind import only (@import "tailwindcss")
```
