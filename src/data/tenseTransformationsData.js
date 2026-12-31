export const TENSE_TRANSFORMATIONS = {
  present: [
    {
      tense: 'Simple Present',
      activeFormula: 'Subject + V1(s/es) + Object',
      passiveFormula: 'Object + is/am/are + V3 + by + Subject',
      activeExample: 'She writes a letter.',
      passiveExample: 'A letter is written by her.'
    },
    {
      tense: 'Present Continuous',
      activeFormula: 'Subject + is/am/are + V-ing + Object',
      passiveFormula: 'Object + is/am/are + being + V3 + by + Subject',
      activeExample: 'They are painting the classroom.',
      passiveExample: 'The classroom is being painted by them.'
    },
    {
      tense: 'Present Perfect',
      activeFormula: 'Subject + has/have + V3 + Object',
      passiveFormula: 'Object + has/have + been + V3 + by + Subject',
      activeExample: 'He has finished the assignment.',
      passiveExample: 'The assignment has been finished by him.'
    }
  ],
  past: [
    {
      tense: 'Simple Past',
      activeFormula: 'Subject + V2 + Object',
      passiveFormula: 'Object + was/were + V3 + by + Subject',
      activeExample: 'The chef cooked a delicious meal.',
      passiveExample: 'A delicious meal was cooked by the chef.'
    },
    {
      tense: 'Past Continuous',
      activeFormula: 'Subject + was/were + V-ing + Object',
      passiveFormula: 'Object + was/were + being + V3 + by + Subject',
      activeExample: 'She was reading a novel.',
      passiveExample: 'A novel was being read by her.'
    },
    {
      tense: 'Past Perfect',
      activeFormula: 'Subject + had + V3 + Object',
      passiveFormula: 'Object + had + been + V3 + by + Subject',
      activeExample: 'The team had won the match.',
      passiveExample: 'The match had been won by the team.'
    }
  ],
  future: [
    {
      tense: 'Simple Future',
      activeFormula: 'Subject + will + V1 + Object',
      passiveFormula: 'Object + will + be + V3 + by + Subject',
      activeExample: 'We will launch the app tomorrow.',
      passiveExample: 'The app will be launched by us tomorrow.'
    },
    {
      tense: 'Future Perfect',
      activeFormula: 'Subject + will have + V3 + Object',
      passiveFormula: 'Object + will have + been + V3 + by + Subject',
      activeExample: 'She will have completed the course.',
      passiveExample: 'The course will have been completed by her.'
    }
  ]
};
