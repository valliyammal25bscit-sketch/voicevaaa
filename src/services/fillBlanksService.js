import { FILL_BLANKS_EXERCISES } from '../data/fillBlanksData.js';

export class FillBlanksService {
  constructor(items = FILL_BLANKS_EXERCISES) {
    this.items = items;
  }

  checkBlank(id, input) {
    const item = this.items.find((entry) => entry.id === id);
    if (!item) {
      throw new Error(`Blank exercise "${id}" not found.`);
    }

    const clean = String(input || '').trim().toLowerCase();
    const correct = clean === item.answer.toLowerCase();
    return {
      id,
      correct,
      expected: item.answer,
      feedback: correct
        ? `Correct! "${item.answer}" completes the sentence.`
        : `Incorrect. Correct answer: "${item.answer}" (${item.hint}).`
    };
  }
}
