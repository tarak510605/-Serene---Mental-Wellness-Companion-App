import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import InsightsScreen from './src/screens/InsightsScreen';
import ActivitiesScreen from './src/screens/ActivitiesScreen';
import CommunityScreen from './src/screens/CommunityScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import BreathingScreen from './src/screens/activities/BreathingScreen';
import JournalScreen from './src/screens/activities/JournalScreen';
import MeditationScreen from './src/screens/activities/MeditationScreen';

// Constants
import { colors } from './src/constants/colors';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Main Tab Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Insights') {
            iconName = focused ? 'bar-chart' : 'bar-chart-outline';
          } else if (route.name === 'Activities') {
            iconName = focused ? 'sparkles' : 'sparkles-outline';
          } else if (route.name === 'Community') {
            iconName = focused ? 'people' : 'people-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#6a6aadff',
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.textLight,
          borderTopWidth: 1,
          paddingBottom: Platform.OS === 'android' ? 20 : 8,
          paddingTop: 8,
          height: Platform.OS === 'android' ? 80 : 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginBottom: Platform.OS === 'android' ? 8 : 0,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Insights" component={InsightsScreen} />
      <Tab.Screen name="Activities" component={ActivitiesScreen} />
      <Tab.Screen name="Community" component={CommunityScreen} />
    </Tab.Navigator>
  );
}

// Root Navigator
export default function App() {
  const [isFirstLaunch, setIsFirstLaunch] = useState(null);

  useEffect(() => {
    checkFirstLaunch();
  }, []);

  const checkFirstLaunch = async () => {
    try {
      const hasLaunched = await AsyncStorage.getItem('hasLaunched');
      if (hasLaunched === null) {
        setIsFirstLaunch(true);
      } else {
        setIsFirstLaunch(false);
      }
    } catch (error) {
      setIsFirstLaunch(false);
    }
  };

  if (isFirstLaunch === null) {
    return null; // Show splash screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: colors.background },
        }}
      >
        {isFirstLaunch && (
          <Stack.Screen
            name="Onboarding"
            component={OnboardingScreen}
            options={{ animationEnabled: false }}
          />
        )}
        <Stack.Screen name="MainApp" component={MainTabs} />
        <Stack.Screen
          name="Breathing"
          component={BreathingScreen}
          options={{
            headerShown: true,
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.textDark,
            headerTitle: 'Breathe',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="Journal"
          component={JournalScreen}
          options={{
            headerShown: true,
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.textDark,
            headerTitle: 'Journal',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="Meditation"
          component={MeditationScreen}
          options={{
            headerShown: true,
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.textDark,
            headerTitle: 'Meditation',
            headerBackTitle: 'Back',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
