import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { Project } from '../data/projects';

interface FeaturedCardProps {
  project: Project;
}

export function FeaturedCard({ project }: FeaturedCardProps) {
  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.16 } }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      aria-label="Featured project"
      className="mb-10"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-white border border-[#EAEAEA] hover:border-[#5E6AD2]/50 transition-all duration-200 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(94,106,210,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2]"
      >
        {/* 16:9 Preview */}
        <div className="lg:col-span-7 relative aspect-video w-full overflow-hidden bg-[#F4F4F5] border-b lg:border-b-0 lg:border-r border-[#EAEAEA]">
          <img
            src={project.preview}
            alt={`${project.name} featured preview`}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
          />
        </div>

        {/* Editorial Details */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-tight px-2.5 py-1 rounded-full bg-[#5E6AD2]/8 text-[#5E6AD2] border border-[#5E6AD2]/20">
                <Sparkles className="h-3 w-3" />
                FEATURED PROJECT
              </span>
              <span className="font-mono text-[11px] text-[#71717A]">
                {project.hostLabel}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.03em] text-[#111111] group-hover:text-[#5E6AD2] transition-colors">
                {project.name}
              </h2>
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FAFAFA] text-[#111111] transition-all duration-200 group-hover:bg-[#111111] group-hover:border-[#111111] group-hover:text-white"
                aria-hidden="true"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]" />
              </span>
            </div>

            <p className="mt-3 text-[15px] leading-[1.6] text-[#52525B]">
              {project.description}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[#F0F0F2] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#FAFAFA] text-[#52525B] border border-[#EAEAEA]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#111111] group-hover:text-[#5E6AD2] transition-colors">
              Visit live site
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </a>
    </motion.section>
  );
}
