export type GithubRepository = {
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
};

export function summarizeRepositories(repositories: GithubRepository[]) {
  const original = repositories.filter((repository) => !repository.fork);
  const languages = new Map<string, number>();
  for (const repository of original) {
    if (repository.language) {
      languages.set(repository.language, (languages.get(repository.language) ?? 0) + 1);
    }
  }
  return {
    stars: original.reduce((total, repository) => total + repository.stargazers_count, 0),
    forks: original.reduce((total, repository) => total + repository.forks_count, 0),
    languages: [...languages].sort((a, b) => b[1] - a[1]),
    languageTotal: [...languages.values()].reduce((total, count) => total + count, 0),
  };
}

export async function fetchGithubActivity(username: string) {
  try {
    const base = `https://api.github.com/users/${encodeURIComponent(username)}`;
    const profileResponse = await fetch(base, { signal: AbortSignal.timeout(10000) });
    if (!profileResponse.ok) return null;
    const profile = (await profileResponse.json()) as { public_repos: number; followers: number };
    const repositories: GithubRepository[] = [];
    for (let page = 1; page <= Math.max(1, Math.ceil(profile.public_repos / 100)); page++) {
      const response = await fetch(`${base}/repos?per_page=100&page=${page}`, {
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return { profile, summary: null };
      repositories.push(...((await response.json()) as GithubRepository[]));
    }
    return { profile, summary: summarizeRepositories(repositories) };
  } catch {
    return null;
  }
}