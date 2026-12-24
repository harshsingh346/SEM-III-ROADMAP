import {
  ArrowRight,
  Binary,
  BookOpen,
  CircuitBoard,
  Cpu,
  FileText,
  GitBranch,
  Sigma,
  Terminal,
} from 'lucide-react';
import { SubjectId, SubjectRoadmap } from '../data/types';
import {
  calculateOverallProgress,
  calculateSubjectProgress,
  getNextRecommendedTopic,
} from '../utils/roadmapProgress';
import { ProgressRing } from './ProgressRing';
import { PWAInstallCard } from './PWAInstallButton';

interface DashboardViewProps {
  subjects: SubjectRoadmap[];
  completedIds: ReadonlySet<string>;
  isDark: boolean;
  onOpenSubject: (subjectId: SubjectId) => void;
  onOpenCheatSheets: () => void;
  onOpenPdfs: () => void;
}

function SubjectIcon({ subjectId, color }: { subjectId: SubjectId; color: string }) {
  const props = { className: 'w-4 h-4', style: { color }, 'aria-hidden': true as const };
  switch (subjectId) {
    case 'coa':
      return <Cpu {...props} />;
    case 'ds':
      return <GitBranch {...props} />;
    case 'de':
      return <CircuitBoard {...props} />;
    case 'dstl':
      return <Binary {...props} />;
    case 'python':
      return <Terminal {...props} />;
    case 'math1':
      return <Sigma {...props} />;
  }
}

export function DashboardView({
  subjects,
  completedIds,
  isDark,
  onOpenSubject,
  onOpenCheatSheets,
  onOpenPdfs,
}: DashboardViewProps) {
  const overall = calculateOverallProgress(subjects, completedIds);
  const completedAccent = isDark ? '#34D399' : '#047857';
  const overallRingColor = overall.percentage === 100
    ? completedAccent
    : isDark
      ? '#60A5FA'
      : '#1D4ED8';

  const firstIncompleteSubject =
    subjects.find((s) => calculateSubjectProgress(s, completedIds).percentage < 100) ?? subjects[0];
  const nextUpOverall = getNextRecommendedTopic(firstIncompleteSubject, completedIds);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Studio Two-Column Hero & Readiness Overview */}
      <section aria-labelledby="dashboard-heading">
        <div
          data-testid="overall-progress-summary"
          className="relative overflow-hidden bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm dark:shadow-2xl dark:shadow-black/30"
        >
          {/* Subtle top specular rim line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 dark:via-blue-400/35 to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Zone: Editorial Context + Key Metrics */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-mono tracking-wide text-blue-700 dark:text-blue-400">
                  AKTU B.Tech · 80/20 Priority System
                </p>
                <h1
                  id="dashboard-heading"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance leading-[1.15]"
                >
                  Your Exam Study Roadmap
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  Follow each subject’s priority-ordered map from P1 to P4, check off topics as you
                  master them, and track your exact syllabus coverage across all {subjects.length} PDFs.
                </p>
              </div>

              {/* Clean unboxed metrics strip */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-1 border-t border-slate-100 dark:border-slate-800/80">
                <div className="pt-4">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Topics mastered</p>
                  <p className="font-mono text-lg font-semibold text-slate-900 dark:text-white tabular-nums mt-0.5">
                    {overall.completed}
                    <span className="text-slate-400 dark:text-slate-500 font-normal">
                      {' '}
                      / {overall.total}
                    </span>
                  </p>
                </div>

                <div className="pt-4">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Subjects finished</p>
                  <p className="font-mono text-lg font-semibold text-slate-900 dark:text-white tabular-nums mt-0.5">
                    {overall.completedSubjects}
                    <span className="text-slate-400 dark:text-slate-500 font-normal">
                      {' '}
                      / {overall.totalSubjects}
                    </span>
                  </p>
                </div>

                <div className="pt-4">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Target ESE yield</p>
                  <p className="font-mono text-lg font-semibold text-slate-900 dark:text-white tabular-nums mt-0.5">
                    75–80%
                  </p>
                </div>
              </div>

              {nextUpOverall && (
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                  <span className="text-slate-500 dark:text-slate-400">Recommended next:</span>
                  <button
                    type="button"
                    onClick={() => onOpenSubject(firstIncompleteSubject.id)}
                    className="inline-flex items-center gap-1.5 font-medium text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                  >
                    <span className="font-mono text-xs">{firstIncompleteSubject.code}</span>
                    <span>· {nextUpOverall.topic.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Zone: Visual Overall Coverage Ring + Live Subject Breakdown */}
            <div className="lg:col-span-5 bg-slate-50/80 dark:bg-[#0B101C] border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6">
                <div
                  role="progressbar"
                  aria-label="Overall semester study progress"
                  aria-valuenow={overall.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <ProgressRing
                    percentage={overall.percentage}
                    size={124}
                    strokeWidth={8}
                    color={overallRingColor}
                    sublabel="covered"
                    testId="overall-percentage"
                  />
                </div>

                {/* Live per-subject mini readout bars */}
                <div className="w-full space-y-2.5 flex-1">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Coverage by Subject
                  </p>
                  <div className="space-y-2">
                    {subjects.map((subject) => {
                      const p = calculateSubjectProgress(subject, completedIds);
                      const barColor =
                        p.percentage === 100
                          ? completedAccent
                          : isDark
                            ? subject.darkAccentHex
                            : subject.accentHex;
                      return (
                        <div key={subject.id} className="space-y-1">
                          <div className="flex items-center justify-between text-xs tabular-nums">
                            <span className="text-slate-700 dark:text-slate-300 font-medium truncate pr-2">
                              {subject.shortName}
                            </span>
                            <span className="font-mono text-slate-500 dark:text-slate-400">
                              {p.percentage}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${p.percentage}%`,
                                backgroundColor: barColor,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section — Each displaying live covered percentage ring & P1-P4 breakdown */}
      <section aria-labelledby="subjects-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 border-b border-slate-200 dark:border-slate-800 pb-3.5">
          <h2
            id="subjects-heading"
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            Subjects
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Open any subject to check off topics along its priority map
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((subject) => {
            const progress = calculateSubjectProgress(subject, completedIds);
            const nextItem = getNextRecommendedTopic(subject, completedIds);
            const isComplete = progress.percentage === 100;
            const accent = isDark ? subject.darkAccentHex : subject.accentHex;
            const ringColor = isComplete ? completedAccent : accent;

            return (
              <button
                key={subject.id}
                type="button"
                data-testid={`subject-card-${subject.id}`}
                onClick={() => onOpenSubject(subject.id)}
                className="group relative overflow-hidden text-left bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 hover:border-slate-400 dark:hover:border-slate-600 rounded-2xl p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:hover:shadow-xl dark:hover:shadow-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#080C15]"
              >
                {/* Subtle studio ambient hover tint along top edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{
                    background: `radial-gradient(80% 100% at 50% 0%, ${ringColor}${isDark ? '18' : '12'}, transparent 80%)`,
                  }}
                />

                <div className="relative space-y-5 w-full">
                  {/* Top Row: Subject Icon + Code + Title + Circular Coverage Ring */}
                  <div className="flex items-start justify-between gap-4 min-h-[4.5rem]">
                    <div className="space-y-2.5 min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-8 h-8 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900/90 flex items-center justify-center shrink-0"
                        >
                          <SubjectIcon subjectId={subject.id} color={ringColor} />
                        </span>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {subject.code}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50 leading-snug text-balance group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                        {subject.title.replace(/-([A-Za-z]+)$/, '\u2011$1')}
                      </h3>
                    </div>

                    <div className="shrink-0 flex flex-col items-center">
                      <ProgressRing
                        percentage={progress.percentage}
                        size={56}
                        strokeWidth={4.5}
                        color={ringColor}
                        testId={`subject-percentage-${subject.id}`}
                      />
                      <span className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        covered
                      </span>
                    </div>
                  </div>

                  {/* 4-Stage Segmented Priority Progress Bar (P1, P2, P3, P4) */}
                  <div className="space-y-2">
                    <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                      {(['P1', 'P2', 'P3', 'P4'] as const).map((stageKey) => {
                        const stagePct = progress.stages[stageKey].percentage;
                        return (
                          <div
                            key={stageKey}
                            className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800/90 overflow-hidden"
                          >
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${stagePct}%`,
                                backgroundColor: stagePct === 100 ? completedAccent : ringColor,
                              }}
                            />
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>
                        {progress.completed} / {progress.total} topics checked
                      </span>
                      <span className="font-mono text-[11px]">
                        P1 {progress.stages.P1.completed}/{progress.stages.P1.total} · P2{' '}
                        {progress.stages.P2.completed}/{progress.stages.P2.total}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer line: Next topic & Open Roadmap affordance */}
                <div className="relative pt-4 border-t border-slate-100 dark:border-slate-800/80 w-full flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    {nextItem ? (
                      <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                        <span className="font-mono text-slate-400 dark:text-slate-500 mr-1.5">
                          {nextItem.stageKey}
                        </span>
                        {nextItem.topic.title}
                      </p>
                    ) : (
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        All roadmap topics completed
                      </p>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
                    Open Map
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Secondary Quick Links: Cheat Sheets, Original PDFs & Mobile Install */}
      <section aria-label="Study resources" className="border-t border-slate-200 dark:border-slate-800 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={onOpenCheatSheets}
            className="group text-left bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 hover:border-slate-400 dark:hover:border-slate-600 rounded-xl p-5 flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-10 h-10 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                  Formulas & Code
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 truncate">
                  Searchable tables & snippets from all {subjects.length} PDFs
                </p>
              </div>
            </div>
            <ArrowRight
              className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:translate-x-0.5 transition-transform shrink-0"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onOpenPdfs}
            className="group text-left bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 hover:border-slate-400 dark:hover:border-slate-600 rounded-xl p-5 flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-10 h-10 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                  Original PDFs
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 truncate">
                  Read or download your {subjects.length} AKTU study roadmaps
                </p>
              </div>
            </div>
            <ArrowRight
              className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:translate-x-0.5 transition-transform shrink-0"
              aria-hidden="true"
            />
          </button>

          <PWAInstallCard />
        </div>
      </section>
    </main>
  );
}
