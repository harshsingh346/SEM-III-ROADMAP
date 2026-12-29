import { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Cloud,
  CloudOff,
  Crown,
  Loader2,
  LogOut,
  Medal,
  RefreshCw,
  Trophy,
} from 'lucide-react';
import { fetchLeaderboardEntries } from '../services/cloudSync';
import {
  buildInitials,
  findUserStanding,
  formatRelativeTime,
  LeaderboardEntryData,
  rankLeaderboardEntries,
  sanitizeDisplayName,
} from '../utils/leaderboardUtils';

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

interface LeaderboardViewProps {
  user: User | null;
  authReady: boolean;
  completedCount: number;
  totalTopics: number;
  completedSubjects: number;
  totalSubjects: number;
  syncStatus: SyncStatus;
  isDark: boolean;
  refreshTrigger: number;
  authError: string | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onOpenDashboard: () => void;
}

function StudentAvatar({
  displayName,
  photoURL,
  size = 38,
}: {
  displayName: string;
  photoURL: string;
  size?: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (photoURL && !imgFailed) {
    return (
      <img
        src={photoURL}
        alt={displayName}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200/80 dark:border-blue-800/70 text-blue-700 dark:text-blue-300 font-display font-semibold text-xs flex items-center justify-center shrink-0"
    >
      {buildInitials(displayName)}
    </span>
  );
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

export function LeaderboardView({
  user,
  authReady,
  completedCount,
  totalTopics,
  completedSubjects,
  totalSubjects,
  syncStatus,
  isDark,
  refreshTrigger,
  authError,
  onSignIn,
  onSignOut,
  onOpenDashboard,
}: LeaderboardViewProps) {
  const [entries, setEntries] = useState<LeaderboardEntryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  const loadLeaderboard = useCallback(async (isManual = false) => {
    if (isManual) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setLoadError(null);
    try {
      const rows = await fetchLeaderboardEntries();
      setEntries(rows);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to load leaderboard right now.';
      if (message.includes('Quota exceeded')) {
        setLoadError('Daily database quota reached. Please try again after midnight Pacific time.');
      } else {
        setLoadError('Could not load the latest rankings. Please check your connection and retry.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadLeaderboard(false);
  }, [loadLeaderboard, refreshTrigger]);

  const rankedEntries = useMemo(() => rankLeaderboardEntries(entries), [entries]);
  const currentStanding = useMemo(
    () => findUserStanding(rankedEntries, user?.uid),
    [rankedEntries, user?.uid]
  );

  const topThree = rankedEntries.slice(0, 3);
  const currentPercentage = totalTopics === 0 ? 0 : Math.round((completedCount * 100) / totalTopics);
  const currentDisplayName = user ? sanitizeDisplayName(user.displayName, user.email) : '';

  const handleSignInClick = async () => {
    setSigningIn(true);
    try {
      await onSignIn();
    } finally {
      setSigningIn(false);
    }
  };

  const rankAccentClasses = (rank: number) => {
    if (rank === 1) {
      return {
        border: 'border-amber-300/70 dark:border-amber-500/40',
        badge: 'text-amber-600 dark:text-amber-400',
        label: '#1 Leader',
      };
    }
    if (rank === 2) {
      return {
        border: 'border-slate-300/90 dark:border-slate-600/70',
        badge: 'text-slate-500 dark:text-slate-300',
        label: '#2 Runner-up',
      };
    }
    return {
      border: 'border-orange-300/70 dark:border-orange-500/35',
      badge: 'text-orange-600 dark:text-orange-400',
      label: '#3 Third',
    };
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      {/* Header & Account Sync Strip */}
      <section aria-labelledby="leaderboard-heading">
        <div className="relative overflow-hidden bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl p-6 sm:p-8 shadow-sm dark:shadow-2xl dark:shadow-black/30">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 dark:via-blue-400/40 to-transparent"
          />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <p className="text-xs font-mono tracking-wide text-blue-700 dark:text-blue-400 inline-flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                Live Study Rankings
              </p>
              <h1
                id="leaderboard-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
              >
                Leaderboard
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Students ranked by completed roadmap topics across all {totalSubjects} subjects.
                Sign in with Gmail to save your progress to the cloud and sync across devices.
              </p>
            </div>

            {/* Right panel: Auth / Standing summary */}
            <div className="w-full lg:w-[24rem] bg-slate-50/90 dark:bg-[#0B101C] border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-5 space-y-4">
              {!authReady ? (
                <div className="flex items-center justify-center gap-2 py-4 text-sm text-slate-500 dark:text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Checking account…
                </div>
              ) : user ? (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <StudentAvatar
                        displayName={currentDisplayName}
                        photoURL={user.photoURL ?? ''}
                        size={40}
                      />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-50 truncate">
                          {currentDisplayName}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void onSignOut()}
                      aria-label="Sign out"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500 transition-colors shrink-0"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      Sign out
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-200/80 dark:border-slate-800/80 text-center">
                    <div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Rank</p>
                      <p
                        data-testid="user-current-rank"
                        className="font-mono text-base font-semibold text-slate-900 dark:text-white tabular-nums"
                      >
                        {currentStanding ? `#${currentStanding.rank}` : '—'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Topics</p>
                      <p className="font-mono text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                        {completedCount}
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-normal">
                          /{totalTopics}
                        </span>
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Coverage</p>
                      <p className="font-mono text-base font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                        {currentPercentage}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800/80 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      {syncStatus === 'syncing' && (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600 dark:text-blue-400" aria-hidden="true" />
                          Saving to cloud…
                        </>
                      )}
                      {syncStatus === 'synced' && (
                        <>
                          <Cloud className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          Saved to cloud
                        </>
                      )}
                      {syncStatus === 'error' && (
                        <>
                          <CloudOff className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                          Sync failed
                        </>
                      )}
                      {syncStatus === 'idle' && (
                        <>
                          <Cloud className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                          Cloud ready
                        </>
                      )}
                    </span>

                    <span className="text-slate-400 dark:text-slate-500 tabular-nums">
                      {completedSubjects} / {totalSubjects} subjects done
                    </span>
                  </div>
                </>
              ) : (
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Save &amp; Rank Your Progress
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      Sign in with your Gmail account to back up completed topics and appear on the
                      rank board. Your email address stays private.
                    </p>
                  </div>

                  {authError && (
                    <p className="text-xs text-red-600 dark:text-red-400 leading-snug">
                      {authError}
                    </p>
                  )}

                  <button
                    type="button"
                    data-testid="leaderboard-signin-btn"
                    disabled={signingIn}
                    onClick={() => void handleSignInClick()}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 text-sm font-medium text-slate-800 dark:text-slate-100 shadow-xs transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {signingIn ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <GoogleGlyph />
                    )}
                    Continue with Google
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Top 3 Podium Cards */}
      {!loading && !loadError && topThree.length > 0 && (
        <section aria-label="Top ranked students" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {topThree.map((entry) => {
            const accent = rankAccentClasses(entry.rank);
            const isCurrentUser = user?.uid === entry.userId;
            return (
              <div
                key={entry.userId}
                className={`relative bg-white dark:bg-[#0F1624] border ${accent.border} rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm dark:shadow-xl dark:shadow-black/25 ${
                  isCurrentUser ? 'ring-1 ring-blue-500/50 dark:ring-blue-400/50' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${accent.badge}`}>
                    {entry.rank === 1 ? (
                      <Crown className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Medal className="w-4 h-4" aria-hidden="true" />
                    )}
                    {accent.label}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {formatRelativeTime(entry.updatedAtMs)}
                  </span>
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <StudentAvatar
                    displayName={entry.displayName}
                    photoURL={entry.photoURL}
                    size={44}
                  />
                  <div className="min-w-0">
                    <p className="font-display text-base font-semibold text-slate-900 dark:text-white truncate">
                      {entry.displayName}
                      {isCurrentUser && (
                        <span className="ml-1.5 text-xs font-sans font-medium text-blue-700 dark:text-blue-400">
                          (You)
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {entry.completedSubjects} / {totalSubjects} subjects finished
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-baseline justify-between tabular-nums">
                    <span className="font-mono text-xl font-semibold text-slate-900 dark:text-white">
                      {entry.completedCount}
                      <span className="text-xs font-normal text-slate-400 dark:text-slate-500">
                        {' '}
                        / {entry.totalTopics} topics
                      </span>
                    </span>
                    <span className="font-mono text-sm font-medium text-blue-700 dark:text-blue-400">
                      {entry.percentage}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(100, entry.percentage)}%`,
                        backgroundColor:
                          entry.percentage === 100
                            ? isDark
                              ? '#34D399'
                              : '#047857'
                            : isDark
                              ? '#60A5FA'
                              : '#1D4ED8',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Full Rankings Table */}
      <section aria-labelledby="rankings-list-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3.5">
          <div>
            <h2
              id="rankings-list-heading"
              className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
            >
              All Rankings
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Ordered by total completed topics · Ties share the same rank
            </p>
          </div>
          <button
            type="button"
            disabled={refreshing || loading}
            onClick={() => void loadLeaderboard(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1624] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 transition-colors disabled:opacity-50 shrink-0"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            Refresh
          </button>
        </div>

        <div className="bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <p className="text-sm">Loading rankings…</p>
            </div>
          ) : loadError ? (
            <div className="py-14 px-6 text-center space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-300">{loadError}</p>
              <button
                type="button"
                onClick={() => void loadLeaderboard(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-medium transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Try Again
              </button>
            </div>
          ) : rankedEntries.length === 0 ? (
            <div className="py-16 px-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-500 mx-auto flex items-center justify-center">
                <Trophy className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1 max-w-sm mx-auto">
                <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  No students ranked yet
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {user
                    ? 'Complete a topic to start climbing the leaderboard.'
                    : 'Sign in with Gmail to claim the #1 spot on the leaderboard.'}
                </p>
              </div>
              {user ? (
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-medium transition-colors"
                >
                  Open Study Dashboard
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleSignInClick()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-slate-400 transition-colors"
                >
                  <GoogleGlyph />
                  Sign in with Google
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B101C] text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4 sm:px-6 w-20">Rank</th>
                    <th className="py-3 px-4">Student</th>
                    <th className="py-3 px-4 hidden sm:table-cell">Subjects Done</th>
                    <th className="py-3 px-4 hidden md:table-cell w-48">Progress</th>
                    <th className="py-3 px-4 sm:px-6 text-right">Topics</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                  {rankedEntries.map((entry) => {
                    const isCurrentUser = user?.uid === entry.userId;
                    return (
                      <tr
                        key={entry.userId}
                        data-testid={isCurrentUser ? 'leaderboard-row-you' : undefined}
                        className={
                          isCurrentUser
                            ? 'bg-blue-50/60 dark:bg-blue-950/30'
                            : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors'
                        }
                      >
                        <td className="py-3.5 px-4 sm:px-6 font-mono font-semibold tabular-nums">
                          <span
                            className={
                              entry.rank === 1
                                ? 'text-amber-600 dark:text-amber-400'
                                : entry.rank === 2
                                  ? 'text-slate-500 dark:text-slate-300'
                                  : entry.rank === 3
                                    ? 'text-orange-600 dark:text-orange-400'
                                    : 'text-slate-500 dark:text-slate-400'
                            }
                          >
                            #{entry.rank}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3 min-w-0">
                            <StudentAvatar
                              displayName={entry.displayName}
                              photoURL={entry.photoURL}
                              size={34}
                            />
                            <div className="min-w-0">
                              <p className="font-medium text-slate-900 dark:text-slate-100 truncate">
                                {entry.displayName}
                                {isCurrentUser && (
                                  <span className="ml-1.5 text-xs font-medium text-blue-700 dark:text-blue-400">
                                    (You)
                                  </span>
                                )}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                Updated {formatRelativeTime(entry.updatedAtMs)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 hidden sm:table-cell font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                          {entry.completedSubjects} / {totalSubjects}
                        </td>
                        <td className="py-3.5 px-4 hidden md:table-cell">
                          <div className="flex items-center gap-2.5">
                            <div className="flex-1 h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{
                                  width: `${Math.min(100, entry.percentage)}%`,
                                  backgroundColor:
                                    entry.percentage === 100
                                      ? isDark
                                        ? '#34D399'
                                        : '#047857'
                                      : isDark
                                        ? '#60A5FA'
                                        : '#1D4ED8',
                                }}
                              />
                            </div>
                            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums w-9 text-right">
                              {entry.percentage}%
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-right font-mono font-semibold text-slate-900 dark:text-white tabular-nums whitespace-nowrap">
                          {entry.completedCount}
                          <span className="text-xs font-normal text-slate-400 dark:text-slate-500">
                            {' '}
                            / {entry.totalTopics}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
