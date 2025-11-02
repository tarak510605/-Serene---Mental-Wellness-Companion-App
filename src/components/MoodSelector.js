import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { moods } from '../constants/moods';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';

const MoodSelector = ({ onSelect, selectedMood }) => {
  const [selected, setSelected] = useState(selectedMood);
  const [scaleValues] = useState(
    moods.reduce((acc, mood) => {
      acc[mood.id] = new Animated.Value(1);
      return acc;
    }, {})
  );

  useEffect(() => {
    // Pulse animation on mount
    moods.forEach((mood, index) => {
      setTimeout(() => {
        Animated.sequence([
          Animated.timing(scaleValues[mood.id], {
            toValue: 1.1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(scaleValues[mood.id], {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();
      }, index * 100);
    });
  }, []);

  const handleSelect = (mood) => {
    setSelected(mood.id);
    
    // Scale animation on selection
    Animated.spring(scaleValues[mood.id], {
      toValue: 1.15,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scaleValues[mood.id], {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
    
    if (onSelect) {
      onSelect(mood);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>How are you feeling?</Text>
      <View style={styles.moodGrid}>
        {moods.map((mood) => {
          const isSelected = selected === mood.id;
          return (
            <Animated.View
              key={mood.id}
              style={[
                styles.moodButtonWrapper,
                {
                  transform: [{ scale: scaleValues[mood.id] }],
                },
              ]}
            >
              <TouchableOpacity
                onPress={() => handleSelect(mood)}
                style={[
                  styles.moodButton,
                  isSelected && styles.moodButtonSelected,
                ]}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[mood.color, `${mood.color}CC`]}
                  style={[
                    styles.gradient,
                    isSelected && styles.gradientSelected,
                  ]}
                >
                  <Text style={styles.emoji}>{mood.emoji}</Text>
                </LinearGradient>
                <Text style={[styles.moodLabel, isSelected && styles.moodLabelSelected]}>
                  {mood.label}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  question: {
    fontSize: typography.h2,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moodButtonWrapper: {
    width: '31%',
    marginBottom: spacing.md,
  },
  moodButton: {
    alignItems: 'center',
  },
  moodButtonSelected: {
    // Selected state handled by animation
  },
  gradient: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  gradientSelected: {
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  emoji: {
    fontSize: 32,
  },
  moodLabel: {
    marginTop: spacing.sm,
    fontSize: typography.caption,
    color: colors.textMedium,
    textAlign: 'center',
    fontWeight: typography.regular,
  },
  moodLabelSelected: {
    color: colors.textDark,
    fontWeight: typography.semiBold,
  },
});

export default MoodSelector;
