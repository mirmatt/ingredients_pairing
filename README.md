# ingredients_pairing

Pair ingredients by cuisine and taste group.

Choose one of the world's major cuisines, then pick one or more ingredients to see what pairs well with them in that cuisine. Ingredients are grouped by taste family (sweet, sour, salty, bitter, umami, spicy, aromatic, rich, fresh, earthy) and can be searched, filtered by taste and sorted.

On desktop, filters, ingredients and pairings sit side by side in columns that scroll independently. On small screens, one panel is shown at a time, with filters in a sheet and a bottom bar to switch views. Light and dark themes follow the system preference and can be toggled from the header.

It is a fully static site: all pairing data is stored in local JSON files, with no external API.

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) + [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) components (Radix base)
- [ESLint](https://eslint.org) with [typescript-eslint](https://typescript-eslint.io) and [ESLint Stylistic](https://eslint.style) for linting **and** formatting
- [Playwright](https://playwright.dev) for end-to-end and data tests

## Getting started

Requires Node.js 22 or later.

```sh
npm install
npm run dev
```

Then open <http://localhost:5173/ingredients_pairing/>.

## Scripts

| Script              | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Start the development server                                    |
| `npm run build`     | Type-check and build the static site into `dist/`               |
| `npm run preview`   | Serve the production build locally                              |
| `npm run typecheck` | Type-check the whole project                                    |
| `npm run lint`      | Lint and check formatting                                       |
| `npm run lint:fix`  | Fix lint issues and format the code                             |
| `npm test`          | Build the site and run the Playwright tests against it          |
| `npm run test:ui`   | Open the Playwright UI to run and debug tests interactively     |

The first time you run the tests, install the browser with `npx playwright install chromium`.

## Project structure

```text
src/
  App.tsx                     App shell: header, then the welcome screen or the explorer
  index.css                   Theme colors (light and dark) and taste family colors
  components/                 App components (desktop-explorer and mobile-explorer hold the two layouts)
    ui/                       shadcn/ui components (generated, then lint-formatted)
  hooks/
    use-pairing-explorer.ts   All app state and the lists derived from it
    use-theme.ts              Light/dark theme toggle, remembered across visits
    use-media-query.ts        Switches between the desktop and mobile layouts
  lib/
    pairings.ts               Pure functions: suggestions, filtering, sorting, grouping
    tastes.ts                 Taste families and their labels
    types.ts                  Domain types
  data/
    ingredients.json          Every ingredient: display name and taste family
    cuisines/*.json           One file per cuisine with its pairings
    index.ts                  Loads and validates the JSON data
tests/
  *.spec.ts                   Playwright tests
  support/                    Page object and fixtures shared by the tests
```

## Adding or editing data

Each cuisine lives in `src/data/cuisines/<id>.json`:

```json
{
  "id": "italian",
  "name": "Italian",
  "emoji": "🍝",
  "region": "Southern Europe",
  "description": "Short description shown under the cuisine picker.",
  "pairings": {
    "tomato": ["basil", "garlic", "olive-oil"],
    "basil": ["pine-nuts", "parmesan"]
  }
}
```

- Pairings are **symmetric**: `"tomato": ["basil"]` also makes basil pair with tomato, so each pair only needs to be written once.
- A cuisine's ingredient list is every ingredient that appears in its pairings.
- Every id must exist in `src/data/ingredients.json`, with a `name` and a `taste` family.
- New cuisine files are picked up automatically. `npm test` runs data integrity checks.

## Deployment

The site deploys to GitHub Pages through the workflow in `.github/workflows/deploy.yml`. It runs lint and tests on every push and pull request, and deploys `main` once they pass.

To enable it, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** in the repository.

The site is served from `/ingredients_pairing/`. If you rename the repository, update `base` in `vite.config.ts` and `BASE_URL` in `playwright.config.ts`.
