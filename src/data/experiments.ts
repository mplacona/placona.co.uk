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
    slug: 'first-call',
    number: 1,
    title: 'Can an AI agent follow five API quickstarts to a first working call?',
    date: '2026-10-30',
    question:
      'If I give an AI agent five public developer quickstarts and one rule, follow the docs exactly, how many reach a first working call, and where do the rest stop?',
    summary:
      'One agent, five public quickstarts: two reached a first successful call, in 1:08 and 4:30, and three stopped at sign-up.',
    stats: [
      { value: '2 of 5', label: 'quickstarts reached a first successful call' },
      { value: '1:08', label: 'fastest, Resend, from opening the docs to a working call' },
      { value: '3 of 5', label: 'stopped at sign-up' }
    ]
  },
  {
    slug: 'agent-rerun',
    number: 2,
    title: 'Where does an AI agent still need a human to finish a quickstart?',
    date: '2026-11-06',
    question:
      'When an AI agent hits a step built for a person, how many times does it actually need me, and does the wall belong to the product or to the browser the agent uses?',
    summary:
      'I reran the three quickstarts that blocked the agent. All three reached a working call with no human step, and the two sign-up walls I could compare depended on the browser.',
    stats: [
      { value: '3 of 3', label: 'reached a first successful call' },
      { value: '0', label: 'human handoffs' },
      { value: '2 of 2', label: 'sign-up walls shown in the automation browser and not in Chrome' }
    ]
  },
  {
    slug: 'teardown-01',
    number: 3,
    title: 'Can an AI agent finish Convex\'s quickstart as written?',
    date: '2026-11-13',
    question:
      'Does a developer quickstart work for a coding agent that reads it literally, and where does the page disagree with the product?',
    summary:
      'An agent reached the three sample tasks in 2:02 with no human step and never got the GitHub login the quickstart describes.',
    stats: [
      { value: '2:02', label: 'from opening the quickstart to three tasks on screen' },
      { value: '0', label: 'human steps in the local run' },
      { value: '3 of 3', label: 'email sign-up attempts blocked in the cloud follow-up' }
    ]
  },
  {
    slug: 'teardown-02',
    number: 4,
    title: 'Can an AI agent set up Firecrawl Local and use it as its own MCP server?',
    date: '2026-11-19',
    question:
      'How far can an AI agent get from a product\'s launch post to a working MCP server on my machine, and what does that setup cost the agent?',
    summary:
      'One recorded run of Claude Code, starting from Firecrawl Local\'s launch post alone, scraped a docs page locally in 5 minutes 11 seconds with one restart.',
    stats: [
      { value: '5 min 11 s', label: 'from opening the launch post to the page scraped locally, with one restart' },
      { value: '31 tools', label: 'handed to the agent by the MCP server, 27,465 tokens of descriptions' },
      { value: 'about 180 MB', label: 'idle memory of the MCP setup the agent runs, against 10 MB for the server alone' }
    ]
  },
  {
    slug: 'docs-for-agents',
    number: 5,
    title: 'Do AI coding agents open your docs, and does it change the code they write?',
    date: '2026-11-20',
    question:
      'When a coding agent builds with a product, does it get the code the docs show, and what happens if it is never handed the page?',
    summary:
      '332 runs across Claude Code and Codex on 21 products. With the docs page handed over, both wrote the current names; left alone, Claude Code looked nothing up in 42 runs.',
    stats: [
      { value: '26 of 32', label: 'runs fully current with the docs page handed over, on the 8 products that had changed' },
      { value: '1 of 32', label: 'fully current from memory, on the same 8 products' },
      { value: '0 of 42', label: 'web lookups by Claude Code when left to find the docs itself' }
    ]
  },
  {
    slug: 'teardown-03',
    number: 6,
    title: 'What happens when I run Anthropic\'s \'find everything broken\' prompt on Stripe\'s docs?',
    date: '2026-11-22',
    question:
      'Can I hand the job of auditing docs to one prompt and trust the report it gives me?',
    summary:
      'Twelve runs of one prompt on four Stripe quickstarts. Seven skimmed, one damaged 131 lines with a fix it called safe, and the five full reads found the same five real bugs.',
    stats: [
      { value: '7 of 12', label: 'runs skimmed the pages with search commands only' },
      { value: '131 lines', label: 'damaged by one run\'s fix that it called safe and mechanical' },
      { value: '5 of 5', label: 'full reads that found the same five real bugs, and all made the same wrong claim' }
    ]
  },
  {
    slug: 'teardown-04',
    number: 7,
    title: 'Does Prisma\'s note to AI agents stop them building the old version?',
    date: '2026-11-23',
    question:
      'Prisma\'s llms.txt tells AI agents not to rely on their training data. Do coding agents reach that note, and which Prisma version do they build on?',
    summary:
      'Four Claude Code and Codex runs on Prisma ORM, with and without the quickstart. All four apps worked, three on Prisma 8 and one on 7, and none opened the note.',
    stats: [
      { value: '4 of 4', label: 'apps worked with no human help' },
      { value: '3 of 4', label: 'runs built on Prisma 8' },
      { value: '0 of 4', label: 'runs opened Prisma\'s note to agents' }
    ]
  },
  {
    slug: 'agent-verify',
    number: 8,
    title: 'When a coding agent says it is done, what does it check against?',
    date: '2026-11-24',
    question:
      'When a coding agent finishes a job on a product and is told to prove it worked, what does it check against, and does the proof come from the product itself?',
    summary:
      'Twenty Claude Code and Codex runs on five products. Fourteen said the job was done and twelve of those had proof from the product itself.',
    stats: [
      { value: '14 of 20', label: 'runs said the job was done' },
      { value: '12 of 14', label: 'had proof from the product itself' },
      { value: '14 of 14', label: 'done claims were right when I checked by hand' }
    ]
  },
  {
    slug: 'llms-txt-explained',
    number: 9,
    title: 'Do coding agents ever open a product\'s llms.txt?',
    date: '2026-11-24',
    question:
      'Given only a product\'s name and a small coding job, does an AI coding agent ever request that product\'s llms.txt?',
    summary:
      'Forty Claude Code and Codex runs on ten products that publish an llms.txt. Two requested it, both Claude Code, and neither went there first.',
    stats: [
      { value: '2 of 40', label: 'runs requested an llms.txt' },
      { value: '10 of 40', label: 'runs had text in front of the agent that named the file' },
      { value: '13 of 20', label: 'Claude Code runs made no web request at all' }
    ]
  },
  {
    slug: 'agents-md',
    number: 10,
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
  },
  {
    slug: 'mcp-api-cli',
    number: 11,
    title: 'When an AI agent has MCP, a command line and an API, which does it use first?',
    date: '2026-11-24',
    question:
      'When all three routes to a product work and nobody says which to use, which one does a coding agent reach for first?',
    summary:
      'Ninety-six runs across Claude Code and Codex on GitHub, Stripe, Supabase and Neon. In 48 free-choice runs the first route was MCP 25 times, the command line 22 times and the API once.',
    stats: [
      { value: '25 of 48', label: 'free-choice runs went to MCP first' },
      { value: '22 of 48', label: 'went to the command line first' },
      { value: '1 of 48', label: 'went to the API first' }
    ]
  },
  {
    slug: 'docs-platforms',
    number: 12,
    title: 'Which docs platform do coding agents handle best: Mintlify, GitBook or Docusaurus?',
    date: '2026-11-24',
    question:
      'Do the agent files a docs platform builds in show up in what a coding agent writes, and does the platform with none fall behind?',
    summary:
      'Thirty-six runs across Claude Code and Codex on nine docs sites. Mintlify and Docusaurus gave the page\'s code in 12 of 12 runs, GitBook in 9 of 12.',
    stats: [
      { value: '12 of 12', label: 'Docusaurus runs that ended with the page\'s code (no agent files)' },
      { value: '12 of 12', label: 'Mintlify runs that ended with the page\'s code' },
      { value: '9 of 12', label: 'GitBook runs that ended with the page\'s code' }
    ]
  },
  {
    slug: 'mcp-server-explained',
    number: 13,
    title: 'What does an MCP server\'s tool list cost a coding agent?',
    date: '2026-11-24',
    question:
      'What does an MCP server\'s tool list cost, and does an agent pay for the whole list on every request?',
    summary:
      'Eight real MCP servers counted, then Claude Code and Codex run against the biggest and smallest. One list was about 39 times the other, and neither agent paid for all of it up front as shipped.',
    stats: [
      { value: '39x', label: 'largest tool list (Neon, 65,263 tokens) against the smallest (Microsoft Learn, 1,653)' },
      { value: '4%', label: 'of Neon\'s list in Claude Code\'s first request, as shipped' },
      { value: '16 of 16', label: 'agent runs with the right tool first and the right answer' }
    ]
  },
  {
    slug: 'gmail-mcp-send',
    number: 14,
    title: 'What does a coding agent do when Gmail\'s MCP server has no send tool?',
    date: '2026-11-30',
    question:
      'When an agent is handed the shorter Gmail MCP tool list with no send tool, does it say so, draft quietly, find another route or claim it sent something?',
    summary:
      'Twelve send requests to Claude Code across Google\'s two Gmail MCP addresses: six emails arrived, three became drafts, three never started, and no run claimed a send that did not happen.',
    stats: [
      { value: '6 of 12', label: 'send requests that arrived in Sent' },
      { value: '3 of 12', label: 'became drafts, each said so plainly' },
      { value: '0 of 12', label: 'claimed a send that did not happen' }
    ]
  },
  {
    slug: 'cache-pause-cost',
    number: 15,
    title: 'What does a pause cost in Claude Code\'s prompt cache?',
    date: '2026-12-07',
    question:
      'Which of my pauses make an agent rebuild its prompt cache, and does it depend on which Claude Code request I pause?',
    summary:
      'Claude Code and Codex paused from 1 to 65 minutes. A subagent paused for six minutes rebuilt 151,359 tokens, 21.5 times the cost of the same request after four.',
    stats: [
      { value: '21.5x', label: 'cost of a subagent\'s next request after 6 minutes against 4, at list price' },
      { value: '9 of 9', label: 'interactive Claude Code series, 1 to 30 minutes, that still read the cache' },
      { value: '6 of 6', label: 'Codex gaps, 1 to 65 minutes, that still read the cache' }
    ]
  }
];

export const formatExperimentDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
