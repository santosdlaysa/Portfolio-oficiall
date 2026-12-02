import { useRef, useState, useEffect, useCallback } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight, Monitor, Server, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROJECTS } from '@/utils/constants';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { MagneticButton } from '@/components/ui/MagneticButton';
import type { ProjectCategory } from '@/types';

type Filter = 'all' | ProjectCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
];

/** Etiqueta do card: projeto com frontend e API aparece como Full Stack. */
function areaBadge(categories: ProjectCategory[]) {
  const front = categories.includes('frontend');
  const back = categories.includes('backend');
  if (front && back) return { label: 'Full Stack', Icon: Layers };
  if (back) return { label: 'Backend', Icon: Server };
  return { label: 'Frontend', Icon: Monitor };
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [filter, setFilter] = useState<Filter>('all');

  const visibleProjects = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));
  const countFor = (value: Filter) =>
    value === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(value)).length;

  const updateArrows = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [updateArrows]);

  // Ao trocar de aba, volta o carrossel para o início
  useEffect(() => {
    carouselRef.current?.scrollTo({ left: 0 });
    updateArrows();
  }, [filter, updateArrows]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = carouselRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-carousel-card]');
    const step = card ? card.offsetWidth + 32 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="projetos" className="relative py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-surface-900" />
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 70% 50%, rgba(180, 74, 255, 0.04) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 container-center section-padding">
        <AnimatedSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-neon-purple/10 border border-neon-purple/20 text-neon-purple px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>💼</span>
            Portfolio
          </div>

          <h2 className="heading-lg text-ink mb-6 font-space">
            Meus projetos pessoais{' '}
            <span className="text-gradient">🚀</span>
          </h2>

          <p className="body-lg text-ink/50 max-w-3xl mx-auto">
            No decorrer dos meus estudos desenvolvi alguns projetos para aplicar conhecimentos práticos,
            desde interfaces simples até aplicações mais complexas.
          </p>
        </AnimatedSection>

        {/* Filtro por área */}
        <div role="tablist" aria-label="Filtrar projetos por área" className="flex justify-center gap-2 mb-10 flex-wrap">
          {FILTERS.map(({ value, label }) => {
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(value)}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-300 ${
                  active
                    ? 'text-white border-transparent shadow-neon-cyan'
                    : 'text-ink/70 border-ink/10 bg-ink/5 hover:border-neon-cyan/30 hover:text-ink'
                }`}
                style={active ? { background: 'linear-gradient(135deg, #a855f7, #b44aff)' } : undefined}
              >
                {label}
                <span className={`text-xs px-2 py-0.5 rounded-full ${active ? 'bg-surface-900/20' : 'bg-ink/10'}`}>
                  {countFor(value)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative">
          {/* Navigation arrows */}
          <button
            type="button"
            aria-label="Projetos anteriores"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center border border-ink/10 bg-surface-900/80 backdrop-blur-sm text-ink transition-all duration-300 hover:border-neon-cyan/40 hover:shadow-neon-cyan disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="Próximos projetos"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center border border-ink/10 bg-surface-900/80 backdrop-blur-sm text-ink transition-all duration-300 hover:border-neon-cyan/40 hover:shadow-neon-cyan disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronRight size={22} />
          </button>

          {/* key={filter}: recria o carrossel ao trocar de aba para a animação de entrada
              rodar de novo. Sem isso, os cards montados depois da 1ª animação ficavam invisíveis. */}
          <motion.div
            key={filter}
            ref={carouselRef}
            onScroll={updateArrows}
            className="flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-4"
            variants={prefersReducedMotion ? {} : containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.id}
              data-carousel-card
              variants={prefersReducedMotion ? {} : itemVariants}
              whileHover={prefersReducedMotion ? {} : {
                y: -8,
                rotateX: 2,
                rotateY: -2,
                transition: { duration: 0.2 },
              }}
              className="group relative flex-shrink-0 w-[85%] sm:w-[340px] lg:w-[360px] snap-start rounded-2xl overflow-hidden border border-ink/5 bg-ink/5 backdrop-blur-sm"
              style={{ perspective: 800 }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://via.placeholder.com/400x200/0a0a14/00f0ff?text=${encodeURIComponent(project.title)}`;
                  }}
                />
                {/* Área do projeto */}
                {(() => {
                  const { label, Icon } = areaBadge(project.categories);
                  return (
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-ink bg-surface-900/80 backdrop-blur-sm border border-ink/10">
                      <Icon size={12} />
                      {label}
                    </div>
                  );
                })()}
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-surface-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: 'linear-gradient(135deg, #a855f7, #b44aff)' }}
                >
                  {index + 1}
                </div>
              </div>

              {/* Neon line at bottom of image */}
              <div className="h-[1px] w-full"
                style={{ background: 'linear-gradient(90deg, #a855f7, #b44aff, #ff00e5)' }}
              />

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-ink mb-2 font-space">
                  {project.title}
                </h3>

                <p className="text-ink/50 text-sm mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies?.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-ink/5 border border-ink/10 text-purple-700 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 text-white hover:shadow-neon-cyan"
                  style={{ background: 'linear-gradient(135deg, #a855f7, #b44aff)' }}
                >
                  <ExternalLink size={16} />
                  Ver Projeto
                </a>
              </div>
            </motion.div>
          ))}
          </motion.div>
        </div>

        {/* Call to action */}
        <AnimatedSection className="text-center mt-12">
          <MagneticButton
            as="a"
            href="https://github.com/santosdlaysa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ink/5 border border-ink/10 text-ink px-6 py-3 rounded-xl hover:border-neon-cyan/30 hover:shadow-neon-cyan transition-all duration-300 font-semibold"
          >
            Ver mais no GitHub
          </MagneticButton>
        </AnimatedSection>
      </div>
    </section>
  );
}
