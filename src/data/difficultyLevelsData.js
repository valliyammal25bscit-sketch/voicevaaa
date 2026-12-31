export const DIFFICULTY_LEVELS = {
  beginner: {
    label: 'Beginner',
    summary: 'Master simple present and simple past Subject-Verb-Object transformations.',
    lessons: [
      {
        title: 'Simple Present Active & Passive',
        example: 'Maya reads the book. → The book is read by Maya.'
      },
      {
        title: 'Simple Past Active & Passive',
        example: 'Tom kicked the ball. → The ball was kicked by Tom.'
      }
    ]
  },
  intermediate: {
    label: 'Intermediate',
    summary: 'Practice continuous and perfect tenses with auxiliary "being" and "been".',
    lessons: [
      {
        title: 'Continuous Tenses in Passive',
        example: 'They are building a bridge. → A bridge is being built by them.'
      },
      {
        title: 'Perfect Tenses in Passive',
        example: 'She has solved the puzzle. → The puzzle has been solved by her.'
      }
    ]
  },
  advanced: {
    label: 'Advanced',
    summary: 'Handle modal verbs, interrogatives, imperatives, and agentless passives.',
    lessons: [
      {
        title: 'Modal & Imperative Passives',
        example: 'Submit the form on time. → Let the form be submitted on time.'
      },
      {
        title: 'Complex Interrogative Passives',
        example: 'Who wrote this novel? → By whom was this novel written?'
      }
    ]
  }
};
