export interface LeaderboardEntryData {
  userId: string;
  displayName: string;
  photoURL: string;
  completedCount: number;
  totalTopics: number;
  percentage: number;
  completedSubjects: number;
  isPublic: boolean;
  updatedAtMs: number;
}

export interface RankedLeaderboardEntry extends LeaderboardEntryData {
  rank: number;
}

const MAX_DISPLAY_NAME_LENGTH = 60;
const MAX_PHOTO_URL_LENGTH = 500;

export function sanitizeDisplayName(
  rawName: string | null | undefined,
  email?: string | null
): string {
  const trimmed = (rawName ?? '').trim().replace(/\s+/g, ' ');
  if (trimmed.length > 0 && !trimmed.includes('@')) {
    return trimmed.slice(0, MAX_DISPLAY_NAME_LENGTH);
  }

  // Never expose raw email addresses publicly; use only the local prefix if needed
  const source = trimmed.includes('@') ? trimmed : (email ?? '').trim();
  if (source.includes('@')) {
    const localPart = source.split('@')[0]?.replace(/[._-]+/g, ' ').trim() ?? '';
    if (localPart.length > 0) {
      const titled = localPart
        .split(/\s+/)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
      return titled.slice(0, MAX_DISPLAY_NAME_LENGTH);
    }
  }

  return 'Student';
}

export function sanitizePhotoUrl(rawUrl: string | null | undefined): string {
  const trimmed = (rawUrl ?? '').trim();
  if (
    trimmed.length > 0 &&
    trimmed.length <= MAX_PHOTO_URL_LENGTH &&
    trimmed.startsWith('https://')
  ) {
    return trimmed;
  }
  return '';
}

export function buildInitials(displayName: string): string {
  const parts = displayName
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (parts.length === 0) return 'S';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export function rankLeaderboardEntries(
  entries: LeaderboardEntryData[]
): RankedLeaderboardEntry[] {
  const sorted = [...entries].sort((a, b) => {
    if (b.completedCount !== a.completedCount) {
      return b.completedCount - a.completedCount;
    }
    if (a.updatedAtMs !== b.updatedAtMs) {
      return a.updatedAtMs - b.updatedAtMs;
    }
    return a.displayName.localeCompare(b.displayName);
  });

  const ranked: RankedLeaderboardEntry[] = [];
  for (let i = 0; i < sorted.length; i += 1) {
    const current = sorted[i];
    const previous = i > 0 ? ranked[i - 1] : null;
    const rank =
      previous && previous.completedCount === current.completedCount ? previous.rank : i + 1;
    ranked.push({ ...current, rank });
  }
  return ranked;
}

export function findUserStanding(
  rankedEntries: RankedLeaderboardEntry[],
  userId: string | null | undefined
): RankedLeaderboardEntry | null {
  if (!userId) return null;
  return rankedEntries.find((entry) => entry.userId === userId) ?? null;
}

export function formatRelativeTime(timestampMs: number, nowMs: number = Date.now()): string {
  if (!timestampMs || Number.isNaN(timestampMs)) return 'Just now';
  const diffSec = Math.max(0, Math.floor((nowMs - timestampMs) / 1000));
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay}d ago`;
  const diffMonth = Math.floor(diffDay / 30);
  return `${diffMonth}mo ago`;
}
