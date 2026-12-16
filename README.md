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

## Get the next experiment

Deploy the DevRel Bridge `/api/experiments` route first. SubscribeCta posts an email and explicit opt-in, then a ten-minute confirmation code. No credentials in Pages. Preview paths do not submit. The public `/experiments.json` feed is built from the same published experiment data as the index.

## Checks and deployment

```bash
npm run check
npm run build
```

Pushing `main` deploys the static `dist/` directory to GitHub Pages through `.github/workflows/deploy-pages.yml`. The custom domain is kept in `public/CNAME`.
