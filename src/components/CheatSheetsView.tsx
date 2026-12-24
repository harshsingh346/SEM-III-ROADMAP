import { useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { SubjectId, SubjectRoadmap } from '../data/types';

interface SubjectCheatSheetPanelProps {
  subject: SubjectRoadmap;
  searchQuery?: string;
}

export function SubjectCheatSheetPanel({
  subject,
  searchQuery = '',
}: SubjectCheatSheetPanelProps) {
  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);
  const q = searchQuery.trim().toLowerCase();

  const formulas = subject.formulas.filter((f) => {
    if (!q) return true;
    return (
      f.topic.toLowerCase().includes(q) ||
      f.unit.toLowerCase().includes(q) ||
      f.lines.some((line) => line.toLowerCase().includes(q))
    );
  });

  const tables = subject.referenceTables.filter((t) => {
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      t.headers.some((h) => h.toLowerCase().includes(q)) ||
      t.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q)))
    );
  });

  const templates = subject.codeTemplates.filter((c) => {
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.unit.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q)
    );
  });

  const handleCopy = async (title: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedTitle(title);
      window.setTimeout(() => {
        setCopiedTitle((prev) => (prev === title ? null : prev));
      }, 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  if (formulas.length === 0 && tables.length === 0 && templates.length === 0) {
    return null;
  }

  return (
    <div className="space-y-8">
      {/* Formulas & Laws */}
      {formulas.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Essential Formulas & Laws
          </h3>
          <div className="bg-white dark:bg-[#0F1624] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            {formulas.map((item) => (
              <div key={item.topic} className="p-5 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.topic}
                  </p>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.unit}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {item.lines.map((line) => (
                    <p
                      key={line}
                      className="font-mono text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800 rounded-md px-3 py-2 leading-relaxed overflow-x-auto"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Structured Reference Tables */}
      {tables.length > 0 && (
        <div className="space-y-5">
          {tables.map((table) => (
            <div key={table.title} className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                {table.title}
              </h3>
              <div className="bg-white dark:bg-[#0F1624] border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {table.headers.map((header) => (
                        <th key={header} className="py-3 px-4 whitespace-nowrap">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm font-mono tabular-nums">
                    {table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 px-4 ${
                              cIdx === 0
                                ? 'font-sans font-semibold text-slate-900 dark:text-slate-100'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {table.footnote && (
                  <p className="px-4 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 font-mono text-xs text-slate-600 dark:text-slate-400">
                    {table.footnote}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Code Templates */}
      {templates.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Exam Boilerplate Code Templates
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {templates.map((tpl) => {
              const isCopied = copiedTitle === tpl.title;
              return (
                <div
                  key={tpl.title}
                  className="bg-white dark:bg-[#0F1624] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {tpl.title}
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {tpl.unit} · {tpl.language.toUpperCase()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(tpl.title, tpl.code)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy Code
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 text-xs sm:text-[13px] leading-relaxed font-mono text-slate-800 dark:text-slate-200 bg-white dark:bg-[#0D1320] overflow-x-auto">
                    <code>{tpl.code}</code>
                  </pre>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

interface CheatSheetsViewProps {
  subjects: SubjectRoadmap[];
}

export function CheatSheetsView({ subjects }: CheatSheetsViewProps) {
  const [selectedSubject, setSelectedSubject] = useState<'all' | SubjectId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleSubjects =
    selectedSubject === 'all'
      ? subjects
      : subjects.filter((s) => s.id === selectedSubject);

  const hasMatches = visibleSubjects.some((subject) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      subject.formulas.some(
        (f) =>
          f.topic.toLowerCase().includes(q) ||
          f.lines.some((l) => l.toLowerCase().includes(q))
      ) ||
      subject.referenceTables.some(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.rows.some((r) => r.some((c) => c.toLowerCase().includes(q)))
      ) ||
      subject.codeTemplates.some(
        (c) => c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
      )
    );
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Quick Reference · Section 4 of All {subjects.length} Roadmaps
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Formulas, Tables & Code Templates
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Search equations, repeat watchlists, complexity tables, excitation tables, and exam-ready
          C/Python snippets across all {subjects.length} subjects.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedSubject('all')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
              selectedSubject === 'all'
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100'
                : 'bg-white dark:bg-[#0F1624] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
            }`}
          >
            All Subjects
          </button>
          {subjects.map((subject) => (
            <button
              key={subject.id}
              type="button"
              onClick={() => setSelectedSubject(subject.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                selectedSubject === subject.id
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100'
                  : 'bg-white dark:bg-[#0F1624] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
              }`}
            >
              {subject.code} · {subject.shortName}
            </button>
          ))}
        </div>

        <div className="relative md:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search formulas, Lagrange, CMOS..."
            aria-label="Search cheat sheets"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-[#0F1624] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Rendered Cheat Sheets */}
      {hasMatches ? (
        <div className="space-y-12">
          {visibleSubjects.map((subject) => (
            <section key={subject.id} className="space-y-4">
              {selectedSubject === 'all' && (
                <div className="flex items-baseline gap-3 border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {subject.code}
                  </span>
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
                    {subject.title}
                  </h2>
                </div>
              )}
              <SubjectCheatSheetPanel subject={subject} searchQuery={searchQuery} />
            </section>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#0F1624] border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            No formulas, tables, or templates matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedSubject('all');
            }}
            className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
          >
            Reset search
          </button>
        </div>
      )}
    </main>
  );
}
