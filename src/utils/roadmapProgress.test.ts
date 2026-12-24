import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS_DATA } from '../data/subjectsData';
import {
  calculateOverallProgress,
  calculateSubjectProgress,
  deserializeCompletedIds,
  filterStageTopics,
  getAllSubjectTopics,
  getNextRecommendedTopic,
  resetSubjectCompletion,
  serializeCompletedIds,
  toggleStageCompletion,
  toggleTopicCompletion,
} from './roadmapProgress';

test('all 6 subjects have unique topic IDs and valid PDF paths', () => {
  assert.equal(SUBJECTS_DATA.length, 6);
  const seen = new Set<string>();
  for (const subject of SUBJECTS_DATA) {
    assert.ok(subject.pdfPath.startsWith('/assets/aistudio/'));
    assert.equal(subject.stages.length, 4);
    const topics = getAllSubjectTopics(subject);
    assert.ok(topics.length >= 14, `${subject.code} should have rich roadmap topics`);
    for (const topic of topics) {
      assert.equal(seen.has(topic.id), false, `Duplicate topic id: ${topic.id}`);
      seen.add(topic.id);
    }
  }
  const math1 = SUBJECTS_DATA.find((s) => s.id === 'math1');
  assert.ok(math1, 'BAS103 Engineering Mathematics-I should be present');
  assert.equal(math1.code, 'BAS103');
  assert.equal(getAllSubjectTopics(math1).length, 20);
});

test('calculateSubjectProgress and calculateOverallProgress compute exact percentages', () => {
  const coa = SUBJECTS_DATA[0];
  const empty = new Set<string>();
  const initialCoa = calculateSubjectProgress(coa, empty);
  assert.equal(initialCoa.completed, 0);
  assert.equal(initialCoa.percentage, 0);
  assert.equal(initialCoa.total, 20);

  // Complete 5 out of 20 COA topics => 25%
  const fiveCoaIds = new Set(getAllSubjectTopics(coa).slice(0, 5).map((t) => t.id));
  const quarterCoa = calculateSubjectProgress(coa, fiveCoaIds);
  assert.equal(quarterCoa.completed, 5);
  assert.equal(quarterCoa.percentage, 25);
  assert.equal(quarterCoa.stages.P1.completed, 5);

  // Overall progress matches across all 6 subjects
  const overall = calculateOverallProgress(SUBJECTS_DATA, fiveCoaIds);
  const totalAll = SUBJECTS_DATA.reduce((sum, s) => sum + getAllSubjectTopics(s).length, 0);
  assert.equal(overall.completed, 5);
  assert.equal(overall.total, totalAll);
  assert.equal(overall.total, 107);
  assert.equal(overall.percentage, Math.round((5 / totalAll) * 100));
  assert.equal(overall.completedSubjects, 0);
});

test('toggleTopicCompletion, toggleStageCompletion, and resetSubjectCompletion are pure and accurate', () => {
  const ds = SUBJECTS_DATA[1];
  const p1Ids = ds.stages[0].topics.map((t) => t.id);

  let state = new Set<string>();
  state = toggleTopicCompletion(state, p1Ids[0]);
  assert.equal(state.has(p1Ids[0]), true);

  // Toggling stage when partially complete marks entire stage complete
  state = toggleStageCompletion(state, p1Ids);
  assert.equal(p1Ids.every((id) => state.has(id)), true);

  // Toggling stage when already complete unchecks entire stage
  state = toggleStageCompletion(state, p1Ids);
  assert.equal(p1Ids.every((id) => !state.has(id)), true);

  // Reset only removes that subject's topics
  const coaTopicId = SUBJECTS_DATA[0].stages[0].topics[0].id;
  state = toggleTopicCompletion(state, coaTopicId);
  state = toggleTopicCompletion(state, p1Ids[0]);
  state = resetSubjectCompletion(state, ds);
  assert.equal(state.has(p1Ids[0]), false);
  assert.equal(state.has(coaTopicId), true);
});

test('filterStageTopics filters by completion mode and keyword query', () => {
  const coaP1 = SUBJECTS_DATA[0].stages[0].topics;
  const completed = new Set<string>([coaP1[0].id]);

  assert.equal(filterStageTopics(coaP1, completed, '', 'completed').length, 1);
  assert.equal(filterStageTopics(coaP1, completed, '', 'remaining').length, coaP1.length - 1);
  const boothMatches = filterStageTopics(coaP1, completed, 'booth', 'all');
  assert.equal(boothMatches.length, 1);
  assert.equal(boothMatches[0].id, 'coa-p1-booth');
});

test('getNextRecommendedTopic returns first incomplete topic in priority order', () => {
  const py = SUBJECTS_DATA[4];
  const allPy = getAllSubjectTopics(py);
  const first = getNextRecommendedTopic(py, new Set());
  assert.equal(first?.stageKey, 'P1');
  assert.equal(first?.topic.id, allPy[0].id);

  const allDone = new Set(allPy.map((t) => t.id));
  assert.equal(getNextRecommendedTopic(py, allDone), null);
});

test('serialize and deserialize ignore corrupted or unknown topic IDs', () => {
  const validIds = new Set(SUBJECTS_DATA.flatMap((s) => getAllSubjectTopics(s).map((t) => t.id)));
  const raw = serializeCompletedIds(new Set(['coa-p1-booth', 'invalid-id']));
  const restored = deserializeCompletedIds(raw, validIds);
  assert.equal(restored.has('coa-p1-booth'), true);
  assert.equal(restored.has('invalid-id'), false);
  assert.equal(deserializeCompletedIds('{bad json', validIds).size, 0);
});
