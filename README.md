# TaskFlow

TaskFlow is a premium, minimalist mobile task management application built with React Native and TypeScript. The interface is handcrafted to resemble high-end productivity tools like Things 3, Linear, and Apple Reminders, featuring clean typography, a strict 8px spacing system, and subtle micro-interactions.

---

## Key Features

- **Isolated Multi-User Workspaces**: Enter any email with the password `123456` to log in. The app dynamically generates a unique `userId` and isolates all tasks in `AsyncStorage` (namespaced by user).
- **Premium Custom Iconography**: Built entirely with a custom vector-style icon set rendered using pure React Native views. No bloated third-party icon libraries.
- **Dynamic Greeting**: Time-aware header greeting ("Good Morning", "Good Afternoon", "Good Evening") tailored to the user.
- **iOS-Inspired Segmented Control**: Smooth spring-animated sliding tab control for filtering tasks (All, Done, Pending).
- **Interactive Task Cards**: 
  - Material 3 spring-scaling checkboxes.
  - Active-state matching (completed cards remain clean white, only fading text and applying a custom left-to-right strikethrough animation).
  - Dynamic priority badges ("High" / "Medium") derived from task signatures.
  - Sized precisely (15–20% height reduction compared to standard templates).
- **Material 3 FAB**: Circular-square floating action button with a spring-scaling touch feedback animation.
- **Dual Theme Support**: Fluid switching between Light and Dark modes using a custom circular toggle with custom-drawn vector sun and moon shapes.

---

## Tech Stack

- **Framework**: React Native (v0.86.0)
- **Language**: TypeScript
- **State Management**: Zustand
- **Persistence**: AsyncStorage (isolated per user)
- **Styling**: Pure React Native StyleSheet (custom light/dark palettes defined in `src/theme/index.ts`)

---

## Getting Started

### Prerequisites

Make sure you have completed the official [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) for your target platform (Android/iOS).

### Step 1: Clone and Install Dependencies

```bash
# Clone the repository (or navigate to the project directory)
cd task-manager-app

# Install package dependencies
npm install
```

### Step 2: Start the Metro Bundler

Metro is the JavaScript bundler that compiles your React Native code in real-time.

```bash
npm start
```

### Step 3: Run the Application

Open a new terminal window while Metro is running, and launch the app on your emulator or connected device:

#### For Android:
```bash
npm run android
```

#### For iOS:
```bash
# Install CocoaPods dependencies (macOS only)
cd ios && pod install && cd ..

# Run on iOS simulator
npm run ios
```

---

## Project Structure

```text
task-manager-app/
├── src/
│   ├── components/       # Reusable UI components (TaskCard, SearchBar, Icons, etc.)
│   ├── constants/        # App-wide constants, message strings, and keys
│   ├── navigation/       # React Navigation stack configuration
│   ├── screens/          # Screen views (Login, Task List, Task Details)
│   ├── services/         # Mock API and data services
│   ├── store/            # Zustand stores (authStore, taskStore, themeStore)
│   ├── theme/            # Global theme provider, colors, and spacing scales
│   ├── types/            # TypeScript interface definitions
│   └── utils/            # Helper utilities (date formatting, string helpers)
├── App.tsx               # Application entry point
└── package.json          # Dependencies and scripts
```
