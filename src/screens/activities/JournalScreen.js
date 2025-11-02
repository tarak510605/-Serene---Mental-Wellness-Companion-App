import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Button from '../../components/Button';
import { colors } from '../../constants/colors';
import { typography } from '../../constants/typography';
import { spacing, borderRadius } from '../../constants/spacing';

const JournalScreen = ({ navigation }) => {
  const [prompt, setPrompt] = useState(getRandomPrompt());
  const [entry, setEntry] = useState('');

  function getRandomPrompt() {
    const prompts = [
      'What am I grateful for today?',
      'What is one thing I did well today?',
      'What challenge did I face and how did I handle it?',
      'What made me smile today?',
      'What do I need to let go of?',
      'How am I feeling right now, and why?',
      'What would make tomorrow better?',
      'What did I learn about myself today?',
      'Who or what inspired me today?',
      'What is something I want to remember about today?',
    ];
    return prompts[Math.floor(Math.random() * prompts.length)];
  }

  const handleSave = async () => {
    if (entry.trim().length === 0) {
      Alert.alert('Empty Entry', 'Please write something before saving.');
      return;
    }

    try {
      const journalEntry = {
        prompt,
        entry: entry.trim(),
        timestamp: new Date().toISOString(),
        date: new Date().toDateString(),
      };

      const existingJournal = await AsyncStorage.getItem('journalEntries');
      const journalEntries = existingJournal ? JSON.parse(existingJournal) : [];
      journalEntries.push(journalEntry);
      await AsyncStorage.setItem('journalEntries', JSON.stringify(journalEntries));

      Alert.alert(
        '✨ Saved!',
        'Your journal entry has been saved.',
        [
          { text: 'Done', onPress: () => navigation.goBack() },
        ]
      );
    } catch (error) {
      console.log('Error saving journal:', error);
      Alert.alert('Error', 'Could not save your entry. Please try again.');
    }
  };

  const handleNewPrompt = () => {
    setPrompt(getRandomPrompt());
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Journal</Text>
          <Text style={styles.subtitle}>
            Take a moment to reflect
          </Text>
        </View>

        <View style={styles.promptCard}>
          <Text style={styles.promptLabel}>Today's Prompt</Text>
          <Text style={styles.promptText}>{prompt}</Text>
          <Button
            title="New Prompt"
            onPress={handleNewPrompt}
            variant="ghost"
            size="small"
            style={styles.newPromptButton}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Start writing..."
            placeholderTextColor={colors.textMedium}
            multiline
            value={entry}
            onChangeText={setEntry}
            autoFocus
          />
          <Text style={styles.charCount}>{entry.length} characters</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Save Entry"
            onPress={handleSave}
            variant="primary"
            size="large"
            style={styles.saveButton}
          />
        </View>

        <View style={styles.tips}>
          <Text style={styles.tipsTitle}>Journaling Tips:</Text>
          <Text style={styles.tipItem}>
            • Write freely without judgment
          </Text>
          <Text style={styles.tipItem}>
            • Focus on how you feel, not just what happened
          </Text>
          <Text style={styles.tipItem}>
            • There's no right or wrong way to journal
          </Text>
          <Text style={styles.tipItem}>
            • Even a few sentences can be meaningful
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  title: {
    fontSize: typography.h2,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    textAlign: 'center',
  },
  promptCard: {
    backgroundColor: colors.primary,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
    borderRadius: borderRadius.medium,
  },
  promptLabel: {
    fontSize: typography.caption,
    color: colors.white,
    opacity: 0.8,
    marginBottom: spacing.xs,
  },
  promptText: {
    fontSize: typography.h3,
    fontWeight: typography.semiBold,
    color: colors.white,
    marginBottom: spacing.md,
  },
  newPromptButton: {
    alignSelf: 'flex-start',
    borderColor: colors.white,
  },
  inputContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    padding: spacing.md,
    fontSize: typography.bodyRegular,
    color: colors.textDark,
    minHeight: 200,
    borderWidth: 1,
    borderColor: colors.textLight,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: typography.caption,
    color: colors.textMedium,
    textAlign: 'right',
    marginTop: spacing.xs,
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  saveButton: {
    width: '100%',
  },
  tips: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    padding: spacing.md,
    borderRadius: borderRadius.medium,
  },
  tipsTitle: {
    fontSize: typography.bodyLarge,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.sm,
  },
  tipItem: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    marginBottom: spacing.xs,
    lineHeight: typography.lineHeightBody,
  },
});

export default JournalScreen;
