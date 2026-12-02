// Busca os repositórios públicos direto da API do GitHub.
// Sem token: o limite é de 60 requisições por hora por visitante,
// por isso guardamos o resultado no localStorage por 1 hora.

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}

const CACHE_TTL_MS = 60 * 60 * 1000;

interface CacheEntry {
  savedAt: number;
  repos: GitHubRepo[];
}

function readCache(key: string): GitHubRepo[] | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const entry = JSON.parse(raw) as CacheEntry;
    return Date.now() - entry.savedAt < CACHE_TTL_MS ? entry.repos : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, repos: GitHubRepo[]) {
  try {
    localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), repos } satisfies CacheEntry));
  } catch {
    // modo anônimo ou armazenamento cheio: segue sem cache
  }
}

/** Repositórios públicos próprios (sem forks nem arquivados), do mais recente para o mais antigo. */
export async function fetchGitHubRepos(username: string, signal?: AbortSignal): Promise<GitHubRepo[]> {
  const cacheKey = `github-repos:${username}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`,
    { headers: { Accept: 'application/vnd.github+json' }, signal }
  );
  if (!response.ok) {
    throw new Error(`GitHub respondeu ${response.status}`);
  }

  const repos = ((await response.json()) as GitHubRepo[])
    .filter((repo) => !repo.fork && !repo.archived)
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));

  writeCache(cacheKey, repos);
  return repos;
}

/** Cores oficiais do GitHub para as linguagens mais comuns. */
export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  'C#': '#178600',
  Java: '#b07219',
  Dart: '#00B4AB',
  Vue: '#41b883',
  Shell: '#89e051',
  PHP: '#4F5D95',
  Kotlin: '#A97BFF',
  Swift: '#F05138',
};

/** "há 3 dias", "há 2 meses"… */
export function timeAgo(iso: string): string {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return 'agora';
}
