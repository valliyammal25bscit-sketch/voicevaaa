export const PRACTICE_EXERCISES = [
  {
    id: 'prac-1',
    type: 'select',
    prompt: 'Choose the passive voice form of: "The chef prepares dinner."',
    options: [
      'Dinner is prepared by the chef.',
      'Dinner was prepare by the chef.',
      'The chef is prepared by dinner.'
    ],
    answer: 'Dinner is prepared by the chef.'
  },
  {
    id: 'prac-2',
    type: 'select',
    prompt: 'Choose the active voice form of: "The song was sung by Maya."',
    options: [
      'Maya sings the song.',
      'Maya sang the song.',
      'The song sang Maya.'
    ],
    answer: 'Maya sang the song.'
  },
  {
    id: 'prac-3',
    type: 'transform',
    prompt: 'Transform to passive voice: "Alex painted the fence."',
    answer: 'The fence was painted by Alex.'
  }
];
