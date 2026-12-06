import { PriorityKey, RoadmapTopic, SubjectRoadmap } from '../data/types';

export interface StageProgress {
  key: PriorityKey;
  completed: number;
  total: number;
  percentage: number;
}

export interface SubjectProgress {
  subjectId: string;
  completed: number;
  total: number;
  percentage: number;
  stages: Record<PriorityKey, StageProgress>;
}

export interface OverallProgress {
  completed: number;
  total: number;
  percentage: number;
  completedSubjects: number;
  totalSubjects: number;
}

export type TopicFilterMode = 'all' | 'remaining' | 'completed';

export function getAllSubjectTopics(subject: SubjectRoadmap): RoadmapTopic[] {
  return subject.stages.flatMap((stage) => stage.topics);
}

export function calculateSubjectProgress(
  subject: SubjectRoadmap,
  completedIds: ReadonlySet<string>
): SubjectProgress {
  let completed = 0;
  let total = 0;

  const stages = {} as Record<PriorityKey, StageProgress>;

  for (const stage of subject.stages) {
    const stageTotal = stage.topics.length;
    let stageCompleted = 0;
    for (const topic of stage.topics) {
      if (completedIds.has(topic.id)) {
        stageCompleted += 1;
      }
    }
    total += stageTotal;
    completed += stageCompleted;
    stages[stage.key] = {
      key: stage.key,
      completed: stageCompleted,
      total: stageTotal,
      percentage: stageTotal === 0 ? 0 : Math.round((stageCompleted / stageTotal) * 100),
    };
  }

  return {
    subjectId: subject.id,
    completed,
    total,
    percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
    stages,
  };
}

export function calculateOverallProgress(
  subjects: SubjectRoadmap[],
  completedIds: ReadonlySet<string>
): OverallProgress {
  let completed = 0;
  let total = 0;
  let completedSubjects = 0;

  for (const subject of subjects) {
    const progress = calculateSubjectProgress(subject, completedIds);
    completed += progress.completed;
    total += progress.total;
    if (progress.total > 0 && progress.completed === progress.total) {
      completedSubjects += 1;
    }
  }

  return {
    completed,
    total,
    percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
    completedSubjects,
    totalSubjects: subjects.length,
  };
}

export function toggleTopicCompletion(
  completedIds: ReadonlySet<string>,
  topicId: string
): Set<string> {
  const next = new Set(completedIds);
  if (next.has(topicId)) {
    next.delete(topicId);
  } else {
    next.add(topicId);
  }
  return next;
}

export function toggleStageCompletion(
  completedIds: ReadonlySet<string>,
  stageTopicIds: string[]
): Set<string> {
  const next = new Set(completedIds);
  const allCompleted = stageTopicIds.length > 0 && stageTopicIds.every((id) => next.has(id));
  if (allCompleted) {
    for (const id of stageTopicIds) {
      next.delete(id);
    }
  } else {
    for (const id of stageTopicIds) {
      next.add(id);
    }
  }
  return next;
}

export function resetSubjectCompletion(
  completedIds: ReadonlySet<string>,
  subject: SubjectRoadmap
): Set<string> {
  const next = new Set(completedIds);
  for (const topic of getAllSubjectTopics(subject)) {
    next.delete(topic.id);
  }
  return next;
}

export function filterStageTopics(
  topics: RoadmapTopic[],
  completedIds: ReadonlySet<string>,
  query: string,
  filterMode: TopicFilterMode
): RoadmapTopic[] {
  const normalized = query.trim().toLowerCase();
  return topics.filter((topic) => {
    const isDone = completedIds.has(topic.id);
    if (filterMode === 'completed' && !isDone) return false;
    if (filterMode === 'remaining' && isDone) return false;

    if (!normalized) return true;
    return (
      topic.title.toLowerCase().includes(normalized) ||
      topic.detail.toLowerCase().includes(normalized) ||
      topic.unit.toLowerCase().includes(normalized) ||
      topic.examNote.toLowerCase().includes(normalized)
    );
  });
}

export function getNextRecommendedTopic(
  subject: SubjectRoadmap,
  completedIds: ReadonlySet<string>
): { stageKey: PriorityKey; topic: RoadmapTopic } | null {
  for (const stage of subject.stages) {
    for (const topic of stage.topics) {
      if (!completedIds.has(topic.id)) {
        return { stageKey: stage.key, topic };
      }
    }
  }
  return null;
}

export function serializeCompletedIds(completedIds: ReadonlySet<string>): string {
  return JSON.stringify(Array.from(completedIds));
}

export function deserializeCompletedIds(raw: string | null, validTopicIds: ReadonlySet<string>): Set<string> {
  if (!raw) return new Set();
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    const cleaned = new Set<string>();
    for (const item of parsed) {
      if (typeof item === 'string' && validTopicIds.has(item)) {
        cleaned.add(item);
      }
    }
    return cleaned;
  } catch {
    return new Set();
  }
}
