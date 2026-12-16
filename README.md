# placona.co.uk

The static personal site and home for Marcos Placona's independent apps.

## Local development

```bash
npm install
npm run dev
```

`npm run dev` starts the site at `http://localhost:4321` — no Ruby, Bundler or Jekyll setup required.

## Content

- Published writing lives in `src/content/blog/`.
- Experiments live in `src/pages/experiments/` and are listed from `src/data/experiments.ts`.
- App pages live in `src/data/apps.ts` and are published at `/apps/<slug>/`, with matching `/privacy/` and `/support/` routes.
- The original Jekyll posts remain in `_posts/` as migration source material. Run `npm run migrate:posts` after editing them, then commit the regenerated Markdown.

## Get the next experiment (signup link)

The homepage `#subscribe` section and the experiment pages share one call to action (`src/components/SubscribeCta.astro`). It reads the hosted signup page from `PUBLIC_SIGNUP_URL` (an `https` URL), falling back to `DEFAULT_SIGNUP_URL` in `src/data/site.ts`. Set it as a repository variable (Settings, Secrets and variables, Variables) and both workflows pass it to the build, or copy `.env.example` to `.env` locally.

While no URL is set the button opens an email to the public contact address asking to hear about the next experiment. It never pretends to be a signup form.

## Checks and deployment

```bash
npm run check
npm run build
```

Pushing `main` deploys the static `dist/` directory to GitHub Pages through `.github/workflows/deploy-pages.yml`. The custom domain is kept in `public/CNAME`.
