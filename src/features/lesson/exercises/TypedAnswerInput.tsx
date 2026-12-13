import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { insertAt } from '../../../core/insertAt';
import { langModule, type LangCode } from '../../../lang';
import { t } from '../../strings';
import { space, useTheme, useThemedStyles, type Palette } from '../../ui/theme';

type Selection = { start: number; end: number };

// A text field for a typed answer. When the answer's language has letters a
// keyboard may lack (Spanish á ñ ¿ …), a row of keys above the field inserts
// them at the cursor (SPEC Appendix B).
export function TypedAnswerInput({
  lang,
  value,
  onChangeText,
  editable,
  label,
  multiline,
  style,
}: {
  lang: LangCode;
  value: string;
  onChangeText: (value: string) => void;
  editable: boolean;
  label: string;
  multiline?: boolean;
  style: TextInputProps['style'];
}) {
  const styles = useThemedStyles(makeStyles);
  const colors = useTheme();
  const chars = langModule(lang).specialChars ?? [];
  // Where the next key goes. Typing moves it to the end until the field
  // reports the real selection; after a key press the field is told where
  // the cursor is, once.
  const [selection, setSelection] = useState<Selection>({ start: value.length, end: value.length });
  const [placed, setPlaced] = useState<Selection | undefined>();

  const change = (next: string) => {
    setSelection({ start: next.length, end: next.length });
    onChangeText(next);
  };
  const insert = (char: string) => {
    const result = insertAt(value, selection, char);
    const cursor = { start: result.cursor, end: result.cursor };
    setSelection(cursor);
    setPlaced(cursor);
    onChangeText(result.text);
  };

  return (
    <View style={styles.container}>
      {chars.length > 0 ? (
        <View style={styles.bar}>
          {chars.map((char) => (
            <Pressable
              key={char}
              accessibilityRole="button"
              accessibilityLabel={t.lesson.insertChar(char)}
              accessibilityState={{ disabled: !editable }}
              disabled={!editable}
              onPress={() => insert(char)}
              style={({ pressed }) => [styles.key, pressed && styles.keyPressed, !editable && styles.keyDisabled]}
            >
              <Text style={styles.keyText}>{char}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.muted}
        placeholder={label}
        value={value}
        editable={editable}
        selection={placed}
        onSelectionChange={(e) => {
          setSelection(e.nativeEvent.selection);
          setPlaced(undefined);
        }}
        onChangeText={change}
        autoCorrect={false}
        autoCapitalize="none"
        spellCheck={false}
        multiline={multiline}
        style={style}
      />
    </View>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    container: { gap: space.sm },
    bar: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
    key: {
      minWidth: 44,
      minHeight: 44,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: colors.border,
      borderRadius: 10,
      backgroundColor: colors.surface,
    },
    keyPressed: { opacity: 0.6 },
    keyDisabled: { opacity: 0.4 },
    keyText: { fontSize: 20, color: colors.text },
  });
