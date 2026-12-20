# Adding an experiment

Every YouTube episode built on real agent runs gets an experiment page here once the video is live. The page is the written proof behind the video: the method, the counts, the exact prompt and code, what went wrong, how long it took and what was not tested. `src/pages/experiments/agents-md.astro` is the reference page; match its structure and tone.

## Where things go

- **Data:** one entry in `src/data/experiments.ts`. It feeds `/experiments/`, the homepage card and `/experiments.json`, and the GitHub profile README picks it up from the feed the next day.
- **Page:** `src/pages/experiments/<slug>.astro`, where `<slug>` is the episode's folder name in `~/Projects/Content/videos/<slug>/`.
- **Numbers:** experiments are numbered by run date, oldest first. When you add one, keep the list in that order and renumber the entries after it. URLs use the slug, so renumbering breaks nothing.

## Sources (read these, never write from memory)

All under `~/Projects/Content/videos/<slug>/`:

- `runs/` and its ledger (`runs/ledger.md`, `*.csv`, `*.json`): the counts. Every number on the page must come from here, or from the vault script or brief that cites it.
- `youtube-package.md`: the published title, the YouTube link and the description.
- The script and brief in the vault (`Areas/Content/YouTube/Scripts/`, `Areas/Content/YouTube/Briefs/`): the question, the claims and their sources.
- Review notes (`review-loop/`, `REVIEW.md`): corrections, and anything that was cut because it was wrong.

If the sources disagree, the run ledger wins. If something is not recorded (time spent, a version number), say it was not logged. Do not estimate it.

## Page sections, in order

1. Eyebrow (experiment number and run date), title, one-paragraph lede with the result.
2. "Watch the experiment on YouTube" link, then the stat row (two or three numbers from `stats`) and a one-line note on how they were counted.
3. **The question**: what I wanted to hand over to an agent, and why it matters.
4. **What I handed over, and what I kept.**
5. **The setup**: a table of runs, agents and versions, conditions, prompt, web access, isolation.
6. **The code**: the exact prompt and the exact file or snippet given to the agent, copied verbatim from the runs.
7. **Results**: a table by product or condition, with totals.
8. Findings in plain words, with one short real excerpt where it makes the point.
9. **What went wrong**: mistakes in my method, discarded runs, scorer disagreements, judgement calls that move a number.
10. **How long it took**: clock time from the run logs, and what that figure leaves out.
11. **What I did not test.**
12. **What I would do with this**: one or two practical lines.

## Rules

- British spelling, short sentences, first person. No em dashes. No "it's not X, it's Y". No salesy words.
- Counts, not rates, when the sample is small ("16 of 16", not "100%").
- No client names or client numbers, no raw logs, no local file paths, no account emails, keys or tokens. Named public products are fine.
- Prices in US dollars.
- `npm run check` and `npm run build` must pass before the pull request.
- One pull request per new experiment (a backfill of older ones may share one), opened for Marcos to review. Never merge it yourself: merging `main` deploys the site.
