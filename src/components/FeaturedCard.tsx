import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { Project } from '../data/projects';

interface FeaturedCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function FeaturedCard({ project, onSelect }: FeaturedCardProps) {
  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.16 } }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      aria-label="Featured project"
      className="mb-6 sm:mb-8"
    >
      <motion.button
        type="button"
        onClick={() => onSelect(project)}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        className="group relative w-full text-left grid grid-cols-1 md:grid-cols-12 items-center rounded-2xl bg-[#0C0C0F] border border-[#5E6AD2]/35 hover:border-[#5E6AD2]/75 transition-colors duration-200 overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.45)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2]"
      >
        {/* Subtle top highlight line */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#5E6AD2]/70 to-transparent opacity-70 group-hover:opacity-100 transition-opacity"
          aria-hidden="true"
        />

        {/* Compact 16:9 Preview */}
        <div className="md:col-span-6 lg:col-span-5 relative aspect-video w-full overflow-hidden bg-[#121216] border-b md:border-b-0 md:border-r border-white/[0.07]">
          <img
            src={project.preview}
            alt={`${project.name} featured preview`}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>

        {/* Clean Bold Caption */}
        <div className="md:col-span-6 lg:col-span-7 flex items-center justify-between gap-4 px-5 py-5 sm:px-7 sm:py-6">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#98A1F2]">
              <Sparkles className="h-3.5 w-3.5" />
              Featured
            </span>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white leading-none">
              {project.name}
            </h2>
            <p className="mt-2 text-base sm:text-lg text-[#A1A6B0] font-medium">
              {project.tagline}
            </p>
          </div>

          <span
            className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.1] text-white transition-all duration-200 group-hover:bg-[#5E6AD2] group-hover:border-[#5E6AD2]"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </motion.button>
    </motion.section>
  );
}
