import { LANG_CODES, langModule } from '../../lang';
import { minimalPairNotes } from '../tr/minimalPairs';

// Every meaning-changing pair a language module lists is explained in the
// interface language (SPEC Appendix B), so the feedback never stays silent.
describe('minimal pair notes (tr)', () => {
  it.each(LANG_CODES)('explains every minimal pair of %s', (code) => {
    const pairs = langModule(code).minimalPairs ?? [];
    const notes = minimalPairNotes[code] ?? {};
    const missing = pairs.map(([marked]) => marked).filter((marked) => !notes[marked]);
    expect(missing).toEqual([]);
  });

  it('has no notes for pairs the modules do not list', () => {
    for (const code of LANG_CODES) {
      const listed = new Set((langModule(code).minimalPairs ?? []).map(([marked]) => marked));
      const extra = Object.keys(minimalPairNotes[code] ?? {}).filter((word) => !listed.has(word));
      expect(extra).toEqual([]);
    }
  });

  it('names both words of the pair in each note', () => {
    for (const code of LANG_CODES) {
      for (const [marked, plain] of langModule(code).minimalPairs ?? []) {
        const note = minimalPairNotes[code]?.[marked] ?? '';
        expect(note).toContain(marked);
        expect(note).toContain(plain);
      }
    }
  });
});
