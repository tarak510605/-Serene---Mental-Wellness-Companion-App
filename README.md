# 🌿 Serene - Mental Wellness Companion App

<div align="center">
  <h3>Your daily companion for emotional wellness</h3>
  <p>A beautifully designed mobile app to track mood, manage stress, and build mindfulness habits</p>
</div>

---

## 📱 About Serene

Serene is a mental wellness companion app that approaches emotional health with the gentleness of a trusted friend. Unlike clinical or data-heavy wellness apps, Serene focuses on creating a safe, calm space where users can check in with their emotions, discover patterns in their mood, and access simple mindfulness practices.

### ✨ Key Features

- **Daily Mood Check-ins** - Track your emotional state with intuitive color-coded moods
- **Visual Insights** - See patterns in your mood over time with beautiful charts
- **Wellness Activities** - Access breathing exercises, journaling prompts, and guided meditations
- **Community Support** - Share gratitude and reflections anonymously
- **Privacy-First** - Your data stays on your device

---

## 🎨 Design Philosophy

- **Gentle by Default** - Soft interactions, breathing-paced animations
- **Clarity Over Clutter** - One action per screen, generous white space
- **Human, Not Clinical** - Warm conversational tone throughout
- **Emotionally Safe** - Non-judgmental validation of all emotions

**Color Palette**: Soft pastels (lavender, sage, cream, light blue)  
**Typography**: Inter - rounded, friendly, readable  
**UI Inspiration**: Headspace × Notion × Calm

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or newer) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Expo CLI** - Will be installed automatically
- **Expo Go app** on your mobile device:
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd internship-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

4. **Run on your device:**
   - Scan the QR code with:
     - **iOS**: Camera app (will open in Expo Go)
     - **Android**: Expo Go app
   
   Or press:
   - `i` for iOS Simulator (macOS only, requires Xcode)
   - `a` for Android Emulator (requires Android Studio)
   - `w` for web browser

---

## 📂 Project Structure

```
internship-project/
├── App.js                          # Main app entry point with navigation
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
├── babel.config.js                 # Babel configuration
│
├── src/
│   ├── components/                 # Reusable UI components
│   │   ├── Button.js              # Custom button component
│   │   ├── MoodSelector.js        # Mood selection interface
│   │   └── ActivityCard.js        # Activity card component
│   │
│   ├── screens/                    # App screens
│   │   ├── OnboardingScreen.js    # First-time user welcome
│   │   ├── HomeScreen.js          # Mood check-in screen
│   │   ├── InsightsScreen.js      # Mood tracker & insights
│   │   ├── ActivitiesScreen.js    # Wellness activities grid
│   │   ├── CommunityScreen.js     # Anonymous sharing
│   │   └── activities/            # Activity detail screens
│   │       ├── BreathingScreen.js
│   │       ├── JournalScreen.js
│   │       └── MeditationScreen.js
│   │
│   └── constants/                  # Design system & data
│       ├── colors.js              # Color palette
│       ├── typography.js          # Font styles
│       ├── spacing.js             # Spacing system
│       └── moods.js               # Mood data & utilities
│
└── Mental-Wellness-App-Design-Brief.md  # Complete design documentation
```

---

## 🎯 Core Screens

### 1. **Home Screen (Mood Check-in)**
- Time-aware greeting (morning/afternoon/evening)
- Interactive mood selector with 6 moods
- Optional note-taking
- Quick links to insights and activities

### 2. **Insights Screen**
- Weekly/Monthly/3-Month views
- Visual mood calendar
- Mood distribution charts
- Personalized insights

### 3. **Activities Screen**
- Breathing exercises (Box Breathing)
- Journaling with prompts
- Guided meditations
- Calming sounds (coming soon)
- Gratitude practice (coming soon)

### 4. **Community Screen**
- Anonymous gratitude wall
- Reflections sharing
- Heart reactions
- Moderated for safety

---

## 🛠️ Technologies Used

- **React Native** - Cross-platform mobile framework
- **Expo** - Development toolchain
- **React Navigation** - Navigation library
- **AsyncStorage** - Local data persistence
- **React Native Reanimated** - Smooth animations
- **Expo Linear Gradient** - Beautiful gradients
- **Expo Vector Icons** - Icon library

---

## 🎨 Design System

### Colors
- **Primary**: `#B8A8D6` (Serene Lavender)
- **Secondary**: `#C8D5B9` (Soft Sage)
- **Background**: `#FAF7F2` (Warm Cream)
- **Text Dark**: `#2D3748`
- **Text Medium**: `#718096`

### Typography
- **Font**: Inter (system default fallback)
- **H1**: 32px, Semi-bold
- **H2**: 24px, Semi-bold
- **Body**: 14-16px, Regular
- **Caption**: 12px, Regular

### Spacing
- Based on 8px grid system
- Consistent margins and padding throughout

---

## 💾 Data Storage

The app uses AsyncStorage to persist data locally on the device:

- **Mood History**: All mood check-ins with timestamps
- **Journal Entries**: Journaling prompts and responses
- **User Preferences**: Name and app settings

**Privacy Note**: All data stays on the user's device. No cloud sync or data collection.

---

## 🧪 Testing the App

### Test the Mood Check-in Flow:
1. Open the app (first time shows onboarding)
2. Enter your name (optional)
3. Select a mood on the home screen
4. Add an optional note
5. Tap "Continue"
6. Navigate to Insights to see your mood logged

### Test Activities:
1. Go to Activities tab
2. Try **Breathe** - Interactive box breathing exercise
3. Try **Journal** - Reflective writing with prompts
4. Try **Meditation** - Browse guided sessions

### Test Insights:
1. Log moods for several days
2. View weekly mood calendar
3. See mood distribution charts
4. Read personalized insights

---

## 🎯 Future Enhancements

- [ ] Audio guides for meditation
- [ ] Calming ambient sounds
- [ ] Sleep stories
- [ ] Streak tracking (gentle, non-pressuring)
- [ ] Export mood data
- [ ] Dark mode
- [ ] Customizable reminders
- [ ] More journal prompts
- [ ] Mood correlations (weather, sleep, activities)

---

## 🤝 Contributing

This is a design internship challenge project. Suggestions and feedback are welcome!

---

## 📄 License

This project is created for educational and portfolio purposes.

---

## 👤 Author

**Design Internship Challenge Submission**  
Date: November 2, 2025

---

## 📚 Additional Resources

- **Design Documentation**: See `Mental-Wellness-App-Design-Brief.md` for complete UX/UI documentation
- **User Personas**: Detailed in design brief
- **User Journey Maps**: Detailed in design brief
- **Wireframes**: ASCII wireframes in design brief

---

## 🐛 Troubleshooting

### App won't start?
```bash
# Clear cache and restart
npx expo start -c
```

### Dependencies issues?
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### iOS Simulator not working?
- Ensure Xcode is installed (macOS only)
- Open Xcode at least once to accept terms

### Android Emulator not working?
- Ensure Android Studio is installed
- Create an AVD (Android Virtual Device) in Android Studio

---

## 💡 Tips for Best Experience

- Use a physical device for best performance
- Enable haptic feedback on your device
- Test in different lighting conditions
- Try all activities to see animations
- Log moods for multiple days to see insights

---

<div align="center">
  <p>Made with 💜 for mental wellness</p>
  <p><strong>Take care of yourself, gently.</strong></p>
</div>
