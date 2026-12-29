import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User,
} from 'firebase/auth';
import { Moon, Snowflake, Sun } from 'lucide-react';
import { SUBJECTS_DATA } from './data/subjectsData';
import { SubjectId, SubjectRoadmap } from './data/types';
import { auth, googleProvider } from './firebase';
import {
  extractAuthErrorCode,
  formatAuthErrorMessage,
  isInsideCrossOriginIframe,
} from './utils/authDiagnostics';
import {
  clearUserCloudData,
  loadUserCloudData,
  saveUserProgressAndLeaderboard,
} from './services/cloudSync';
import {
  calculateOverallProgress,
  calculateSubjectProgress,
  deserializeCompletedIds,
  getAllSubjectTopics,
  resetSubjectCompletion,
  serializeCompletedIds,
  toggleStageCompletion,
  toggleTopicCompletion,
} from './utils/roadmapProgress';
import { ActiveSection, TopBar } from './components/TopBar';
import { DashboardView } from './components/DashboardView';
import { RoadmapMapView } from './components/RoadmapMapView';
import { CheatSheetsView } from './components/CheatSheetsView';
import { LeaderboardView, SyncStatus } from './components/LeaderboardView';
import { SignInGate } from './components/SignInGate';
import { PreloaderScreen } from './components/PreloaderScreen';
import { PWAInstallFooterButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { WinterSnowfall } from './components/WinterSnowfall';

function resolveInitialSection(): ActiveSection {
  try {
    const pathname = window.location.pathname.replace(/\/+$/, '');
    if (pathname === '/privacy' || window.location.hash === '#privacy') {
      return 'privacy';
    }
    if (pathname === '/leaderboard' || window.location.hash === '#leaderboard') {
      return 'leaderboard';
    }
    return 'dashboard';
  } catch {
    return 'dashboard';
  }
}

function getUserStorageKey(uid: string): string {
  return `${STORAGE_KEY}_${uid}`;
}

function serializeSortedIds(ids: ReadonlySet<string>): string {
  return JSON.stringify(Array.from(ids).sort());
}

const STORAGE_KEY = 'aktu_sem3_roadmap_completed_v1';
const THEME_STORAGE_KEY = 'aktu_sem3_roadmap_theme_v1';
const SNOW_STORAGE_KEY = 'aktu_sem3_roadmap_snow_v1';
const SYNC_DEBOUNCE_MS = 1000;

export default function App() {
  const validTopicIds = useMemo(
    () => new Set(SUBJECTS_DATA.flatMap((subject) => getAllSubjectTopics(subject).map((t) => t.id))),
    []
  );

  const [completedIds, setCompletedIds] = useState<Set<string>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return deserializeCompletedIds(saved, validTopicIds);
    } catch {
      return new Set<string>();
    }
  });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [suggestRedirect, setSuggestRedirect] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [leaderboardRefreshTrigger, setLeaderboardRefreshTrigger] = useState(0);

  const progressExistsRef = useRef(false);
  const leaderboardExistsRef = useRef(false);
  const loadingUserUidRef = useRef<string | null>(null);
  const lastSyncedSignatureRef = useRef<string>('[]');
  const syncTimerRef = useRef<number | null>(null);
  const latestCompletedRef = useRef(completedIds);

  latestCompletedRef.current = completedIds;

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light') return false;
      return true;
    } catch {
      return true;
    }
  });

  const [snowEnabled, setSnowEnabled] = useState<boolean>(() => {
    try {
      const savedSnow = window.localStorage.getItem(SNOW_STORAGE_KEY);
      return savedSnow !== 'off';
    } catch {
      return true;
    }
  });

  const [showPreloader, setShowPreloader] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const initialSection = resolveInitialSection();
      if (
        params.get('autostart') === '1' ||
        initialSection === 'privacy' ||
        initialSection === 'leaderboard'
      ) {
        return false;
      }
      return true;
    } catch {
      return true;
    }
  });

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const [activeSection, setActiveSection] = useState<ActiveSection>(() => resolveInitialSection());
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('coa');

  const commitCloudSave = useCallback(
    async (activeUser: User, targetIds: ReadonlySet<string>) => {
      const signature = serializeSortedIds(targetIds);
      setSyncStatus('syncing');
      try {
        await saveUserProgressAndLeaderboard({
          user: activeUser,
          completedIds: targetIds,
          validTopicIds,
          subjects: SUBJECTS_DATA,
          progressExists: progressExistsRef.current,
          leaderboardExists: leaderboardExistsRef.current,
        });
        progressExistsRef.current = true;
        leaderboardExistsRef.current = true;
        lastSyncedSignatureRef.current = signature;
        setSyncStatus('synced');
        setLeaderboardRefreshTrigger((prev) => prev + 1);
      } catch (err) {
        console.error('Cloud sync failed:', err);
        setSyncStatus('error');
      }
    },
    [validTopicIds]
  );

  // Check redirect sign-in result on mount (used by mobile fallback flow)
  useEffect(() => {
    void (async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result?.user) {
          setActiveSection('dashboard');
          syncUrlPath('dashboard');
        }
      } catch (error) {
        const code = extractAuthErrorCode(error);
        const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
        const details = formatAuthErrorMessage(code, hostname);
        if (details) {
          setAuthError(details.message);
          setSuggestRedirect(details.suggestRedirect);
        }
        console.error('Google redirect sign-in error:', error);
      }
    })();
  }, []);

  // Firebase Auth readiness & per-Gmail data hydration
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }

      setAuthError(null);
      setSuggestRedirect(false);
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        loadingUserUidRef.current = null;
        progressExistsRef.current = false;
        leaderboardExistsRef.current = false;
        lastSyncedSignatureRef.current = '[]';
        setSyncStatus('idle');
        try {
          const guestSaved = window.localStorage.getItem(STORAGE_KEY);
          setCompletedIds(deserializeCompletedIds(guestSaved, validTopicIds));
        } catch {
          setCompletedIds(new Set<string>());
        }
        return;
      }

      loadingUserUidRef.current = nextUser.uid;
      setSyncStatus('syncing');

      try {
        const cloud = await loadUserCloudData(nextUser.uid, validTopicIds);
        if (auth.currentUser?.uid !== nextUser.uid) return;

        progressExistsRef.current = cloud.progressExists;
        leaderboardExistsRef.current = cloud.leaderboardExists;

        if (cloud.progressExists) {
          setCompletedIds(cloud.completedIds);
          lastSyncedSignatureRef.current = serializeSortedIds(cloud.completedIds);
          try {
            window.localStorage.setItem(
              getUserStorageKey(nextUser.uid),
              serializeCompletedIds(cloud.completedIds)
            );
          } catch {
            // Ignore storage errors
          }

          if (!cloud.leaderboardExists || !cloud.isPublic) {
            await saveUserProgressAndLeaderboard({
              user: nextUser,
              completedIds: cloud.completedIds,
              validTopicIds,
              subjects: SUBJECTS_DATA,
              progressExists: true,
              leaderboardExists: cloud.leaderboardExists,
            });
            leaderboardExistsRef.current = true;
          }
          setSyncStatus('synced');
          setLeaderboardRefreshTrigger((prev) => prev + 1);
        } else {
          // First time this Gmail logs in: seed cloud from current guest progress (if any)
          let initialIds = new Set<string>();
          try {
            const guestSaved = window.localStorage.getItem(STORAGE_KEY);
            initialIds = deserializeCompletedIds(guestSaved, validTopicIds);
          } catch {
            initialIds = new Set<string>();
          }
          setCompletedIds(initialIds);
          try {
            window.localStorage.setItem(
              getUserStorageKey(nextUser.uid),
              serializeCompletedIds(initialIds)
            );
          } catch {
            // Ignore storage errors
          }
          await saveUserProgressAndLeaderboard({
            user: nextUser,
            completedIds: initialIds,
            validTopicIds,
            subjects: SUBJECTS_DATA,
            progressExists: false,
            leaderboardExists: false,
          });
          progressExistsRef.current = true;
          leaderboardExistsRef.current = true;
          lastSyncedSignatureRef.current = serializeSortedIds(initialIds);
          setSyncStatus('synced');
          setLeaderboardRefreshTrigger((prev) => prev + 1);
        }
      } catch (err) {
        console.error('Failed to load cloud data for signed-in user:', err);
        setSyncStatus('error');
        try {
          const cached = window.localStorage.getItem(getUserStorageKey(nextUser.uid));
          if (cached) {
            setCompletedIds(deserializeCompletedIds(cached, validTopicIds));
          } else {
            setCompletedIds(new Set<string>());
          }
        } catch {
          setCompletedIds(new Set<string>());
        }
      } finally {
        if (loadingUserUidRef.current === nextUser.uid) {
          loadingUserUidRef.current = null;
        }
      }
    });

    return () => {
      unsubscribe();
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
  }, [validTopicIds]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveSection(resolveInitialSection());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  // Persist locally immediately & debounce atomic Firestore sync when signed in
  useEffect(() => {
    if (user) {
      if (loadingUserUidRef.current === user.uid) return;
      try {
        window.localStorage.setItem(
          getUserStorageKey(user.uid),
          serializeCompletedIds(completedIds)
        );
      } catch {
        // Ignore storage quota errors
      }

      const signature = serializeSortedIds(completedIds);
      if (signature === lastSyncedSignatureRef.current) return;

      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
      setSyncStatus('syncing');
      syncTimerRef.current = window.setTimeout(() => {
        syncTimerRef.current = null;
        void commitCloudSave(user, completedIds);
      }, SYNC_DEBOUNCE_MS);
    } else {
      try {
        window.localStorage.setItem(STORAGE_KEY, serializeCompletedIds(completedIds));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [completedIds, user, commitCloudSave]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SNOW_STORAGE_KEY, snowEnabled ? 'on' : 'off');
    } catch {
      // Ignore storage errors
    }
  }, [snowEnabled]);

  const activeSubject =
    SUBJECTS_DATA.find((s) => s.id === activeSubjectId) ?? SUBJECTS_DATA[0];

  const overallProgress = useMemo(
    () => calculateOverallProgress(SUBJECTS_DATA, completedIds),
    [completedIds]
  );

  const syncUrlPath = (section: ActiveSection) => {
    try {
      const targetPath =
        section === 'privacy'
          ? '/privacy'
          : section === 'leaderboard'
            ? '/leaderboard'
            : '/';
      if (
        window.location.pathname !== targetPath ||
        window.location.hash === '#privacy' ||
        window.location.hash === '#leaderboard'
      ) {
        window.history.pushState({}, '', targetPath);
      }
    } catch {
      // Ignore history API restrictions in sandboxed environments
    }
  };

  const handleOpenSubject = (subjectId: SubjectId) => {
    setActiveSubjectId(subjectId);
    setActiveSection('roadmap');
    syncUrlPath('roadmap');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContinueStudy = () => {
    const nextIncomplete = SUBJECTS_DATA.find(
      (subject) => calculateSubjectProgress(subject, completedIds).percentage < 100
    );
    const targetId = nextIncomplete ? nextIncomplete.id : activeSubjectId;
    setActiveSubjectId(targetId);
    setActiveSection('roadmap');
    syncUrlPath('roadmap');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (section: ActiveSection) => {
    setActiveSection(section);
    syncUrlPath(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignIn = async () => {
    setAuthError(null);
    setSuggestRedirect(false);
    try {
      await signInWithPopup(auth, googleProvider);
      setActiveSection('dashboard');
      syncUrlPath('dashboard');
    } catch (error) {
      const code = extractAuthErrorCode(error);
      const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
      const details = formatAuthErrorMessage(code, hostname);
      if (!details) return;
      setAuthError(details.message);
      setSuggestRedirect(details.suggestRedirect);
      if (code === 'auth/unauthorized-domain' || code === 'auth/popup-blocked') {
        console.warn('Google Sign-In configuration notice:', code, hostname);
      } else {
        console.error('Google Sign-In error:', code, error);
      }
    }
  };

  const handleSignInRedirect = async () => {
    setAuthError(null);
    setSuggestRedirect(false);
    if (isInsideCrossOriginIframe()) {
      setAuthError(
        'Redirect sign-in requires opening this app directly in a full browser tab (outside an embedded preview).'
      );
      return;
    }
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (error) {
      const code = extractAuthErrorCode(error);
      const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
      const details = formatAuthErrorMessage(code, hostname);
      if (details) {
        setAuthError(details.message);
        setSuggestRedirect(false);
      }
      console.error('Google Redirect Sign-In error:', code, error);
    }
  };

  const handleSignOut = async () => {
    if (user && syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
      await commitCloudSave(user, latestCompletedRef.current);
    }
    try {
      await signOut(auth);
      setActiveSection('dashboard');
      syncUrlPath('dashboard');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const handleToggleTopic = (topicId: string) => {
    setCompletedIds((prev) => toggleTopicCompletion(prev, topicId));
  };

  const handleToggleStage = (stageTopicIds: string[]) => {
    setCompletedIds((prev) => toggleStageCompletion(prev, stageTopicIds));
  };

  const handleResetSubject = (subject: SubjectRoadmap) => {
    setCompletedIds((prev) => resetSubjectCompletion(prev, subject));
  };

  const handleClearAllProgress = () => {
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }

    setCompletedIds(new Set<string>());
    lastSyncedSignatureRef.current = '[]';

    if (user) {
      try {
        window.localStorage.removeItem(getUserStorageKey(user.uid));
      } catch {
        // Ignore storage errors
      }
      void (async () => {
        try {
          await clearUserCloudData(user.uid);
          progressExistsRef.current = false;
          leaderboardExistsRef.current = false;
          setSyncStatus('synced');
          setLeaderboardRefreshTrigger((prev) => prev + 1);
        } catch (err) {
          console.error('Failed to clear cloud progress:', err);
          setSyncStatus('error');
        }
      })();
    } else {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
  };

  const showSignInGate = (!authReady || !user) && activeSection !== 'privacy';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080C15] studio-backdrop text-slate-900 dark:text-slate-100 transition-colors">
      {showPreloader && <PreloaderScreen onComplete={handlePreloaderComplete} />}
      <WinterSnowfall enabled={snowEnabled} isDark={isDark} />

      {showSignInGate ? (
        <SignInGate
          authReady={authReady}
          authError={authError}
          suggestRedirect={suggestRedirect}
          subjectCount={SUBJECTS_DATA.length}
          totalTopics={overallProgress.total}
          snowEnabled={snowEnabled}
          isDark={isDark}
          onSignIn={handleSignIn}
          onSignInRedirect={handleSignInRedirect}
          onToggleSnow={() => setSnowEnabled((prev) => !prev)}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenPrivacy={() => handleNavigate('privacy')}
        />
      ) : (
        <>
          {user && (
            <TopBar
              activeSection={activeSection}
              user={user}
              onNavigate={handleNavigate}
              onContinueStudy={handleContinueStudy}
              onSignOut={handleSignOut}
            />
          )}

          <div className="flex-1">
            {activeSection === 'dashboard' && (
              <DashboardView
                subjects={SUBJECTS_DATA}
                completedIds={completedIds}
                isDark={isDark}
                onOpenSubject={handleOpenSubject}
                onOpenCheatSheets={() => handleNavigate('cheatsheets')}
              />
            )}

            {activeSection === 'roadmap' && (
              <RoadmapMapView
                subjects={SUBJECTS_DATA}
                activeSubject={activeSubject}
                completedIds={completedIds}
                isDark={isDark}
                onSelectSubject={(id) => setActiveSubjectId(id)}
                onBackToDashboard={() => handleNavigate('dashboard')}
                onToggleTopic={handleToggleTopic}
                onToggleStage={handleToggleStage}
                onResetSubject={handleResetSubject}
              />
            )}

            {activeSection === 'cheatsheets' && <CheatSheetsView subjects={SUBJECTS_DATA} />}

            {activeSection === 'leaderboard' && (
              <LeaderboardView
                user={user}
                authReady={authReady}
                completedCount={overallProgress.completed}
                totalTopics={overallProgress.total}
                completedSubjects={overallProgress.completedSubjects}
                totalSubjects={overallProgress.totalSubjects}
                syncStatus={syncStatus}
                isDark={isDark}
                refreshTrigger={leaderboardRefreshTrigger}
                authError={authError}
                onSignIn={handleSignIn}
                onSignOut={handleSignOut}
                onOpenDashboard={() => handleNavigate('dashboard')}
              />
            )}

            {activeSection === 'privacy' && (
              <PrivacyPolicyView
                completedCount={completedIds.size}
                isSignedIn={Boolean(user)}
                onBackToDashboard={() => handleNavigate('dashboard')}
                onClearAllProgress={handleClearAllProgress}
              />
            )}
          </div>

          <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0B101C]/80 backdrop-blur-sm mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <p>AKTU B.Tech Semester III · 80/20 Study Roadmap Tracker</p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('privacy');
                  }}
                  className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  Privacy Policy
                </a>
                <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-slate-700">
                  |
                </span>
                <PWAInstallFooterButton />
                <button
                  type="button"
                  data-testid="snow-toggle-btn"
                  onClick={() => setSnowEnabled((prev) => !prev)}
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
                  onClick={() => setIsDark((prev) => !prev)}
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
              </div>
            </div>
          </footer>
        </>
      )}

      <OfflineIndicator />
    </div>
  );
}
