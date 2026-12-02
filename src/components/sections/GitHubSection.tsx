import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, ExternalLink, Github, GitFork, Star, Clock } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { GITHUB_USERNAME } from '@/utils/constants';
import { fetchGitHubRepos, LANGUAGE_COLORS, timeAgo, type GitHubRepo } from '@/services/github';

const PAGE_SIZE = 6;

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; repos: GitHubRepo[] };

export function GitHubSection() {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState<State>({ status: 'loading' });
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    const controller = new AbortController();
    fetchGitHubRepos(GITHUB_USERNAME, controller.signal)
      .then((repos) => setState({ status: 'success', repos }))
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          console.error('Falha ao carregar repositórios do GitHub', error);
          setState({ status: 'error' });
        }
      });
    return () => controller.abort();
  }, []);

  // Linguagens mais usadas (por quantidade de repositórios)
  const topLanguages = useMemo(() => {
    if (state.status !== 'success') return [];
    const counts = new Map<string, number>();
    for (const repo of state.repos) {
      if (repo.language) counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
    const total = [...counts.values()].reduce((a, b) => a + b, 0);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, percent: Math.round((count / total) * 100) }));
  }, [state]);

  const profileUrl = `https://github.com/${GITHUB_USERNAME}`;

  return (
    <section id="github" className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-surface-900" />

      <div className="relative z-10 container-center section-padding">
        <AnimatedSection className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-neon-purple/10 border border-neon-purple/20 text-neon-purple px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Github size={16} />
            GitHub
          </div>

          <h2 className="heading-lg text-ink mb-6 font-space">
            Direto do meu <span className="text-gradient">GitHub</span>
          </h2>

          <p className="body-lg max-w-3xl mx-auto">
            Repositórios atualizados automaticamente: o que estou construindo agora, em tempo real.
          </p>
        </AnimatedSection>

        {state.status === 'loading' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Carregando repositórios">
            {Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <div key={i} className="h-48 rounded-2xl border border-ink/10 bg-ink/5 animate-pulse" />
            ))}
          </div>
        )}

        {state.status === 'error' && (
          <div className="text-center rounded-2xl border border-ink/10 bg-ink/5 p-8">
            <p className="text-ink/70 mb-4">Não foi possível carregar os repositórios agora.</p>
            <a href={profileUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-neon-purple hover:underline">
              <Github size={16} /> Ver perfil no GitHub
            </a>
          </div>
        )}

        {state.status === 'success' && (
          <>
            {/* Resumo: total e linguagens */}
            <AnimatedSection className="mb-8 rounded-2xl border border-ink/10 bg-ink/5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                <p className="text-ink font-semibold">
                  {state.repos.length} repositórios públicos
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/70">
                  {topLanguages.map((lang) => (
                    <span key={lang.name} className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: LANGUAGE_COLORS[lang.name] ?? '#a855f7' }} />
                      {lang.name} <span className="text-ink/40">{lang.percent}%</span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex h-2 rounded-full overflow-hidden bg-ink/10" aria-hidden>
                {topLanguages.map((lang) => (
                  <div key={lang.name} style={{ width: `${lang.percent}%`, background: LANGUAGE_COLORS[lang.name] ?? '#a855f7' }} />
                ))}
              </div>
            </AnimatedSection>

            {/* Repositórios */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {state.repos.slice(0, visible).map((repo, i) => (
                <motion.article
                  key={repo.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : (i % PAGE_SIZE) * 0.05 }}
                  className="flex flex-col rounded-2xl border border-ink/10 bg-ink/5 p-5 transition-all duration-300 hover:border-neon-purple/40 hover:-translate-y-1 hover:shadow-neon-purple"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-lg font-bold text-ink font-space break-all">{repo.name}</h3>
                    <span className="flex-shrink-0 inline-flex items-center gap-1 text-xs text-ink/50" title="Último push">
                      <Clock size={12} /> {timeAgo(repo.pushed_at)}
                    </span>
                  </div>

                  <p className={`text-sm mb-4 flex-1 ${repo.description ? 'text-ink/60' : 'text-ink/35 italic'}`}>
                    {repo.description ?? 'Sem descrição.'}
                  </p>

                  {repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {repo.topics.slice(0, 4).map((topic) => (
                        <span key={topic} className="px-2 py-0.5 rounded-full text-xs bg-neon-purple/10 text-purple-700">
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-3 text-ink/60">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ background: LANGUAGE_COLORS[repo.language] ?? '#a855f7' }} />
                          {repo.language}
                        </span>
                      )}
                      {repo.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1"><Star size={13} /> {repo.stargazers_count}</span>
                      )}
                      {repo.forks_count > 0 && (
                        <span className="inline-flex items-center gap-1"><GitFork size={13} /> {repo.forks_count}</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {repo.homepage && (
                        <a href={repo.homepage} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-neon-purple hover:underline">
                          <ExternalLink size={14} /> Site
                        </a>
                      )}
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-ink/70 hover:text-ink">
                        <Code2 size={14} /> Código
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-10">
              {visible < state.repos.length && (
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                  className="btn-gradient"
                >
                  Mostrar mais
                </button>
              )}
              <MagneticButton
                as="a"
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink/5 border border-ink/10 text-ink px-6 py-3 rounded-xl hover:border-neon-cyan/30 hover:shadow-neon-cyan transition-all duration-300 font-semibold"
              >
                <Github size={18} /> Ver perfil completo
              </MagneticButton>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
