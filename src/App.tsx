import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Github, ChevronDown } from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  CATEGORY_ROUTES,
  GITHUB_PROFILE,
  PATH_TO_CATEGORY,
  PROJECTS,
  type FilterCategory,
  type Project,
} from './data/projects';
import { FeaturedCard } from './components/FeaturedCard';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';

function parseLocation(): {
  category: FilterCategory;
  projectId: string | null;
} {
  const rawPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (rawPath.startsWith('/project/')) {
    const id = rawPath.slice('/project/'.length);
    return { category: 'All', projectId: id || null };
  }
  return {
    category: PATH_TO_CATEGORY[rawPath] ?? 'All',
    projectId: null,
  };
}

function getPathForCategory(category: FilterCategory): string {
  return (
    CATEGORY_ROUTES.find((r) => r.category === category)?.path ?? '/'
  );
}

export function App() {
  const initial = useMemo(() => parseLocation(), []);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>(
    initial.category
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    initial.projectId
  );
  const [archiveOpen, setArchiveOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocation();
      setActiveCategory(parsed.category);
      setSelectedProjectId(parsed.projectId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSelectCategory = useCallback((category: FilterCategory) => {
    setActiveCategory(category);
    setSelectedProjectId(null);
    const nextPath = getPathForCategory(category);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  }, []);

  const handleOpenProject = useCallback((project: Project) => {
    setSelectedProjectId(project.id);
    const nextPath = `/project/${project.id}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProjectId(null);
    const fallbackPath = getPathForCategory(activeCategory);
    if (window.location.pathname !== fallbackPath) {
      window.history.pushState(null, '', fallbackPath);
    }
  }, [activeCategory]);

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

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
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectCategory('All');
                }}
                className="focus:outline-none"
              >
                Azy Showcase
              </a>
            </motion.h1>
          </div>

          {/* Eye-Catching @andrewzyf GitHub CTA */}
          <motion.a
            href={GITHUB_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="group relative inline-flex rounded-full p-[1.5px] bg-gradient-to-r from-[#5E6AD2] via-[#9BA5FF] to-[#5E6AD2] shadow-[0_0_28px_rgba(94,106,210,0.38)] hover:shadow-[0_0_38px_rgba(94,106,210,0.6)] transition-shadow"
          >
            <span className="inline-flex items-center gap-3 min-h-[46px] px-5 py-2 rounded-full bg-[#0B0C14] group-hover:bg-[#111322] transition-colors">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <Github className="h-5 w-5 text-white" />
              <span className="flex flex-col leading-none">
                <span className="font-mono text-sm sm:text-base font-semibold text-white">
                  {GITHUB_PROFILE.handle}
                </span>
                <span className="text-[10.5px] font-medium text-[#A5B0FF] mt-0.5">
                  GitHub Profile
                </span>
              </span>
              <ArrowUpRight className="h-4.5 w-4.5 text-[#A5B0FF] group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </motion.a>
        </div>
      </header>

      {/* Sticky Touch-Friendly Category Sub-Routes Bar */}
      <nav
        aria-label="Project categories"
        className="sticky top-0 z-30 bg-[#050506]/85 backdrop-blur-xl border-y border-white/[0.07]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {CATEGORY_ROUTES.map(({ category, path, label }) => {
              const isActive = activeCategory === category;
              return (
                <a
                  key={category}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectCategory(category);
                  }}
                  className={`relative shrink-0 inline-flex items-center min-h-[42px] px-4 sm:px-5 rounded-full text-sm sm:text-base font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2] ${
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
                  <span className="relative z-10">{label}</span>
                </a>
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
            <FeaturedCard
              key="featured-endrue"
              project={featuredProject}
              onSelect={handleOpenProject}
            />
          )}
        </AnimatePresence>

        {/* Responsive Grid: 1 col Mobile, 2 cols iPad, 3 cols Desktop */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {gridProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={handleOpenProject}
              />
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
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5E6AD2]/15 border border-[#5E6AD2]/40 font-mono text-sm font-medium text-[#C3CAFF] hover:text-white hover:bg-[#5E6AD2]/25 transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>{GITHUB_PROFILE.handle}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>

      {/* App Store Style Project Detail Modal */}
      <ProjectModal project={selectedProject} onClose={handleCloseProject} />
    </div>
  );
}

export default App;
