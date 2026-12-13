/**
 * @jest-environment node
 */
import { fireEvent, screen } from '@testing-library/react-native';

import { renderApp } from '../../../app/__tests__/testApp';
import { buildCourse } from '../../../core/content/buildCourse';
import { validCourse } from '../../../core/content/__tests__/fixtures';
import type { Profile } from '../../../core/types';
import { t } from '../../strings';

// Phase 3: a phone without a voice for the taught language (no voices here).
jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  getAvailableVoicesAsync: jest.fn(async () => [{ identifier: 'tr-local', language: 'tr-TR' }]),
}));

const profile: Profile = {
  courseId: 'en-tr',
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

function listeningCourse() {
  const files = validCourse();
  const unit = files.units['u01.json']!;
  unit.lessons[0]!.newItemIds = ['item.hello', 'item.yes', 'item.no', 'item.please'];
  unit.lessons[1]!.newItemIds = [];
  unit.lessons[0]!.exercises = [
    {
      id: 'en-tr.u01.l01.e01',
      type: 'listenTap',
      itemIds: ['item.no', 'item.please'],
      targetItemIds: ['item.no'],
      answer: 'No, please.',
      distractors: ['yes', 'hello'],
      slowAudio: true,
    },
  ];
  return buildCourse(files);
}

describe('missing voice notice in the app', () => {
  it('shows on a listening exercise, next to "can\'t listen now"', async () => {
    await renderApp({ profile, course: listeningCourse() });
    fireEvent.press(await screen.findByRole('button', { name: 'Ders 1, şimdi' }));
    expect(await screen.findByText(t.voice.missing)).toBeOnTheScreen();
    expect(screen.getByText(t.voice.skipHint)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: t.lesson.cantListen })).toBeOnTheScreen();
  });

  it('shows in the audio settings', async () => {
    await renderApp({ profile });
    fireEvent.press(await screen.findByRole('button', { name: 'Ayarlar' }));
    expect(await screen.findByText(t.voice.missing)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: t.voice.openSettings })).toBeOnTheScreen();
  });
});
