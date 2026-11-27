import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { Project } from '../data/projects';

interface DemoReelPlayerProps {
  project: Project;
  shots: string[];
}

const TOTAL_DURATION_MS = 8200;
const SCENE_1_END = 2800; // Clean app view + minimal title caption
const SCENE_2_END = 5600; // Clean app view (2nd shot if available) + minimal 1-line tagline
// 5600..8200 -> Scene 3: Simple dark end-card (clean title + clickable website)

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
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#070709] border border-white/[0.1] select-none">
      {/* Unobstructed App Visuals (Scenes 1 & 2) */}
      <AnimatePresence mode="wait">
        {scene !== 3 ? (
          <motion.div
            key={scene === 1 ? 'shot-1' : 'shot-2'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <motion.img
              src={scene === 1 ? primaryShot : secondaryShot}
              alt={`${project.name} preview`}
              initial={
                scene === 1
                  ? { scale: 1.0, y: '0%' }
                  : { scale: 1.04, y: '0%' }
              }
              animate={
                scene === 1
                  ? { scale: 1.045, y: '-0.8%' }
                  : { scale: 1.0, y: '0%' }
              }
              transition={{ duration: 3.0, ease: 'easeOut' }}
              className="h-full w-full object-cover object-top"
            />

            {/* Thin bottom-only scrim solely for legible bottom caption + controls */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              aria-hidden="true"
            />

            {/* Minimal Clean Caption Overlay (never covers the app content) */}
            <div className="pointer-events-none absolute inset-x-5 sm:inset-x-7 bottom-12 overflow-hidden">
              <AnimatePresence mode="wait">
                {scene === 1 ? (
                  <motion.div
                    key="caption-title"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-60%', opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-baseline gap-3"
                  >
                    <span className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                      {project.name}
                    </span>
                    <span className="font-mono text-xs text-white/75 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                      {project.category}
                    </span>
                  </motion.div>
                ) : (
                  <motion.p
                    key="caption-tagline"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-60%', opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="text-base sm:text-lg font-medium tracking-[-0.015em] text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] truncate"
                  >
                    {project.tagline}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* Clean, Minimal End-Card: Simple Title + Website Link */
          <motion.div
            key="end-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-8 text-center bg-[#070709]"
          >
            <div className="overflow-hidden">
              <motion.h3
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white"
              >
                {project.name}
              </motion.h3>
            </div>

            <motion.a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-sm sm:text-base text-white/85 hover:text-white border-b border-white/25 hover:border-white pb-1 transition-colors"
            >
              <span>{project.hostLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal Bottom Scrubber & Play/Pause */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isEnded ? 'Replay demo' : isPlaying ? 'Pause demo' : 'Play demo'}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/50 hover:bg-black/75 border border-white/15 text-white backdrop-blur-sm transition-colors cursor-pointer"
        >
          {isEnded ? (
            <RotateCcw className="h-3.5 w-3.5" />
          ) : isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
          )}
        </button>

        <div
          role="slider"
          aria-label="Demo playback progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
          onClick={handleSeek}
          className="relative flex-1 h-1 rounded-full bg-white/20 cursor-pointer overflow-hidden"
        >
          <div
            style={{ width: `${progress * 100}%` }}
            className="h-full rounded-full bg-white"
          />
        </div>

        <button
          type="button"
          onClick={handleReplay}
          aria-label="Restart demo"
          className="font-mono text-[11px] text-white/75 hover:text-white transition-colors cursor-pointer shrink-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
        >
          {isEnded ? 'Replay' : `${Math.ceil(elapsedMs / 1000)}s`}
        </button>
      </div>
    </div>
  );
}
