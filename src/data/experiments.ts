export type Experiment = {
  slug: string;
  number: number;
  title: string;
  /** ISO date the runs were done. */
  date: string;
  question: string;
  /** One sentence for lists and cards. */
  summary: string;
  stats: { value: string; label: string }[];
};

export const experiments: Experiment[] = [
  {
    slug: 'agents-md',
    number: 1,
    title: 'Does a five-line AGENTS.md make coding agents write the current version?',
    date: '2026-11-24',
    question:
      'Can I hand the job of keeping a coding agent up to date to five lines in a file, and does the file name matter?',
    summary:
      'Ninety-six runs across Claude Code and Codex, eight products and three conditions. The same five lines gave 32 of 32 current answers in AGENTS.md and 8 of 32 in README.md.',
    stats: [
      { value: '32 of 32', label: 'current with the lines in AGENTS.md' },
      { value: '8 of 32', label: 'current with the same lines in README.md' },
      { value: '3 of 32', label: 'current with an empty folder' }
    ]
  }
];

export const formatExperimentDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
