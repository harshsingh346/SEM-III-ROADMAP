export interface AuthErrorDetails {
  message: string;
  suggestRedirect: boolean;
  code: string;
}

const IN_APP_BROWSER_PATTERNS: RegExp[] = [
  /FBAN|FBAV/i, // Facebook in-app browser
  /Instagram/i, // Instagram in-app browser
  /WhatsApp/i, // WhatsApp in-app browser
  /TelegramBot|Telegram/i, // Telegram in-app browser
  /Snapchat/i, // Snapchat in-app browser
  /LinkedInApp/i, // LinkedIn in-app browser
  /BytedanceWebview|musical_ly|TikTok/i, // TikTok in-app browser
  /MicroMessenger/i, // WeChat
  /Line\//i, // Line
  /; wv\)/i, // Generic Android WebView
];

export function isInAppBrowser(userAgent: string): boolean {
  if (!userAgent) return false;
  return IN_APP_BROWSER_PATTERNS.some((pattern) => pattern.test(userAgent));
}

export function extractAuthErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as { code?: unknown }).code ?? '');
  }
  return '';
}

export function isInsideCrossOriginIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function formatAuthErrorMessage(
  code: string,
  hostname: string = ''
): AuthErrorDetails | null {
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return null;

    case 'auth/popup-blocked':
      return {
        code,
        suggestRedirect: true,
        message:
          'Pop-up sign-in was blocked by your browser. Allow pop-ups or tap "Try Redirect Sign-In" below.',
      };

    case 'auth/operation-not-supported-in-this-environment':
      return {
        code,
        suggestRedirect: true,
        message:
          'This browser blocked pop-up sign-in. Try "Try Redirect Sign-In" below or open in Chrome/Safari.',
      };

    case 'auth/unauthorized-domain': {
      const domainLabel = hostname ? `"${hostname}"` : 'this domain';
      return {
        code,
        suggestRedirect: false,
        message: `Domain ${domainLabel} is not authorized for Google Sign-In yet. Add it in Firebase Console → Authentication → Settings → Authorized domains.`,
      };
    }

    case 'auth/network-request-failed':
      return {
        code,
        suggestRedirect: false,
        message:
          'Network error while contacting Google. Check your internet connection or disable ad-blockers/VPN and try again.',
      };

    case 'auth/web-storage-unsupported':
      return {
        code,
        suggestRedirect: false,
        message:
          'Your browser is blocking cookies or local storage required for Google Sign-In. Disable private mode or enable cookies and retry.',
      };

    case 'auth/internal-error':
      return {
        code,
        suggestRedirect: true,
        message:
          'Google Sign-In hit a browser error. Try "Try Redirect Sign-In" below or open this app in Chrome/Safari.',
      };

    default:
      return {
        code: code || 'unknown',
        suggestRedirect: true,
        message: code
          ? `Google Sign-In failed (${code}). Try again or use "Try Redirect Sign-In" below.`
          : 'Google Sign-In failed. Check your connection, try Chrome/Safari, or use "Try Redirect Sign-In" below.',
      };
  }
}
