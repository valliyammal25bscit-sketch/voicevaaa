import test from 'node:test';
import assert from 'node:assert/strict';
import { MCQ_QUESTIONS } from '../src/data/quizData.js';
import { QuizService } from '../src/services/quizService.js';

test('MCQ_QUESTIONS each have 4 options and an explanation', () => {
  assert.ok(MCQ_QUESTIONS.length >= 3);
  for (const q of MCQ_QUESTIONS) {
    assert.equal(q.options.length, 4);
    assert.ok(q.explanation.length > 0);
  }
});

test('QuizService validates answers, computes score, and returns explanations', () => {
  const quiz = new QuizService();
  const result = quiz.gradeQuiz({ q1: 1, q2: 2, q3: 0 });
  assert.equal(result.score, 2);
  assert.equal(result.total, 3);
  assert.equal(result.correctCount, 2);
  assert.equal(result.incorrectCount, 1);
  assert.equal(result.percentage, 67);
  assert.equal(result.performance.rating, 'Good Progress');
  assert.equal(result.details[2].isCorrect, false);
  assert.match(result.details[2].explanation, /being \+ V3/);
});
