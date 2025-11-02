import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';
import { getMoodById, getMoodEmoji, getMoodColor } from '../constants/moods';

const { width } = Dimensions.get('window');

const InsightsScreen = () => {
  const [moodHistory, setMoodHistory] = useState([]);
  const [timeframe, setTimeframe] = useState('week'); // week, month, 3months
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    loadMoodHistory();
  }, []);

  useEffect(() => {
    if (moodHistory.length > 0) {
      generateInsights();
    }
  }, [moodHistory, timeframe]);

  const loadMoodHistory = async () => {
    try {
      const history = await AsyncStorage.getItem('moodHistory');
      if (history) {
        setMoodHistory(JSON.parse(history));
      }
    } catch (error) {
      console.log('Error loading mood history:', error);
    }
  };

  const generateInsights = () => {
    const now = new Date();
    let filteredMoods = [];

    if (timeframe === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filteredMoods = moodHistory.filter(
        (entry) => new Date(entry.timestamp) >= weekAgo
      );
    } else if (timeframe === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filteredMoods = moodHistory.filter(
        (entry) => new Date(entry.timestamp) >= monthAgo
      );
    } else {
      const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      filteredMoods = moodHistory.filter(
        (entry) => new Date(entry.timestamp) >= threeMonthsAgo
      );
    }

    if (filteredMoods.length === 0) {
      setInsights(null);
      return;
    }

    // Calculate mood distribution
    const moodCounts = {};
    filteredMoods.forEach((entry) => {
      const moodId = entry.mood.id;
      moodCounts[moodId] = (moodCounts[moodId] || 0) + 1;
    });

    const total = filteredMoods.length;
    const distribution = Object.entries(moodCounts).map(([moodId, count]) => ({
      mood: getMoodById(moodId),
      count,
      percentage: Math.round((count / total) * 100),
    }));

    distribution.sort((a, b) => b.count - a.count);

    // Generate insight message
    const topMood = distribution[0].mood;
    let insightMessage = `You felt ${topMood.label.toLowerCase()} most often this ${timeframe}.`;

    setInsights({
      distribution,
      topMood,
      insightMessage,
      totalEntries: total,
    });
  };

  const getWeeklyCalendar = () => {
    const now = new Date();
    const weekDays = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateString = date.toDateString();
      const dayEntry = moodHistory.find((entry) => entry.date === dateString);
      
      weekDays.push({
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()],
        mood: dayEntry ? dayEntry.mood : null,
      });
    }
    
    return weekDays;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Insights</Text>

        {/* Timeframe Selector */}
        <View style={styles.timeframeContainer}>
          <TouchableOpacity
            style={[
              styles.timeframeButton,
              timeframe === 'week' && styles.timeframeButtonActive,
            ]}
            onPress={() => setTimeframe('week')}
          >
            <Text
              style={[
                styles.timeframeText,
                timeframe === 'week' && styles.timeframeTextActive,
              ]}
            >
              Week
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.timeframeButton,
              timeframe === 'month' && styles.timeframeButtonActive,
            ]}
            onPress={() => setTimeframe('month')}
          >
            <Text
              style={[
                styles.timeframeText,
                timeframe === 'month' && styles.timeframeTextActive,
              ]}
            >
              Month
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.timeframeButton,
              timeframe === '3months' && styles.timeframeButtonActive,
            ]}
            onPress={() => setTimeframe('3months')}
          >
            <Text
              style={[
                styles.timeframeText,
                timeframe === '3months' && styles.timeframeTextActive,
              ]}
            >
              3 Months
            </Text>
          </TouchableOpacity>
        </View>

        {moodHistory.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📊</Text>
            <Text style={styles.emptyText}>No mood data yet</Text>
            <Text style={styles.emptySubtext}>
              Start checking in daily to see your patterns
            </Text>
          </View>
        ) : (
          <>
            {/* Weekly Calendar */}
            {timeframe === 'week' && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>This Week's Mood</Text>
                <View style={styles.weekCalendar}>
                  {getWeeklyCalendar().map((day, index) => (
                    <View key={index} style={styles.dayContainer}>
                      <Text style={styles.dayLabel}>{day.day}</Text>
                      <View
                        style={[
                          styles.dayCircle,
                          day.mood && {
                            backgroundColor: getMoodColor(day.mood.id),
                          },
                        ]}
                      >
                        {day.mood && (
                          <Text style={styles.dayEmoji}>
                            {getMoodEmoji(day.mood.id)}
                          </Text>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Insights */}
            {insights && (
              <>
                <View style={styles.card}>
                  <Text style={styles.cardTitle}>Mood Distribution</Text>
                  {insights.distribution.map((item, index) => (
                    <View key={index} style={styles.distributionItem}>
                      <View style={styles.distributionLabel}>
                        <Text style={styles.moodEmoji}>{item.mood.emoji}</Text>
                        <Text style={styles.moodName}>{item.mood.label}</Text>
                      </View>
                      <View style={styles.distributionBar}>
                        <View
                          style={[
                            styles.distributionBarFill,
                            {
                              width: `${item.percentage}%`,
                              backgroundColor: item.mood.color,
                            },
                          ]}
                        />
                      </View>
                      <Text style={styles.percentage}>{item.percentage}%</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.insightCard}>
                  <Text style={styles.insightIcon}>🌿</Text>
                  <Text style={styles.insightText}>
                    {insights.insightMessage}
                  </Text>
                  <Text style={styles.insightSubtext}>
                    Based on {insights.totalEntries} check-ins
                  </Text>
                </View>
              </>
            )}
          </>
        )}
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
    paddingBottom: spacing.md,
  },
  timeframeContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  timeframeButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.small,
    backgroundColor: colors.white,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.textLight,
  },
  timeframeButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeframeText: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    fontWeight: typography.medium,
  },
  timeframeTextActive: {
    color: colors.white,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: typography.h3,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.md,
  },
  weekCalendar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayContainer: {
    alignItems: 'center',
  },
  dayLabel: {
    fontSize: typography.caption,
    color: colors.textMedium,
    marginBottom: spacing.xs,
  },
  dayCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.textLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayEmoji: {
    fontSize: 20,
  },
  distributionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  distributionLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 100,
  },
  moodEmoji: {
    fontSize: 20,
    marginRight: spacing.xs,
  },
  moodName: {
    fontSize: typography.bodyRegular,
    color: colors.textDark,
  },
  distributionBar: {
    flex: 1,
    height: 20,
    backgroundColor: colors.textLight,
    borderRadius: borderRadius.small,
    marginHorizontal: spacing.sm,
    overflow: 'hidden',
  },
  distributionBarFill: {
    height: '100%',
    borderRadius: borderRadius.small,
  },
  percentage: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    width: 40,
    textAlign: 'right',
  },
  insightCard: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.medium,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  insightIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  insightText: {
    fontSize: typography.bodyLarge,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.xs,
    fontWeight: typography.medium,
  },
  insightSubtext: {
    fontSize: typography.caption,
    color: colors.white,
    opacity: 0.8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: typography.h3,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    textAlign: 'center',
  },
});

export default InsightsScreen;
