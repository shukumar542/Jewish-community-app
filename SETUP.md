# Community Celebration App — Tech Stack & Setup Guide

A mobile app (Android / iOS) where community members browse, save and submit celebration events
(Chasunah, Bris, Bar Mitzvah, and 11 other categories).

---

## 1. Tech stack

| Layer | Technology | Version (from package.json) |
|---|---|---|
| Framework | React Native + Expo (managed config with a generated `android/` folder) | Expo `~57.0.6`, React Native `0.86.0` |
| Language | TypeScript (strict mode) | `~6.0.3` |
| UI library | React | `19.2.3` |
| Navigation | Expo Router (file-based routing in `src/app`) | `~57.0.6` |
| State / API | Redux Toolkit + RTK Query (`src/services`, `src/store`) | `@reduxjs/toolkit ^2.13.0`, `react-redux ^9.3.0` |
| Forms | React Hook Form with schema-driven forms (`src/constants/form-schemas`) | `^7.82.0` |
| Styling | twrnc (Tailwind CSS classes for React Native) | `^4.16.0` |
| Animations | Reanimated, Gesture Handler | `4.5.0`, `~2.32.0` |
| Secure storage | expo-secure-store (login token) | `~57.0.4` |
| Other Expo modules | image-picker, datetimepicker, linking, web-browser, etc. | see `package.json` |
| Toasts | sonner-native | `^0.27.0` |
| Compiler / engine | Hermes, New Architecture, React Compiler | enabled |
| Backend (separate) | REST API at `https://api.yishoma.com` | set in `src/services/baseQuery.ts` |
| Maps / geocoding | OpenStreetMap Nominatim (address search → lat/long) | public API, no key |

The backend is **not** part of this repository. The app only needs internet access to reach the API.
To use a different server, set `EXPO_PUBLIC_API_URL` (for example in a `.env` file) before starting the app.

---

## 2. What to install on the PC

### Required (Windows 10/11, macOS or Linux)

| Tool | Why | Notes |
|---|---|---|
| **Node.js** (LTS) | Runs the dev server and installs packages | Developed with Node 24.15. Use the current LTS or newer. Download from nodejs.org. Includes `npm`. |
| **Git** | Gets the source code | git-scm.com |
| **Code editor** (optional) | Viewing / editing code | VS Code recommended |

### To run on an Android phone or emulator (tested path)

| Tool | Why | Notes |
|---|---|---|
| **Android Studio** | Android SDK, emulator, platform tools | Install the default SDK, one Android SDK Platform, SDK Platform-Tools and the Emulator. |
| **JDK 17 or newer** | Builds the Android app with Gradle | Android Studio bundles a JDK. If building from the terminal, set `JAVA_HOME` to it. |
| **Environment variable `ANDROID_HOME`** | So the build finds the SDK | Windows default: `C:\Users\<name>\AppData\Local\Android\Sdk`. Also add `platform-tools` to `PATH`. |
| **Android emulator** *or* a **physical phone** | Where the app runs | Phone: enable Developer options → USB debugging, connect by USB, accept the prompt. |

Gradle 9.3.1 is downloaded automatically by the project wrapper (`android/gradlew`), so it does not need a separate install.

### To run on an iPhone / iOS simulator

Requires a Mac with **Xcode** (App Store) and CocoaPods. iOS builds cannot be made on Windows.

---

## 3. Run the app

```bash
# 1. Get the code
git clone <repository-url>
cd community-celebration-app

# 2. Install dependencies
npm install

# 3a. Android (emulator running or phone connected by USB)
npx expo run:android      # first build takes several minutes

# 3b. Start only the dev server afterwards (app already installed on the device)
npx expo start
```

Useful keys in the dev-server terminal: `a` open on Android, `r` reload the app, `j` open debugger.

If the Metro dev server cannot be reached from a USB-connected phone or emulator, run:

```bash
adb reverse tcp:8081 tcp:8081
```

### Other commands

| Command | What it does |
|---|---|
| `npm run lint` | Lints the code with Expo's ESLint config |
| `npx tsc --noEmit` | Type-checks the whole project |
| `npm run web` | Starts a web preview (secondary; the app is designed for mobile) |

---

## 4. Test account

Ask the project owner for a test login. Do not share real credentials in this file.

---

## 5. Troubleshooting

| Problem | Fix |
|---|---|
| `adb` is not recognized | Add `<Android SDK>\platform-tools` to `PATH`, then reopen the terminal. |
| `SDK location not found` | Set `ANDROID_HOME`, or create `android/local.properties` with `sdk.dir=<SDK path>`. |
| `JAVA_HOME` not set / wrong Java | Point `JAVA_HOME` to JDK 17+ (Android Studio's bundled JDK works). |
| App shows a red error screen or old UI | Press `r` in the Metro terminal, or fully close and reopen the app. |
| "Failed to load events" | Check the internet connection and that `https://api.yishoma.com` is reachable. |
| First build is very slow | Normal. Later builds are cached. |

---

## 6. Project layout

```
src/
  app/                 Screens (Expo Router): (tabs), (auth), (settings), event, event-form
  components/          Reusable UI and form fields
  constants/           Event categories and form schemas (one schema per event type)
  services/            RTK Query API definitions (auth, events, profile)
  store/               Redux store and auth slice
  lib/tw.ts            Tailwind-style helper
android/               Native Android project (generated by Expo)
```

---

## 7. Notes for the maintainer

- Exact tool versions follow Expo SDK 57. Confirm current requirements in the official docs:
  https://docs.expo.dev/versions/v57.0.0/
- Event categories and form fields must match the backend's validation. If the backend changes a field name,
  update the matching file in `src/constants/form-schemas`.
