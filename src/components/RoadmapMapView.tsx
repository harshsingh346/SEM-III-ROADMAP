import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Search,
} from 'lucide-react';
import { SubjectId, SubjectRoadmap } from '../data/types';
import {
  calculateSubjectProgress,
  filterStageTopics,
  TopicFilterMode,
} from '../utils/roadmapProgress';
import { ProgressRing } from './ProgressRing';
import { SubjectCheatSheetPanel } from './CheatSheetsView';
import { SinglePdfEmbed } from './PdfLibraryView';

type SubjectSubTab = 'map' | 'pyq' | 'reference' | 'pdf';

interface RoadmapMapViewProps {
  subjects: SubjectRoadmap[];
  activeSubject: SubjectRoadmap;
  completedIds: ReadonlySet<string>;
  isDark: boolean;
  onSelectSubject: (subjectId: SubjectId) => void;
  onBackToDashboard: () => void;
  onToggleTopic: (topicId: string) => void;
  onToggleStage: (topicIds: string[]) => void;
  onResetSubject: (subject: SubjectRoadmap) => void;
}

export function RoadmapMapView({
  subjects,
  activeSubject,
  completedIds,
  isDark,
  onSelectSubject,
  onBackToDashboard,
  onToggleTopic,
  onToggleStage,
  onResetSubject,
}: RoadmapMapViewProps) {
  const [subTab, setSubTab] = useState<SubjectSubTab>('map');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<TopicFilterMode>('all');
  const [showLowYield, setShowLowYield] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const progress = calculateSubjectProgress(activeSubject, completedIds);
  const activeAccent = isDark ? activeSubject.darkAccentHex : activeSubject.accentHex;
  const completedAccent = isDark ? '#34D399' : '#047857';
  const nodeSurfaceBg = isDark ? '#0F1624' : '#FFFFFF';
  const completedNodeIconColor = isDark ? '#080C15' : '#FFFFFF';
  const subjectRingColor = progress.percentage === 100 ? completedAccent : activeAccent;

  const handleSubjectSwitch = (id: SubjectId) => {
    onSelectSubject(id);
    setSearchQuery('');
    setFilterMode('all');
    setConfirmReset(false);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Compact Subject Switcher Strip */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Subjects
          </button>
          <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
            Progress syncs automatically with your main dashboard
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Switch subject roadmap"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {subjects.map((subject) => {
            const p = calculateSubjectProgress(subject, completedIds);
            const isSelected = subject.id === activeSubject.id;
            return (
              <button
                key={subject.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSubjectSwitch(subject.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isSelected
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100 shadow-xs'
                    : 'bg-white dark:bg-[#0F1624] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="font-mono text-xs opacity-80">{subject.code}</span>
                <span>{subject.shortName}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isSelected
                      ? 'text-blue-200 dark:text-blue-700'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {p.percentage}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subject Summary Header + Live Coverage Ring */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-xl dark:shadow-black/25">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${subjectRingColor}66, transparent)`,
          }}
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {activeSubject.code} · {activeSubject.creditsLine}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance">
              {activeSubject.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeSubject.executiveSummary}
            </p>
          </div>

          <div className="lg:w-72 shrink-0 flex items-center gap-5 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 pt-5 lg:pt-0 lg:pl-7">
            <div
              role="progressbar"
              aria-label={`${activeSubject.title} completion`}
              aria-valuenow={progress.percentage}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <ProgressRing
                percentage={progress.percentage}
                size={84}
                strokeWidth={6}
                color={subjectRingColor}
                sublabel="done"
                testId="active-subject-percentage"
              />
            </div>

            <div className="space-y-1.5 min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Subject Coverage
              </p>
              <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {progress.completed} / {progress.total} topics
              </p>
              <div className="pt-0.5 text-xs">
                {progress.completed > 0 && !confirmReset && (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    Reset progress
                  </button>
                )}
                {confirmReset && (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onResetSubject(activeSubject);
                        setConfirmReset(false);
                      }}
                      className="text-red-700 dark:text-red-400 font-medium hover:underline whitespace-nowrap"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Scoring Principle Callout (hairline border, no thick left bar) */}
        <div className="bg-slate-50/90 dark:bg-[#0B101C] border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-4 space-y-1">
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            {activeSubject.scoringPrincipleTitle}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {activeSubject.scoringPrincipleBody}
          </p>
        </div>

        {/* Sub-view segmented tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800/80">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#0B101C] border border-slate-200/60 dark:border-slate-800/80 rounded-xl">
            {(
              [
                { id: 'map', label: 'Study Map' },
                { id: 'pyq', label: 'PYQ Matrix & Tactics' },
                { id: 'reference', label: 'Formulas & Code' },
                { id: 'pdf', label: 'Original PDF' },
              ] as { id: SubjectSubTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  subTab === tab.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {subTab === 'map' && (
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-56">
                <Search
                  className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter topics..."
                  aria-label="Filter roadmap topics"
                  className="w-full pl-9 pr-3 py-1.5 text-sm bg-white dark:bg-[#0B101C] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#0B101C] border border-slate-200/60 dark:border-slate-800/80 rounded-lg">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'remaining', label: 'To Do' },
                    { id: 'completed', label: 'Done' },
                  ] as { id: TopicFilterMode; label: string }[]
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setFilterMode(mode.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      filterMode === mode.id
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* TAB 1: Interactive Connected Visual Study Roadmap Map */}
      {subTab === 'map' && (
        <section aria-label="Interactive study roadmap map" className="space-y-8">
          {/* Interactive Horizontal Priority Path Overview (P1 -> P2 -> P3 -> P4) */}
          <div
            aria-label="Priority path overview"
            className="bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl p-4 sm:p-5"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {activeSubject.stages.map((stage, idx) => {
                const stats = progress.stages[stage.key];
                const done = stats.total > 0 && stats.completed === stats.total;
                return (
                  <a
                    key={stage.key}
                    href={`#stage-${activeSubject.id}-${stage.key}`}
                    className="group relative flex flex-col justify-between gap-2.5 p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 bg-slate-50/60 dark:bg-[#0B101C] hover:bg-white dark:hover:bg-slate-900/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {stage.key} · {stage.timeShare}
                      </span>
                      <span
                        className="font-mono text-xs font-semibold tabular-nums"
                        style={{ color: done ? completedAccent : activeAccent }}
                      >
                        {stats.percentage}%
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                      {stage.focusArea}
                    </p>
                    <div className="h-1.5 w-full bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${stats.percentage}%`,
                          backgroundColor: done ? completedAccent : activeAccent,
                        }}
                      />
                    </div>
                    {idx < activeSubject.stages.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600 text-xs font-mono z-10 bg-white dark:bg-[#0F1624] px-0.5"
                      >
                        →
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="relative">
            {/* Continuous vertical roadmap spine line */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-5 top-6 bottom-6 w-0.5 bg-gradient-to-b from-slate-300 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-800 dark:to-slate-900"
            />

            <div className="space-y-10">
              {activeSubject.stages.map((stage) => {
                const stageStats = progress.stages[stage.key];
                const isStageComplete =
                  stageStats.total > 0 && stageStats.completed === stageStats.total;
                const filteredTopics = filterStageTopics(
                  stage.topics,
                  completedIds,
                  searchQuery,
                  filterMode
                );
                const stageTopicIds = stage.topics.map((t) => t.id);

                if (filteredTopics.length === 0 && (searchQuery.trim() || filterMode !== 'all')) {
                  return null;
                }

                return (
                  <div
                    key={stage.key}
                    id={`stage-${activeSubject.id}-${stage.key}`}
                    data-testid={`roadmap-stage-${stage.key}`}
                    className="relative sm:pl-16 space-y-4 scroll-mt-24"
                  >
                    {/* Milestone Node on Spine + Horizontal Branch Connector */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:flex absolute left-0 top-0.5 w-10 h-10 rounded-full border-2 items-center justify-center font-mono text-xs font-semibold transition-all duration-200 z-10 shadow-xs"
                      style={{
                        borderColor: isStageComplete ? completedAccent : activeAccent,
                        backgroundColor: isStageComplete ? completedAccent : nodeSurfaceBg,
                        color: isStageComplete ? completedNodeIconColor : activeAccent,
                      }}
                    >
                      {isStageComplete ? <Check className="w-4 h-4 stroke-[2.5]" /> : stage.key}
                    </div>
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute left-10 top-5 w-6 h-px bg-slate-300 dark:bg-slate-700"
                    />

                    {/* Stage Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2.5 border-b border-slate-200 dark:border-slate-800">
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="sm:hidden font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {stage.key}
                          </span>
                          <span className="font-mono">{stage.timeShare}</span>
                          <span aria-hidden="true">·</span>
                          <span>{stage.focusArea}</span>
                        </div>
                        <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                          {stage.label}
                        </h2>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400 tabular-nums">
                          {stageStats.completed}/{stageStats.total} · {stageStats.percentage}%
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleStage(stageTopicIds)}
                          className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1624] text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                          {isStageComplete ? `Uncheck ${stage.key}` : `Complete ${stage.key}`}
                        </button>
                      </div>
                    </div>

                    {/* Branching Topic Nodes Grid with Tactile Custom Checkboxes */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {filteredTopics.map((topic) => {
                        const isChecked = completedIds.has(topic.id);
                        return (
                          <label
                            key={topic.id}
                            htmlFor={`topic-${topic.id}`}
                            className={`group relative flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-all duration-150 ${
                              isChecked
                                ? 'bg-slate-50/90 dark:bg-[#0B101C]/80 border-slate-200/80 dark:border-slate-800/70'
                                : 'bg-white dark:bg-[#0F1624] border-slate-200/90 dark:border-slate-800/90 hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-xs dark:hover:shadow-md dark:hover:shadow-black/25'
                            }`}
                          >
                            <input
                              id={`topic-${topic.id}`}
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => onToggleTopic(topic.id)}
                              className="sr-only peer"
                            />
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-[#0F1624] ${
                                isChecked
                                  ? 'bg-emerald-600 dark:bg-emerald-500 border-emerald-600 dark:border-emerald-500 text-white dark:text-slate-950'
                                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 group-hover:border-blue-500 dark:group-hover:border-blue-400'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                            </span>
                            <div className="space-y-1.5 min-w-0 flex-1">
                              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                <span className="font-mono">{topic.unit}</span>
                                <span aria-hidden="true">·</span>
                                <span>{topic.yieldLabel}</span>
                                {isChecked && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                                      Completed
                                    </span>
                                  </>
                                )}
                              </div>
                              <p
                                className={`text-sm font-semibold leading-snug transition-colors ${
                                  isChecked
                                    ? 'line-through text-slate-500 dark:text-slate-500'
                                    : 'text-slate-900 dark:text-slate-100'
                                }`}
                              >
                                {topic.title}
                              </p>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                {topic.detail}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                                Exam tip: {topic.examNote}
                              </p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Empty Filter State */}
              {activeSubject.stages.every(
                (stage) =>
                  filterStageTopics(stage.topics, completedIds, searchQuery, filterMode).length ===
                  0
              ) && (
                <div className="sm:pl-16">
                  <div className="bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl p-8 text-center space-y-2">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      No topics match this filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setFilterMode('all');
                      }}
                      className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      Clear search and show all topics
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Low-Yield 80% Skim Disclosure */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
            <button
              type="button"
              onClick={() => setShowLowYield((prev) => !prev)}
              aria-expanded={showLowYield}
              className="w-full flex items-center justify-between gap-4 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  Low-Yield 80% — Quick Skim & Section A Only
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Lower-priority areas from your PDF to skip until P1–P4 are checked off
                </p>
              </div>
              {showLowYield ? (
                <ChevronUp className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" aria-hidden="true" />
              )}
            </button>

            {showLowYield && (
              <div className="mt-4 bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
                {activeSubject.lowYield.map((item) => (
                  <div
                    key={item.unit}
                    className="p-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 sm:w-28 shrink-0">
                      {item.unit}
                    </span>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{item.topics}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 2: PYQ Pattern Matrix, Tactics & Outcomes */}
      {subTab === 'pyq' && (
        <section aria-label="PYQ analysis and exam tactics" className="space-y-10">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
              PYQ Pattern & Unit Yield Analysis
            </h2>
            <div className="bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <th className="py-3 px-4 w-44">Unit</th>
                    <th className="py-3 px-4 w-60">Official Syllabus Scope</th>
                    <th className="py-3 px-4">Recurring PYQ Archetypes</th>
                    <th className="py-3 px-4 w-44">Exam Yield</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {activeSubject.pyqMatrix.map((row) => (
                    <tr key={row.unit} className="align-top">
                      <td className="py-4 px-4">
                        <p className="font-semibold text-slate-900 dark:text-slate-100">{row.unit}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                          {row.lectures}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {row.syllabusScope}
                      </td>
                      <td className="py-4 px-4">
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 list-disc pl-4">
                          {row.archetypes.map((arch) => (
                            <li key={arch}>{arch}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-4 px-4 text-xs font-medium text-slate-800 dark:text-slate-200">
                        {row.examYield}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {activeSubject.courseOutcomes.length > 0 || activeSubject.textbooks.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
                  Exam-Hall Execution Tactics
                </h2>
                <div className="bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
                  {activeSubject.examTactics.map((tactic, idx) => (
                    <div key={tactic.title} className="p-4 space-y-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        0{idx + 1}. {tactic.title}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {tactic.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                {activeSubject.courseOutcomes.length > 0 && (
                  <div className="space-y-3">
                    <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
                      Official Course Outcomes
                    </h2>
                    <div className="bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
                      {activeSubject.courseOutcomes.map((co) => (
                        <div key={co.code} className="p-3.5 flex items-baseline gap-3">
                          <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0">
                            {co.code} ({co.level})
                          </span>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                            {co.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeSubject.textbooks.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                      Prescribed Textbooks
                    </h3>
                    <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {activeSubject.textbooks.map((book) => (
                        <li key={book}>{book}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
                Exam-Hall Execution Tactics
              </h2>
              <div className="bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
                {activeSubject.examTactics.map((tactic, idx) => (
                  <div key={tactic.title} className="p-4 sm:p-5 space-y-1">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      0{idx + 1}. {tactic.title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tactic.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: Formulas, Tables & Code Templates */}
      {subTab === 'reference' && <SubjectCheatSheetPanel subject={activeSubject} />}

      {/* TAB 4: Embedded Original PDF */}
      {subTab === 'pdf' && <SinglePdfEmbed subject={activeSubject} />}
    </main>
  );
}
