import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { Project } from '../data/projects';

interface DemoReelPlayerProps {
  project: Project;
  shots: string[];
}

const TOTAL_DURATION_MS = 8400;
const SCENE_1_END = 2800; // Establishing pan + title
const SCENE_2_END = 5800; // Detail sweep + feature callouts
// 5800..8400 -> Scene 3: Logo & Website End-Card

function getProjectMonogram(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function DemoReelPlayer({ project, shots }: DemoReelPlayerProps) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    setElapsedMs(0);
    setIsPlaying(true);
    lastTickRef.current = null;
  }, [project.id]);

  useEffect(() => {
    if (!isPlaying) {
      lastTickRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;

      setElapsedMs((prev) => {
        const next = prev + delta;
        if (next >= TOTAL_DURATION_MS) {
          setIsPlaying(false);
          return TOTAL_DURATION_MS;
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const progress = Math.min(elapsedMs / TOTAL_DURATION_MS, 1);
  const isEnded = elapsedMs >= TOTAL_DURATION_MS;
  const scene: 1 | 2 | 3 =
    elapsedMs < SCENE_1_END ? 1 : elapsedMs < SCENE_2_END ? 2 : 3;

  const primaryShot = shots[0] ?? project.preview;
  const secondaryShot = shots[1] ?? primaryShot;
  const monogram = getProjectMonogram(project.name);

  const handleTogglePlay = () => {
    if (isEnded) {
      setElapsedMs(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleReplay = () => {
    setElapsedMs(0);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setElapsedMs(ratio * TOTAL_DURATION_MS);
    setIsPlaying(true);
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#07080D] border border-white/[0.1] select-none">
      {/* Animated Scenes */}
      <AnimatePresence mode="wait">
        {scene === 1 && (
          <motion.div
            key="scene-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <motion.img
              src={primaryShot}
              alt={`${project.name} demo opening`}
              initial={{ scale: 1.0, x: '0%', y: '0%' }}
              animate={{ scale: 1.09, x: '-1.5%', y: '-1%' }}
              transition={{ duration: 3.0, ease: 'easeOut' }}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/90 via-[#050508]/25 to-transparent" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-12 left-5 right-5 sm:bottom-14 sm:left-8 sm:right-8"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#A5B0FF] px-2.5 py-1 rounded-full bg-[#090A12]/80 border border-[#5E6AD2]/40 backdrop-blur-md">
                {project.category}
              </span>
              <h3 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
                {project.name}
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[#E4E4E7] max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                {project.tagline}
              </p>
            </motion.div>
          </motion.div>
        )}

        {scene === 2 && (
          <motion.div
            key="scene-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <motion.img
              src={secondaryShot}
              alt={`${project.name} feature showcase`}
              initial={{ scale: 1.14, x: '2%', y: '1%' }}
              animate={{ scale: 1.04, x: '-2%', y: '-1%' }}
              transition={{ duration: 3.2, ease: 'easeInOut' }}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050508]/92 via-[#050508]/55 to-transparent" />

            <div className="absolute inset-y-0 left-5 sm:left-8 flex flex-col justify-center max-w-md pr-4 pb-8">
              <motion.span
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A5B0FF]"
              >
                Inside {project.name}
              </motion.span>
              <div className="mt-3 space-y-2.5">
                {project.highlights.slice(0, 3).map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.15 + idx * 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-2.5 px-3.5 py-2 rounded-xl bg-[#0B0C14]/80 border border-white/[0.1] backdrop-blur-md"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#7E8AF0] shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-white leading-snug">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {scene === 3 && (
          <motion.div
            key="scene-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#07080F]"
          >
            {/* Soft blurred preview backdrop */}
            <img
              src={primaryShot}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18 blur-2xl scale-110"
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(94,106,210,0.22)_0%,rgba(7,8,15,0.92)_70%)]" />

            <div className="relative z-10 flex flex-col items-center pb-5">
              {/* Project Logo Mark */}
              <motion.div
                initial={{ scale: 0.72, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5E6AD2] to-[#3B449C] border border-white/25 shadow-[0_0_40px_rgba(94,106,210,0.55)]"
              >
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {monogram}
                </span>
              </motion.div>

              {/* Big Bold Name */}
              <motion.h3
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.14 }}
                className="mt-4 text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-white"
              >
                {project.name}
              </motion.h3>

              {/* Website URL Pill */}
              <motion.a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.4, delay: 0.26 }}
                className="mt-3 inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-[#050506] hover:bg-[#E4E4E7] font-mono text-xs sm:text-sm font-semibold shadow-[0_8px_28px_rgba(255,255,255,0.16)] transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#5E6AD2]" />
                <span>{project.hostLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Video Controls Overlay */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-3 px-4 py-3 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isEnded ? 'Replay demo' : isPlaying ? 'Pause demo' : 'Play demo'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md transition-colors cursor-pointer"
        >
          {isEnded ? (
            <RotateCcw className="h-3.5 w-3.5" />
          ) : isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
          )}
        </button>

        {/* Clickable Scrubber Bar */}
        <div
          role="slider"
          aria-label="Demo playback progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
          onClick={handleSeek}
          className="relative flex-1 h-1.5 rounded-full bg-white/20 cursor-pointer overflow-hidden"
        >
          <div
            style={{ width: `${progress * 100}%` }}
            className="h-full rounded-full bg-[#7E8AF0]"
          />
        </div>

        <button
          type="button"
          onClick={handleReplay}
          aria-label="Restart demo"
          className="font-mono text-[11px] font-medium text-white/75 hover:text-white transition-colors cursor-pointer shrink-0"
        >
          {isEnded ? 'Replay' : `${Math.ceil(elapsedMs / 1000)}s / 8s`}
        </button>
      </div>
    </div>
  );
}
