const BE_BY_TENSE = {
  present: { singular: 'is', plural: 'are' },
  past: { singular: 'was', plural: 'were' },
  future: { singular: 'will be', plural: 'will be' }
};

const PAST_PARTICIPLES = {
  write: 'written',
  writes: 'written',
  wrote: 'written',
  explain: 'explained',
  explains: 'explained',
  explained: 'explained',
  cook: 'cooked',
  cooks: 'cooked',
  cooked: 'cooked',
  build: 'built',
  builds: 'built',
  built: 'built',
  read: 'read',
  reads: 'read',
  complete: 'completed',
  completes: 'completed',
  completed: 'completed'
};

function toPastParticiple(verb) {
  const clean = String(verb || '').trim().toLowerCase();
  if (PAST_PARTICIPLES[clean]) return PAST_PARTICIPLES[clean];
  if (clean.endsWith('e')) return `${clean}d`;
  if (clean.endsWith('ed')) return clean;
  return `${clean}ed`;
}

function capitalize(text) {
  const str = String(text || '').trim();
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

export class SentenceTransformer {
  transform({ subject, verb, object, tense = 'present', pluralObject = false }) {
    const cleanSubject = String(subject || '').trim();
    const cleanVerb = String(verb || '').trim();
    const cleanObject = String(object || '').trim();

    if (!cleanSubject || !cleanVerb || !cleanObject) {
      throw new Error('Subject, verb, and object are required for transformation.');
    }

    const tenseMap = BE_BY_TENSE[tense] || BE_BY_TENSE.present;
    const beVerb = pluralObject ? tenseMap.plural : tenseMap.singular;
    const v3 = toPastParticiple(cleanVerb);

    const activeSentence = `${capitalize(cleanSubject)} ${cleanVerb} ${cleanObject}.`;
    const passiveSentence = `${capitalize(cleanObject)} ${beVerb} ${v3} by ${cleanSubject.toLowerCase()}.`;

    return {
      activeSentence,
      passiveSentence,
      steps: [
        `Move object "${cleanObject}" to the subject position.`,
        `Insert "${beVerb}" for ${tense} tense + past participle "${v3}".`,
        `Add agent phrase "by ${cleanSubject.toLowerCase()}".`
      ]
    };
  }
}
