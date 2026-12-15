import "server-only";

export type NewRepository = {
  name: string;
  stars: number;
};

export type Contribution = {
  date: string;
  count: number;
  newRepositories?: NewRepository[];
};

type Repository = {
  name: string;
  created_at: string;
  fork: boolean;
  stargazers_count: number;
};

/** Blue Agent is no longer being built, so its repos are not named on the site. */
const RETIRED = /blue-?(agent|bot|studio)/i;

const options = () => ({ next: { revalidate: 86_400 }, signal: AbortSignal.timeout(8000) });

/**
 * Reads the calendar GitHub shows every visitor, without a token, so private
 * activity can never end up on the site.
 */
export async function fetchGithubData(username: string): Promise<Contribution[]> {
  try {
    const [calendar, repositories] = await Promise.all([
      fetch(`https://github.com/users/${username}/contributions`, options()),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`, options()),
    ]);
    if (!calendar.ok) throw new Error(`calendar ${calendar.status}`);
    const html = await calendar.text();

    const counts = new Map<string, number>();
    for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)/g)) {
      counts.set(id, Number.parseInt(text.replace(/,/g, ""), 10) || 0);
    }

    const created = new Map<string, NewRepository[]>();
    if (repositories.ok) {
      for (const repo of (await repositories.json()) as Repository[]) {
        if (repo.fork || RETIRED.test(repo.name)) continue;
        const date = repo.created_at.slice(0, 10);
        created.set(date, [
          ...(created.get(date) ?? []),
          { name: repo.name, stars: repo.stargazers_count },
        ]);
      }
    }

    return [...html.matchAll(/data-date="([\d-]+)"\s+id="([^"]+)"/g)].map(([, date, id]) => ({
      date,
      count: counts.get(id) ?? 0,
      newRepositories: created.get(date),
    }));
  } catch (error) {
    console.error("GitHub calendar failed:", error);
    return [];
  }
}
