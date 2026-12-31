import { PRACTICE_EXERCISES } from '../data/practiceData.js';

function normalizeAnswer(text) {
  return String(text || '')
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/, '');
}

export class PracticeService {
  constructor(exercises = PRACTICE_EXERCISES) {
    this.exercises = exercises;
  }

  checkAnswer(exerciseId, userAnswer) {
    const exercise = this.exercises.find((ex) => ex.id === exerciseId);
    if (!exercise) {
      throw new Error(`Exercise "${exerciseId}" not found.`);
    }

    const correct = normalizeAnswer(userAnswer) === normalizeAnswer(exercise.answer);
    return {
      exerciseId,
      correct,
      expected: exercise.answer,
      feedback: correct ? 'Correct! Great job.' : `Not quite. Expected: "${exercise.answer}"`
    };
  }

  evaluateAll(responses = {}) {
    const results = this.exercises.map((ex) => this.checkAnswer(ex.id, responses[ex.id] || ''));
    const score = results.filter((r) => r.correct).length;
    return { score, total: this.exercises.length, results };
  }
}
