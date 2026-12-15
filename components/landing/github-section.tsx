import { GitHubCity, type Week } from "@/components/landing/github-city";
import { fetchGithubData } from "@/lib/github/github";

export async function GitHubSection() {
  const days = (await fetchGithubData("madebyshun")).sort((a, b) => a.date.localeCompare(b.date));

  // Sunday-first weeks, starting with the first one that has any activity.
  const weeks: Week[] = [];
  for (const day of days) {
    if (!weeks.length || new Date(`${day.date}T00:00:00Z`).getUTCDay() === 0) {
      weeks.push({ start: day.date, total: 0, repos: [] });
    }
    const week = weeks[weeks.length - 1];
    week.total += day.count;
    week.repos.push(...(day.newRepositories ?? []).map((repo) => repo.name));
  }
  const first = weeks.findIndex((week) => week.total > 0);
  if (first < 0) return null;

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading">GitHub</h2>
      <GitHubCity weeks={weeks.slice(first)} />
    </section>
  );
}
