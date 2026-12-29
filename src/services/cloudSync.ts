import { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { SubjectRoadmap } from '../data/types';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  LeaderboardEntryData,
  sanitizeDisplayName,
  sanitizePhotoUrl,
} from '../utils/leaderboardUtils';
import { calculateOverallProgress } from '../utils/roadmapProgress';

const MAX_COMPLETED_IDS = 150;
const LEADERBOARD_FETCH_LIMIT = 100;

export interface LoadedUserCloudData {
  progressExists: boolean;
  leaderboardExists: boolean;
  isPublic: boolean;
  completedIds: Set<string>;
}

function toTimestampMs(value: unknown): number {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  return Date.now();
}

export async function loadUserCloudData(
  userId: string,
  validTopicIds: ReadonlySet<string>
): Promise<LoadedUserCloudData> {
  const progressPath = `userProgress/${userId}`;
  const leaderboardPath = `leaderboard/${userId}`;

  let progressExists = false;
  const completedIds = new Set<string>();

  try {
    const progressSnap = await getDoc(doc(db, 'userProgress', userId));
    if (progressSnap.exists()) {
      progressExists = true;
      const data = progressSnap.data();
      if (Array.isArray(data.completedIds)) {
        for (const item of data.completedIds) {
          if (typeof item === 'string' && validTopicIds.has(item)) {
            completedIds.add(item);
          }
        }
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, progressPath);
  }

  let leaderboardExists = false;
  let isPublic = true;
  try {
    const lbSnap = await getDoc(doc(db, 'leaderboard', userId));
    if (lbSnap.exists()) {
      leaderboardExists = true;
      const data = lbSnap.data();
      if (typeof data.isPublic === 'boolean') {
        isPublic = data.isPublic;
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, leaderboardPath);
  }

  return {
    progressExists,
    leaderboardExists,
    isPublic,
    completedIds,
  };
}

export interface SaveProgressParams {
  user: User;
  completedIds: ReadonlySet<string>;
  validTopicIds: ReadonlySet<string>;
  subjects: SubjectRoadmap[];
  progressExists: boolean;
  leaderboardExists: boolean;
}

export async function saveUserProgressAndLeaderboard({
  user,
  completedIds,
  validTopicIds,
  subjects,
  progressExists,
  leaderboardExists,
}: SaveProgressParams): Promise<void> {
  const email = user.email?.trim() ?? '';
  if (!email) {
    throw new Error('Authenticated account is missing an email address.');
  }

  // Deduplicate, validate against known topic IDs, and enforce blueprint bound
  const cleanedIds = Array.from(completedIds)
    .filter((id) => validTopicIds.has(id) && id.length >= 1 && id.length <= 100)
    .sort()
    .slice(0, MAX_COMPLETED_IDS);

  const cleanedSet = new Set(cleanedIds);
  const overall = calculateOverallProgress(subjects, cleanedSet);
  const totalTopics = Math.max(1, Math.min(200, overall.total));
  const completedCount = cleanedIds.length;
  const percentage = Math.round((completedCount * 100) / totalTopics);
  const completedSubjects = Math.min(completedCount, Math.min(10, overall.completedSubjects));

  const displayName = sanitizeDisplayName(user.displayName, email);
  const photoURL = sanitizePhotoUrl(user.photoURL);

  const batch = writeBatch(db);
  const progressRef = doc(db, 'userProgress', user.uid);
  const leaderboardRef = doc(db, 'leaderboard', user.uid);

  if (progressExists) {
    batch.update(progressRef, {
      completedIds: cleanedIds,
      completedCount,
      updatedAt: serverTimestamp(),
    });
  } else {
    batch.set(progressRef, {
      ownerId: user.uid,
      email,
      completedIds: cleanedIds,
      completedCount,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  if (leaderboardExists) {
    batch.update(leaderboardRef, {
      displayName,
      photoURL,
      completedCount,
      totalTopics,
      percentage,
      completedSubjects,
      isPublic: true,
      updatedAt: serverTimestamp(),
    });
  } else {
    batch.set(leaderboardRef, {
      userId: user.uid,
      displayName,
      photoURL,
      completedCount,
      totalTopics,
      percentage,
      completedSubjects,
      isPublic: true,
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `userProgress/${user.uid}+leaderboard/${user.uid}`);
  }
}

export async function fetchLeaderboardEntries(): Promise<LeaderboardEntryData[]> {
  const path = 'leaderboard';
  try {
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      limit(LEADERBOARD_FETCH_LIMIT)
    );
    const snapshot = await getDocs(q);
    const entries: LeaderboardEntryData[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      entries.push({
        userId: typeof data.userId === 'string' ? data.userId : docSnap.id,
        displayName: sanitizeDisplayName(
          typeof data.displayName === 'string' ? data.displayName : undefined
        ),
        photoURL: sanitizePhotoUrl(typeof data.photoURL === 'string' ? data.photoURL : undefined),
        completedCount: typeof data.completedCount === 'number' ? data.completedCount : 0,
        totalTopics: typeof data.totalTopics === 'number' ? data.totalTopics : 107,
        percentage: typeof data.percentage === 'number' ? data.percentage : 0,
        completedSubjects: typeof data.completedSubjects === 'number' ? data.completedSubjects : 0,
        isPublic: Boolean(data.isPublic),
        updatedAtMs: toTimestampMs(data.updatedAt),
      });
    });
    return entries;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function clearUserCloudData(userId: string): Promise<void> {
  const batch = writeBatch(db);
  batch.delete(doc(db, 'userProgress', userId));
  batch.delete(doc(db, 'leaderboard', userId));
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `userProgress/${userId}+leaderboard/${userId}`);
  }
}
