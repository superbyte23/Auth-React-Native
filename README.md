# Auth RN — React Native Authentication App

Built with **Expo SDK 54** (React Native 0.81 + React 19.1) connecting to the Auth API backend.

## Requirements

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your device (or iOS Simulator / Android Emulator)

## Setup

```bash
npm install
```

Update your API URL in `src/services/api.js`:
```js
export const BASE_URL = 'https://your-app.onrender.com/api';
```

## Run

```bash
npx expo start          # Expo Go / QR code
npx expo start --ios    # iOS Simulator
npx expo start --android # Android Emulator
```

## SDK 54 Notes

- **React Native 0.81** + **React 19.1**
- **New Architecture enabled** by default (`newArchEnabled: true`)
- **Android edge-to-edge** enabled by default (`edgeToEdgeEnabled: true`)
- **Precompiled XCFrameworks** on iOS — faster clean builds
- `react-native-safe-area-context` replaces deprecated `<SafeAreaView>` from React Native core

## Screens

| Screen | Access |
|---|---|
| Login | Public |
| Register | Public |
| Profile | Authenticated |
| Change Password | Authenticated |

## Token Storage

Tokens stored securely via `expo-secure-store` (Keychain on iOS, Keystore on Android).

| Key | Value |
|---|---|
| `accessToken` | JWT access token (15min) |
| `refreshToken` | JWT refresh token (7d) |

Auto-refresh is handled by the Axios interceptor in `src/services/api.js`.

## Project Structure

```
src/
├── context/
│   └── AuthContext.js         # Global auth state + reducer
├── navigation/
│   └── index.js               # Auth stack / App stack switcher
├── screens/
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── ProfileScreen.js
│   └── ChangePasswordScreen.js
├── services/
│   ├── api.js                 # Axios instance + auto token refresh
│   └── auth.service.js        # API call wrappers
└── components/
    ├── Input.js
    ├── Button.js
    └── ErrorBox.js
```
