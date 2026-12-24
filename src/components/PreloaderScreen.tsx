import { useEffect, useState } from 'react';
import { AppLogo } from './AppLogo';
import { SUBJECTS_DATA } from '../data/subjectsData';
import { getAllSubjectTopics } from '../utils/roadmapProgress';

export const PRELOADER_DURATION_MS = 4000;

const TOTAL_SUBJECTS = SUBJECTS_DATA.length;
const TOTAL_TOPICS = SUBJECTS_DATA.reduce(
  (sum, subject) => sum + getAllSubjectTopics(subject).length,
  0
);

interface PreloaderScreenProps {
  onComplete: () => void;
}

export function PreloaderScreen({ onComplete }: PreloaderScreenProps) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const totalMs = prefersReducedMotion ? 350 : PRELOADER_DURATION_MS;
    const fadeStartMs = prefersReducedMotion ? 150 : 2960;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, fadeStartMs);

    const completeTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      onComplete();
    }, totalMs);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(completeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div
      data-testid="preloader-screen"
      role="status"
      aria-label="Loading Sem III Roadmap"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#F8FAFC] dark:bg-[#080C15] studio-backdrop preloader-overlay ${
        fadingOut ? 'pointer-events-none' : ''
      }`}
    >
      {/* Subtle radial spotlight behind logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full opacity-60 dark:opacity-100"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.14) 0%, rgba(99, 102, 241, 0.06) 42%, transparent 72%)',
        }}
      />

      {/* Zoom-in & Fade-out centerpiece */}
      <div className="relative flex flex-col items-center text-center px-6 preloader-zoom-stage">
        <div className="mb-6 rounded-[22px] shadow-2xl shadow-blue-950/30 dark:shadow-black/60">
          <AppLogo size={88} animated />
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-blue-700 dark:text-blue-400/90 font-medium mb-2">
          AKTU B.Tech · 80/20 Study System
        </p>

        <p className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Sem III Roadmap
        </p>

        <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {TOTAL_SUBJECTS} Subjects · {TOTAL_TOPICS} Priority Topics
        </p>
      </div>
    </div>
  );
}
