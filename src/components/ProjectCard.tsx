import { motion } from 'motion/react';
import { ArrowUpRight, Github, Smartphone } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 28,
        delay: Math.min(index * 0.035, 0.28),
      }}
      className="group relative flex flex-col rounded-2xl bg-white border border-[#EAEAEA] hover:border-[#C8C8CE] transition-colors duration-200 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
    >
      {/* 16:9 Thumbnail Frame (clickable via stretched link on title) */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#F4F4F5] border-b border-[#EAEAEA]">
        <img
          src={project.preview}
          alt={`${project.name} live preview`}
          loading={index < 6 ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
        />

        {/* Subtle corner category badge */}
        <span className="absolute top-3 left-3 font-mono text-[10px] font-medium tracking-tight px-2 py-0.5 rounded-md bg-white/92 backdrop-blur-sm text-[#18181B] border border-black/8 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
          {project.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#111111] leading-snug group-hover:text-[#5E6AD2] transition-colors duration-200">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} (${project.hostLabel})`}
              className="after:absolute after:inset-0 after:z-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2] rounded-sm"
            >
              {project.name}
            </a>
          </h3>

          {/* Animated diagonal arrow gliding into place on hover */}
          <span
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-transparent text-[#71717A] transition-all duration-200 group-hover:border-[#EAEAEA] group-hover:bg-[#FAFAFA] group-hover:text-[#111111]"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]" />
          </span>
        </div>

        <p className="mt-2 text-[13.5px] leading-[1.55] text-[#52525B] line-clamp-2">
          {project.description}
        </p>

        {/* Footer row: flex layout prevents overlap at any viewport width */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10.5px] font-medium px-2 py-0.5 rounded-md bg-[#FAFAFA] text-[#52525B] border border-[#EAEAEA]"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.githubUrl || project.mobileUrl) && (
            <div className="relative z-10 flex items-center gap-1.5 shrink-0">
              {project.mobileUrl && (
                <a
                  href={project.mobileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${project.name} Mobile Edition`}
                  aria-label={`Open ${project.name} mobile edition`}
                  className="inline-flex items-center gap-1 h-7 px-2 rounded-lg bg-[#FAFAFA] border border-[#EAEAEA] text-[#52525B] hover:text-[#111111] hover:border-[#C8C8CE] hover:bg-white transition-colors font-mono text-[10px]"
                >
                  <Smartphone className="h-3 w-3" />
                  <span>Mobile</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`View ${project.name} on GitHub`}
                  aria-label={`View ${project.name} source code on GitHub`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FAFAFA] border border-[#EAEAEA] text-[#71717A] hover:text-[#111111] hover:border-[#C8C8CE] hover:bg-white transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
