import type { Exercise } from '../../content/schema';
import { gradeFillBlank } from '../fillBlank';
import { gradeTiles } from '../tiles';
import { gradeTypeAnswer } from '../typeAnswer';

// Targeted feedback (SPEC §6.5, Appendix B): a known wrong answer gets the
// note written for it.
const languages = { source: 'tr', target: 'es' } as const;
const courseWords = { target: new Set(['gusta', 'gusto']), source: new Set<string>() };
const options = { courseWords, usedHint: false, languages };
const GUSTAR = { answer: 'Me gusto el café.', note: 'Sevilen şey özne: me gusta el café.' };

type TypeAnswer = Extract<Exercise, { type: 'typeAnswer' }>;
const typeAnswer: TypeAnswer = {
  id: 'x',
  type: 'typeAnswer',
  itemIds: ['item.x'],
  targetItemIds: ['item.x'],
  direction: 'toTarget',
  prompt: 'Kahveyi severim.',
  answers: ['Me gusta el café.'],
  feedback: [GUSTAR],
};

describe('targeted feedback', () => {
  it('shows the note of a known wrong typed answer, ignoring case, punctuation and accents', () => {
    expect(gradeTypeAnswer(typeAnswer, 'me gusto el cafe', options)).toMatchObject({ result: 'wrong', feedbackNote: GUSTAR.note });
  });

  it('shows nothing for other wrong answers or for right ones', () => {
    expect(gradeTypeAnswer(typeAnswer, 'me gustan el café', options).feedbackNote).toBeUndefined();
    expect(gradeTypeAnswer(typeAnswer, 'Me gusta el café', options).feedbackNote).toBeUndefined();
  });

  it('works for word tiles', () => {
    const built = ['Me', 'gusto', 'el', 'café'];
    expect(gradeTiles('Me gusta el café.', 'es', built, false, [GUSTAR])).toMatchObject({ result: 'wrong', feedbackNote: GUSTAR.note });
  });

  it('works for a chosen or typed blank, matched on the blank word', () => {
    const blank = {
      id: 'b',
      lessonId: 'l',
      type: 'fillBlank' as const,
      itemIds: ['item.x'],
      targetItemIds: ['item.x'],
      sentence: '___ casa es grande.',
      choices: ['El', 'La', 'Los'],
      answers: ['La'],
      feedback: [{ answer: 'El', note: 'casa dişil: la casa.' }],
    };
    expect(gradeFillBlank(blank, { choice: 'El' }, options)).toMatchObject({ result: 'wrong', feedbackNote: 'casa dişil: la casa.' });
    const typed = { ...blank, choices: undefined };
    expect(gradeFillBlank(typed, { text: 'el' }, options)).toMatchObject({ result: 'wrong', feedbackNote: 'casa dişil: la casa.' });
  });
});
