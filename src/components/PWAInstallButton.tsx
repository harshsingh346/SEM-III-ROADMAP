import { useState } from 'react';
import { ArrowRight, Check, Copy, Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { AppLogo } from './AppLogo';

interface InstallModalProps {
  isOpen: boolean;
  isInstallable: boolean;
  isIOS: boolean;
  onClose: () => void;
  onInstall: () => Promise<boolean>;
}

function InstallGuideModal({
  isOpen,
  isInstallable,
  isIOS,
  onClose,
  onInstall,
}: InstallModalProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const handleCopyUrl = async () => {
    if (!currentUrl) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleDirectInstall = async () => {
    const accepted = await onInstall();
    if (accepted) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-app-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0F1624] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <AppLogo size={44} className="shrink-0 rounded-xl shadow-sm" />
            <div>
              <h2
                id="install-app-modal-title"
                className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50"
              >
                Install Sem III Roadmap
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Full-screen mobile app · Offline study ready
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install instructions"
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {isInstallable && (
          <button
            type="button"
            onClick={handleDirectInstall}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Install App Now
          </button>
        )}

        <div className="space-y-3">
          {!isIOS && (
            <div className="rounded-xl bg-slate-50 dark:bg-[#0B101C] border border-slate-200/80 dark:border-slate-800/80 p-4 space-y-1.5">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Android (Chrome / Edge)
              </p>
              <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-decimal pl-4 leading-relaxed">
                <li>Open this app URL directly in Chrome on your phone.</li>
                <li>
                  Tap the browser menu (<span className="font-mono font-semibold">⋮</span>) in the
                  top-right corner.
                </li>
                <li>
                  Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </li>
              </ol>
            </div>
          )}

          <div className="rounded-xl bg-slate-50 dark:bg-[#0B101C] border border-slate-200/80 dark:border-slate-800/80 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5">
              <Share className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              iPhone / iPad (Safari)
            </p>
            <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-decimal pl-4 leading-relaxed">
              <li>Open this app URL in Safari on your iPhone or iPad.</li>
              <li>
                Tap the <strong>Share</strong> icon in Safari&apos;s bottom toolbar.
              </li>
              <li>
                Scroll down and tap <strong>Add to Home Screen</strong>, then tap{' '}
                <strong>Add</strong>.
              </li>
            </ol>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleCopyUrl}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {copiedUrl ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                Link Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy App Link
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export function PWAInstallCard() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        data-testid="install-app-card"
        onClick={handleClick}
        className="group text-left bg-white dark:bg-[#0F1624] border border-slate-200/90 dark:border-slate-800/90 hover:border-slate-400 dark:hover:border-slate-600 rounded-xl p-5 flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-10 h-10 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
              {isInstallable ? 'Install Mobile App' : 'Install on Mobile'}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 truncate">
              {isInstallable
                ? 'Add Sem III Roadmap directly to your phone home screen'
                : 'Add to Android or iPhone home screen for offline app access'}
            </p>
          </div>
        </div>
        <ArrowRight
          className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:translate-x-0.5 transition-transform shrink-0"
          aria-hidden="true"
        />
      </button>

      <InstallGuideModal
        isOpen={showGuide}
        isInstallable={isInstallable}
        isIOS={isIOS}
        onClose={() => setShowGuide(false)}
        onInstall={install}
      />
    </>
  );
}

export function PWAInstallFooterButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        data-testid="install-app-footer-btn"
        onClick={handleClick}
        className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        Install App
      </button>
      <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-slate-700">
        |
      </span>

      <InstallGuideModal
        isOpen={showGuide}
        isInstallable={isInstallable}
        isIOS={isIOS}
        onClose={() => setShowGuide(false)}
        onInstall={install}
      />
    </>
  );
}
