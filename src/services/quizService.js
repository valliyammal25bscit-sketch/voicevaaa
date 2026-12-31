import { MCQ_QUESTIONS } from '../data/quizData.js';

export class QuizService {
  constructor(questions = MCQ_QUESTIONS) {
    this.questions = questions;
  }

  validateAnswer(questionId, selectedIndex) {
    const q = this.questions.find((item) => item.id === questionId);
    if (!q) {
      throw new Error(`Question "${questionId}" not found.`);
    }

    const isCorrect = Number(selectedIndex) === q.correctIndex;
    return {
      questionId,
      isCorrect,
      correctOption: q.options[q.correctIndex],
      explanation: q.explanation
    };
  }

  gradeQuiz(selections = {}) {
    const details = this.questions.map((q) => this.validateAnswer(q.id, selections[q.id]));
    const score = details.filter((d) => d.isCorrect).length;
    const percentage = Math.round((score / this.questions.length) * 100);
    return { score, total: this.questions.length, percentage, details };
  }
}
