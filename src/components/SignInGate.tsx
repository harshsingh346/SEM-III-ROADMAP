import { useState } from 'react';
import { Loader2, Moon, Snowflake, Sun } from 'lucide-react';
import { AppLogo } from './AppLogo';

interface SignInGateProps {
  authReady: boolean;
  authError: string | null;
  subjectCount: number;
  totalTopics: number;
  snowEnabled: boolean;
  isDark: boolean;
  onSignIn: () => Promise<void>;
  onToggleSnow: () => void;
  onToggleTheme: () => void;
  onOpenPrivacy: () => void;
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function SignInGate({
  authReady,
  authError,
  subjectCount,
  totalTopics,
  snowEnabled,
  isDark,
  onSignIn,
  onToggleSnow,
  onToggleTheme,
  onOpenPrivacy,
}: SignInGateProps) {
  const [signingIn, setSigningIn] = useState(false);

  const handleSignInClick = async () => {
    setSigningIn(true);
    try {
      await onSignIn();
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between px-4 sm:px-6 py-8">
      <div aria-hidden="true" className="h-4" />

      <main className="w-full max-w-md mx-auto">
        <div
          data-testid="signin-gate"
          className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 p-7 sm:p-9 shadow-sm dark:shadow-2xl dark:shadow-black/40 space-y-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/45 dark:via-blue-400/40 to-transparent"
          />

          <div className="flex flex-col items-center text-center space-y-4">
            <AppLogo size={56} className="rounded-2xl shadow-md shadow-blue-950/25" />

            <div className="space-y-1.5">
              <p className="text-xs font-mono tracking-wide text-blue-700 dark:text-blue-400">
                AKTU B.Tech · 80/20 Study Tracker
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white leading-tight">
                Sem III Roadmap
              </h1>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm">
              Sign in with your Gmail account to continue to your Dashboard, save your progress
              across devices, and compete on the live leaderboard.
            </p>
          </div>

          {/* Concise factual metrics strip */}
          <div className="grid grid-cols-3 gap-3 py-4 border-y border-slate-100 dark:border-slate-800/80 text-center">
            <div>
              <p className="font-mono text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                {subjectCount}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Subjects</p>
            </div>
            <div>
              <p className="font-mono text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                {totalTopics}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Topics</p>
            </div>
            <div>
              <p className="font-mono text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                75–80%
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">ESE Yield</p>
            </div>
          </div>

          {!authReady ? (
            <div className="flex items-center justify-center gap-2 py-2.5 text-sm text-slate-500 dark:text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600 dark:text-blue-400" aria-hidden="true" />
              Checking your session…
            </div>
          ) : (
            <div className="space-y-3">
              {authError && (
                <p
                  role="alert"
                  className="text-xs text-center text-red-600 dark:text-red-400 leading-snug"
                >
                  {authError}
                </p>
              )}

              <button
                type="button"
                data-testid="gate-signin-btn"
                disabled={signingIn}
                onClick={() => void handleSignInClick()}
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-medium shadow-sm shadow-blue-950/20 transition-all duration-150 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F1624]"
              >
                {signingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                    <GoogleGlyph />
                  </span>
                )}
                {signingIn ? 'Signing in…' : 'Continue with Google'}
              </button>

              <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 leading-relaxed">
                Signing in with the same Gmail restores your saved topics automatically. Your email
                stays private and never appears on the leaderboard.
              </p>
            </div>
          )}
        </div>
      </main>

      <footer className="max-w-md w-full mx-auto pt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
        <a
          href="/privacy"
          onClick={(e) => {
            e.preventDefault();
            onOpenPrivacy();
          }}
          className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          Privacy Policy
        </a>
        <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-slate-700">
          |
        </span>
        <button
          type="button"
          data-testid="snow-toggle-btn"
          onClick={onToggleSnow}
          aria-pressed={snowEnabled}
          aria-label={snowEnabled ? 'Turn snowfall off' : 'Turn snowfall on'}
          className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          <Snowflake
            className={`w-3.5 h-3.5 ${snowEnabled ? 'text-sky-600 dark:text-sky-300' : 'text-slate-400 dark:text-slate-500'}`}
            aria-hidden="true"
          />
          {snowEnabled ? 'Snow: On' : 'Snow: Off'}
        </button>
        <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-slate-700">
          |
        </span>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          {isDark ? (
            <>
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              Light theme
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              Dark theme
            </>
          )}
        </button>
      </footer>
    </div>
  );
}
