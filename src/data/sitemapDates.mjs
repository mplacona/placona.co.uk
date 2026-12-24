/**
 * Last real content edit for pages whose sitemap entry should carry a <lastmod>.
 * Dates come from the git history of the files that render each page (src/data/apps.ts,
 * src/pages/apps/ and src/pages/experiments/). Update a date only when the page's visible content changes. Pages not listed
 * here get no <lastmod>, which is better than a wrong one.
 */
export const sitemapDates = {
  '/experiments/': '2026-12-20',
  '/experiments/agents-md/': '2026-12-16',
  '/experiments/agent-rerun/': '2026-12-20',
  '/experiments/agent-verify/': '2026-12-20',
  '/experiments/cache-pause-cost/': '2026-12-20',
  '/experiments/docs-for-agents/': '2026-12-20',
  '/experiments/docs-platforms/': '2026-12-20',
  '/experiments/first-call/': '2026-12-20',
  '/experiments/gmail-mcp-send/': '2026-12-20',
  '/experiments/llms-txt-explained/': '2026-12-20',
  '/experiments/mcp-api-cli/': '2026-12-20',
  '/experiments/mcp-server-explained/': '2026-12-20',
  '/experiments/teardown-01/': '2026-12-20',
  '/experiments/teardown-02/': '2026-12-20',
  '/experiments/teardown-03/': '2026-12-20',
  '/experiments/teardown-04/': '2026-12-20',
  '/apps/': '2026-11-28',
  '/apps/voicecrisp/': '2026-11-28',
  '/apps/voicecrisp/privacy/': '2026-11-28',
  '/apps/voicecrisp/support/': '2026-11-28',
  '/apps/farm-mart/': '2026-11-30',
  '/apps/farm-mart/privacy/': '2026-12-04',
  '/apps/green-room/': '2026-11-28',
};
