# Game Hub

A video game discovery app. Browse thousands of games, filter them by genre and platform, sort them, and search by name. Data comes from the [RAWG Video Games Database API](https://rawg.io/apidocs).

![Game Hub screenshot](./docs/screenshot.jpg)

## Features

- Browse games with cover art, platform icons and a colour-coded Metacritic score
- Filter by genre (sidebar on large screens) and by platform
- Sort by relevance, date added, name, release date, popularity or average rating
- Live search from the navigation bar
- Dynamic heading that reflects the active filters
- Light and dark mode
- Loading skeletons and a fallback image for games without artwork
- Responsive grid from mobile to wide desktop

## Tech stack

- [React 18](https://react.dev) with TypeScript (strict mode)
- [Vite](https://vitejs.dev) for dev server and build
- [Chakra UI v2](https://v2.chakra-ui.com) for components, theming and responsive layout
- [Framer Motion](https://www.framer.com/motion/) for animation
- [Axios](https://axios-http.com) for HTTP requests
- [React Icons](https://react-icons.github.io/react-icons/) for platform icons

## How it works

- The whole filter state lives in a single typed `GameQuery` object (genre, platform, sort order, search text) in `src/App.tsx`.
- `useData<T>` is a generic data fetching hook built on Axios. It re-fetches when its dependencies change and cancels in-flight requests with `AbortController`, so stale responses never overwrite newer ones.
- `useGames`, `useGenres` and `usePlatform` are thin hooks on top of `useData`.
- Components are small and presentational; data logic stays in hooks.

## Project structure

```
src/
  components/     UI components (game cards and grid, genre list, selectors, search)
  hooks/          Data hooks (useData, useGames, useGenres, usePlatform)
  services/       Axios client and helpers
  assets/         Images
  theme.ts        Chakra theme (dark mode by default)
```

## Getting started

1. Get a free API key at [rawg.io/apidocs](https://rawg.io/apidocs).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file and add the key:

   ```bash
   cp .env.example .env
   ```

   ```
   VITE_API_KEY=your_rawg_api_key
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

## Scripts

| Command           | Description                               |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot reload |
| `npm run build`   | Type check and create a production build  |
| `npm run preview` | Preview the production build locally      |

## Deployment

The app is a static site. Build it with `npm run build` and serve the `dist` folder from any static host. Set `VITE_API_KEY` in the host's environment before building, because Vite inlines it at build time.

Note that any key used in a browser app is visible to users. Restrict or rotate it on RAWG if needed.

## Credits

Game data and images provided by [RAWG](https://rawg.io).
