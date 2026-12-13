import { insertAt } from '../insertAt';

describe('insertAt (special-character bar)', () => {
  it('inserts at the cursor and moves the cursor after the character', () => {
    expect(insertAt('Espana', { start: 4, end: 4 }, 'ñ')).toEqual({ text: 'Españna', cursor: 5 });
  });

  it('replaces a selection', () => {
    expect(insertAt('Espana', { start: 4, end: 5 }, 'ñ')).toEqual({ text: 'España', cursor: 5 });
    expect(insertAt('Espana', { start: 5, end: 4 }, 'ñ')).toEqual({ text: 'España', cursor: 5 });
  });

  it('appends when the cursor is at or past the end', () => {
    expect(insertAt('', { start: 0, end: 0 }, '¿')).toEqual({ text: '¿', cursor: 1 });
    expect(insertAt('ola', { start: 9, end: 9 }, 'á')).toEqual({ text: 'olaá', cursor: 4 });
  });
});
