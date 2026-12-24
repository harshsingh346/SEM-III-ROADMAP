import { useCallback, useEffect, useMemo, useState } from 'react';
import { Moon, Snowflake, Sun } from 'lucide-react';
import { SUBJECTS_DATA } from './data/subjectsData';
import { SubjectId, SubjectRoadmap } from './data/types';
import {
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
import { PdfLibraryView } from './components/PdfLibraryView';
import { PreloaderScreen } from './components/PreloaderScreen';
import { PWAInstallFooterButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { WinterSnowfall } from './components/WinterSnowfall';

function isPrivacyLocation(): boolean {
  try {
    const pathname = window.location.pathname.replace(/\/+$/, '');
    return pathname === '/privacy' || window.location.hash === '#privacy';
  } catch {
    return false;
  }
}

const STORAGE_KEY = 'aktu_sem3_roadmap_completed_v1';
const THEME_STORAGE_KEY = 'aktu_sem3_roadmap_theme_v1';
const SNOW_STORAGE_KEY = 'aktu_sem3_roadmap_snow_v1';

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
      if (params.get('autostart') === '1' || isPrivacyLocation()) {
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

  const [activeSection, setActiveSection] = useState<ActiveSection>(() =>
    isPrivacyLocation() ? 'privacy' : 'dashboard'
  );
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('coa');

  useEffect(() => {
    const handlePopState = () => {
      setActiveSection(isPrivacyLocation() ? 'privacy' : 'dashboard');
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeCompletedIds(completedIds));
    } catch {
      // Ignore storage quota errors in private browsing modes
    }
  }, [completedIds]);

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

  const syncUrlPath = (section: ActiveSection) => {
    try {
      const targetPath = section === 'privacy' ? '/privacy' : '/';
      if (window.location.pathname !== targetPath || window.location.hash === '#privacy') {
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
    setCompletedIds(new Set<string>());
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080C15] studio-backdrop text-slate-900 dark:text-slate-100 transition-colors">
      {showPreloader && <PreloaderScreen onComplete={handlePreloaderComplete} />}
      <WinterSnowfall enabled={snowEnabled} isDark={isDark} />
      <TopBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onContinueStudy={handleContinueStudy}
      />

      <div className="flex-1">
        {activeSection === 'dashboard' && (
          <DashboardView
            subjects={SUBJECTS_DATA}
            completedIds={completedIds}
            isDark={isDark}
            onOpenSubject={handleOpenSubject}
            onOpenCheatSheets={() => handleNavigate('cheatsheets')}
            onOpenPdfs={() => handleNavigate('pdfs')}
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

        {activeSection === 'pdfs' && (
          <PdfLibraryView subjects={SUBJECTS_DATA} initialSubjectId={activeSubjectId} />
        )}

        {activeSection === 'privacy' && (
          <PrivacyPolicyView
            completedCount={completedIds.size}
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
      <OfflineIndicator />
    </div>
  );
}
