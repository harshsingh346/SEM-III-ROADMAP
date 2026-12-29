import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInitials,
  findUserStanding,
  formatRelativeTime,
  LeaderboardEntryData,
  rankLeaderboardEntries,
  sanitizeDisplayName,
  sanitizePhotoUrl,
} from './leaderboardUtils';

function makeEntry(overrides: Partial<LeaderboardEntryData>): LeaderboardEntryData {
  return {
    userId: 'u1',
    displayName: 'Student',
    photoURL: '',
    completedCount: 0,
    totalTopics: 107,
    percentage: 0,
    completedSubjects: 0,
    isPublic: true,
    updatedAtMs: 1000,
    ...overrides,
  };
}

test('sanitizeDisplayName avoids leaking raw email addresses and bounds length', () => {
  assert.equal(sanitizeDisplayName('Harsh Singh', 'harsh@gmail.com'), 'Harsh Singh');
  assert.equal(sanitizeDisplayName('', 'harsh.singh@gmail.com'), 'Harsh Singh');
  assert.equal(sanitizeDisplayName('user_one@gmail.com', 'user_one@gmail.com'), 'User One');
  assert.equal(sanitizeDisplayName('', ''), 'Student');
  assert.equal(sanitizeDisplayName('A'.repeat(90)).length, 60);
});

test('sanitizePhotoUrl allows only bounded https URLs', () => {
  assert.equal(
    sanitizePhotoUrl('https://lh3.googleusercontent.com/avatar.png'),
    'https://lh3.googleusercontent.com/avatar.png'
  );
  assert.equal(sanitizePhotoUrl('javascript:alert(1)'), '');
  assert.equal(sanitizePhotoUrl('http://example.com/a.png'), '');
  assert.equal(sanitizePhotoUrl(`https://example.com/${'a'.repeat(500)}`), '');
});

test('buildInitials generates concise uppercase avatars', () => {
  assert.equal(buildInitials('Harsh Singh'), 'HS');
  assert.equal(buildInitials('Riya'), 'RI');
  assert.equal(buildInitials('A K Verma'), 'AV');
  assert.equal(buildInitials(''), 'S');
});

test('rankLeaderboardEntries assigns competition ranks and handles ties deterministically', () => {
  const entries: LeaderboardEntryData[] = [
    makeEntry({ userId: 'u3', displayName: 'Charlie', completedCount: 25, updatedAtMs: 5000 }),
    makeEntry({ userId: 'u1', displayName: 'Alice', completedCount: 40, updatedAtMs: 2000 }),
    makeEntry({ userId: 'u2', displayName: 'Bob', completedCount: 40, updatedAtMs: 1000 }),
    makeEntry({ userId: 'u4', displayName: 'Deep', completedCount: 10, updatedAtMs: 3000 }),
  ];

  const ranked = rankLeaderboardEntries(entries);
  assert.deepEqual(
    ranked.map((r) => ({ userId: r.userId, rank: r.rank })),
    [
      { userId: 'u2', rank: 1 }, // tied 40, earlier timestamp first
      { userId: 'u1', rank: 1 }, // tied 40
      { userId: 'u3', rank: 3 }, // competition rank skips #2
      { userId: 'u4', rank: 4 },
    ]
  );

  assert.equal(findUserStanding(ranked, 'u3')?.rank, 3);
  assert.equal(findUserStanding(ranked, 'missing'), null);
});

test('formatRelativeTime formats elapsed times cleanly', () => {
  const now = 1_000_000_000;
  assert.equal(formatRelativeTime(now - 20_000, now), 'Just now');
  assert.equal(formatRelativeTime(now - 5 * 60_000, now), '5m ago');
  assert.equal(formatRelativeTime(now - 3 * 3_600_000, now), '3h ago');
  assert.equal(formatRelativeTime(now - 2 * 86_400_000, now), '2d ago');
});
