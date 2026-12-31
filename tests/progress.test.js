import test from 'node:test';
import assert from 'node:assert/strict';
import { ProgressTracker } from '../src/services/progressService.js';

test('ProgressTracker tracks completed lessons, quiz scores, and serialization', () => {
  const tracker = new ProgressTracker({ totalLessons: 4 });
  tracker.markLessonCompleted('active-voice');
  tracker.markLessonCompleted('passive-voice');
  tracker.recordQuizScore(80);
  tracker.recordQuizScore(100);

  const summary = tracker.getSummary();
  assert.equal(summary.completedCount, 2);
  assert.equal(summary.completionPercent, 50);
  assert.equal(summary.averageQuizScore, 90);
  assert.equal(summary.quizAttempts, 2);

  const restored = ProgressTracker.fromJSON(JSON.stringify(tracker.toJSON()));
  assert.equal(restored.getSummary().completedCount, 2);
  assert.equal(restored.getSummary().averageQuizScore, 90);
});
