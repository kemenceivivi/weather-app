# Időjárás alkalmazás

Időjárás-előrejelző SPA: aktuális időjárás, 7 napos előrejelzés és napi maximum hőmérséklet grafikon a kiválasztott városra. Adatforrás: [Open-Meteo](https://open-meteo.com/) (API key nem kell).

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, TanStack Query, Recharts, Lucide, Vitest, Testing Library, ESLint

## Indítás

Node.js 22.12+ szükséges (22, 24 vagy 26 LTS).

```bash
npm install
npm run dev
```

Dev server: http://localhost:5173

| Parancs | Leírás |
|---|---|
| `npm run dev` | dev server |
| `npm run build` | type check + production build |
| `npm run preview` | production build preview |
| `npm run lint` | ESLint |
| `npm test` | tesztek watch mode-ban |

## Tesztek

```bash
npm test             # watch mode
npm test -- --run    # egyszeri futtatás
```

A tesztek a `tests/` mappában vannak, a `src/` struktúráját követve. A `fetch` mockolva van, valódi API hívás nincs.

## Mappaszerkezet

```
src/
├── api/                    Open-Meteo API hívások
├── components/             React komponensek
│   └── weatherBackground/  animált háttér
├── hooks/                  custom hookok
├── utils/                  helper függvények
├── App.tsx
├── main.tsx                entry point
├── types.ts
└── weatherConditions.ts    weather code → label, ikon, háttér
tests/                      tesztek, a src/ struktúráját követve
```
