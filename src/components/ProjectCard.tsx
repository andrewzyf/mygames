import { motion } from 'motion/react';
import { ArrowUpRight, Github, Smartphone } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{
        type: 'spring',
        stiffness: 320,
        damping: 26,
        delay: Math.min(index * 0.02, 0.18),
      }}
      className="group relative flex flex-col rounded-2xl bg-[#0C0C0F] border border-white/[0.08] hover:border-white/[0.22] transition-colors duration-200 overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.4)]"
    >
      {/* Subtle hover sheen along top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Compact 16:9 Thumbnail Frame */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#121216] border-b border-white/[0.06]">
        <img
          src={project.preview}
          alt={`${project.name} preview`}
          loading={index < 6 ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>

      {/* Minimal Bold Caption Row */}
      <div className="flex items-center justify-between gap-2.5 px-4 py-3.5 sm:px-4 sm:py-4">
        <h3 className="text-lg sm:text-[20px] font-semibold tracking-[-0.02em] text-[#F4F4F6] group-hover:text-white leading-tight truncate">
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Preview ${project.name}`}
            className="text-left after:absolute after:inset-0 after:z-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2] rounded-sm"
          >
            {project.name}
          </button>
        </h3>

        <div className="flex items-center gap-1.5 shrink-0">
          {project.mobileUrl && (
            <a
              href={project.mobileUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`${project.name} Mobile`}
              aria-label={`Open ${project.name} mobile edition`}
              className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#9A9FA8] hover:text-white hover:bg-white/[0.1] hover:border-white/[0.2] transition-colors"
            >
              <Smartphone className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`${project.name} on GitHub`}
              aria-label={`View ${project.name} on GitHub`}
              className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#9A9FA8] hover:text-white hover:bg-white/[0.1] hover:border-white/[0.2] transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] text-[#D4D4D8] group-hover:bg-[#5E6AD2] group-hover:text-white transition-all duration-200"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
