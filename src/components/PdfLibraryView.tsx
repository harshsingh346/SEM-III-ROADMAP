import { useState } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { SubjectId, SubjectRoadmap } from '../data/types';

interface SinglePdfEmbedProps {
  subject: SubjectRoadmap;
}

export function SinglePdfEmbed({ subject }: SinglePdfEmbedProps) {
  return (
    <div className="bg-white dark:bg-[#0F1624] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            {subject.code} — {subject.title}
          </p>
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {subject.pdfFileName}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={subject.pdfPath}
            download={subject.pdfFileName}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download PDF
          </a>
          <a
            href={subject.pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            Open Full View
          </a>
        </div>
      </div>

      <div className="bg-slate-100 dark:bg-slate-950 h-[720px] w-full">
        <iframe
          key={subject.pdfPath}
          src={subject.pdfPath}
          title={`${subject.title} 80/20 Study Roadmap PDF`}
          className="w-full h-full border-0"
        />
      </div>
      <p className="px-5 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 text-xs text-slate-500 dark:text-slate-400">
        If your browser downloads PDFs instead of previewing inline, use Open Full View or Download PDF above.
      </p>
    </div>
  );
}

interface PdfLibraryViewProps {
  subjects: SubjectRoadmap[];
  initialSubjectId: SubjectId;
}

export function PdfLibraryView({ subjects, initialSubjectId }: PdfLibraryViewProps) {
  const [selectedId, setSelectedId] = useState<SubjectId>(initialSubjectId);
  const activeSubject = subjects.find((s) => s.id === selectedId) ?? subjects[0];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Source Documents · {subjects.length} Attached Study Roadmaps
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Original Roadmap PDFs
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          View or download any of your original AKTU 80/20 roadmap PDFs directly.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Select source PDF"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {subjects.map((subject) => {
          const isSelected = subject.id === activeSubject.id;
          return (
            <button
              key={subject.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(subject.id)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isSelected
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100'
                  : 'bg-white dark:bg-[#0F1624] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
              }`}
            >
              <span className="font-mono text-xs mr-1.5 opacity-80">{subject.code}</span>
              {subject.shortName}
            </button>
          );
        })}
      </div>

      <SinglePdfEmbed subject={activeSubject} />
    </main>
  );
}
