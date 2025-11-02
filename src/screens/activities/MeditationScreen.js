import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../../constants/colors';
import { typography } from '../../constants/typography';
import { spacing, borderRadius } from '../../constants/spacing';

const MeditationScreen = ({ navigation }) => {
  const [selectedDuration, setSelectedDuration] = useState(5);

  const meditations = [
    {
      id: 1,
      title: 'Morning Calm',
      duration: 5,
      description: 'Start your day with gentle awareness',
      icon: '☀️',
    },
    {
      id: 2,
      title: 'Midday Reset',
      duration: 5,
      description: 'Release tension and refocus',
      icon: '☁️',
    },
    {
      id: 3,
      title: 'Evening Wind Down',
      duration: 10,
      description: 'Let go of the day peacefully',
      icon: '🌙',
    },
    {
      id: 4,
      title: 'Body Scan',
      duration: 10,
      description: 'Connect with physical sensations',
      icon: '🧘',
    },
    {
      id: 5,
      title: 'Loving Kindness',
      duration: 15,
      description: 'Cultivate compassion for yourself and others',
      icon: '💜',
    },
  ];

  const handleMeditationPress = (meditation) => {
    // In a real app, this would play guided audio
    alert(`Starting: ${meditation.title}\n\nThis feature would play a ${meditation.duration}-minute guided meditation. 🎧`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Meditation</Text>
          <Text style={styles.subtitle}>
            Find your center with guided practice
          </Text>
        </View>

        <View style={styles.durationSelector}>
          <Text style={styles.sectionTitle}>Duration</Text>
          <View style={styles.durationButtons}>
            {[5, 10, 15].map((duration) => (
              <TouchableOpacity
                key={duration}
                style={[
                  styles.durationButton,
                  selectedDuration === duration && styles.durationButtonActive,
                ]}
                onPress={() => setSelectedDuration(duration)}
              >
                <Text
                  style={[
                    styles.durationText,
                    selectedDuration === duration && styles.durationTextActive,
                  ]}
                >
                  {duration} min
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.meditationsContainer}>
          <Text style={styles.sectionTitle}>Guided Sessions</Text>
          {meditations
            .filter((m) => m.duration === selectedDuration)
            .map((meditation) => (
              <TouchableOpacity
                key={meditation.id}
                style={styles.meditationCard}
                onPress={() => handleMeditationPress(meditation)}
              >
                <View style={styles.meditationIcon}>
                  <Text style={styles.icon}>{meditation.icon}</Text>
                </View>
                <View style={styles.meditationInfo}>
                  <Text style={styles.meditationTitle}>{meditation.title}</Text>
                  <Text style={styles.meditationDescription}>
                    {meditation.description}
                  </Text>
                  <Text style={styles.meditationDuration}>
                    {meditation.duration} minutes
                  </Text>
                </View>
                <Text style={styles.playIcon}>▶️</Text>
              </TouchableOpacity>
            ))}
        </View>

        <View style={styles.tips}>
          <Text style={styles.tipsTitle}>Meditation Basics:</Text>
          <Text style={styles.tipItem}>
            • Find a quiet, comfortable space
          </Text>
          <Text style={styles.tipItem}>
            • Sit or lie in a relaxed position
          </Text>
          <Text style={styles.tipItem}>
            • Use headphones for better immersion
          </Text>
          <Text style={styles.tipItem}>
            • It's okay if your mind wanders—gently return to the guide
          </Text>
          <Text style={styles.tipItem}>
            • Even 5 minutes can make a difference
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
  sectionTitle: {
    fontSize: typography.h3,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.md,
  },
  durationSelector: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  durationButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  durationButton: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.small,
    backgroundColor: colors.white,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.textLight,
  },
  durationButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  durationText: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    fontWeight: typography.medium,
  },
  durationTextActive: {
    color: colors.white,
  },
  meditationsContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  meditationCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  meditationIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  icon: {
    fontSize: 28,
  },
  meditationInfo: {
    flex: 1,
  },
  meditationTitle: {
    fontSize: typography.bodyLarge,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.xs,
  },
  meditationDescription: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    marginBottom: spacing.xs,
  },
  meditationDuration: {
    fontSize: typography.caption,
    color: colors.primary,
    fontWeight: typography.medium,
  },
  playIcon: {
    fontSize: 24,
    marginLeft: spacing.sm,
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

export default MeditationScreen;
