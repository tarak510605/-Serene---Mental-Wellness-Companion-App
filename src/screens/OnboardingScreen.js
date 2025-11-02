import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Button from '../components/Button';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';

const OnboardingScreen = ({ navigation }) => {
  const [name, setName] = useState('');

  const handleContinue = async () => {
    try {
      if (name.trim()) {
        await AsyncStorage.setItem('userName', name.trim());
      }
      await AsyncStorage.setItem('hasLaunched', 'true');
      navigation.replace('MainApp');
    } catch (error) {
      console.log('Error saving user data:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.icon}>🌿</Text>
          <Text style={styles.title}>Welcome to Serene</Text>
          <Text style={styles.subtitle}>
            Your daily companion for emotional wellness
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>What should we call you? (optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              placeholderTextColor={colors.textMedium}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              maxLength={20}
            />
          </View>

          <View style={styles.features}>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>💙</Text>
              <Text style={styles.featureText}>
                Check in with your emotions daily
              </Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>📊</Text>
              <Text style={styles.featureText}>
                Discover patterns in your mood
              </Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✨</Text>
              <Text style={styles.featureText}>
                Access simple mindfulness tools
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Button
            title="Get Started"
            onPress={handleContinue}
            variant="primary"
            size="large"
            style={styles.continueButton}
          />
          <Text style={styles.privacyText}>
            Your emotions stay yours. We respect your privacy.
          </Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.h1,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.bodyLarge,
    color: colors.textMedium,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  inputContainer: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  label: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    padding: spacing.md,
    fontSize: typography.bodyRegular,
    color: colors.textDark,
    borderWidth: 1,
    borderColor: colors.textLight,
  },
  features: {
    width: '100%',
    gap: spacing.md,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureText: {
    fontSize: typography.bodyRegular,
    color: colors.textDark,
    flex: 1,
  },
  footer: {
    paddingBottom: spacing.xl,
  },
  continueButton: {
    width: '100%',
    marginBottom: spacing.md,
  },
  privacyText: {
    fontSize: typography.caption,
    color: colors.textMedium,
    textAlign: 'center',
  },
});

export default OnboardingScreen;
