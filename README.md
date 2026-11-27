# Humber Women in Engineering

Website project for Humber’s Women in Engineering community, built with Next.js, React, and TypeScript.

## Local development

Requires Node.js 22.13.0 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) to preview the site.

| Command | Purpose |
| --- | --- |
| `npm run build` | Build the Next.js site |
| `npm test` | Build and run the rendered HTML tests |
| `npm run lint` | Run ESLint |
| `npm run build:sites` | Build with vinext for Sites |

The homepage is in [`app/page.tsx`](app/page.tsx), global styles are in [`app/globals.css`](app/globals.css), and static assets are in [`public/`](public/).
