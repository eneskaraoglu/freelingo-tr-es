import { bundledSource } from '../bundledSource';

describe('bundledSource', () => {
  const source = bundledSource(
    { sections: [{ unitFiles: ['u01.json', 'u02.json'] }, { unitFiles: ['u10.json'] }], sheetFiles: ['regular-verbs.json'] },
    'tr-es',
  );

  it('imports course.json, items.json and every listed unit and sheet of the course folder', () => {
    expect(source).toContain("import course from '../../content/tr-es/course.json';");
    expect(source).toContain("import items from '../../content/tr-es/items.json';");
    expect(source).toContain("import unitU01 from '../../content/tr-es/units/u01.json';");
    expect(source).toContain("import unitU10 from '../../content/tr-es/units/u10.json';");
    expect(source).toContain("import sheetRegularVerbs from '../../content/tr-es/sheets/regular-verbs.json';");
  });

  it('maps file names to their imports in path order', () => {
    expect(source).toMatch(/'u01\.json': unitU01,\n {2}'u02\.json': unitU02,\n {2}'u10\.json': unitU10,/);
    expect(source).toContain("'regular-verbs.json': sheetRegularVerbs,");
  });

  it('writes empty maps when there are no sheets', () => {
    expect(bundledSource({ sections: [{ unitFiles: ['u01.json'] }] }, 'x')).toContain('export const bundledSheets: Record<string, unknown> = {};');
  });
});
