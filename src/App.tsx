import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Github, Archive, ChevronDown } from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  CATEGORIES,
  GITHUB_PROFILE,
  PROJECTS,
  type FilterCategory,
} from './data/projects';
import { FeaturedCard } from './components/FeaturedCard';
import { ProjectCard } from './components/ProjectCard';

export function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [archiveOpen, setArchiveOpen] = useState(false);

  const featuredProject = useMemo(
    () => PROJECTS.find((p) => p.featured),
    []
  );

  const showFeatured =
    Boolean(featuredProject) &&
    (activeCategory === 'All' || activeCategory === featuredProject?.category);

  const gridProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      if (showFeatured && p.featured) return false;
      if (activeCategory === 'All') return true;
      return p.category === activeCategory;
    });
  }, [activeCategory, showFeatured]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      All: PROJECTS.length,
      'Web Apps': 0,
      'AI & Tools': 0,
      'Games & 3D': 0,
      Experiments: 0,
    };
    for (const p of PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] flex flex-col">
      {/* Editorial Header */}
      <header className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            {/* Masked text reveal */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A] mb-3"
              >
                Master Catalog · {PROJECTS.length} Live Builds
              </motion.p>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-[#111111] leading-[1.05]"
              >
                Azy Showcase
              </motion.h1>
            </div>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-3 text-[15.5px] sm:text-base text-[#52525B] max-w-xl leading-relaxed"
              >
                Interactive web apps, 3D browser games, AI tools, and weekend
                experiments—every card links straight to the live build.
              </motion.p>
            </div>
          </div>

          {/* Prominent @andrewzyf GitHub Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <a
              href={GITHUB_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-[#EAEAEA] hover:border-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200"
            >
              <Github className="h-4 w-4 text-[#111111]" />
              <span className="font-mono text-xs font-medium text-[#111111]">
                {GITHUB_PROFILE.handle}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A] group-hover:text-[#111111] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </header>

      {/* Sticky Horizontal Category Filter Pill Bar */}
      <nav
        aria-label="Project categories"
        className="sticky top-0 z-30 bg-[#FAFAFA]/85 backdrop-blur-md border-y border-[#EAEAEA]"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#52525B] hover:text-[#111111]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={`font-mono text-[10.5px] ${
                        isActive ? 'text-white/70' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline-block font-mono text-[11px] text-[#71717A] shrink-0">
            Click any card to launch ↗
          </span>
        </div>
      </nav>

      {/* Main Catalog */}
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-20">
        {/* Featured Spotlight (Endrue) */}
        <AnimatePresence mode="popLayout">
          {showFeatured && featuredProject && (
            <FeaturedCard key="featured-endrue" project={featuredProject} />
          )}
        </AnimatePresence>

        {/* Responsive 3-Column Desktop Grid (gap: 24px) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {gridProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Muted Archive / Source-Only Section */}
        <section
          aria-labelledby="archive-heading"
          className="mt-20 pt-10 border-t border-[#EAEAEA]"
        >
          <button
            type="button"
            onClick={() => setArchiveOpen((prev) => !prev)}
            aria-expanded={archiveOpen}
            className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer focus:outline-none"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-[#EAEAEA] text-[#71717A]">
                <Archive className="h-4 w-4" />
              </span>
              <div>
                <h2
                  id="archive-heading"
                  className="text-sm font-semibold tracking-[-0.01em] text-[#3F3F46] group-hover:text-[#111111] transition-colors"
                >
                  Archive &amp; Source-Only Repositories
                </h2>
                <p className="text-xs text-[#71717A]">
                  {ARCHIVE_PROJECTS.length} local-only builds and offline
                  experiments — source code available on GitHub.
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#71717A] group-hover:text-[#111111] transition-colors">
              <span>{archiveOpen ? 'Hide' : 'Show'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  archiveOpen ? 'rotate-180' : ''
                }`}
              />
            </span>
          </button>

          <AnimatePresence initial={false}>
            {archiveOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ARCHIVE_PROJECTS.map((item) => (
                    <a
                      key={item.id}
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between p-4 rounded-xl bg-white/70 border border-[#EAEAEA] hover:border-[#C8C8CE] hover:bg-white transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#27272A] group-hover:text-[#111111]">
                            {item.name}
                          </h3>
                          <Github className="h-3.5 w-3.5 text-[#A1A1AA] group-hover:text-[#111111] transition-colors shrink-0" />
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#71717A]">
                          {item.summary}
                        </p>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-[#F4F4F5] flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-[#A1A1AA]">
                          {item.stack.join(' · ')}
                        </span>
                        <span className="font-mono text-[10px] text-[#71717A]">
                          {item.status}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#EAEAEA] bg-white">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold tracking-[-0.02em] text-[#111111]">
              Azy Showcase
            </span>
            <span className="text-[#D4D4D8]">/</span>
            <span className="font-mono text-xs text-[#71717A]">
              Built with React, Tailwind &amp; Motion
            </span>
          </div>

          <a
            href={GITHUB_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs text-[#52525B] hover:text-[#111111] transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>github.com/andrewzyf</span>
            <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
