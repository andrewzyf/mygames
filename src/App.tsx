import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Github, ChevronDown } from 'lucide-react';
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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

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

  return (
    <div className="min-h-screen bg-[#050506] text-[#F4F4F6] flex flex-col">
      {/* Subtle Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#5E6AD2]"
        aria-hidden="true"
      />

      {/* Minimal Dark Header */}
      <header className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] text-white leading-[1.02]"
            >
              Azy Showcase
            </motion.h1>
          </div>

          <motion.a
            href={GITHUB_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="group inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2 rounded-full bg-[#0C0C0F] border border-white/[0.1] hover:border-white/[0.25] transition-colors"
          >
            <Github className="h-5 w-5 text-white" />
            <span className="font-mono text-sm sm:text-base font-medium text-[#F4F4F6]">
              {GITHUB_PROFILE.handle}
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#9A9FA8] group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>
      </header>

      {/* Sticky Touch-Friendly Category Bar (Mobile, iPad, Desktop) */}
      <nav
        aria-label="Project categories"
        className="sticky top-0 z-30 bg-[#050506]/85 backdrop-blur-xl border-y border-white/[0.07]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 min-h-[42px] px-4 sm:px-5 rounded-full text-sm sm:text-base font-semibold transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2] ${
                    isActive
                      ? 'text-[#050506]'
                      : 'text-[#9A9FA8] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Compact Main Catalog */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16">
        {/* Featured Spotlight: Endrue */}
        <AnimatePresence mode="popLayout">
          {showFeatured && featuredProject && (
            <FeaturedCard key="featured-endrue" project={featuredProject} />
          )}
        </AnimatePresence>

        {/* Responsive Grid: 1 col Mobile, 2 cols iPad, 3 cols Desktop */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {gridProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Minimal Archive Toggle */}
        <section
          aria-labelledby="archive-heading"
          className="mt-14 pt-8 border-t border-white/[0.07]"
        >
          <button
            type="button"
            onClick={() => setArchiveOpen((prev) => !prev)}
            aria-expanded={archiveOpen}
            className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left group cursor-pointer focus:outline-none"
          >
            <h2
              id="archive-heading"
              className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#9A9FA8] group-hover:text-white transition-colors"
            >
              Archive on GitHub ({ARCHIVE_PROJECTS.length})
            </h2>
            <ChevronDown
              className={`h-5 w-5 text-[#9A9FA8] group-hover:text-white transition-transform duration-200 ${
                archiveOpen ? 'rotate-180' : ''
              }`}
            />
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
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {ARCHIVE_PROJECTS.map((item) => (
                    <motion.a
                      key={item.id}
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      className="group flex items-center justify-between gap-3 px-4 py-3.5 min-h-[48px] rounded-xl bg-[#0C0C0F] border border-white/[0.07] hover:border-white/[0.2] transition-colors"
                    >
                      <span className="text-base sm:text-lg font-medium text-[#D4D4D8] group-hover:text-white truncate">
                        {item.name}
                      </span>
                      <Github className="h-4.5 w-4.5 text-[#71717A] group-hover:text-white transition-colors shrink-0" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/[0.07]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-wrap items-center justify-between gap-4">
          <span className="text-base font-semibold tracking-[-0.02em] text-white">
            Azy Showcase
          </span>

          <a
            href={GITHUB_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-sm text-[#9A9FA8] hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>{GITHUB_PROFILE.handle}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
