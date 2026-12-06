import { useState } from 'react';
import { ArrowLeft, Check, ShieldCheck, Trash2 } from 'lucide-react';

interface PrivacyPolicyViewProps {
  completedCount: number;
  onBackToDashboard: () => void;
  onClearAllProgress: () => void;
}

export function PrivacyPolicyView({
  completedCount,
  onBackToDashboard,
  onClearAllProgress,
}: PrivacyPolicyViewProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearedNotice, setClearedNotice] = useState(false);

  const handleConfirmClear = () => {
    onClearAllProgress();
    setConfirmClear(false);
    setClearedNotice(true);
    window.setTimeout(() => setClearedNotice(false), 3000);
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Dashboard
        </button>
      </div>

      {/* Header */}
      <header className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-8 space-y-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/45 to-transparent"
        />

        <div className="flex items-center gap-2.5 text-xs font-mono text-blue-700 dark:text-blue-400">
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Legal · Last updated December 6, 2026</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Privacy Policy
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          Sem III Roadmap (AKTU 80/20 Study Tracker) is built as a privacy-first offline study tool.
          Your checklist progress and display settings stay strictly on your own device—we do not
          collect, store on external servers, or sell any personal information.
        </p>
      </header>

      {/* Policy Sections */}
      <article className="rounded-2xl bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 divide-y divide-slate-100 dark:divide-slate-800/80">
        <section className="p-6 sm:p-8 space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">
            1. Information We Do Not Collect
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Sem III Roadmap requires no account registration, login, or profile setup. We do not
            collect your name, email address, phone number, precise location, contacts, files,
            advertising identifiers, or usage telemetry. There are no ads, analytics trackers, or
            third-party behavioral SDKs embedded in this application.
          </p>
        </section>

        <section className="p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">
            2. Local Data Stored on Your Device
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            To make your study checklist work reliably across sessions, the app saves two small
            preferences locally in your device&apos;s browser storage (<code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">localStorage</code>):
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>
              <strong className="font-medium text-slate-900 dark:text-slate-100">
                Completed Topic IDs
              </strong>{' '}
              — remembers which syllabus topics you have checked off so your subject coverage
              percentages stay up to date.
            </li>
            <li>
              <strong className="font-medium text-slate-900 dark:text-slate-100">
                Theme Preference
              </strong>{' '}
              — remembers whether you prefer Dark or Light theme.
            </li>
          </ul>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            This data stays exclusively on your device and is never transmitted to our servers or
            shared with third parties.
          </p>
        </section>

        <section className="p-6 sm:p-8 space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">
            3. Offline Caching &amp; Progressive Web App (PWA)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            When installed on your mobile phone or desktop, Sem III Roadmap uses a standard browser
            Service Worker to cache interface assets and bundled study roadmap PDFs on your device.
            This caching is used solely to enable fast loading and offline studying without an
            active internet connection.
          </p>
        </section>

        <section className="p-6 sm:p-8 space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">
            4. Third-Party Resources
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            The application loads web fonts (<span className="font-medium">Bricolage Grotesque</span>,{' '}
            <span className="font-medium">DM Sans</span>, and{' '}
            <span className="font-medium">IBM Plex Mono</span>) from Google Fonts CDN when online
            and caches them locally for offline use. Standard web requests to Google Fonts may
            involve basic technical request headers handled under Google&apos;s privacy policy. No
            personal study data is sent in these requests.
          </p>
        </section>

        <section className="p-6 sm:p-8 space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">
            5. Children&apos;s Privacy
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Sem III Roadmap is an academic study organizer intended for university engineering
            students. Because the application does not collect personal data from any user, we do
            not knowingly collect personal information from children under 13 (or the applicable
            minimum age in your jurisdiction).
          </p>
        </section>

        <section className="p-6 sm:p-8 space-y-4">
          <div className="space-y-2">
            <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">
              6. Your Data Control &amp; Deletion
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              You have complete control over your local study data. You can uninstall the app, clear
              site storage in your browser settings, or erase all saved topic progress right now
              using the control below.
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-[#0B101C] border border-slate-200/80 dark:border-slate-800/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Local Study Progress
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {completedCount === 0
                  ? 'No completed topics are currently stored on this device.'
                  : `${completedCount} completed ${completedCount === 1 ? 'topic' : 'topics'} currently saved on this device.`}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {clearedNotice ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Local progress cleared
                </span>
              ) : confirmClear ? (
                <>
                  <button
                    type="button"
                    onClick={handleConfirmClear}
                    className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    Confirm Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  disabled={completedCount === 0}
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-red-400 dark:hover:border-red-500/60 hover:text-red-700 dark:hover:text-red-400 disabled:opacity-45 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear Local Data
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="p-6 sm:p-8 space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">
            7. Updates &amp; Contact
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            If we ever update this Privacy Policy, the revised version and effective date will be
            published directly on this page. For questions, feedback, or support regarding Sem III
            Roadmap, you can reach the developer via the project repository at{' '}
            <a
              href="https://github.com/harshsingh346/MY_APP"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 dark:text-blue-400 hover:underline font-medium"
            >
              github.com/harshsingh346/MY_APP
            </a>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
