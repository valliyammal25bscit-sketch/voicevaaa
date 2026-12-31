export class ProgressTracker {
  constructor({ completedLessons = [], quizScores = [], totalLessons = 10 } = {}) {
    this.completedLessons = new Set(completedLessons);
    this.quizScores = [...quizScores];
    this.totalLessons = totalLessons;
  }

  markLessonCompleted(lessonId) {
    if (lessonId) {
      this.completedLessons.add(lessonId);
    }
    return this.getSummary();
  }

  recordQuizScore(percentage) {
    const clamped = Math.max(0, Math.min(100, Math.round(Number(percentage) || 0)));
    this.quizScores.push(clamped);
    return this.getSummary();
  }

  getAverageQuizScore() {
    if (this.quizScores.length === 0) return 0;
    const sum = this.quizScores.reduce((acc, val) => acc + val, 0);
    return Math.round(sum / this.quizScores.length);
  }

  getSummary() {
    const completedCount = this.completedLessons.size;
    const completionPercent = Math.min(
      100,
      Math.round((completedCount / this.totalLessons) * 100)
    );
    return {
      completedCount,
      totalLessons: this.totalLessons,
      completionPercent,
      averageQuizScore: this.getAverageQuizScore(),
      quizAttempts: this.quizScores.length
    };
  }

  toJSON() {
    return {
      completedLessons: [...this.completedLessons],
      quizScores: [...this.quizScores],
      totalLessons: this.totalLessons
    };
  }

  static fromJSON(raw) {
    if (!raw) return new ProgressTracker();
    const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return new ProgressTracker(data);
  }
}
