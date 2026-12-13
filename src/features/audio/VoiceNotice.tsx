import { useEffect, useState } from 'react';
import { AppState, Pressable, StyleSheet, Text, View } from 'react-native';

import type { TtsStatus } from '../../core/voice';
import { t } from '../strings';
import { space, useThemedStyles, type Palette } from '../ui/theme';
import { openTtsSettings, resetVoiceCache, voiceStatus } from './speech';

// Says when the phone has no voice for the taught language, or only one of
// another region, with a button to the text-to-speech settings (Phase 3).
// Checked again when the app comes back to the front, e.g. after
// downloading a voice. Says nothing while unknown or when all is well.
export function VoiceNotice({ listening }: { listening?: boolean }) {
  const styles = useThemedStyles(makeStyles);
  const [status, setStatus] = useState<TtsStatus | null>(null);

  useEffect(() => {
    let active = true;
    const check = () => voiceStatus().then((s) => active && setStatus(s));
    check();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      resetVoiceCache();
      check();
    });
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  if (status !== 'missing' && status !== 'otherAccent') return null;
  return (
    <View accessibilityRole="alert" style={styles.box}>
      <Text style={styles.text}>{status === 'missing' ? t.voice.missing : t.voice.otherAccent}</Text>
      {listening && status === 'missing' ? <Text style={styles.text}>{t.voice.skipHint}</Text> : null}
      <Pressable accessibilityRole="button" accessibilityLabel={t.voice.openSettings} onPress={openTtsSettings} hitSlop={8}>
        <Text style={styles.link}>{t.voice.openSettings}</Text>
      </Pressable>
    </View>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    box: { gap: space.sm, padding: space.md, borderRadius: 12, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface },
    text: { fontSize: 15, color: colors.text },
    link: { fontSize: 15, fontWeight: '700', color: colors.primary },
  });
