import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MoodSelector from '../components/MoodSelector';
import Button from '../components/Button';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';

const HomeScreen = ({ navigation }) => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [greeting, setGreeting] = useState('');
  const [icon, setIcon] = useState('');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    loadUserName();
    updateGreeting();
  }, []);

  const loadUserName = async () => {
    try {
      const name = await AsyncStorage.getItem('userName');
      if (name) {
        setUserName(name);
      }
    } catch (error) {
      console.log('Error loading user name:', error);
    }
  };

  const updateGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good morning');
      setIcon('☀️');
    } else if (hour < 18) {
      setGreeting('Good afternoon');
      setIcon('☁️');
    } else {
      setGreeting('Good evening');
      setIcon('🌙');
    }
  };

  const saveMood = async () => {
    if (!selectedMood) {
      Alert.alert('Please select a mood', 'How are you feeling right now?');
      return;
    }

    try {
      const moodEntry = {
        mood: selectedMood,
        note: note.trim(),
        timestamp: new Date().toISOString(),
        date: new Date().toDateString(),
      };

      // Get existing moods
      const existingMoods = await AsyncStorage.getItem('moodHistory');
      const moodHistory = existingMoods ? JSON.parse(existingMoods) : [];

      // Add new mood
      moodHistory.push(moodEntry);

      // Save back
      await AsyncStorage.setItem('moodHistory', JSON.stringify(moodHistory));

      // Show success message
      Alert.alert(
        '✨ Saved!',
        'Your mood has been recorded. Take a moment to breathe.',
        [
          {
            text: 'View Insights',
            onPress: () => navigation.navigate('Insights'),
          },
          {
            text: 'Try an Activity',
            onPress: () => navigation.navigate('Activities'),
          },
          { text: 'Done', style: 'cancel' },
        ]
      );

      // Reset form
      setSelectedMood(null);
      setNote('');
    } catch (error) {
      console.log('Error saving mood:', error);
      Alert.alert('Error', 'Could not save your mood. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.icon}>{icon}</Text>
          <Text style={styles.greeting}>
            {greeting}
            {userName && `, ${userName}`}
          </Text>
        </View>

        <MoodSelector onSelect={setSelectedMood} selectedMood={selectedMood?.id} />

        {selectedMood && (
          <View style={styles.noteContainer}>
            <Text style={styles.noteLabel}>Want to share more? (optional)</Text>
            <TextInput
              style={styles.noteInput}
              placeholder="How are you feeling today..."
              placeholderTextColor={colors.textMedium}
              multiline
              maxLength={200}
              value={note}
              onChangeText={setNote}
            />
            <Text style={styles.charCount}>{note.length}/200</Text>
          </View>
        )}

        {selectedMood && (
          <View style={styles.buttonContainer}>
            <Button
              title="Continue"
              onPress={saveMood}
              variant="primary"
              size="large"
              style={styles.continueButton}
            />
          </View>
        )}

        <View style={styles.quickLinks}>
          <Button
            title="📊 Your Week"
            onPress={() => navigation.navigate('Insights')}
            variant="ghost"
            size="small"
            style={styles.quickLinkButton}
          />
          <Button
            title="✨ Activities"
            onPress={() => navigation.navigate('Activities')}
            variant="ghost"
            size="small"
            style={styles.quickLinkButton}
          />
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
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  icon: {
    fontSize: 48,
    marginBottom: spacing.sm,
  },
  greeting: {
    fontSize: typography.h2,
    fontWeight: typography.semiBold,
    color: colors.textDark,
  },
  noteContainer: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  noteLabel: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    marginBottom: spacing.sm,
  },
  noteInput: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    padding: spacing.md,
    fontSize: typography.bodyRegular,
    color: colors.textDark,
    minHeight: 100,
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
    marginTop: spacing.lg,
  },
  continueButton: {
    width: '100%',
  },
  quickLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  quickLinkButton: {
    flex: 1,
  },
});

export default HomeScreen;
