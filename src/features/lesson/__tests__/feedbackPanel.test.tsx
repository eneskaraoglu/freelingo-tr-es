import { render, screen } from '@testing-library/react-native';

import { t } from '../../strings';
import { FeedbackPanel } from '../FeedbackPanel';

// SPEC Appendix B: a missing accent that changes the meaning is a typo with
// an explanation; one that only changes the spelling gets a spelling note.
describe('FeedbackPanel: accents', () => {
  it('explains a meaning-changing accent', () => {
    render(
      <FeedbackPanel
        outcome={{
          result: 'correctWithTypo',
          usedHint: false,
          correctAnswer: 'Sí, gracias.',
          fixedAnswer: 'Sí, gracias.',
          typoWords: ['sí'],
          diacriticFallback: 'es',
          minimalPairs: { lang: 'es', words: ['sí'] },
        }}
        onContinue={() => {}}
      />,
    );
    expect(screen.getByText(t.lesson.correctWithTypo)).toBeOnTheScreen();
    expect(screen.getByText(t.lesson.minimalPairTitle)).toBeOnTheScreen();
    expect(screen.getByText(t.lesson.minimalPair('es', 'sí'))).toBeOnTheScreen();
  });

  it('shows only the accented spelling when no meaning changes', () => {
    render(
      <FeedbackPanel
        outcome={{ result: 'correct', usedHint: false, correctAnswer: 'Vivo en Málaga.', diacriticFallback: 'es' }}
        onContinue={() => {}}
      />,
    );
    expect(screen.getByText(t.lesson.spelledWith('es', 'Vivo en Málaga.'))).toBeOnTheScreen();
    expect(screen.queryByText(t.lesson.minimalPairTitle)).toBeNull();
  });
});

describe('FeedbackPanel: targeted feedback', () => {
  it('shows the note for a known wrong answer instead of the general note', () => {
    render(
      <FeedbackPanel
        outcome={{ result: 'wrong', usedHint: false, correctAnswer: 'Me gusta el café.', feedbackNote: 'Sevilen şey özne.' }}
        note="Genel not"
        onContinue={() => {}}
      />,
    );
    expect(screen.getByText('Sevilen şey özne.')).toBeOnTheScreen();
    expect(screen.queryByText('Genel not')).toBeNull();
  });

  it('keeps the general note for other wrong answers', () => {
    render(<FeedbackPanel outcome={{ result: 'wrong', usedHint: false, correctAnswer: 'x' }} note="Genel not" onContinue={() => {}} />);
    expect(screen.getByText('Genel not')).toBeOnTheScreen();
  });
});
