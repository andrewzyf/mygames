import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { Project } from '../data/projects';

interface DemoReelPlayerProps {
  project: Project;
  shots: string[];
}

const MS_PER_PHOTO = 2600;
const END_CARD_MS = 2600;

export function DemoReelPlayer({ project, shots }: DemoReelPlayerProps) {
  const photos = shots.length > 0 ? shots : [project.preview];
  const photoPhaseMs = photos.length * MS_PER_PHOTO;
  const totalDurationMs = photoPhaseMs + END_CARD_MS;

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
        if (next >= totalDurationMs) {
          setIsPlaying(false);
          return totalDurationMs;
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, totalDurationMs]);

  const progress = Math.min(elapsedMs / totalDurationMs, 1);
  const isEnded = elapsedMs >= totalDurationMs;
  const isEndCard = elapsedMs >= photoPhaseMs;
  const photoIndex = Math.min(
    Math.floor(elapsedMs / MS_PER_PHOTO),
    photos.length - 1
  );

  // Rotate clean minimal captions across photos
  const getCaption = (idx: number) => {
    if (idx === 0) return { title: project.name, sub: project.category };
    if (idx === 1) return { title: project.tagline, sub: null };
    return {
      title: project.highlights[idx - 2] ?? project.tagline,
      sub: null,
    };
  };

  const activeCaption = getCaption(photoIndex);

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
    setElapsedMs(ratio * totalDurationMs);
    setIsPlaying(true);
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#070709] border border-white/[0.1] select-none">
      <AnimatePresence mode="wait">
        {!isEndCard ? (
          <motion.div
            key={`reel-photo-${photoIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <motion.img
              src={photos[photoIndex]}
              alt={`${project.name} preview ${photoIndex + 1}`}
              initial={
                photoIndex % 2 === 0
                  ? { scale: 1.0, y: '0%' }
                  : { scale: 1.045, y: '-0.6%' }
              }
              animate={
                photoIndex % 2 === 0
                  ? { scale: 1.045, y: '-0.8%' }
                  : { scale: 1.0, y: '0%' }
              }
              transition={{ duration: MS_PER_PHOTO / 1000 + 0.3, ease: 'easeOut' }}
              className="h-full w-full object-cover object-top"
            />

            {/* Thin bottom-only scrim solely for legible bottom caption + controls */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              aria-hidden="true"
            />

            {/* Minimal Clean Caption Overlay */}
            <div className="pointer-events-none absolute inset-x-5 sm:inset-x-7 bottom-12 overflow-hidden">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-baseline gap-3"
              >
                <span
                  className={`${
                    photoIndex === 0
                      ? 'text-xl sm:text-2xl font-semibold tracking-[-0.025em]'
                      : 'text-base sm:text-lg font-medium tracking-[-0.015em]'
                  } text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] truncate`}
                >
                  {activeCaption.title}
                </span>
                {activeCaption.sub && (
                  <span className="font-mono text-xs text-white/75 shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                    {activeCaption.sub}
                  </span>
                )}
              </motion.div>
            </div>

            {/* Subtle top-right slide counter when multiple photos exist */}
            {photos.length > 1 && (
              <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm border border-white/10 font-mono text-[10.5px] text-white/85">
                {photoIndex + 1} / {photos.length}
              </div>
            )}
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
