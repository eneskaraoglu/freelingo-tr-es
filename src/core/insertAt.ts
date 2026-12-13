// Inserts `insert` at a text field's selection (replacing selected text) and
// returns the new text with the cursor after the insertion. Used by the
// special-character bar (SPEC Appendix B).
export function insertAt(
  text: string,
  selection: { start: number; end: number },
  insert: string,
): { text: string; cursor: number } {
  const clamp = (n: number) => Math.max(0, Math.min(n, text.length));
  const start = clamp(Math.min(selection.start, selection.end));
  const end = clamp(Math.max(selection.start, selection.end));
  return { text: text.slice(0, start) + insert + text.slice(end), cursor: start + insert.length };
}
