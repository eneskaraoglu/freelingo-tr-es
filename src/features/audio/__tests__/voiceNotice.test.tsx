import { act, fireEvent, render, screen } from '@testing-library/react-native';
import * as Speech from 'expo-speech';
import { Linking, Platform } from 'react-native';

import { t } from '../../strings';
import { resetVoiceCache } from '../speech';
import { VoiceNotice } from '../VoiceNotice';

// Phase 3: when the phone has no voice for the taught language, say so and
// offer the Android text-to-speech settings (PROGRESS.md, SPEC §8.4).
jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  getAvailableVoicesAsync: jest.fn(async () => []),
}));
const voices = Speech.getAvailableVoicesAsync as jest.Mock;
const locale = require('../../../../lang-pair.config.json').ttsLocale as string;
const language = locale.split('-')[0]!;

async function renderNotice() {
  render(<VoiceNotice />);
  await act(async () => {});
}

beforeEach(() => {
  jest.clearAllMocks();
  resetVoiceCache();
  voices.mockReset();
  jest.replaceProperty(Platform, 'OS', 'android');
});

afterEach(() => jest.restoreAllMocks());

describe('VoiceNotice', () => {
  it('says nothing when the configured voice is installed', async () => {
    voices.mockResolvedValue([{ identifier: 'v-local', language: locale }]);
    await renderNotice();
    expect(screen.queryByText(t.voice.missing)).toBeNull();
    expect(screen.queryByText(t.voice.otherAccent)).toBeNull();
  });

  it('says nothing when the voice list cannot be read', async () => {
    voices.mockRejectedValue(new Error('no engine'));
    await renderNotice();
    expect(screen.queryByRole('button', { name: t.voice.openSettings })).toBeNull();
  });

  it('explains a missing voice and opens the Android text-to-speech settings', async () => {
    voices.mockResolvedValue([{ identifier: 'tr', language: 'tr-TR' }]);
    const sendIntent = jest.spyOn(Linking, 'sendIntent').mockResolvedValue(undefined);
    await renderNotice();
    expect(screen.getByText(t.voice.missing)).toBeOnTheScreen();
    fireEvent.press(screen.getByRole('button', { name: t.voice.openSettings }));
    await act(async () => {});
    expect(sendIntent).toHaveBeenCalledWith('com.android.settings.TTS_SETTINGS');
  });

  it('falls back to the app settings when the intent fails', async () => {
    voices.mockResolvedValue([]);
    jest.spyOn(Linking, 'sendIntent').mockRejectedValue(new Error('no activity'));
    const openSettings = jest.spyOn(Linking, 'openSettings').mockResolvedValue(undefined);
    await renderNotice();
    fireEvent.press(screen.getByRole('button', { name: t.voice.openSettings }));
    await act(async () => {});
    expect(openSettings).toHaveBeenCalled();
  });

  it('mentions another accent when only another region is installed', async () => {
    voices.mockResolvedValue([{ identifier: 'v', language: `${language}-XX` }]);
    await renderNotice();
    expect(screen.getByText(t.voice.otherAccent)).toBeOnTheScreen();
  });

  it('opens the app settings on iOS, which has no text-to-speech screen to link to', async () => {
    jest.replaceProperty(Platform, 'OS', 'ios');
    voices.mockResolvedValue([]);
    const sendIntent = jest.spyOn(Linking, 'sendIntent').mockResolvedValue(undefined);
    const openSettings = jest.spyOn(Linking, 'openSettings').mockResolvedValue(undefined);
    await renderNotice();
    fireEvent.press(screen.getByRole('button', { name: t.voice.openSettings }));
    await act(async () => {});
    expect(sendIntent).not.toHaveBeenCalled();
    expect(openSettings).toHaveBeenCalled();
  });
});
