import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';

const ActivityCard = ({ icon, title, duration, onPress, color }) => {
  return (
    <TouchableOpacity
      style={[styles.card, { borderColor: color || colors.primary }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.duration}>{duration}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 2,
    minHeight: 140,
  },
  iconContainer: {
    marginBottom: spacing.sm,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: typography.h3,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  duration: {
    fontSize: typography.caption,
    color: colors.textMedium,
    textAlign: 'center',
  },
});

export default ActivityCard;
