# Anime Search App (React + TS + Redux)

Two-page SPA using Jikan API.

## Run locally

```bash
npm install
npm run dev
```

- Dev server: http://localhost:4000
- No env vars required

## Tech
- React 18, TypeScript, Redux Toolkit, React Router DOM
- Debounced instant search (250ms) with request cancellation (AbortController)
- Server-side pagination via Jikan `page` param
- Skeleton loaders, empty states, basic error handling

## Deploy
- **Netlify**: Build command `npm run build`, Publish directory `dist/`
- **Vercel**: Import as Vite React app. (Optional)

## Bonus Implementation
- Skeleton cards while loading
- Friendly empty state messages
- Graceful rate-limit error handling

## AI Usage
See PROMPTS.md
