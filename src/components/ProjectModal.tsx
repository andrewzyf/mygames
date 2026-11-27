import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Globe,
  Images,
  Play,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [viewMode, setViewMode] = useState<'gallery' | 'live'>('gallery');
  const [activeShot, setActiveShot] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    setViewMode('gallery');
    setActiveShot(0);
    setIframeLoaded(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const shots = project?.gallery?.length
    ? project.gallery
    : project
      ? [project.preview]
      : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md p-0 sm:p-5 lg:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[920px] max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#0C0C10] border border-white/[0.12] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            {/* Top accent hairline */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#5E6AD2]/80 to-transparent"
              aria-hidden="true"
            />

            {/* App Store Style Header */}
            <div className="sticky top-0 z-20 flex items-start sm:items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 bg-[#0C0C10]/92 backdrop-blur-xl border-b border-white/[0.08]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#5E6AD2]/20 text-[#A5B0FF] border border-[#5E6AD2]/35">
                      <Sparkles className="h-3 w-3" />
                      Featured
                    </span>
                  )}
                  <span className="font-mono text-xs text-[#9A9FA8]">
                    {project.category}
                  </span>
                  <span className="text-white/20">·</span>
                  <span className="font-mono text-xs text-[#71717A] truncate">
                    {project.hostLabel}
                  </span>
                </div>

                <h2
                  id="modal-project-title"
                  className="mt-1 text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white leading-tight truncate"
                >
                  {project.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <motion.a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 sm:px-5 rounded-full bg-[#5E6AD2] hover:bg-[#6E7AE2] text-white text-sm sm:text-base font-semibold shadow-[0_0_24px_rgba(94,106,210,0.45)] transition-colors"
                >
                  <span>Open</span>
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </motion.a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.1] text-[#D4D4D8] hover:text-white hover:bg-white/[0.12] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Media Stage: Screenshots + Interactive Live Preview */}
            <div className="p-5 sm:p-7">
              {/* Mode Switcher */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center p-1 rounded-full bg-white/[0.05] border border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setViewMode('gallery')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      viewMode === 'gallery'
                        ? 'bg-white text-[#050506]'
                        : 'text-[#9A9FA8] hover:text-white'
                    }`}
                  >
                    <Images className="h-3.5 w-3.5" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('live')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      viewMode === 'live'
                        ? 'bg-white text-[#050506]'
                        : 'text-[#9A9FA8] hover:text-white'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Interactive Live</span>
                  </button>
                </div>

                {shots.length > 1 && viewMode === 'gallery' && (
                  <div className="flex items-center gap-2">
                    {shots.map((shot, idx) => (
                      <button
                        key={shot}
                        type="button"
                        onClick={() => setActiveShot(idx)}
                        aria-label={`Screenshot ${idx + 1}`}
                        className={`h-10 w-16 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                          activeShot === idx
                            ? 'border-[#5E6AD2] ring-2 ring-[#5E6AD2]/40'
                            : 'border-white/[0.12] opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={shot}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 16:9 App Store Showcase Frame */}
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#121218] border border-white/[0.1]">
                {viewMode === 'gallery' ? (
                  <motion.img
                    key={shots[activeShot]}
                    src={shots[activeShot]}
                    alt={`${project.name} preview ${activeShot + 1}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="relative h-full w-full">
                    {!iframeLoaded && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#0C0C10] text-[#9A9FA8]">
                        <div className="h-6 w-6 rounded-full border-2 border-[#5E6AD2] border-t-transparent animate-spin" />
                        <span className="font-mono text-xs">
                          Loading live preview…
                        </span>
                      </div>
                    )}
                    <iframe
                      src={project.url}
                      title={`${project.name} interactive preview`}
                      onLoad={() => setIframeLoaded(true)}
                      className="h-full w-full border-0 bg-black"
                      allow="fullscreen; autoplay"
                    />
                  </div>
                )}
              </div>

              {/* Description & App Store Highlights */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7">
                  <p className="text-lg sm:text-xl font-semibold text-white leading-snug">
                    {project.tagline}
                  </p>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#A1A6B0]">
                    {project.description}
                  </p>

                  {/* Stack Pills */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs font-medium px-3 py-1 rounded-full bg-white/[0.05] text-[#D4D4D8] border border-white/[0.09]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5 rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4 sm:p-5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#9A9FA8]">
                    Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#E4E4E7] leading-snug"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#7E8AF0] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-white text-[#050506] hover:bg-[#E4E4E7] text-sm sm:text-base font-semibold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Launch Live Site</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  {project.mobileUrl && (
                    <a
                      href={project.mobileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-white/[0.06] border border-white/[0.12] text-white hover:bg-white/[0.12] text-sm font-medium transition-colors"
                    >
                      <Smartphone className="h-4 w-4" />
                      <span>Mobile Edition</span>
                    </a>
                  )}
                </div>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-white/[0.05] border border-white/[0.1] text-[#D4D4D8] hover:text-white hover:border-white/[0.25] text-sm font-mono transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
