import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../../constants/colors';
import { typography } from '../../constants/typography';
import { spacing } from '../../constants/spacing';

const BreathingScreen = ({ navigation }) => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('Ready');
  const [count, setCount] = useState(4);
  const [duration, setDuration] = useState(4); // seconds per phase
  const [scaleAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    let interval;
    if (isActive) {
      breathingCycle();
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const breathingCycle = () => {
    // Breathe In
    setPhase('Breathe In');
    setCount(duration);
    Animated.timing(scaleAnim, {
      toValue: 1.5,
      duration: duration * 1000,
      useNativeDriver: true,
    }).start();

    setTimeout(() => {
      // Hold
      setPhase('Hold');
      setCount(duration);

      setTimeout(() => {
        // Breathe Out
        setPhase('Breathe Out');
        setCount(duration);
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: duration * 1000,
          useNativeDriver: true,
        }).start();

        setTimeout(() => {
          // Hold
          setPhase('Hold');
          setCount(duration);

          setTimeout(() => {
            if (isActive) {
              breathingCycle();
            }
          }, duration * 1000);
        }, duration * 1000);
      }, duration * 1000);
    }, duration * 1000);
  };

  const toggleBreathing = () => {
    if (!isActive) {
      setIsActive(true);
    } else {
      setIsActive(false);
      setPhase('Ready');
      scaleAnim.setValue(1);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Box Breathing</Text>
          <Text style={styles.subtitle}>
            A calming 4-4-4-4 pattern to reduce anxiety
          </Text>
        </View>

        <View style={styles.breathingContainer}>
          <Animated.View
            style={[
              styles.breathingCircle,
              {
                transform: [{ scale: scaleAnim }],
              },
            ]}
          />
          <View style={styles.phaseContainer}>
            <Text style={styles.phaseText}>{phase}</Text>
            {isActive && phase !== 'Ready' && (
              <Text style={styles.countText}>{Math.ceil(count)}</Text>
            )}
          </View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity
            style={[styles.button, isActive && styles.buttonActive]}
            onPress={toggleBreathing}
          >
            <Text style={styles.buttonText}>
              {isActive ? 'Stop' : 'Start'}
            </Text>
          </TouchableOpacity>

          <View style={styles.durationSelector}>
            <Text style={styles.durationLabel}>Duration per phase:</Text>
            <View style={styles.durationButtons}>
              {[3, 4, 5, 6].map((d) => (
                <TouchableOpacity
                  key={d}
                  style={[
                    styles.durationButton,
                    duration === d && styles.durationButtonActive,
                  ]}
                  onPress={() => !isActive && setDuration(d)}
                  disabled={isActive}
                >
                  <Text
                    style={[
                      styles.durationButtonText,
                      duration === d && styles.durationButtonTextActive,
                    ]}
                  >
                    {d}s
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.benefits}>
          <Text style={styles.benefitsTitle}>How it helps:</Text>
          <Text style={styles.benefitItem}>• Reduces anxiety and stress</Text>
          <Text style={styles.benefitItem}>• Slows your heart rate</Text>
          <Text style={styles.benefitItem}>• Grounds your focus</Text>
          <Text style={styles.benefitItem}>• Promotes calm breathing</Text>
        </View>
      </View>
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
    padding: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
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
  breathingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  breathingCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.primary,
    opacity: 0.3,
  },
  phaseContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  phaseText: {
    fontSize: typography.h2,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.sm,
  },
  countText: {
    fontSize: 64,
    fontWeight: typography.regular,
    color: colors.primary,
  },
  controls: {
    marginBottom: spacing.xl,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  buttonActive: {
    backgroundColor: colors.error,
  },
  buttonText: {
    fontSize: typography.bodyLarge,
    fontWeight: typography.semiBold,
    color: colors.white,
  },
  durationSelector: {
    alignItems: 'center',
  },
  durationLabel: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    marginBottom: spacing.sm,
  },
  durationButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  durationButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: spacing.sm,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.textLight,
  },
  durationButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  durationButtonText: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
  },
  durationButtonTextActive: {
    color: colors.white,
    fontWeight: typography.semiBold,
  },
  benefits: {
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: spacing.md,
  },
  benefitsTitle: {
    fontSize: typography.bodyLarge,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.sm,
  },
  benefitItem: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    marginBottom: spacing.xs,
    lineHeight: typography.lineHeightBody,
  },
});

export default BreathingScreen;
