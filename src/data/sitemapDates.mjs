/**
 * Last real content edit for pages whose sitemap entry should carry a <lastmod>.
 * Dates come from the git history of the files that render each page (src/data/apps.ts and
 * src/pages/apps/). Update a date only when the page's visible content changes. Pages not listed
 * here get no <lastmod>, which is better than a wrong one.
 */
export const sitemapDates = {
  '/experiments/': '2026-12-16',
  '/experiments/agents-md/': '2026-12-16',
  '/apps/': '2026-11-28',
  '/apps/voicecrisp/': '2026-11-28',
  '/apps/voicecrisp/privacy/': '2026-11-28',
  '/apps/voicecrisp/support/': '2026-11-28',
  '/apps/farm-mart/': '2026-11-30',
  '/apps/farm-mart/privacy/': '2026-12-04',
  '/apps/green-room/': '2026-11-28',
};
