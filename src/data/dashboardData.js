export const DASHBOARD_MODULES = [
  {
    id: 'active-voice',
    group: 'voice',
    tag: 'Voice Module',
    title: 'Active Voice Learning',
    description: 'Master direct subject-verb-object sentences for clear, impactful communication.'
  },
  {
    id: 'passive-voice',
    group: 'voice',
    tag: 'Voice Module',
    title: 'Passive Voice Learning',
    description: 'Learn when and how to emphasize the action or recipient in formal writing.'
  },
  {
    id: 'grammar-lessons',
    group: 'lessons',
    tag: 'Core Grammar',
    title: 'Grammar Lessons',
    description: 'Structured lessons on tenses, auxiliaries, and sentence transformation rules.'
  },
  {
    id: 'practice-exercises',
    group: 'practice',
    tag: 'Interactive',
    title: 'Practice Exercises',
    description: 'Convert active sentences to passive and sharpen your accuracy step by step.'
  },
  {
    id: 'quiz-section',
    group: 'quiz',
    tag: 'Assessment',
    title: 'Quiz Section',
    description: 'Test your active & passive voice mastery with instant score feedback.'
  }
];

export const DEFAULT_PROGRESS = {
  completedLessons: 4,
  totalLessons: 10,
  quizAccuracy: 85,
  streakDays: 3
};
