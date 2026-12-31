export const PASSIVE_VOICE_LESSON = {
  id: 'passive-voice',
  title: 'Passive Voice Learning',
  definition:
    'Passive voice is a grammatical voice in which the subject receives the action expressed by the verb rather than performing it.',
  easyExplanation:
    'Think of passive voice as "What happened to whom": the receiver of the action comes first, and the doer is optional using "by".',
  structure: 'Object + Form of "to be" + Past Participle (V3) + (by + Subject)',
  rules: [
    'Move the object of the active sentence to the subject position.',
    'Use the appropriate tense of the auxiliary verb "to be" (is, are, was, were, will be, has been).',
    'Change the main verb into its past participle (V3) form.',
    'Add "by + original subject" only when the doer is important or needed.'
  ],
  examples: [
    {
      sentence: 'The lesson is explained by the teacher.',
      receiver: 'The lesson',
      verbPhrase: 'is explained',
      agent: 'by the teacher'
    },
    {
      sentence: 'A clear report was written by Priya.',
      receiver: 'A clear report',
      verbPhrase: 'was written',
      agent: 'by Priya'
    },
    {
      sentence: 'The project will be completed tomorrow.',
      receiver: 'The project',
      verbPhrase: 'will be completed',
      agent: '(omitted)'
    }
  ]
};
