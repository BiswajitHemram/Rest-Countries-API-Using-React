# Rest Countries – React + Vite

A small React app (Vite) that uses the Rest Countries API to show a list of countries and detailed country pages. This project demonstrates client-side routing with React Router, simple global state via Context, data fetching, and several UI/UX optimizations made during development.

## Features
- List all countries with flag, population, region and capital.
- Search (debounced) and filter by region.
- Country detail page with extra info (native name, languages, currencies, border countries).
- Loading shimmers for list and detail views.
- Light / Dark theme (persisted in localStorage).
- Dev-friendly setup with Vite and React Fast Refresh.

## Notable implementation details
- Debounced search input to reduce renders ([components/InputSearch.jsx](components/InputSearch.jsx)).
- Memoized filtered list via `useMemo` to avoid unnecessary recomputation ([components/CountryList.jsx](components/CountryList.jsx)).
- `CountryCard` wrapped with `React.memo` and images use `loading="lazy"` to reduce rendering/network pressure ([components/CountryCard.jsx](components/CountryCard.jsx)).
- Theme and query contexts are split into standalone files for Fast Refresh compatibility:
  - [`contexts/ThemeContext.jsx`](contexts/ThemeContext.jsx)
  - [`contexts/QueryContext.jsx`](contexts/QueryContext.jsx)

## File map (important files)
- App & routing
  - [src/index.jsx](src/index.jsx)
  - [src/App.jsx](src/App.jsx)
- Pages
  - [pages/Home.jsx](pages/Home.jsx)
  - [pages/CountryDetail.jsx](pages/CountryDetail.jsx)
- Components
  - [components/CountryList.jsx](components/CountryList.jsx)
  - [components/CountryCard.jsx](components/CountryCard.jsx)
  - [components/InputSearch.jsx](components/InputSearch.jsx)
  - [components/ShowCountry.jsx](components/ShowCountry.jsx)
  - [components/ShimmerCard.jsx](components/ShimmerCard.jsx)
  - [components/ShimmerDetail.jsx](components/ShimmerDetail.jsx)
- Contexts & hooks
  - [contexts/ThemeContext.jsx](contexts/ThemeContext.jsx)
  - [contexts/QueryContext.jsx](contexts/QueryContext.jsx)
  - [hooks/useTheme.js](hooks/useTheme.js)
  - [hooks/useQuery.js](hooks/useQuery.js)
- Config
  - [vite.config.js](vite.config.js)
  - [package.json](package.json)

## Dev notes (HMR and state)
- Vite + React Fast Refresh attempts to preserve component local state across "safe" edits. That is why saving files (even whitespace) may update component code without clearing `useState` values.
- React.StrictMode in development can double-invoke mounts to help surface side-effects — this is a dev-only behavior.
- For a guaranteed reset you can force a remount via a changed `key` or refresh the page.

## Performance issues and what was done
Problem: the app became slow while typing a search because each keystroke triggered re-renders + filtering over the entire dataset and re-rendered many cards (images included).

Mitigations applied:
- Debounce input updates (InputSearch).
- Memoize filtered results (CountryList).
- Memoize individual cards (React.memo on CountryCard).
- Use lazy loading for images.
These significantly reduce main-thread work while typing. Further improvements (recommended):
- Virtualize the country list (react-window or similar) to only render visible items.
- Use a caching/data library (react-query / SWR) for deduped fetches and cache.
- Move expensive work to a Web Worker if client-side filtering becomes heavier.

## Run locally (Windows)
1. Install dependencies:
   npm install
2. Start dev server:
   npm run dev
3. Open browser at the URL printed by Vite (usually http://localhost:5173).

## Build / Preview
- Build:
  npm run build
- Preview production build:
  npm run preview

## Next steps / improvements
- Add list virtualization (react-window).
- Migrate fetching logic to react-query for caching and retries.
- Add better error and retry UI for network failures.

## License
MIT — feel free to reuse and adapt.
