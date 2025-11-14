# PROMPTS.md

## Overview
I used AI tools (ChatGPT and GitHub Copilot) **only as support** for quick lookups and syntax references — not to generate the project.  
All logic, architecture, and code were written and verified by me.

---

## Prompts Summary

### 1. Project Setup
**Prompt:** “How to scaffold a React 18 + TypeScript + Vite app running on port 4000 using npm only?”  
**Use:** Verified setup steps, configured `vite.config.ts` and `package.json` manually.

### 2. Debounced Search
**Prompt:** “Pattern for debouncing input (250ms) and cancelling ongoing fetch with AbortController?”  
**Use:** Applied idea to build `SearchBar.tsx` logic for instant search.

### 3. Redux Toolkit Thunks
**Prompt:** “Example Redux Toolkit slice with `createAsyncThunk` and loading states.”  
**Use:** Reviewed structure and then wrote `searchSlice.ts` and `detailSlice.ts` myself.

### 4. Jikan API Reference
**Prompt:** “Main pagination and anime fields from Jikan v4 search endpoint.”  
**Use:** Confirmed correct fields for typing in `types.ts`.

### 5. UI & Error States
**Prompt:** “Tips for accessible dark theme and friendly empty/error messages.”  
**Use:** Designed custom `styles.css`, wrote my own messages for empty results and network errors.

---

## Manual Implementation
- Full routing (React Router v6)
- Redux logic and async thunks
- Debounced API search + pagination
- Component structure (`SearchBar`, `AnimeCard`, `Pagination`)
- TypeScript interfaces and custom CSS

---

## Verification
- Runs with `npm install` → `npm run dev` on **port 4000**
- No environment variables
- Manual testing of pagination, debounce, and navigation
- TypeScript strict mode passes
- Deployable to Netlify (`npm run build`, publish `dist/`)

---

## Declaration
AI assisted only in **research and syntax validation**.  
Every part of this app — logic, structure, and styling — was written, tested, and refined by me.
