/**
 * @jest-environment node
 */
import { fireEvent, screen } from '@testing-library/react-native';

import { renderApp } from '../../../app/__tests__/testApp';
import { buildCourse } from '../../../core/content/buildCourse';
import { validCourse } from '../../../core/content/__tests__/fixtures';
import type { Profile } from '../../../core/types';
import { t } from '../../strings';

const profile: Profile = {
  courseId: 'tr-es',
  createdAt: '2026-12-13T09:00:00.000Z',
  dailyGoal: 1,
  startingPoint: 'new',
  reminderEnabled: false,
  reminderTime: null,
  freezesHeld: 1,
  showStreak: true,
  speechRate: 'normal',
  soundEffects: false,
  reminderAsked: true,
  theme: 'system',
};

// A small `tr -> es` course: lesson 1 asks for a typed Spanish answer, then
// a typed Turkish one, then a typed Spanish blank.
function spanishCourse() {
  const files = validCourse();
  files.course.toLang = 'es';
  const unit = files.units['u01.json']!;
  unit.lessons[0]!.exercises = [
    {
      id: 'en-tr.u01.l01.e01',
      type: 'typeAnswer',
      itemIds: ['item.hello'],
      targetItemIds: ['item.hello'],
      direction: 'toTarget',
      prompt: 'İspanya',
      answers: ['España'],
    },
    {
      id: 'en-tr.u01.l01.e02',
      type: 'typeAnswer',
      itemIds: ['item.hello'],
      targetItemIds: ['item.hello'],
      direction: 'toSource',
      prompt: 'hola',
      answers: ['merhaba'],
    },
    {
      id: 'en-tr.u01.l01.e03',
      type: 'fillBlank',
      itemIds: ['item.hello'],
      targetItemIds: ['item.hello'],
      sentence: 'Soy de ___.',
      answers: ['España'],
    },
  ];
  return buildCourse(files);
}

async function openLesson() {
  await renderApp({ profile, course: spanishCourse() });
  fireEvent.press(await screen.findByRole('button', { name: 'Ders 1, şimdi' }));
}

const key = (char: string) => screen.getByRole('button', { name: t.lesson.insertChar(char) });
const next = async () => {
  fireEvent.press(screen.getByRole('button', { name: 'Kontrol et' }));
  fireEvent.press(await screen.findByRole('button', { name: 'Devam' }));
};

describe('special-character bar (SPEC Appendix B)', () => {
  it('types Spanish letters into a typed Spanish answer', async () => {
    await openLesson();
    const input = await screen.findByLabelText(t.lesson.typeHere);
    fireEvent.changeText(input, 'Espa');
    fireEvent.press(key('ñ'));
    expect(screen.getByDisplayValue('Españ')).toBeOnTheScreen();
    for (const char of ['á', 'é', 'í', 'ó', 'ú', 'ü', '¿', '¡']) expect(key(char)).toBeOnTheScreen();
  });

  it('enables Check once a character is typed with the bar alone', async () => {
    await openLesson();
    await screen.findByLabelText(t.lesson.typeHere);
    fireEvent.press(key('¡'));
    expect(screen.getByRole('button', { name: 'Kontrol et' })).toBeEnabled();
  });

  it('is not shown when the answer is in the interface language, and is shown for a typed blank', async () => {
    await openLesson();
    fireEvent.changeText(await screen.findByLabelText(t.lesson.typeHere), 'España');
    await next();
    await screen.findByText(t.lesson.typeAnswer.toSource);
    expect(screen.queryByRole('button', { name: t.lesson.insertChar('ñ') })).toBeNull();
    fireEvent.changeText(screen.getByLabelText(t.lesson.typeHere), 'merhaba');
    await next();
    fireEvent.changeText(await screen.findByLabelText(t.lesson.fillBlankType), 'Espa');
    fireEvent.press(key('ñ'));
    expect(screen.getByDisplayValue('Españ')).toBeOnTheScreen();
  });
});
