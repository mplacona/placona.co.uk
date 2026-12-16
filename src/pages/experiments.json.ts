import { experiments } from '../data/experiments';

export function GET() {
  return Response.json({
    experiments: experiments.map(({ slug, title, date, summary }) => ({ slug, title, date, summary }))
      .sort((first, second) => second.date.localeCompare(first.date))
  });
}
