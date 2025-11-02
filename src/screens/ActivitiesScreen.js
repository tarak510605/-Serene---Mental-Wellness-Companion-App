import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import ActivityCard from '../components/ActivityCard';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';

const ActivitiesScreen = ({ navigation }) => {
  const activities = [
    {
      id: 'breathing',
      icon: '🫁',
      title: 'Breathe',
      duration: '2-5 min',
      screen: 'Breathing',
      color: colors.moodCalm,
    },
    {
      id: 'journal',
      icon: '📝',
      title: 'Journal',
      duration: '5-10 min',
      screen: 'Journal',
      color: colors.moodHopeful,
    },
    {
      id: 'meditate',
      icon: '🧘',
      title: 'Meditate',
      duration: '5-15 min',
      screen: 'Meditation',
      color: colors.primary,
    },
    {
      id: 'sounds',
      icon: '🎧',
      title: 'Sounds',
      duration: 'Variable',
      screen: null,
      color: colors.moodPeaceful,
    },
    {
      id: 'gratitude',
      icon: '✍️',
      title: 'Gratitude',
      duration: '3-5 min',
      screen: null,
      color: colors.moodGrateful,
    },
    {
      id: 'reflect',
      icon: '💬',
      title: 'Reflect',
      duration: '5-10 min',
      screen: null,
      color: colors.secondary,
    },
  ];

  const handleActivityPress = (activity) => {
    if (activity.screen) {
      navigation.navigate(activity.screen);
    } else {
      // Coming soon
      alert('Coming soon! ✨');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Activities</Text>
        <Text style={styles.subtitle}>Take a moment for yourself</Text>

        <View style={styles.gridContainer}>
          {activities.map((activity) => (
            <View key={activity.id} style={styles.cardWrapper}>
              <ActivityCard
                icon={activity.icon}
                title={activity.title}
                duration={activity.duration}
                onPress={() => handleActivityPress(activity)}
                color={activity.color}
              />
            </View>
          ))}
        </View>

        <View style={styles.comingSoonBanner}>
          <Text style={styles.comingSoonText}>
            ✨ Coming Soon: Sleep Stories, Guided Walks, and more!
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
    backgroundColor: colors.background,
  },
  title: {
    fontSize: typography.h1,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  subtitle: {
    fontSize: typography.bodyLarge,
    color: colors.textMedium,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: '48%',
  },
  comingSoonBanner: {
    backgroundColor: colors.primary,
    borderRadius: spacing.md,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
    opacity: 0.8,
  },
  comingSoonText: {
    fontSize: typography.bodyRegular,
    color: colors.white,
    textAlign: 'center',
  },
});

export default ActivitiesScreen;
