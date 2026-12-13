import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useApp } from '../../../app/AppContext';
import type { CourseExercise } from '../../../core/content/buildCourse';
import { answerRole, gradeTypeAnswer } from '../../../core/grading/typeAnswer';
import { t } from '../../strings';
import { space, useThemedStyles, type Palette } from '../../ui/theme';
import { PromptWithHints } from './PromptWithHints';
import { TypedAnswerInput } from './TypedAnswerInput';
import type { ExerciseDefinition, ExerciseProps } from './registry';

type TypeAnswer = Extract<CourseExercise, { type: 'typeAnswer' }>;
type Answer = { text: string; usedHint: boolean };

function TypeAnswerExercise({ exercise, onAnswer, locked }: ExerciseProps<TypeAnswer, Answer>) {
  const styles = useThemedStyles(makeStyles);
  const { course } = useApp();
  const [text, setText] = useState('');
  const [usedHint, setUsedHint] = useState(false);
  const report = (value: string, hinted: boolean) =>
    onAnswer(value.trim() ? { text: value, usedHint: hinted } : null);

  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.instruction}>
        {t.lesson.typeAnswer[exercise.direction]}
      </Text>
      <PromptWithHints
        prompt={exercise.prompt}
        direction={exercise.direction}
        itemIds={exercise.itemIds}
        locked={locked}
        onHint={() => {
          setUsedHint(true);
          report(text, true);
        }}
      />
      <TypedAnswerInput
        lang={course.languages[answerRole(exercise.direction)]}
        label={t.lesson.typeHere}
        value={text}
        editable={!locked}
        onChangeText={(value) => {
          setText(value);
          report(value, usedHint);
        }}
        multiline
        style={styles.input}
      />
      </View>
    );
  }

export const typeAnswer: ExerciseDefinition<TypeAnswer, Answer> = {
  Component: TypeAnswerExercise,
  grade: (exercise, answer, context) => gradeTypeAnswer(exercise, answer.text, { ...context, usedHint: answer.usedHint }),
};

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
  container: { gap: space.md },
  instruction: { fontSize: 17, color: colors.muted },
  input: {
    minHeight: 96,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    padding: space.md,
    fontSize: 18,
    color: colors.text,
    textAlignVertical: 'top',
  },
});
